'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Sparkles, Mic } from 'lucide-react';

export function EcommerceWelcome() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
            {/* Animated Icon */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="mb-6"
            >
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 blur-2xl opacity-50 rounded-full" />
                    <div className="relative bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-full">
                        <ShoppingBag className="w-16 h-16 text-white" />
                    </div>
                </div>
            </motion.div>

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-5xl font-bold mb-4"
            >
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Voice Shopping Assistant
                </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-lg text-muted-foreground mb-8 max-w-md"
            >
                Shop hands-free with AI! Browse products, place orders, and track purchases using just your voice.
            </motion.p>

            {/* Features */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mb-8"
            >
                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="bg-purple-100 dark:bg-purple-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <Mic className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Voice Browse</h3>
                    <p className="text-sm text-muted-foreground">
                        Ask to see products by category, price, or color
                    </p>
                </div>

                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="bg-pink-100 dark:bg-pink-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <ShoppingBag className="w-6 h-6 text-pink-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Easy Ordering</h3>
                    <p className="text-sm text-muted-foreground">
                        Place orders naturally by speaking to the assistant
                    </p>
                </div>

                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="bg-purple-100 dark:bg-purple-900/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                        <Sparkles className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Smart Assistance</h3>
                    <p className="text-sm text-muted-foreground">
                        Get personalized recommendations and order tracking
                    </p>
                </div>
            </motion.div>

            {/* Example Queries */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-secondary/50 rounded-lg p-6 max-w-2xl"
            >
                <p className="text-sm font-medium mb-3 text-muted-foreground">Try saying:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                    <div className="bg-background rounded px-3 py-2 border border-border">
                        "Show me all hoodies"
                    </div>
                    <div className="bg-background rounded px-3 py-2 border border-border">
                        "I want a black t-shirt"
                    </div>
                    <div className="bg-background rounded px-3 py-2 border border-border">
                        "What mugs under 1000 rupees?"
                    </div>
                    <div className="bg-background rounded px-3 py-2 border border-border">
                        "What did I just buy?"
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
