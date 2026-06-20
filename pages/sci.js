import Head from 'next/head';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import { PRODUCTS } from '../data/products';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const SCI_PRODUCTS = PRODUCTS.filter(p => p.cat === 'sci');

const PACKS = [
  { id: 'sci-01', label: 'Document seul', price: '9,90€', featured: false, features: ['Statuts SCI vierges', 'Format Word + PDF', 'Notice d\'utilisation'] },
  { id: 'sci-02', label: 'Kit complet', price: '49€', featured: false, features: ['Statuts personnalisables', 'Pacte d\'associés', 'Registre AG', 'Guide étape par étape', 'Checklist 20 points'] },
  { id: 'sci-03', label: 'Accompagnement', price: '199€', featured: true, features: ['Tout le kit complet', 'Statuts sur mesure', 'Guide fiscalité SCI', 'Déclaration bénéficiaires', 'FAQ 30 questions'] },
  { id: 'sci-04', label: 'Pack premium', price: '390€', featured: false, features: ['Dossier greffe complet', 'Rapport de gestion', 'Suivi comptable SCI', 'Assistance 30 jours', 'Guide gestion locative'] },
];

const STEPS = [
  { n: '1', title: 'Choisissez votre pack', desc: 'Du document seul au dossier clé en main, selon vos besoins.' },
  { n: '2', title: 'Téléchargez et personnalisez', desc: 'Documents livrés instantanément, prêts à remplir.' },
  { n: '3', title: 'Déposez au greffe', desc: 'Suivez notre guide pas à pas pour immatriculer votre SCI.' },
];

export default function SCI() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (id) => {
    const product = SCI_PRODUCTS.find(p => p.id === id);
    if (product && !cart.find(p => p.id === id)) {
      setCart([...cart, product]);
      setCartOpen(true);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(p => p.id !== id));

  const handleCheckout = async () => {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart }),
    });
    const { sessionId } = await res.json();
    const stripe = await stripePromise;
    await stripe.redirectToCheckout({ sessionId });
  };

  return (
    <>
      <Head>
        <title>Créer une SCI sans notaire — Kits complets | GestionFacile.fr</title>
        <meta name="description" content="Créez votre SCI familiale ou d'investissement sans notaire. Statuts, pacte d'associés, dossier greffe clé en main. De 9,90€ à 390€." />
        <meta name="keywords" content="créer SCI, statuts SCI, SCI familiale, SCI sans notaire, création SCI pas cher" />
      </Head>

      <Navbar cartCount={cart.length} onCartOpen={() => setCartOpen(true)} />
      {cartOpen && <CartDrawer cart={cart} onRemove={removeFromCart} onClose={() => setCartOpen(false)} onCheckout={handleCheckout} />}

      {/* HERO */}
      <section style={{ padding: '64px 32px 48px', maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>🏠</div>
        <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: -0.5, marginBottom: 12 }}>
          Créez votre SCI <span style={{ color: '#185FA5' }}>sans notaire</span>
        </h1>
        <p style={{ fontSize: 15, color: '#6B7280', lineHeight: 1.7, maxWidth: 520, margin: '0 auto' }}>
          Du simple modèle de statuts au dossier clé en main prêt à déposer au greffe. Économisez jusqu'à 2 000€ d'honoraires.
        </p>
      </section>

      {/* ÉTAPES */}
      <section style={{ background: '#F9FAFB', padding: '40px 32px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 24 }}>
          {STEPS.map(s => (
            <div key={s.n} style={{ textAlign: 'center' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#185FA5', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', fontWeight: 700 }}>{s.n}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: '#6B7280' }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PACKS */}
      <section className="section">
        <div className="section-label">Nos offres</div>
        <h2 className="section-title">Choisissez votre pack SCI</h2>
        <p className="section-sub">Tous nos documents sont conformes à la législation française en vigueur.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 16 }}>
          {PACKS.map(pack => (
            <div key={pack.id} className="card" style={{ position: 'relative', border: pack.featured ? '2px solid #185FA5' : '1px solid #E5E7EB' }}>
              {pack.featured && (
                <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#185FA5', color: '#fff', fontSize: 11, fontWeight: 500, padding: '2px 12px', borderRadius: 99, whiteSpace: 'nowrap' }}>
                  ⭐ Le plus choisi
                </div>
              )}
              <div style={{ fontSize: 14, fontWeight: 600 }}>{pack.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#185FA5' }}>{pack.price}</div>
              <ul style={{ listStyle: 'none', fontSize: 12, color: '#6B7280', display: 'flex', flexDirection: 'column', gap: 5 }}>
                {pack.features.map(f => <li key={f}>✓ {f}</li>)}
              </ul>
              <button
                onClick={() => addToCart(pack.id)}
                style={{
                  width: '100%', marginTop: 8, padding: '8px 0',
                  borderRadius: 6, border: pack.featured ? 'none' : '1px solid #E5E7EB',
                  background: pack.featured ? '#185FA5' : 'transparent',
                  color: pack.featured ? '#fff' : '#111827',
                  fontSize: 13, fontWeight: 500, cursor: 'pointer',
                }}
              >
                {cart.find(p => p.id === pack.id) ? 'Ajouté ✓' : 'Choisir ce pack'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: '#F9FAFB', padding: '48px 32px' }}>
        <div style={{ maxWidth: 620, margin: '0 auto' }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24, textAlign: 'center' }}>Questions fréquentes</h2>
          {[
            { q: 'Peut-on créer une SCI sans notaire ?', r: 'Oui. La loi ne rend pas le notaire obligatoire pour la création d\'une SCI. Vous pouvez rédiger les statuts vous-même et les déposer au greffe.' },
            { q: 'Quelle est la différence SCI à l\'IR et à l\'IS ?', r: 'À l\'IR, les bénéfices sont imposés directement chez les associés. À l\'IS, la SCI est imposée comme une société. Notre guide fiscalité (inclus dans le pack Accompagnement) explique quel régime choisir.' },
            { q: 'Combien de temps pour créer une SCI ?', r: 'Avec notre pack complet, comptez 1 à 2 semaines pour la préparation du dossier et 2 à 4 semaines pour l\'immatriculation au greffe.' },
          ].map(faq => (
            <div key={faq.q} style={{ marginBottom: 16, padding: 16, background: '#fff', borderRadius: 8, border: '1px solid #E5E7EB' }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>❓ {faq.q}</div>
              <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7 }}>{faq.r}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
