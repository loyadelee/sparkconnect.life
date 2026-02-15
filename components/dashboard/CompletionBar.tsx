'use client';
import { motion } from 'framer-motion';

export default function CompletionBar({ percentage }: { percentage: number }) {
    return (
        <div className="w-full max-w-md mt-4">
            <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Profile Completion</span>
                <span className="text-[--color-accent] font-bold">{percentage}%</span>
            </div>
            <div className="h-2 bg-[#2d2d44] rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-gradient-to-r from-[--color-primary] to-[--color-accent]"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                />
            </div>
        </div>
    );
}
