'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X } from 'lucide-react';

export default function DailyRewardModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // Simulate check for daily login
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 2000); // Show after 2 seconds for demo
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                >
                    <motion.div
                        initial={{ scale: 0.8, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.8, y: 50 }}
                        className="bg-[#1e1e2f] border border-[#ff6b6b] rounded-3xl p-8 max-w-sm w-full text-center relative overflow-hidden"
                    >
                        {/* Confetti/Rays background effect mock */}
                        <div className="absolute inset-0 bg-gradient-to-b from-[--color-primary]/20 to-transparent z-0" />

                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white z-20"
                        >
                            <X size={24} />
                        </button>

                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-[#2d2d44] rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-500/20">
                                <Gift size={48} className="text-[--color-primary]" />
                            </div>

                            <h2 className="text-2xl font-bold text-white mb-2">Daily Bonus!</h2>
                            <p className="text-gray-300 mb-6">You&apos;ve earned 50xp for logging in today. Keep your streak alive!</p>

                            <div className="flex justify-center gap-2 mb-6">
                                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                                    <div key={day} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${day <= 3 ? 'bg-green-500 text-black' : 'bg-[#2d2d44] text-gray-500'}`}>
                                        {day}
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-full btn btn-primary py-3 rounded-xl font-bold shadow-lg shadow-red-500/40"
                            >
                                Claim Reward
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
