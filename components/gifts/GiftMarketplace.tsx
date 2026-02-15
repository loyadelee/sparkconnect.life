'use client';
import { motion } from 'framer-motion';
import { availableGifts } from '@/lib/giftsData';
import { Gift } from 'lucide-react';

export default function GiftMarketplace() {
    return (
        <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Gift className="text-[--color-primary]" /> Send a Gift
                </h3>
                <span className="text-sm text-gray-400">Premium: Unlimited Gifts</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {availableGifts.map((gift) => (
                    <motion.button
                        key={gift.id}
                        whileHover={{ scale: 1.05, backgroundColor: '#2d2d44' }}
                        whileTap={{ scale: 0.95 }}
                        className="flex flex-col items-center p-4 rounded-xl border border-[#2d2d44] bg-[#13131f] transition-colors"
                    >
                        <span className="text-4xl mb-2">{gift.icon}</span>
                        <span className="font-medium text-white">{gift.name}</span>
                        <span className="text-xs text-[--color-secondary] mt-1 capitalize">{gift.type}</span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
