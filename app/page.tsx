import HeroSection from '@/components/landing/HeroSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import Footer from '@/components/landing/Footer';

export default function Home() {
    return (
        <main className="min-h-screen bg-[--color-background]">
            <HeroSection />
            <FeaturesSection />
            <TestimonialsSection />
            <Footer />
        </main>
    );
}
