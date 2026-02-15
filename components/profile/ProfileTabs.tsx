'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Heart, Star, HelpCircle, Image as ImageIcon, Activity } from 'lucide-react';
import QnAModule from './QnAModule';
import { questionBank } from '@/lib/mockData';

const tabs = [
    { id: 'about', label: 'About', icon: User, color: 'text-blue-400' },
    { id: 'interests', label: 'Interests', icon: Heart, color: 'text-pink-400' },
    { id: 'facts', label: 'Fun Facts', icon: Star, color: 'text-yellow-400' },
    { id: 'qa', label: 'Q&A', icon: HelpCircle, color: 'text-green-400' },
    { id: 'media', label: 'Media', icon: ImageIcon, color: 'text-purple-400' },
    { id: 'compatibility', label: 'Compatibility', icon: Activity, color: 'text-red-400' },
];

export default function ProfileTabs({ user }: { user: any }) {
    const [activeTab, setActiveTab] = useState('about');

    return (
        <div className="bg-[#1e1e2f] rounded-2xl border border-[#2d2d44] overflow-hidden min-h-[500px]">
            {/* Scrollable Tabs Header */}
            <div className="flex overflow-x-auto border-b border-[#2d2d44] scrollbar-hide">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;

                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-4 font-medium transition-all relative whitespace-nowrap ${isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                                }`}
                        >
                            <Icon size={18} className={isActive ? tab.color : ''} />
                            {tab.label}
                            {isActive && (
                                <motion.div
                                    layoutId="activeTabIndicator"
                                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[--color-primary] to-[--color-secondary]"
                                />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Content Area */}
            <div className="p-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {activeTab === 'about' && (
                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold text-white mb-4">About Me</h3>
                                <p className="text-gray-300 leading-relaxed text-lg">{user.bio}</p>
                                <div className="mt-6 grid grid-cols-2 gap-4">
                                    <div className="bg-[#13131f] p-4 rounded-xl">
                                        <p className="text-gray-400 text-sm">Relationship Goal</p>
                                        <p className="text-white font-medium">{user.relationshipGoal}</p>
                                    </div>
                                    <div className="bg-[#13131f] p-4 rounded-xl">
                                        <p className="text-gray-400 text-sm">Location</p>
                                        <p className="text-white font-medium">{user.location.city}, {user.location.country}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'interests' && (
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-6">Interests & Hobbies</h3>
                                <div className="flex flex-wrap gap-3">
                                    {user.interests.map((interest: string) => (
                                        <span
                                            key={interest}
                                            className="px-4 py-2 rounded-full bg-[#2d2d44] text-white hover:bg-[--color-primary] transition-colors cursor-default"
                                        >
                                            {interest}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Placeholders for other tabs - will be fleshed out in next modules */}
                        {activeTab === 'facts' && <div className="text-gray-400 text-center py-10">Fun Facts Module Coming Soon</div>}

                        {activeTab === 'qa' && (
                            <QnAModule questions={questionBank} />
                        )}

                        {activeTab === 'media' && <div className="text-gray-400 text-center py-10">Media Gallery Module Coming Soon</div>}
                        {activeTab === 'compatibility' && <div className="text-gray-400 text-center py-10">Compatibility Score Module Coming Soon</div>}

                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
