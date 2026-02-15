'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

const options = [
    { left: 'Cats', right: 'Dogs' },
    { left: 'Morning', right: 'Night' },
    { left: 'Coffee', right: 'Tea' },
    { left: 'Beach', right: 'Mountains' },
];

export default function ThisOrThatGame() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [completed, setCompleted] = useState(false);

    const handleChoice = (choice: string) => {
        if (currentIndex < options.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setCompleted(true);
        }
    };

    if (completed) {
        return (
            <div className="text-center p-8 bg-[#1e1e2f] rounded-2xl border border-[#2d2d44]">
                <h3 className="text-2xl font-bold text-white mb-2">Game Complete! 🎉</h3>
                <p className="text-gray-400">You&apos;ve shared your preferences.</p>
                <button
                    onClick={() => { setCurrentIndex(0); setCompleted(false); }}
                    className="mt-4 text-[--color-primary] hover:underline"
                >
                    Play Again
                </button>
            </div>
        );
    }

    const currentPair = options[currentIndex];

    return (
        <div className="bg-[#1e1e2f] p-8 rounded-2xl border border-[#2d2d44] flex flex-col items-center">
            <h3 className="text-xl font-bold text-white mb-6">This or That?</h3>

            <div className="flex gap-4 w-full">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChoice(currentPair.left)}
                    className="flex-1 py-12 bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl text-xl font-bold text-blue-300 hover:text-white hover:border-blue-400 transition-all"
                >
                    {currentPair.left}
                </motion.button>

                <div className="flex items-center text-lg font-bold text-gray-500">OR</div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleChoice(currentPair.right)}
                    className="flex-1 py-12 bg-gradient-to-br from-pink-500/20 to-pink-600/10 border border-pink-500/30 rounded-2xl text-xl font-bold text-pink-300 hover:text-white hover:border-pink-400 transition-all"
                >
                    {currentPair.right}
                </motion.button>
            </div>

            <div className="mt-6 text-sm text-gray-500">
                Round {currentIndex + 1} of {options.length}
            </div>
        </div>
    );
}
