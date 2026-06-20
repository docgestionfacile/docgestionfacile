import Head from 'next/head';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <Head>
        <title>Contact — GestionFacile.fr</title>
        <meta name="description" content="Contactez GestionFacile.fr pour toute question sur nos documents professionnels ou nos services d'accompagnement." />
      </Head>

      <Navbar cartCount={0} onCartOpen={() => {}} />

      <div style={{ maxWidth: 560, margin: '64px auto', padding: '0 32px' }}>
        <div className="section-label">Contact</div>
        <h1 className="section-title">Nous contacter</h1>
        <p className="section-sub">Une question sur un document ou besoin d'un accompagnement personnalisé ? Notre équipe répond sous 24h.</p>

        {sent ? (
          <div style={{ background: '#E1F5EE', borderRadius: 10, padding: 24, textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>✅</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#085041' }}>Message envoyé !</div>
            <div style={{ fontSize: 13, color: '#6B7280', marginTop: 6 }}>Nous vous répondrons dans les 24h.</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'Nom et prénom', type: 'text', placeholder: 'Jean Dupont' },
              { label: 'Email', type: 'email', placeholder: 'jean@monentreprise.fr' },
              { label: 'Société (optionnel)', type: 'text', placeholder: 'Nom de votre société' },
            ].map(f => (
              <div key={f.label}>
                <label style={{ fontSize: 13, color: '#374151', display: 'block', marginBottom: 4, fontWeight: 500 }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} required={f.type !== 'text' || f.label !== 'Société (optionnel)'}
                  style={{ width: '100%', padding: '9px 12px', border: '1px solid #E5E7EB', borderRadius: 6, fontSize: 14 }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 13, color: '#374151', display: 'block', marginBottom: 4, fontWeight: 500 }}>Sujet</label>
              <select style={{ width: '100%', padding: '9px 12px', border: '1px solid #E5E7EB', borderRadius: 6, fontSize: 14 }}>
                <option>Question sur un document</option>
                <option>Création de SCI</option>
                <option>Accompagnement personnalisé</option>
                <option>Problème de téléchargement</option>
                <option>Autre</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, color: '#374151', display: 'block', marginBottom: 4, fontWeight: 500 }}>Message</label>
              <textarea rows={5} placeholder="Décrivez votre besoin..." required
                style={{ width: '100%', padding: '9px 12px', border: '1px solid #E5E7EB', borderRadius: 6, fontSize: 14, resize: 'vertical' }} />
            </div>
            <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Envoyer le message →</button>
          </form>
        )}

        <div style={{ marginTop: 40, padding: 20, background: '#F9FAFB', borderRadius: 10, fontSize: 13, color: '#6B7280', lineHeight: 1.8 }}>
          <strong style={{ color: '#111827' }}>AC Services</strong><br />
          📧 contact@gestionfacile.fr<br />
          ⏱ Réponse sous 24h ouvrées
        </div>
      </div>

      <Footer />
    </>
  );
}
