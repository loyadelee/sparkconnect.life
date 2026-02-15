'use client';
import { useState } from 'react';
import { Shield, Lock, Eye, EyeOff, Bell, UserCheck, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
    const [ghostMode, setGhostMode] = useState(false);
    const [onlineStatus, setOnlineStatus] = useState(true);
    const [twoFactor, setTwoFactor] = useState(true);

    return (
        <div className="animate-fade-in max-w-3xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold text-white mb-6">Settings & Privacy</h1>

            {/* Verification Center */}
            <section className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44]">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <UserCheck className="text-blue-500" /> Verification Center
                </h2>
                <div className="flex items-center gap-4 bg-[#13131f] p-4 rounded-xl border border-blue-500/30">
                    <div className="bg-blue-500/20 p-3 rounded-full text-blue-500">
                        <Shield size={24} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            Identity Verified <CheckCircle size={16} className="text-blue-500" />
                        </h3>
                        <p className="text-sm text-gray-400">Your government ID has been verified.</p>
                    </div>
                    <button className="text-gray-500 cursor-not-allowed text-sm">Verified</button>
                </div>

                <div className="flex items-center gap-4 bg-[#13131f] p-4 rounded-xl border border-[#2d2d44] mt-4">
                    <div className="bg-gray-700/20 p-3 rounded-full text-gray-500">
                        <UserCheck size={24} />
                    </div>
                    <div className="flex-1">
                        <h3 className="font-bold text-white">Video Verification</h3>
                        <p className="text-sm text-gray-400">Record a short video to get the Gold Badge.</p>
                    </div>
                    <button className="px-4 py-2 bg-[--color-accent] text-black font-bold rounded-lg hover:brightness-110">
                        Verify Now
                    </button>
                </div>
            </section>

            {/* Privacy Settings */}
            <section className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44]">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Lock className="text-[--color-primary]" /> Privacy
                </h2>

                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-white font-medium flex items-center gap-2">
                                <EyeOff size={18} /> Ghost Mode
                            </p>
                            <p className="text-sm text-gray-400">View profiles without notifying them.</p>
                        </div>
                        <button
                            onClick={() => setGhostMode(!ghostMode)}
                            className={`w-12 h-6 rounded-full transition-colors relative ${ghostMode ? 'bg-[--color-primary]' : 'bg-gray-700'}`}
                        >
                            <motion.div
                                layout
                                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm ${ghostMode ? 'left-7' : 'left-1'}`}
                            />
                        </button>
                    </div>

                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-white font-medium flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full ${onlineStatus ? 'bg-green-500' : 'bg-gray-500'}`} />
                                Show Online Status
                            </p>
                            <p className="text-sm text-gray-400">Let matches see when you&apos;re active.</p>
                        </div>
                        <button
                            onClick={() => setOnlineStatus(!onlineStatus)}
                            className={`w-12 h-6 rounded-full transition-colors relative ${onlineStatus ? 'bg-green-500' : 'bg-gray-700'}`}
                        >
                            <motion.div
                                layout
                                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm ${onlineStatus ? 'left-7' : 'left-1'}`}
                            />
                        </button>
                    </div>
                </div>
            </section>

            {/* Security */}
            <section className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44]">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Shield className="text-green-500" /> Security
                </h2>

                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-white font-medium">Two-Factor Authentication (2FA)</p>
                        <p className="text-sm text-gray-400">Protect your account with an extra layer of security.</p>
                    </div>
                    <button
                        onClick={() => setTwoFactor(!twoFactor)}
                        className={`w-12 h-6 rounded-full transition-colors relative ${twoFactor ? 'bg-green-500' : 'bg-gray-700'}`}
                    >
                        <motion.div
                            layout
                            className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm ${twoFactor ? 'left-7' : 'left-1'}`}
                        />
                    </button>
                </div>
            </section>
        </div>
    );
}
