'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, Mic, Package } from 'lucide-react';
import { Button } from '@/components/livekit/button';

// Floating particle component
function FloatingParticle({ delay, duration, x, y }: { delay: number; duration: number; x: string; y: string }) {
  return (
    <div
      className="absolute w-1 h-1 bg-purple-400/40 rounded-full"
      style={{
        left: x,
        top: y,
        animation: `float-particle ${duration}s ease-in-out ${delay}s infinite`,
        boxShadow: '0 0 10px rgba(168, 85, 247, 0.5)'
      }}
    />
  );
}

// Floating product icons
function FloatingProductIcon({ icon, delay, duration, x, y }: { icon: string; delay: number; duration: number; x: string; y: string }) {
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
  onStartCall: () => void;
}

export const WelcomeView = ({
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div ref={ref} className="relative min-h-screen overflow-hidden bg-background">
      {/* Animated background layers with enhanced glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Animated radial gradients with glow */}
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(147, 51, 234, 0.1) 50%, transparent 100%)',
            animation: 'pulse-glow 4s ease-in-out infinite'
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, rgba(236, 72, 153, 0.1) 50%, transparent 100%)',
            animation: 'pulse-glow 5s ease-in-out infinite 1s'
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-3xl opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)',
            animation: 'rotate-glow 20s linear infinite'
          }}
        />

        {/* Floating particles with glow */}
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

            {/* Floating Product Icons */}
            <FloatingProductIcon icon="☕" delay={0} duration={15} x="15%" y="10%" />
            <FloatingProductIcon icon="👕" delay={2} duration={18} x="80%" y="20%" />
            <FloatingProductIcon icon="🧥" delay={4} duration={20} x="25%" y="80%" />
            <FloatingProductIcon icon="☕" delay={6} duration={16} x="70%" y="70%" />
            <FloatingProductIcon icon="👕" delay={8} duration={19} x="10%" y="50%" />
            <FloatingProductIcon icon="🧥" delay={10} duration={17} x="85%" y="85%" />
          </>
        )}
      </div>

      {/* Main content */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-12 min-h-screen">
        {/* Animated gradient border container */}
        <div
          className="absolute inset-0 m-auto max-w-5xl max-h-[90vh] rounded-3xl opacity-30 pointer-events-none"
          style={{
            background: 'linear-gradient(45deg, #9333ea, #ec4899, #9333ea, #ec4899)',
            backgroundSize: '400% 400%',
            animation: 'gradient-border 8s ease infinite',
            padding: '2px',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude'
          }}
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Animated Icon with enhanced glow */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="mb-6"
          >
            <div className="relative mx-auto w-24 h-24">
              {/* Multiple glow layers */}
              <div
                className="absolute inset-0 rounded-full blur-3xl opacity-60"
                style={{
                  background: 'radial-gradient(circle, rgba(147, 51, 234, 0.8) 0%, rgba(236, 72, 153, 0.8) 100%)',
                  animation: 'pulse-glow 2s ease-in-out infinite'
                }}
              />
              <div
                className="absolute inset-0 rounded-full blur-2xl opacity-40"
                style={{
                  background: 'radial-gradient(circle, rgba(236, 72, 153, 0.9) 0%, rgba(147, 51, 234, 0.9) 100%)',
                  animation: 'pulse-glow 2s ease-in-out infinite 0.5s'
                }}
              />
              <div
                className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-full"
                style={{
                  boxShadow: '0 0 40px rgba(147, 51, 234, 0.6), 0 0 80px rgba(236, 72, 153, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.2)',
                  animation: 'float 3s ease-in-out infinite'
                }}
              >
                <ShoppingBag className="w-12 h-12 text-white" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.5))' }} />
              </div>
            </div>
          </motion.div>

          {/* Title with glow effect */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-3"
            style={{
              textShadow: '0 0 30px rgba(147, 51, 234, 0.5), 0 0 60px rgba(236, 72, 153, 0.3)'
            }}
          >
            <span
              className="bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent"
              style={{
                animation: 'shimmer-text 3s ease-in-out infinite'
              }}
            >
              Voice Shopping
            </span>
            <br />
            <span
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 bg-clip-text text-transparent"
              style={{
                animation: 'shimmer-text 3s ease-in-out infinite 0.5s'
              }}
            >
              Assistant
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Shop hands-free with AI! Browse products, place orders, and track purchases using just your voice.
          </motion.p>

          {/* Features with glow and glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl mb-6"
            style={{ perspective: '1000px' }}
          >
            <div
              className="bg-card/40 backdrop-blur-md border border-border/50 rounded-lg p-4 transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{
                boxShadow: '0 0 0 rgba(147, 51, 234, 0)',
                transition: 'all 0.3s ease',
                transformStyle: 'preserve-3d'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(147, 51, 234, 0.5), 0 0 60px rgba(147, 51, 234, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.5)';
                e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 rgba(147, 51, 234, 0)';
                e.currentTarget.style.borderColor = '';
                e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
              }}
            >
              <div className="bg-purple-100 dark:bg-purple-900/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Mic className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-sm mb-1">Voice Browse</h3>
              <p className="text-xs text-muted-foreground">
                Ask to see products by category, price, or color
              </p>
            </div>

            <div
              className="bg-card/40 backdrop-blur-md border border-border/50 rounded-lg p-4 transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{
                boxShadow: '0 0 0 rgba(236, 72, 153, 0)',
                transition: 'all 0.3s ease',
                transformStyle: 'preserve-3d'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(236, 72, 153, 0.5), 0 0 60px rgba(236, 72, 153, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(236, 72, 153, 0.5)';
                e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 rgba(236, 72, 153, 0)';
                e.currentTarget.style.borderColor = '';
                e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
              }}
            >
              <div className="bg-pink-100 dark:bg-pink-900/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <ShoppingBag className="w-5 h-5 text-pink-600" />
              </div>
              <h3 className="font-semibold text-sm mb-1">Easy Ordering</h3>
              <p className="text-xs text-muted-foreground">
                Place orders naturally by speaking to the assistant
              </p>
            </div>

            <div
              className="bg-card/40 backdrop-blur-md border border-border/50 rounded-lg p-4 transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{
                boxShadow: '0 0 0 rgba(168, 85, 247, 0)',
                transition: 'all 0.3s ease',
                transformStyle: 'preserve-3d'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 30px rgba(168, 85, 247, 0.5), 0 0 60px rgba(168, 85, 247, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.5)';
                e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 0 rgba(168, 85, 247, 0)';
                e.currentTarget.style.borderColor = '';
                e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
              }}
            >
              <div className="bg-purple-100 dark:bg-purple-900/20 w-10 h-10 rounded-lg flex items-center justify-center mb-3 mx-auto">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold text-sm mb-1">Smart Assistance</h3>
              <p className="text-xs text-muted-foreground">
                Get personalized recommendations and order tracking
              </p>
            </div>
          </motion.div>

          {/* Example Queries with glassmorphism */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-secondary/30 backdrop-blur-md rounded-lg p-4 max-w-2xl mx-auto mb-8 border border-border/30"
          >
            <p className="text-xs font-medium mb-3 text-muted-foreground flex items-center justify-center gap-2">
              <Package className="w-3 h-3" />
              Try saying:
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-background rounded px-3 py-2 border border-border hover:border-purple-500 transition-colors">
                "Show me all hoodies"
              </div>
              <div className="bg-background rounded px-3 py-2 border border-border hover:border-purple-500 transition-colors">
                "I want a black t-shirt"
              </div>
              <div className="bg-background rounded px-3 py-2 border border-border hover:border-purple-500 transition-colors">
                "Mugs under 1000 rupees?"
              </div>
              <div className="bg-background rounded px-3 py-2 border border-border hover:border-purple-500 transition-colors">
                "What did I buy?"
              </div>
            </div>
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
              onClick={onStartCall}
              className="w-72 font-bold text-lg py-6 rounded-xl relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #9333ea 100%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 3s ease-in-out infinite',
                boxShadow: '0 0 40px rgba(147, 51, 234, 0.6), 0 0 80px rgba(236, 72, 153, 0.4), 0 10px 30px rgba(0, 0, 0, 0.3)',
                border: '2px solid rgba(236, 72, 153, 0.5)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 60px rgba(147, 51, 234, 0.8), 0 0 120px rgba(236, 72, 153, 0.6), 0 10px 40px rgba(0, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 0 40px rgba(147, 51, 234, 0.6), 0 0 80px rgba(236, 72, 153, 0.4), 0 10px 30px rgba(0, 0, 0, 0.3)';
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                <span style={{ letterSpacing: '0.05em' }}>
                  START SHOPPING
                </span>
                <Sparkles className="w-5 h-5" />
              </span>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </Button>

            {/* Feature badges */}
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/30 border border-purple-500/30">
                <span className="text-base">🎙️</span>
                <span className="text-purple-200 text-xs font-medium">Voice-Powered</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-950/30 border border-pink-500/30">
                <span className="text-base">🛍️</span>
                <span className="text-pink-200 text-xs font-medium">AI Shopping</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center z-20">
        <div className="px-6 py-3 rounded-full bg-black/40 backdrop-blur-md border border-purple-500/20">
          <p className="text-purple-200/60 text-xs md:text-sm">
            Powered by <span className="text-purple-300 font-semibold">LiveKit Agents</span> & <span className="text-pink-300 font-semibold">Murf Falcon TTS</span> •{' '}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://docs.livekit.io/agents/start/voice-ai/"
              className="text-purple-400 hover:text-purple-300 transition-colors underline"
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
            filter: brightness(1) drop-shadow(0 0 20px rgba(147, 51, 234, 0.5));
          }
          50% {
            filter: brightness(1.2) drop-shadow(0 0 30px rgba(236, 72, 153, 0.8));
          }
        }

        @keyframes gradient-border {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
};
