'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mic, Sparkles, Trophy } from 'lucide-react';
import { Button } from '@/components/livekit/button';

// Floating particle component
function FloatingParticle({ delay, duration, x, y }: { delay: number; duration: number; x: string; y: string }) {
  return (
    <div
      className="absolute w-1 h-1 bg-yellow-400/40 rounded-full"
      style={{
        left: x,
        top: y,
        animation: `float-particle ${duration}s ease-in-out ${delay}s infinite`,
        boxShadow: '0 0 10px rgba(250, 204, 21, 0.5)'
      }}
    />
  );
}

// Floating emoji icons for improv theme
function FloatingIcon({ icon, delay, duration, x, y }: { icon: string; delay: number; duration: number; x: string; y: string }) {
  return (
    <div
      className="absolute text-4xl opacity-20"
      style={{
        left: x,
        top: y,
        animation: `float-product ${duration}s ease-in-out ${delay}s infinite`,
        filter: 'blur(1px)'
      }}
    >
      {icon}
    </div>
  );
}

interface WelcomeViewProps {
  startButtonText: string;
  onStartCall: (contestantName?: string) => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  const [mounted, setMounted] = useState(false);
  const [contestantName, setContestantName] = useState('');

  const handleStartClick = () => {
    if (contestantName.trim()) {
      onStartCall(contestantName.trim());
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div ref={ref} className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700">
      {/* Animated background layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Animated radial gradients */}
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(250, 204, 21, 0.4) 0%, rgba(250, 204, 21, 0.1) 50%, transparent 100%)',
            animation: 'pulse-glow 4s ease-in-out infinite'
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(249, 115, 22, 0.4) 0%, rgba(249, 115, 22, 0.1) 50%, transparent 100%)',
            animation: 'pulse-glow 5s ease-in-out infinite 1s'
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.3) 0%, transparent 70%)',
            animation: 'rotate-glow 20s linear infinite'
          }}
        />

        {/* Floating particles */}
        {mounted && (
          <>
            <FloatingParticle delay={0} duration={8} x="10%" y="20%" />
            <FloatingParticle delay={1} duration={10} x="85%" y="30%" />
            <FloatingParticle delay={2} duration={9} x="25%" y="70%" />
            <FloatingParticle delay={0.5} duration={11} x="75%" y="60%" />
            <FloatingParticle delay={1.5} duration={7} x="50%" y="15%" />
            <FloatingParticle delay={2.5} duration={9} x="90%" y="80%" />
            <FloatingParticle delay={3} duration={10} x="15%" y="85%" />
            <FloatingParticle delay={0.8} duration={8} x="60%" y="90%" />

            {/* Floating Improv Icons */}
            <FloatingIcon icon="🎭" delay={0} duration={15} x="15%" y="10%" />
            <FloatingIcon icon="🎤" delay={2} duration={18} x="80%" y="20%" />
            <FloatingIcon icon="🎬" delay={4} duration={20} x="25%" y="80%" />
            <FloatingIcon icon="🎪" delay={6} duration={16} x="70%" y="70%" />
            <FloatingIcon icon="🎭" delay={8} duration={19} x="10%" y="50%" />
            <FloatingIcon icon="🎤" delay={10} duration={17} x="85%" y="85%" />
          </>
        )}
      </div>

      {/* Main content */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-12 min-h-screen">
        <div className="relative max-w-4xl mx-auto">
          {/* Animated Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="mb-6"
          >
            <div className="relative mx-auto w-24 h-24">
              {/* Glow layers */}
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-60"
                style={{
                  background: 'radial-gradient(circle, rgba(250, 204, 21, 0.8) 0%, rgba(249, 115, 22, 0.8) 100%)',
                  animation: 'pulse-glow 2s ease-in-out infinite'
                }}
              />
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{
                  background: 'radial-gradient(circle, rgba(249, 115, 22, 0.9) 0%, rgba(250, 204, 21, 0.9) 100%)',
                  animation: 'pulse-glow 2s ease-in-out infinite 0.5s'
                }}
              />
              <div
                className="relative bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-full"
                style={{
                  boxShadow: '0 0 40px rgba(250, 204, 21, 0.6), 0 0 80px rgba(249, 115, 22, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.2)',
                  animation: 'float 3s ease-in-out infinite'
                }}
              >
                <Mic className="w-12 h-12 text-white" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.5))' }} />
              </div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-3"
            style={{
              textShadow: '0 0 30px rgba(250, 204, 21, 0.5), 0 0 60px rgba(249, 115, 22, 0.3)'
            }}
          >
            <span
              className="bg-gradient-to-r from-yellow-300 via-pink-300 to-orange-300 bg-clip-text text-transparent"
              style={{
                animation: 'shimmer-text 3s ease-in-out infinite'
              }}
            >
              Improv Battle
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-base md:text-lg text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Test your improv skills with an AI game show host
          </motion.p>

          {/* Rules section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-8 rounded-2xl bg-white/10 p-6 backdrop-blur-sm border border-white/20"
          >
            <div className="mb-4 flex items-center justify-center gap-2 text-yellow-300">
              <Sparkles className="h-5 w-5" />
              <h2 className="text-lg font-semibold">How It Works</h2>
              <Sparkles className="h-5 w-5" />
            </div>
            <ul className="space-y-2 text-left text-white/80 max-w-md mx-auto">
              <li className="flex items-start gap-2">
                <Trophy className="mt-1 h-4 w-4 flex-shrink-0 text-yellow-400" />
                <span>The host gives you an improv scenario</span>
              </li>
              <li className="flex items-start gap-2">
                <Trophy className="mt-1 h-4 w-4 flex-shrink-0 text-yellow-400" />
                <span>You act it out using your voice</span>
              </li>
              <li className="flex items-start gap-2">
                <Trophy className="mt-1 h-4 w-4 flex-shrink-0 text-yellow-400" />
                <span>The host reacts with honest feedback</span>
              </li>
              <li className="flex items-start gap-2">
                <Trophy className="mt-1 h-4 w-4 flex-shrink-0 text-yellow-400" />
                <span>Complete 3 rounds and get a final summary</span>
              </li>
            </ul>
          </motion.div>

          {/* Name Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-6 w-full max-w-md mx-auto"
          >
            <label
              htmlFor="contestant-name"
              className="block text-sm font-medium text-white/90 mb-2 text-left"
            >
              Contestant Name
            </label>
            <input
              id="contestant-name"
              type="text"
              value={contestantName}
              onChange={(e) => setContestantName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && contestantName.trim()) {
                  handleStartClick();
                }
              }}
              placeholder="Enter your name"
              className="w-full rounded-xl border-2 border-white/20 bg-white/10 px-6 py-3 text-white placeholder-white/50 backdrop-blur-sm transition-all focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
              suppressHydrationWarning
              required
            />
          </motion.div>

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartClick}
              disabled={!contestantName.trim()}
              className="w-72 font-bold text-lg py-6 rounded-xl relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #fbbf24 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 3s ease-in-out infinite',
                boxShadow: '0 0 40px rgba(251, 191, 36, 0.6), 0 0 80px rgba(249, 115, 22, 0.4), 0 10px 30px rgba(0, 0, 0, 0.3)',
                border: '2px solid rgba(249, 115, 22, 0.5)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 60px rgba(251, 191, 36, 0.8), 0 0 120px rgba(249, 115, 22, 0.6), 0 10px 40px rgba(0, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 40px rgba(251, 191, 36, 0.6), 0 0 80px rgba(249, 115, 22, 0.4), 0 10px 30px rgba(0, 0, 0, 0.3)';
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <Mic className="w-5 h-5" />
                <span style={{ letterSpacing: '0.05em' }}>
                  {startButtonText.toUpperCase()}
                </span>
                <Sparkles className="w-5 h-5" />
              </span>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Button>

            {/* Feature badges */}
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-950/30 border border-yellow-500/30">
                <span className="text-base">🎭</span>
                <span className="text-yellow-200 text-xs font-medium">Improv Game</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-950/30 border border-orange-500/30">
                <span className="text-base">🎤</span>
                <span className="text-orange-200 text-xs font-medium">Voice-Powered</span>
              </div>
            </div>

            {/* Warning note */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-4 text-sm text-white/60"
            >
              Get ready for varied feedback - the host keeps it real!
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center z-20">
        <div className="px-6 py-3 rounded-full bg-black/40 backdrop-blur-md border border-yellow-500/20">
          <p className="text-yellow-200/60 text-xs md:text-sm">
            Powered by <span className="text-yellow-300 font-semibold">LiveKit Agents</span> & <span className="text-orange-300 font-semibold">Murf Falcon TTS</span> •{' '}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://docs.livekit.io/agents/start/voice-ai/"
              className="text-yellow-400 hover:text-yellow-300 transition-colors underline"
            >
              Learn more
            </a>
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-product {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.15;
          }
          25% {
            opacity: 0.25;
          }
          50% {
            transform: translate(30px, -50px) rotate(10deg);
            opacity: 0.2;
          }
          75% {
            opacity: 0.15;
          }
        }

        @keyframes float-particle {
          0%, 100% {
            transform: translate(0, 0);
            opacity: 0;
          }
          10%, 90% {
            opacity: 1;
          }
          50% {
            transform: translate(var(--tx, 20px), var(--ty, -100px));
          }
        }

        @keyframes shimmer {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }

        @keyframes rotate-glow {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes shimmer-text {
          0%, 100% {
            filter: brightness(1) drop-shadow(0 0 20px rgba(250, 204, 21, 0.5));
          }
          50% {
            filter: brightness(1.2) drop-shadow(0 0 30px rgba(249, 115, 22, 0.8));
          }
        }
      `}</style>
    </div>
  );
};
