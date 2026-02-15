'use client';
import { receivedGifts, availableGifts } from '@/lib/giftsData';

export default function GiftHistory() {
    return (
        <div className="bg-[#1e1e2f] p-6 rounded-2xl border border-[#2d2d44]">
            <h3 className="text-xl font-bold text-white mb-6">Received Gifts</h3>

            <div className="space-y-4">
                {receivedGifts.map((received) => {
                    const giftDetails = availableGifts.find(g => g.id === received.giftId);
                    if (!giftDetails) return null;

                    return (
                        <div key={received.id} className="flex items-center gap-4 p-3 rounded-xl bg-[#13131f] border border-[#2d2d44/50]">
                            <div className="text-2xl bg-[#2d2d44] p-2 rounded-full w-12 h-12 flex items-center justify-center">
                                {giftDetails.icon}
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-white">{giftDetails.name}</p>
                                <p className="text-sm text-gray-400">From {received.from}</p>
                            </div>
                            <span className="text-xs text-gray-500">{received.timestamp}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
