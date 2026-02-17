'use client';

const testimonials = [
    {
        quote: "SparkConnect changed the game for me. The video calls made me feel so much safer before meeting up.",
        author: "Sarah J.",
        role: "Member since 2024",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
        quote: "I met my girlfriend playing 'This or That'. It was such a fun way to break the ice!",
        author: "Michael T.",
        role: "Matched 3 months ago",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
        quote: "Finally, a dating app that doesn't feel superficial. The community is actually respectful and real.",
        author: "Jessica R.",
        role: "Verified User",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    }
];

export default function TestimonialsSection() {
    return (
        <section className="py-20 bg-[#13131f] relative overflow-hidden">
            {/* Decorative blob */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[--color-primary] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-16">Success Stories</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <div key={index} className="bg-[--color-background] p-8 rounded-2xl shadow-xl relative">
                            {/* Quote Icon */}
                            <div className="absolute -top-4 -left-2 text-6xl text-[--color-primary] opacity-20 font-serif">"</div>

                            <p className="text-gray-300 mb-6 italic relative z-10">{t.quote}</p>

                            <div className="flex items-center gap-4">
                                <img
                                    src={t.image}
                                    alt={t.author}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-[--color-primary]"
                                />
                                <div>
                                    <h4 className="text-white font-bold">{t.author}</h4>
                                    <span className="text-gray-500 text-sm">{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
