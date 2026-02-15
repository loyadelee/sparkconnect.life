import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    const body = await req.text();
    const signature = headers().get('Stripe-Signature') as string;

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
    }

    const session = event.data.object as any;

    if (event.type === 'checkout.session.completed') {
        const subscription = await stripe.subscriptions.retrieve(session.subscription as string);

        if (!session?.metadata?.userId) {
            return new NextResponse('User id is required', { status: 200 });
        }

        console.log(`Payment successful for user: ${session.metadata.userId}`);

        // TODO: Update user status in Supabase.
        // Note: Needs Service Role Key to bypass RLS for updating other users.
        /*
        await supabase
            .from('profiles')
            .update({ 
                is_premium: true,
                subscription_id: subscription.id 
            })
            .eq('id', session.metadata.userId);
        */
    }

    return new NextResponse(null, { status: 200 });
}
