import VideoCallScreen from '@/components/video/VideoCallScreen';

export default function CallPage() {
    return (
        <div className="animate-fade-in max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Secure Video Call</h1>
            <VideoCallScreen />
        </div>
    );
}
