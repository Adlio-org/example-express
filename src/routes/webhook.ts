import { Request, Response } from 'express';
import { nijipe } from '../nijipe';

export async function webhookRoute(req: Request, res: Response) {
  const payload = req.body;
  const signature = req.headers['x-nijipe-signature'];

  if (!signature) {
    return res.status(400).json({ error: 'Missing signature' });
  }

  try {
    const event = nijipe.webhooks.verify({
      payload: payload,
      signature: signature as string,
      secret: process.env.NIJIPE_WEBHOOK_SECRET!,
    });

    if (event.type === 'invoice.confirmed') {
      console.log('Payment confirmed for invoice:', event.data.id);
      // Fulfill order here
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(400).json({ error: 'Invalid webhook' });
  }
}
