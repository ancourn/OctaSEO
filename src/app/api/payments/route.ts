import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

// Note: This is a mock Stripe integration.
// In a real implementation, you would use the Stripe Node.js SDK:
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const PaymentSchema = z.object({
  sessionId: z.string(),
  planId: z.enum(['free', 'pro']),
  paymentMethodId: z.string().optional(), // For real Stripe integration
});

const WebhookSchema = z.object({
  type: z.string(),
  data: z.object({
    object: z.object({
      id: z.string(),
      customer: z.string().optional(),
      subscription: z.string().optional(),
      amount: z.number().optional(),
      status: z.string().optional(),
    })
  })
});

// Mock Stripe integration
interface MockPaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'succeeded' | 'failed' | 'pending';
  customer_email: string;
  created: string;
}

interface MockSubscription {
  id: string;
  customer: string;
  plan: string;
  status: 'active' | 'canceled' | 'past_due';
  current_period_end: string;
  cancel_at_period_end: boolean;
}

// Mock data storage
const paymentIntents = new Map<string, MockPaymentIntent>();
const subscriptions = new Map<string, MockSubscription>();
const customers = new Map<string, any>();

// Import from other modules (in a real app, use shared storage)
const users = new Map<string, any>();
const sessions = new Map<string, any>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, ...data } = body;

    if (action === 'create_payment_intent') {
      const validatedData = PaymentSchema.parse(data);
      
      const session = sessions.get(validatedData.sessionId);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Plan pricing
      const planPrices = {
        free: 0,
        pro: 2900, // $29.00 in cents
      };

      const amount = planPrices[validatedData.planId];
      
      if (amount === 0) {
        // Free plan - no payment needed
        return NextResponse.json({
          success: true,
          requiresPayment: false,
          message: 'Free plan selected - no payment required'
        });
      }

      // Create mock payment intent
      const paymentIntent: MockPaymentIntent = {
        id: `pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        amount,
        currency: 'usd',
        status: 'pending',
        customer_email: user.email,
        created: new Date().toISOString(),
      };

      paymentIntents.set(paymentIntent.id, paymentIntent);

      // In a real implementation, you would:
      // const paymentIntent = await stripe.paymentIntents.create({
      //   amount,
      //   currency: 'usd',
      //   customer: customerId,
      //   payment_method_types: ['card'],
      //   metadata: {
      //     userId: user.id,
      //     planId: validatedData.planId,
      //   },
      // });

      return NextResponse.json({
        success: true,
        requiresPayment: true,
        clientSecret: paymentIntent.id, // In real Stripe: paymentIntent.client_secret
        amount: amount / 100, // Convert back to dollars
        currency: 'USD',
        paymentIntentId: paymentIntent.id,
      });

    } else if (action === 'confirm_payment') {
      const { paymentIntentId, paymentMethodId } = data;
      
      const paymentIntent = paymentIntents.get(paymentIntentId);
      if (!paymentIntent) {
        return NextResponse.json(
          { error: 'Payment intent not found' },
          { status: 404 }
        );
      }

      // Simulate payment processing
      // In a real implementation, you would confirm with Stripe:
      // const confirmedPayment = await stripe.paymentIntents.confirm(
      //   paymentIntentId,
      //   { payment_method: paymentMethodId }
      // );

      // Simulate successful payment
      paymentIntent.status = 'succeeded';
      paymentIntents.set(paymentIntentId, paymentIntent);

      // Create subscription
      const subscription: MockSubscription = {
        id: `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        customer: paymentIntent.customer_email,
        plan: 'pro', // Only pro plan requires payment
        status: 'active',
        current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days
        cancel_at_period_end: false,
      };

      subscriptions.set(subscription.id, subscription);

      // Update user plan
      const user = Array.from(users.values()).find(u => u.email === paymentIntent.customer_email);
      if (user) {
        user.plan = 'pro';
        users.set(user.email, user);

        // Update session
        const session = Array.from(sessions.values()).find(s => s.userEmail === user.email);
        if (session) {
          session.plan = 'pro';
          sessions.set(session.id, session);
        }
      }

      return NextResponse.json({
        success: true,
        paymentStatus: 'succeeded',
        subscriptionId: subscription.id,
        message: 'Payment successful! Plan upgraded to Pro.'
      });

    } else if (action === 'cancel_subscription') {
      const { sessionId } = data;
      
      const session = sessions.get(sessionId);
      if (!session) {
        return NextResponse.json(
          { error: 'Invalid session' },
          { status: 401 }
        );
      }

      const user = users.get(session.userEmail);
      if (!user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Find user's subscription
      const userSubscription = Array.from(subscriptions.values()).find(
        sub => sub.customer === user.email && sub.status === 'active'
      );

      if (userSubscription) {
        userSubscription.cancel_at_period_end = true;
        subscriptions.set(userSubscription.id, userSubscription);

        // In real Stripe:
        // await stripe.subscriptions.update(userSubscription.id, {
        //   cancel_at_period_end: true,
        // });

        return NextResponse.json({
          success: true,
          message: 'Subscription will be canceled at the end of the current billing period.',
          currentPeriodEnd: userSubscription.current_period_end,
        });
      }

      return NextResponse.json(
        { error: 'No active subscription found' },
        { status: 404 }
      );

    } else if (action === 'webhook') {
      // Stripe webhook handler
      const validatedData = WebhookSchema.parse(data);
      
      // In a real implementation, you would verify the webhook signature:
      // const signature = request.headers.get('stripe-signature');
      // const event = stripe.webhooks.constructEvent(
      //   await request.text(),
      //   signature!,
      //   process.env.STRIPE_WEBHOOK_SECRET!
      // );

      console.log('Received webhook event:', validatedData.type);

      // Handle different event types
      switch (validatedData.type) {
        case 'payment_intent.succeeded':
          // Handle successful payment
          const paymentIntent = validatedData.data.object;
          console.log('Payment succeeded:', paymentIntent.id);
          break;

        case 'customer.subscription.created':
          // Handle new subscription
          const subscription = validatedData.data.object;
          console.log('Subscription created:', subscription.id);
          break;

        case 'customer.subscription.deleted':
          // Handle subscription cancellation
          console.log('Subscription deleted:', validatedData.data.object.id);
          break;

        case 'invoice.payment_succeeded':
          // Handle successful invoice payment
          console.log('Invoice payment succeeded');
          break;

        case 'invoice.payment_failed':
          // Handle failed invoice payment
          console.log('Invoice payment failed');
          break;

        default:
          console.log('Unhandled event type:', validatedData.type);
      }

      return NextResponse.json({ received: true });

    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      );
    }

  } catch (error) {
    console.error('Payment error:', error);
    return NextResponse.json(
      { error: 'Payment operation failed' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID required' },
        { status: 400 }
      );
    }

    const session = sessions.get(sessionId);
    if (!session) {
      return NextResponse.json(
        { error: 'Invalid session' },
        { status: 401 }
      );
    }

    const user = users.get(session.userEmail);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get user's subscription
    const subscription = Array.from(subscriptions.values()).find(
      sub => sub.customer === user.email && sub.status === 'active'
    );

    // Get payment history
    const paymentHistory = Array.from(paymentIntents.values())
      .filter(pi => pi.customer_email === user.email)
      .map(pi => ({
        id: pi.id,
        amount: pi.amount / 100,
        currency: pi.currency.toUpperCase(),
        status: pi.status,
        created: pi.created,
      }));

    return NextResponse.json({
      subscription: subscription ? {
        id: subscription.id,
        plan: subscription.plan,
        status: subscription.status,
        currentPeriodEnd: subscription.current_period_end,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
      } : null,
      paymentHistory,
      plan: user.plan,
    });

  } catch (error) {
    console.error('Get payment info error:', error);
    return NextResponse.json(
      { error: 'Failed to get payment information' },
      { status: 500 }
    );
  }
}