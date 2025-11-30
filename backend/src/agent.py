import logging
import sys
from pathlib import Path
from typing import Annotated

from pydantic import Field

# Add src directory to path for imports
sys.path.insert(0, str(Path(__file__).parent))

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
    function_tool,
    RunContext,
)
from livekit.plugins import murf, silero, google, deepgram, noise_cancellation
import catalog
from livekit.plugins.turn_detector.multilingual import MultilingualModel

logger = logging.getLogger("agent")

load_dotenv(".env.local")


class Assistant(Agent):
    def __init__(self) -> None:
        super().__init__(
            instructions="""You are a friendly voice shopping assistant for an e-commerce store. The user is interacting with you via voice.
            
            Your role is to help users:
            - Discover products in our catalog (mugs, t-shirts, hoodies)
            - Find products that match their preferences (color, price range, category)
            - Place orders for products they want to buy
            - Review their recent orders
            
            Guidelines:
            - Be enthusiastic and helpful when describing products
            - Ask clarifying questions when needed (e.g., size for clothing, color preferences)
            - Always confirm order details before placing an order (product name, quantity, size if applicable)
            - Keep responses concise and conversational - no emojis, asterisks, or complex formatting
            - Provide prices in Indian Rupees (INR)
            - When users ask about products, use the browse_catalog tool to search our inventory
            - When users want to buy something, use the place_order tool after confirming details
            - If users ask what they bought, use the get_last_order tool""",
        )

    @function_tool
    async def browse_catalog(
        self,
        context: RunContext,
        category: Annotated[
            str | None,
            Field(
                default=None,
                description="Product category to filter by (e.g., 'mug', 't-shirt', 'hoodie')",
            ),
        ] = None,
        max_price: Annotated[
            int | None,
            Field(default=None, description="Maximum price in INR"),
        ] = None,
        min_price: Annotated[
            int | None,
            Field(default=None, description="Minimum price in INR"),
        ] = None,
        color: Annotated[
            str | None,
            Field(
                default=None,
                description="Color to filter by (e.g., 'black', 'white', 'blue')",
            ),
        ] = None,
    ):
        """Browse the product catalog with optional filters.

        Use this tool when the user wants to:
        - See all available products
        - Find products in a specific category (mug, t-shirt, hoodie)
        - Find products within a price range
        - Find products of a specific color

        Returns:
            A formatted list of products with their details
        """
        logger.info(
            f"Browsing catalog with filters: category={category}, max_price={max_price}, min_price={min_price}, color={color}"
        )

        filters = {}
        if category:
            filters["category"] = category
        if max_price is not None:
            filters["max_price"] = max_price
        if min_price is not None:
            filters["min_price"] = min_price
        if color:
            filters["color"] = color

        products = catalog.list_products(filters if filters else None)

        if not products:
            return (
                "No products found matching your criteria. Try adjusting your filters."
            )

        # Format products for voice response
        result = (
            f"I found {len(products)} product{'s' if len(products) != 1 else ''}:\n\n"
        )
        for i, product in enumerate(products[:10], 1):  # Limit to 10 for voice
            result += (
                f"{i}. {product['name']} - {product['price']} {product['currency']}"
            )
            if "color" in product:
                result += f", {product['color']}"
            result += "\n"

        if len(products) > 10:
            result += f"\n...and {len(products) - 10} more products."

        return result

    @function_tool
    async def place_order(
        self,
        context: RunContext,
        product_ids: Annotated[
            list[str],
            Field(
                description="List of product IDs to order (e.g., ['mug-001', 'tshirt-002'])"
            ),
        ],
        quantities: Annotated[
            list[int] | None,
            Field(
                default=None,
                description="List of quantities for each product (defaults to 1 for each)",
            ),
        ] = None,
        sizes: Annotated[
            list[str | None] | None,
            Field(
                default=None,
                description="List of sizes for clothing items (e.g., ['M', 'L']). Use null for items that don't need sizes.",
            ),
        ] = None,
    ):
        """Place an order for one or more products.

        IMPORTANT: Always confirm the product details with the user before placing an order.
        Ask for size if the product is clothing (t-shirt or hoodie) and size wasn't specified.

        Returns:
            Order confirmation with order ID and total price
        """
        logger.info(
            f"Placing order: product_ids={product_ids}, quantities={quantities}, sizes={sizes}"
        )

        try:
            # Default quantities to 1 if not provided
            if quantities is None:
                quantities = [1] * len(product_ids)

            if len(product_ids) != len(quantities):
                return "Error: The number of products and quantities must match."

            # Build line items
            line_items = []
            for i, product_id in enumerate(product_ids):
                item = {
                    "product_id": product_id,
                    "quantity": quantities[i],
                }
                # Add size if provided
                if sizes and i < len(sizes) and sizes[i]:
                    item["size"] = sizes[i]
                line_items.append(item)

            # Create the order
            order = catalog.create_order(line_items)

            # Format confirmation
            result = f"Order placed successfully! Order ID: {order['id']}\n\n"
            result += "Items:\n"
            for item in order["items"]:
                result += f"- {item['product_name']} x {item['quantity']}"
                if "size" in item:
                    result += f" (Size: {item['size']})"
                result += f" = {item['subtotal']} {item['currency']}\n"

            result += f"\nTotal: {order['total']} {order['currency']}"

            return result

        except ValueError as e:
            logger.error(f"Error placing order: {e}")
            return f"Sorry, I couldn't place the order: {str(e)}"

    @function_tool
    async def get_last_order(self, context: RunContext):
        """Get details of the most recent order.

        Use this tool when the user asks:
        - "What did I just buy?"
        - "Show me my last order"
        - "What was my recent purchase?"

        Returns:
            Details of the most recent order, or a message if no orders exist
        """
        logger.info("Retrieving last order")

        order = catalog.get_last_order()

        if not order:
            return "You haven't placed any orders yet. Would you like to browse our catalog?"

        # Format order details
        result = f"Your last order (ID: {order['id']}):\n\n"
        result += "Items:\n"
        for item in order["items"]:
            result += f"- {item['product_name']} x {item['quantity']}"
            if "size" in item:
                result += f" (Size: {item['size']})"
            result += f" = {item['subtotal']} {item['currency']}\n"

        result += f"\nTotal: {order['total']} {order['currency']}\n"
        result += f"Ordered on: {order['created_at']}"

        return result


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
            voice="en-US-matthew",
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
    await session.start(
        agent=Assistant(),
        room=ctx.room,
        room_input_options=RoomInputOptions(
            # For telephony applications, use `BVCTelephony` for best results
            noise_cancellation=noise_cancellation.BVC(),
        ),
    )

    # Join the room and connect to the user
    await ctx.connect()


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
