'use client';

import { motion } from 'framer-motion';
import { Mic, Sparkles, Trophy } from 'lucide-react';
import { useState } from 'react';

interface ImprovWelcomeProps {
    onStart: (name: string) => void;
}

export function ImprovWelcome({ onStart }: ImprovWelcomeProps) {
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onStart(name.trim());
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-900 via-pink-800 to-orange-700 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl"
            >
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-400/20 to-pink-500/20 p-8 shadow-2xl backdrop-blur-xl border border-white/20">
                    {/* Animated background elements */}
                    <div className="absolute inset-0 overflow-hidden">
                        <motion.div
                            animate={{
                                rotate: 360,
                                scale: [1, 1.2, 1],
                            }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                            className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-yellow-400/30 blur-3xl"
                        />
                        <motion.div
                            animate={{
                                rotate: -360,
                                scale: [1, 1.3, 1],
                            }}
                            transition={{
                                duration: 15,
                                repeat: Infinity,
                                ease: 'linear',
                            }}
                            className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-pink-500/30 blur-3xl"
                        />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 text-center">
                        {/* Icon */}
                        <motion.div
                            animate={{
                                y: [0, -10, 0],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="mb-6 flex justify-center"
                        >
                            <div className="rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-6 shadow-lg">
                                <Mic className="h-12 w-12 text-white" />
                            </div>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="mb-4 text-5xl font-bold text-white"
                        >
                            <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-orange-300 bg-clip-text text-transparent">
                                Improv Battle
                            </span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mb-8 text-xl text-white/90"
                        >
                            Test your improv skills with an AI game show host
                        </motion.p>

                        {/* Rules */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="mb-8 rounded-2xl bg-white/10 p-6 backdrop-blur-sm"
                        >
                            <div className="mb-4 flex items-center justify-center gap-2 text-yellow-300">
                                <Sparkles className="h-5 w-5" />
                                <h2 className="text-lg font-semibold">How It Works</h2>
                                <Sparkles className="h-5 w-5" />
                            </div>
                            <ul className="space-y-2 text-left text-white/80">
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

                        {/* Form */}
                        <motion.form
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            <div>
                                <label
                                    htmlFor="contestant-name"
                                    className="mb-2 block text-sm font-medium text-white/90"
                                >
                                    Contestant Name
                                </label>
                                <input
                                    id="contestant-name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border-2 border-white/20 bg-white/10 px-6 py-3 text-white placeholder-white/50 backdrop-blur-sm transition-all focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
                                    required
                                />
                            </div>

                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!name.trim()}
                            >
                                Start Improv Battle
                            </motion.button>
                        </motion.form>

                        {/* Footer note */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="mt-6 text-sm text-white/60"
                        >
                            Get ready for varied feedback - the host keeps it real!
                        </motion.p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
