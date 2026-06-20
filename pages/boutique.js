import Head from 'next/head';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import CartDrawer from '../components/CartDrawer';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export default function Boutique() {
  const [cat, setCat] = useState('tous');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filtered = cat === 'tous' ? PRODUCTS : PRODUCTS.filter(p => p.cat === cat);

  const addToCart = (product) => {
    if (!cart.find(p => p.id === product.id)) {
      setCart([...cart, product]);
    }
    setCartOpen(true);
  };

  const removeFromCart = (id) => setCart(cart.filter(p => p.id !== id));

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      const { sessionId } = await res.json();
      const stripe = await stripePromise;
      await stripe.redirectToCheckout({ sessionId });
    } catch (err) {
      console.error(err);
      alert('Erreur lors du paiement. Veuillez réessayer.');
    }
    setLoading(false);
  };

  return (
    <>
      <Head>
        <title>Boutique — Documents professionnels | GestionFacile.fr</title>
        <meta name="description" content="Téléchargez vos documents professionnels : comptabilité, facturation, RH, création SCI. Conformes et prêts à l'emploi. Dès 7€." />
      </Head>

      <Navbar cartCount={cart.length} onCartOpen={() => setCartOpen(true)} />

      {cartOpen && <CartDrawer cart={cart} onRemove={removeFromCart} onClose={() => setCartOpen(false)} onCheckout={handleCheckout} />}

      <div className="section">
        <div className="section-label">Catalogue</div>
        <h1 className="section-title">Tous nos documents</h1>
        <p className="section-sub">Téléchargement immédiat après paiement · Formats Word, Excel et PDF</p>

        {/* Filtres */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              style={{
                fontSize: 12, padding: '6px 14px', borderRadius: 99,
                border: '1px solid',
                borderColor: cat === c.id ? '#185FA5' : '#E5E7EB',
                background: cat === c.id ? '#185FA5' : 'transparent',
                color: cat === c.id ? '#fff' : '#6B7280',
                cursor: 'pointer', fontWeight: cat === c.id ? 500 : 400,
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grille produits */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {filtered.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={addToCart}
              inCart={!!cart.find(c => c.id === p.id)}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
