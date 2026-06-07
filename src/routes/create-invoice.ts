import { Request, Response } from 'express';
import { nijipe } from '../nijipe';

export async function createInvoiceRoute(req: Request, res: Response) {
  try {
    const invoice = await nijipe.invoices.create({
      amount: 1500,
      currency: "USD",
      description: "Sample Item",
    });

    res.redirect(303, invoice.checkoutUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating invoice' });
  }
}
