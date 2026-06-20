import Stripe from 'stripe';
import { buffer } from 'micro';
import nodemailer from 'nodemailer';

export const config = { api: { bodyParser: false } };

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const buf = await buffer(req);
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const customerEmail = session.customer_details?.email;
    const files = session.metadata?.files?.split(',') || [];

    if (customerEmail) {
      await sendDocumentEmail(customerEmail, files, session.amount_total / 100);
    }
  }

  res.json({ received: true });
}

async function sendDocumentEmail(email, files, amount) {
  const fileLinks = files.map(f =>
    `<li><a href="${process.env.NEXT_PUBLIC_URL}/documents/${f}" style="color:#185FA5">${f}</a></li>`
  ).join('');

  await transporter.sendMail({
    from: `"GestionFacile.fr" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '✅ Vos documents sont prêts — GestionFacile.fr',
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:32px">
        <h1 style="font-size:22px;color:#111827;margin-bottom:8px">Votre commande est confirmée !</h1>
        <p style="color:#6B7280;margin-bottom:24px">Merci pour votre achat de ${amount.toFixed(2)} €. Vos documents sont disponibles en téléchargement ci-dessous.</p>
        
        <div style="background:#F0F7FF;border-radius:8px;padding:20px;margin-bottom:24px">
          <h2 style="font-size:15px;color:#185FA5;margin-bottom:12px">📥 Vos documents</h2>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px">
            ${fileLinks}
          </ul>
        </div>
        
        <p style="color:#6B7280;font-size:13px">Ces liens sont valables 30 jours. En cas de problème, contactez-nous à contact@gestionfacile.fr</p>
        
        <hr style="border:none;border-top:1px solid #E5E7EB;margin:24px 0">
        <p style="color:#9CA3AF;font-size:12px;text-align:center">
          GestionFacile.fr · Propulsé par AC Services<br>
          <a href="https://gestionfacile.fr" style="color:#185FA5">Retourner sur le site</a>
        </p>
      </div>
    `,
  });
}
