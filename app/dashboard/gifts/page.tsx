import GiftMarketplace from '@/components/gifts/GiftMarketplace';
import GiftHistory from '@/components/gifts/GiftHistory';

export default function GiftsPage() {
    return (
        <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <GiftMarketplace />
            </div>
            <div>
                <GiftHistory />
            </div>
        </div>
    );
}
