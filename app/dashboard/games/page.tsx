import ThisOrThatGame from '@/components/games/ThisOrThatGame';
import { Gamepad2, Brain, Flame } from 'lucide-react';

export default function GamesPage() {
    return (
        <div className="animate-fade-in space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <Gamepad2 className="text-[--color-accent]" /> Arcade
                </h1>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#2d2d44] rounded-full">
                    <Flame className="text-orange-500" size={18} />
                    <span className="text-white font-bold">Streak: 3 Days</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ThisOrThatGame />

                <div className="bg-[#1e1e2f] p-8 rounded-2xl border border-[#2d2d44] flex flex-col items-center justify-center text-center opacity-70">
                    <Brain size={48} className="text-[--color-secondary] mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Two Truths & A Lie</h3>
                    <p className="text-gray-400 mb-4">Challenge your matches to guess the lie!</p>
                    <button className="btn btn-outline" disabled>Coming Soon</button>
                </div>
            </div>
        </div>
    );
}
