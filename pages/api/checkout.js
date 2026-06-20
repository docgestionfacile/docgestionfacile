import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { items } = req.body;
  if (!items || items.length === 0) return res.status(400).json({ error: 'Panier vide' });

  const lineItems = items.map(item => ({
    price_data: {
      currency: 'eur',
      product_data: {
        name: item.name,
        description: item.desc,
        metadata: { fileId: item.file },
      },
      unit_amount: Math.round(item.price * 100),
    },
    quantity: 1,
  }));

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    locale: 'fr',
    success_url: `${process.env.NEXT_PUBLIC_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/boutique`,
    metadata: {
      files: items.map(i => i.file).join(','),
    },
  });

  res.json({ sessionId: session.id });
}
