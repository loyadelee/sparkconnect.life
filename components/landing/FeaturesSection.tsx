'use client';
import { Video, Gamepad2, ShieldCheck, Heart } from 'lucide-react';

const features = [
    {
        icon: <Video size={32} className="text-[--color-primary]" />,
        title: 'Live Video Calls',
        description: 'Connect instantly with high-quality, secure video calls. See who you are talking to before you meet.'
    },
    {
        icon: <Gamepad2 size={32} className="text-[--color-accent]" />,
        title: 'Interactive Games',
        description: 'Break the ice with fun mini-games like "This or That". Get to know personality, not just looks.'
    },
    {
        icon: <ShieldCheck size={32} className="text-green-400" />,
        title: 'Verified Profiles',
        description: 'Safety first. We verify profiles to ensure you are connecting with real people, not bots.'
    },
    {
        icon: <Heart size={32} className="text-[--color-secondary]" />,
        title: 'Smart Matching',
        description: 'Our algorithm learns your preferences to suggest matches that you will actually click with.'
    }
];

export default function FeaturesSection() {
    return (
        <section id="features" className="py-20 bg-[--color-background]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose SparkConnect?</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">We are redefining online dating by focusing on authentic interactions and fun experiences.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-[#1e1e2f] p-8 rounded-2xl border border-[#2d2d44] hover:border-[--color-primary] transition-colors group">
                            <div className="w-16 h-16 bg-black/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
