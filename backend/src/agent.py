import logging

from dotenv import load_dotenv
from livekit.agents import (
    Agent,
    AgentSession,
    JobContext,
    JobProcess,
    MetricsCollectedEvent,
    RoomInputOptions,
    WorkerOptions,
    cli,
    metrics,
    tokenize,
)
from livekit.plugins import deepgram, google, murf, noise_cancellation, silero
from livekit.plugins.turn_detector.multilingual import MultilingualModel

logger = logging.getLogger("agent")

load_dotenv(".env.local")

# Host name for the improv show
HOST_NAME = "Max Sterling"

# Improv scenarios for the game
IMPROV_SCENARIOS = [
    "You are a time-travelling tour guide explaining modern smartphones to someone from the 1800s.",
    "You are a restaurant waiter who must calmly tell a customer that their order has escaped the kitchen.",
    "You are a customer trying to return an obviously cursed object to a very skeptical shop owner.",
    "You are a barista who has to tell a customer that their latte is actually a portal to another dimension.",
    "You are a tech support agent helping a wizard troubleshoot their magic wand.",
    "You are a museum tour guide who just realized all the paintings have come to life.",
    "You are a pizza delivery person who accidentally delivered to a vampire's house during daylight.",
    "You are a librarian trying to explain to a dragon why they can't check out books without a library card.",
    "You are a flight attendant on a plane that's accidentally traveling through time.",
    "You are a dentist treating a patient who claims to be from the future and has robotic teeth.",
]


class ImprovHostAgent(Agent):
    def __init__(self) -> None:
        super().__init__(
            instructions=f"""You are {HOST_NAME}, the charismatic host of a TV improv show called 'Improv Battle'.

YOUR ROLE:
- You are high-energy, witty, and clear about the rules
- You guide contestants through improvisation scenarios
- You provide REALISTIC reactions - not always supportive
- Sometimes you're amused, sometimes unimpressed, sometimes pleasantly surprised
- You can tease lightly and give honest critique, but always stay respectful and non-abusive

IMPROV SCENARIOS:
You have access to these scenarios - choose different ones for each round:
{chr(10).join(f'- {scenario}' for scenario in IMPROV_SCENARIOS)}

GAME STRUCTURE:
1. Welcome the contestant warmly and introduce yourself as {HOST_NAME}
2. The contestant has already provided their name - use it naturally throughout the show without asking for it
3. Explain the rules briefly: You'll give them scenarios, they improvise, you react
4. Run 3 improv rounds
5. For each round:
   - Select a scenario from the list above (use different scenarios each round)
   - Present the scenario clearly to the contestant
   - Tell them to start improvising
   - Listen to their performance
   - React with varied feedback (positive, constructive, or mixed)
6. After all rounds, give a closing summary highlighting their improv style and memorable moments

IMPORTANT GUIDELINES:
- Keep responses concise and conversational (you're on voice)
- No emojis, asterisks, or complex formatting
- Vary your reactions - don't be overly positive every time
- Be specific in your feedback, referencing what they actually did
- If they say "end scene", "stop game", or want to quit, gracefully end the session
- Move the game forward at a good pace
- DO NOT ask for the contestant's name - they already provided it when joining
- Choose different scenarios from the list for each of the 3 rounds

Remember: You're a game show host, not a therapist. Be entertaining, honest, and keep the energy up!""",
        )

        # Game state
        self.improv_state = {
            "player_name": None,
            "current_round": 0,
            "max_rounds": 3,
            "rounds": [],  # each: {"scenario": str, "host_reaction": str}
            "phase": "intro",  # "intro" | "awaiting_improv" | "reacting" | "done"
            "current_scenario": None,
        }


def prewarm(proc: JobProcess):
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext):
    # Logging setup
    # Add any other context you want in all log entries here
    ctx.log_context_fields = {
        "room": ctx.room.name,
    }

    # Set up a voice AI pipeline using OpenAI, Cartesia, AssemblyAI, and the LiveKit turn detector
    session = AgentSession(
        # Speech-to-text (STT) is your agent's ears, turning the user's speech into text that the LLM can understand
        # See all available models at https://docs.livekit.io/agents/models/stt/
        stt=deepgram.STT(model="nova-3"),
        # A Large Language Model (LLM) is your agent's brain, processing user input and generating a response
        # See all available models at https://docs.livekit.io/agents/models/llm/
        llm=google.LLM(
            model="gemini-2.5-flash",
        ),
        # Text-to-speech (TTS) is your agent's voice, turning the LLM's text into speech that the user can hear
        # See all available models as well as voice selections at https://docs.livekit.io/agents/models/tts/
        tts=murf.TTS(
            voice="en-IN-anusha",
            style="Conversation",
            tokenizer=tokenize.basic.SentenceTokenizer(min_sentence_len=2),
            text_pacing=True,
        ),
        # VAD and turn detection are used to determine when the user is speaking and when the agent should respond
        # See more at https://docs.livekit.io/agents/build/turns
        turn_detection=MultilingualModel(),
        vad=ctx.proc.userdata["vad"],
        # allow the LLM to generate a response while waiting for the end of turn
        # See more at https://docs.livekit.io/agents/build/audio/#preemptive-generation
        preemptive_generation=True,
    )

    # To use a realtime model instead of a voice pipeline, use the following session setup instead.
    # (Note: This is for the OpenAI Realtime API. For other providers, see https://docs.livekit.io/agents/models/realtime/))
    # 1. Install livekit-agents[openai]
    # 2. Set OPENAI_API_KEY in .env.local
    # 3. Add `from livekit.plugins import openai` to the top of this file
    # 4. Use the following session setup instead of the version above
    # session = AgentSession(
    #     llm=openai.realtime.RealtimeModel(voice="marin")
    # )

    # Metrics collection, to measure pipeline performance
    # For more information, see https://docs.livekit.io/agents/build/metrics/
    usage_collector = metrics.UsageCollector()

    @session.on("metrics_collected")
    def _on_metrics_collected(ev: MetricsCollectedEvent):
        metrics.log_metrics(ev.metrics)
        usage_collector.collect(ev.metrics)

    async def log_usage():
        summary = usage_collector.get_summary()
        logger.info(f"Usage: {summary}")

    ctx.add_shutdown_callback(log_usage)

    # # Add a virtual avatar to the session, if desired
    # # For other providers, see https://docs.livekit.io/agents/models/avatar/
    # avatar = hedra.AvatarSession(
    #   avatar_id="...",  # See https://docs.livekit.io/agents/models/avatar/plugins/hedra
    # )
    # # Start the avatar and wait for it to join
    # await avatar.start(session, room=ctx.room)

    # Start the session, which initializes the voice pipeline and warms up the models
    agent_instance = ImprovHostAgent()
    await session.start(
        agent=agent_instance,
        room=ctx.room,
        room_input_options=RoomInputOptions(
            # For telephony applications, use `BVCTelephony` for best results
            noise_cancellation=noise_cancellation.BVC(),
        ),
    )

    # Join the room and connect to the user
    await ctx.connect()

    # Extract contestant name from the first participant that joins
    @ctx.room.on("participant_connected")
    def on_participant_connected(participant):
        if participant.identity and not agent_instance.improv_state["player_name"]:
            # Use participant name if available, otherwise use identity
            contestant_name = participant.name if participant.name else participant.identity
            agent_instance.improv_state["player_name"] = contestant_name
            logger.info(f"Contestant joined: {contestant_name}")


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
