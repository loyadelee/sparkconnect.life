import { currentUser } from '@/lib/mockData';
import ProfileHeader from '@/components/dashboard/ProfileHeader';
import { Heart, Eye, MessageCircle } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="animate-fade-in">
            <ProfileHeader user={currentUser} />

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44] flex items-center gap-4">
                    <div className="p-3 bg-red-500/20 text-red-500 rounded-xl">
                        <Heart size={24} />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">Total Likes</p>
                        <p className="text-2xl font-bold text-white">{currentUser.stats.likes}</p>
                    </div>
                </div>

                <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44] flex items-center gap-4">
                    <div className="p-3 bg-blue-500/20 text-blue-500 rounded-xl">
                        <Eye size={24} />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">Profile Views</p>
                        <p className="text-2xl font-bold text-white">{currentUser.stats.views}</p>
                    </div>
                </div>

                <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44] flex items-center gap-4">
                    <div className="p-3 bg-green-500/20 text-green-500 rounded-xl">
                        <MessageCircle size={24} />
                    </div>
                    <div>
                        <p className="text-gray-400 text-sm">New Matches</p>
                        <p className="text-2xl font-bold text-white">{currentUser.stats.matches}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Placeholder for Modules 3 & 4 */}
                <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44] min-h-[300px]">
                    <h3 className="text-xl font-bold mb-4">Daily Games</h3>
                    <p className="text-gray-400">Coming soon...</p>
                </div>

                {/* Placeholder for Recent Activity */}
                <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44] min-h-[300px]">
                    <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
                    <p className="text-gray-400">No recent activity.</p>
                </div>
            </div>
        </div>
    );
}
