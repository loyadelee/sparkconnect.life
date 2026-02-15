'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Zap, Check } from 'lucide-react';

interface Question {
    id: string;
    category: string;
    question: string;
    options: string[];
    myAnswer: string | null; // Null if not answered by me yet, string if answered
}

export default function QnAModule({ questions }: { questions: any[] }) {
    // Mock state: managing "guest" answers to simulate the "Guess" game
    const [guesses, setGuesses] = useState<Record<string, string>>({});
    const [revealed, setRevealed] = useState<Record<string, boolean>>({});

    const handleGuess = (questionId: string, option: string) => {
        setGuesses(prev => ({ ...prev, [questionId]: option }));

        // Auto-reveal after guessing (visual simulation)
        setTimeout(() => {
            setRevealed(prev => ({ ...prev, [questionId]: true }));
        }, 500);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-white">Interactive Q&A</h3>
                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded-full text-sm font-bold flex items-center gap-1">
                    <Zap size={14} /> Match Score: 85%
                </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {questions.map((q) => {
                    const isGuessed = !!guesses[q.id];
                    const isRevealed = !!revealed[q.id];
                    const isCorrect = isRevealed && guesses[q.id] === q.myAnswer;

                    return (
                        <motion.div
                            key={q.id}
                            className="bg-[#2d2d44] p-5 rounded-2xl relative overflow-hidden"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <span className="text-xs uppercase tracking-wider text-gray-400 font-bold">{q.category}</span>
                                {isRevealed && (
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className={`px-2 py-1 rounded text-xs font-bold ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}
                                    >
                                        {isCorrect ? 'MATCH!' : 'MISSMATCH'}
                                    </motion.div>
                                )}
                            </div>

                            <p className="text-lg font-medium text-white mb-4">{q.question}</p>

                            <div className="grid grid-cols-2 gap-2">
                                {q.options.map((option: string) => {
                                    const isSelected = guesses[q.id] === option;
                                    const isAnswer = q.myAnswer === option;

                                    let buttonClass = "bg-[#1e1e2f] hover:bg-[#3d3d5c] text-gray-300";

                                    if (isSelected) {
                                        buttonClass = "bg-[#1e1e2f] ring-2 ring-blue-500 text-white";
                                    }

                                    if (isRevealed && isAnswer) {
                                        buttonClass = "bg-green-600/20 ring-2 ring-green-500 text-white";
                                    } else if (isRevealed && isSelected && !isAnswer) {
                                        buttonClass = "bg-red-600/20 ring-2 ring-red-500 text-white";
                                    }

                                    return (
                                        <button
                                            key={option}
                                            onClick={() => !isRevealed && handleGuess(q.id, option)}
                                            disabled={isRevealed}
                                            className={`p-3 rounded-xl text-sm font-medium transition-all text-left relative ${buttonClass}`}
                                        >
                                            {option}
                                            {isRevealed && isAnswer && (
                                                <Check size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-green-400" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {!isRevealed && !isGuessed && (
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center z-10 opacity-0 hover:opacity-100 transition-opacity">
                                    <div className="bg-black/80 px-4 py-2 rounded-full text-white flex items-center gap-2">
                                        <Lock size={16} /> Tap an option to guess!
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
