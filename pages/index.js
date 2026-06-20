import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';

export default function Home() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const removeFromCart = (id) => setCart(cart.filter(p => p.id !== id));

  const stats = [
    { num: '200+', label: 'Documents disponibles' },
    { num: '-90%', label: 'vs honoraires comptable' },
    { num: '24h/24', label: 'Téléchargement immédiat' },
    { num: '100%', label: 'Conforme droit français' },
  ];

  const features = [
    { icon: '📊', title: 'Comptabilité', desc: 'Tableaux de trésorerie, livres de recettes, bilans simplifiés pour TPE et micro-entrepreneurs.' },
    { icon: '🧾', title: 'Facturation', desc: 'Devis, factures conformes 2024, bons de commande avec toutes les mentions légales.' },
    { icon: '👥', title: 'Social / RH', desc: 'Contrats CDI/CDD, fiches de paie, registres du personnel conformes au code du travail.' },
    { icon: '🏠', title: 'Création SCI', desc: 'De la statuts SCI vierges au dossier clé en main prêt à déposer au greffe.' },
  ];

  const testimonials = [
    { name: 'Marie T.', role: 'Auto-entrepreneuse', text: 'J\'ai trouvé tous les documents dont j\'avais besoin pour lancer mon activité. Simple, rapide et conforme !' },
    { name: 'Pierre D.', role: 'Artisan plombier', text: 'Le kit devis + facture m\'a sauvé la mise. Conforme et pro, mes clients ont confiance.' },
    { name: 'Sophie M.', role: 'Gérante de SCI', text: 'Le pack SCI accompagnement est excellent. J\'ai pu créer ma SCI sans passer par un notaire.' },
  ];

  return (
    <>
      <Head>
        <title>GestionFacile.fr — Documents professionnels pour TPE et micro-entrepreneurs</title>
        <meta name="description" content="Téléchargez vos documents professionnels prêts à l'emploi : comptabilité, facturation, RH, création SCI. Conformes à la réglementation française. Dès 7€." />
        <meta name="keywords" content="documents entreprise, modèle facture, création SCI, comptabilité TPE, contrat travail, auto-entrepreneur" />
        <meta property="og:title" content="GestionFacile.fr — Documents professionnels" />
        <meta property="og:description" content="Téléchargez vos documents professionnels dès 7€. Conformes, prêts à l'emploi." />
        <link rel="canonical" href="https://gestionfacile.fr" />
      </Head>

      <Navbar cartCount={cart.length} onCartOpen={() => setCartOpen(true)} />

      {cartOpen && <CartDrawer cart={cart} onRemove={removeFromCart} onClose={() => setCartOpen(false)} onCheckout={() => {}} />}

      {/* HERO */}
      <section style={{ padding: '80px 32px 64px', maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', background: '#E6F1FB', color: '#0C447C', fontSize: 12, fontWeight: 500, padding: '4px 14px', borderRadius: 99, marginBottom: 24 }}>
          ✅ Documents professionnels prêts à l'emploi
        </div>
        <h1 style={{ fontSize: 42, fontWeight: 700, lineHeight: 1.15, letterSpacing: -1, marginBottom: 16 }}>
          Gérez votre entreprise{' '}
          <span style={{ color: '#185FA5' }}>sans vous ruiner</span>{' '}
          en honoraires
        </h1>
        <p style={{ fontSize: 16, color: '#6B7280', lineHeight: 1.7, maxWidth: 520, margin: '0 auto 32px' }}>
          Modèles juridiques, comptables et RH conformes, téléchargeables instantanément. Pour les TPE, micro-entrepreneurs et artisans.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/boutique" className="btn-primary">Voir tous les documents →</Link>
          <Link href="/sci" className="btn-secondary">Créer ma SCI</Link>
        </div>
      </section>

      {/* STATS */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 48, padding: '24px 32px', borderTop: '1px solid #E5E7EB', borderBottom: '1px solid #E5E7EB', flexWrap: 'wrap' }}>
        {stats.map(s => (
          <div key={s.num} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#185FA5' }}>{s.num}</div>
            <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section className="section">
        <div className="section-label">Catalogue</div>
        <h2 className="section-title">Tout ce dont votre entreprise a besoin</h2>
        <p className="section-sub">Des modèles conformes à la réglementation française, mis à jour régulièrement.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {features.map(f => (
            <div key={f.title} className="card" style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 28 }}>{f.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6 }}>{f.desc}</div>
              <Link href="/boutique" style={{ fontSize: 13, color: '#185FA5', fontWeight: 500 }}>Voir les documents →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* SCI CTA */}
      <section style={{ background: '#F0F7FF', padding: '48px 32px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>🏠</div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Créez votre SCI sans notaire</h2>
          <p style={{ color: '#6B7280', marginBottom: 24, lineHeight: 1.7 }}>De 9,90€ à 390€ — du simple modèle de statuts au dossier clé en main prêt à déposer au greffe.</p>
          <Link href="/sci" className="btn-primary">Découvrir nos offres SCI →</Link>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="section-label">Avis clients</div>
        <h2 className="section-title">Ils nous font confiance</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {testimonials.map(t => (
            <div key={t.name} className="card">
              <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.7, fontStyle: 'italic' }}>"{t.text}"</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
