'use client';
import { useState } from 'react';
import { Check, Star, Zap, Shield, Loader2 } from 'lucide-react';
import { STRIPE_PLANS } from '@/lib/stripe-config';

export default function SubscriptionPage() {
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
    const [loading, setLoading] = useState<string | null>(null);

    const handleCheckout = async (planName: string, priceId: string) => {
        if (!priceId || priceId.includes('placeholder')) {
            alert('Stripe Price IDs are not configured. Please check lib/stripe-config.ts');
            return;
        }

        setLoading(planName);

        try {
            const response = await fetch('/api/stripe/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    priceId,
                    userId: 'mock_user_' + Math.floor(Math.random() * 1000), // Mock User ID
                    userEmail: 'user@example.com' // Mock Email
                }),
            });

            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                alert('Failed to start checkout');
                setLoading(null);
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong');
            setLoading(null);
        }
    };

    const plans = [
        {
            name: 'Free',
            price: '$0',
            period: '/forever',
            features: [
                'Limited Swipes',
                'Basic Matching',
                '1 Super Like/day',
                'Limited Q&A Access'
            ],
            cta: 'Current Plan',
            isPrimary: false,
            icon: <Star className="w-6 h-6 text-gray-400" />,
            priceId: null
        },
        {
            name: 'Basic',
            price: billingCycle === 'monthly' ? '$29.99' : '$19.99',
            period: '/month',
            features: [
                'Unlimited Swipes',
                'See Who Liked You',
                '5 Super Likes/day',
                'Basic Video Calls',
                'No Ads'
            ],
            cta: 'Upgrade to Basic',
            isPrimary: false,
            highlight: false,
            icon: <Zap className="w-6 h-6 text-blue-400" />,
            priceId: billingCycle === 'monthly' ? STRIPE_PLANS.BASIC.priceIdMonthly : STRIPE_PLANS.BASIC.priceIdYearly
        },
        {
            name: 'Premium',
            price: billingCycle === 'monthly' ? '$49.99' : '$39.99',
            period: '/month',
            features: [
                'Everything in Basic',
                'Unlimited Video Calls',
                'Priority Matching',
                'Travel Mode',
                'Incognito Mode',
                'Weekly Profile Boost'
            ],
            cta: 'Get Premium',
            isPrimary: true,
            highlight: true,
            icon: <Shield className="w-6 h-6 text-[#ff6b6b]" />,
            priceId: billingCycle === 'monthly' ? STRIPE_PLANS.PREMIUM.priceIdMonthly : STRIPE_PLANS.PREMIUM.priceIdYearly
        }
    ];

    return (
        <div className="animate-fade-in max-w-6xl mx-auto text-center px-4">
            <h1 className="text-4xl font-bold text-white mb-4">Choose Your Plan</h1>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Unlock exclusive features to find your perfect match faster.</p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-12">
                <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
                <button
                    onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                    className="w-14 h-8 bg-[#2d2d44] rounded-full p-1 relative transition-colors"
                >
                    <div className={`w-6 h-6 bg-[--color-primary] rounded-full transition-all ${billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
                <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-500'}`}>
                    Yearly <span className="text-[--color-primary] text-xs ml-1">(Save ~30%)</span>
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`p-6 rounded-3xl border transition-all flex flex-col relative ${plan.highlight
                            ? 'bg-gradient-to-b from-[#1e1e2f] to-[#13131f] border-[--color-primary] shadow-2xl shadow-red-900/20 transform md:-translate-y-4 z-10'
                            : 'bg-[#1e1e2f] border-[#2d2d44] hover:border-gray-600'
                            }`}
                    >
                        {plan.highlight && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[--color-primary] text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                                BEST VALUE
                            </div>
                        )}

                        <div className="mb-4 flex justify-center">{plan.icon}</div>
                        <h2 className="text-2xl font-bold text-white mb-2">{plan.name}</h2>
                        <div className="text-4xl font-bold text-white mb-6">
                            {plan.price}<span className="text-lg text-gray-500 font-normal">{plan.period}</span>
                            {billingCycle === 'yearly' && plan.price !== '$0' && (
                                <div className="text-xs text-[--color-primary] mt-1 font-normal">
                                    Billed yearly
                                </div>
                            )}
                        </div>

                        <ul className="space-y-4 mb-8 text-left flex-1">
                            {plan.features.map((feature) => (
                                <li key={feature} className="flex items-start gap-3 text-gray-300">
                                    <div className={`mt-1 p-0.5 rounded-full ${plan.highlight ? 'bg-[--color-primary]' : 'bg-gray-700'}`}>
                                        <Check size={10} className="text-white" />
                                    </div>
                                    <span className="text-sm">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            disabled={!plan.priceId || loading === plan.name}
                            onClick={() => plan.priceId && handleCheckout(plan.name, plan.priceId)}
                            className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${plan.highlight
                                ? 'bg-gradient-to-r from-[--color-primary] to-[#ff8787] text-white hover:shadow-lg hover:shadow-red-500/40'
                                : 'bg-[#2d2d44] text-white hover:bg-[#3d3d5c]'
                                } ${(!plan.priceId && plan.name !== 'Free') ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {loading === plan.name ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    Processing...
                                </>
                            ) : plan.cta}
                        </button>
                    </div>
                ))}
            </div>

            <p className="text-gray-500 text-xs mt-12">
                * Prices are in USD. Subscriptions auto-renew until canceled.
            </p>
        </div>
    );
}
