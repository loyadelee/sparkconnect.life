'use client';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, Mic, MicOff, VideoOff, PhoneOff, Shield, AlertTriangle } from 'lucide-react';

export default function VideoCallScreen() {
    const [callState, setCallState] = useState<'idle' | 'consent' | 'active' | 'ended'>('idle');
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);

    const startCall = () => setCallState('consent');
    const confirmCall = () => setCallState('active');
    const endCall = () => setCallState('ended');

    return (
        <div className="bg-[#000] rounded-3xl overflow-hidden relative min-h-[600px] flex items-center justify-center border border-[#2d2d44]">

            <AnimatePresence mode="wait">
                {/* Idle State */}
                {callState === 'idle' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="text-center"
                    >
                        <div className="w-24 h-24 bg-[#1e1e2f] rounded-full flex items-center justify-center mx-auto mb-6">
                            <Video size={40} className="text-white" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">Video Call</h2>
                        <p className="text-gray-400 mb-8">Start a secure video call with your match.</p>
                        <button onClick={startCall} className="btn btn-primary px-8">Start Call</button>
                    </motion.div>
                )}

                {/* Consent Screen */}
                {callState === 'consent' && (
                    <motion.div
                        key="consent"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className="bg-[#1e1e2f] p-8 rounded-2xl max-w-md w-full mx-4 border border-[#2d2d44]"
                    >
                        <div className="flex items-center gap-2 mb-4 text-amber-500">
                            <Shield size={24} />
                            <span className="font-bold uppercase tracking-wider text-sm">Safety Check</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">Before you join...</h3>
                        <ul className="space-y-3 mb-6 text-gray-300 text-sm">
                            <li className="flex gap-2">
                                <AlertTriangle size={16} className="text-amber-500 shrink-0" /> Calls may be recorded for safety.
                            </li>
                            <li className="flex gap-2">
                                <AlertTriangle size={16} className="text-amber-500 shrink-0" /> Inappropriate behavior will result in a ban.
                            </li>
                            <li className="flex gap-2">
                                <AlertTriangle size={16} className="text-amber-500 shrink-0" /> Do not share financial information.
                            </li>
                        </ul>
                        <div className="flex gap-4">
                            <button onClick={() => setCallState('idle')} className="flex-1 py-3 rounded-xl bg-[#2d2d44] text-white hover:bg-[#3d3d5c]">Cancel</button>
                            <button onClick={confirmCall} className="flex-1 py-3 rounded-xl bg-green-600 text-white hover:bg-green-700 font-bold">I Consent</button>
                        </div>
                    </motion.div>
                )}

                {/* Active Call */}
                {callState === 'active' && (
                    <motion.div
                        key="active"
                        className="absolute inset-0 w-full h-full"
                    >
                        {/* Remote User (Main View) */}
                        <div className="absolute inset-0">
                            <Image
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1200&fit=crop"
                                alt="Remote User"
                                fill
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
                        </div>

                        {/* Local Video (PiP) */}
                        <div className="absolute top-4 right-4 w-32 h-48 bg-black rounded-xl border border-white/20 shadow-xl overflow-hidden">
                            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                                <span className="text-white/30 text-xs">You</span>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 bg-black/50 backdrop-blur-md px-8 py-4 rounded-full">
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className={`p-4 rounded-full ${isMuted ? 'bg-white text-black' : 'bg-[#2d2d44]/80 text-white'}`}
                            >
                                {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
                            </button>

                            <button
                                onClick={endCall}
                                className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/30"
                            >
                                <PhoneOff size={32} />
                            </button>

                            <button
                                onClick={() => setIsVideoOff(!isVideoOff)}
                                className={`p-4 rounded-full ${isVideoOff ? 'bg-white text-black' : 'bg-[#2d2d44]/80 text-white'}`}
                            >
                                {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {callState === 'ended' && (
                <div className="text-center text-white">
                    <h2 className="text-2xl font-bold mb-4">Call Ended</h2>
                    <button onClick={() => setCallState('idle')} className="text-[--color-primary]">Back</button>
                </div>
            )}
        </div>
    );
}
