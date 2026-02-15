'use client';
import Image from 'next/image';
import { calculateAge } from '@/lib/utils';
import CompletionBar from './CompletionBar';
import { Pencil, MapPin, CheckCircle } from 'lucide-react';

interface User {
    name: string;
    dob: string;
    location: { city: string; country: string };
    completionPercentage: number;
    isVerified: boolean;
    images: string[];
    username: string;
}

export default function ProfileHeader({ user }: { user: User }) {
    const age = calculateAge(user.dob);

    return (
        <div className="bg-[#1e1e2f] rounded-2xl p-6 mb-8 shadow-xl border border-[#2d2d44] flex flex-col md:flex-row gap-6 items-center md:items-start relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-[--color-primary] to-[--color-secondary] opacity-10 z-0" />

            {/* Avatar */}
            <div className="relative z-10 w-32 h-32 rounded-full border-4 border-[#1e1e2f] shadow-lg bg-gray-700 overflow-hidden shrink-0">
                <Image
                    src={user.images[0]}
                    alt={user.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                />
                {user.isVerified && (
                    <div className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full border-2 border-[#1e1e2f]">
                        <CheckCircle size={16} />
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 z-10 text-center md:text-left w-full">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-2 justify-center md:justify-start">
                            {user.name}, <span className="text-[--color-primary]">{age}</span>
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">{user.username}</p>

                        <div className="flex items-center gap-2 text-gray-300 mt-2 justify-center md:justify-start">
                            <MapPin size={16} className="text-[--color-secondary]" />
                            <span>{user.location.city}, {user.location.country}</span>
                        </div>
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#2d2d44] hover:bg-[#3d3d5c] rounded-full text-white transition-colors mt-4 md:mt-0">
                        <Pencil size={16} />
                        <span>Edit Profile</span>
                    </button>
                </div>

                <CompletionBar percentage={user.completionPercentage} />
            </div>
        </div>
    );
}
