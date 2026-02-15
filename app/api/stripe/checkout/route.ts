import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export async function POST(req: Request) {
    try {
        const { priceId, userId, userEmail } = await req.json();
        const origin = req.headers.get('origin') || 'http://localhost:3000';

        if (!priceId) {
            return new NextResponse('Missing priceId', { status: 400 });
        }

        const session = await stripe.checkout.sessions.create({
            mode: 'subscription',
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId,
                    quantity: 1,
                },
            ],
            customer_email: userEmail, // Pre-fill email if available
            client_reference_id: userId, // Track which user is paying
            success_url: `${origin}/dashboard/settings?success=true`,
            cancel_url: `${origin}/dashboard/subscription?canceled=true`,
            metadata: {
                userId: userId,
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('[STRIPE_CHECKOUT_ERROR]', error);
        return new NextResponse('Internal Error', { status: 500 });
    }
}
