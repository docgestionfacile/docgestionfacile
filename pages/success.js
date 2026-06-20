import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Success() {
  return (
    <>
      <Head><title>Paiement confirmé — GestionFacile.fr</title></Head>
      <Navbar cartCount={0} onCartOpen={() => {}} />
      <div style={{ maxWidth: 560, margin: '80px auto', textAlign: 'center', padding: '0 32px' }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Paiement confirmé !</h1>
        <p style={{ color: '#6B7280', fontSize: 15, lineHeight: 1.7, marginBottom: 32 }}>
          Merci pour votre achat. Vous allez recevoir un email avec vos documents dans les prochaines secondes.
        </p>
        <div style={{ background: '#F0F7FF', borderRadius: 10, padding: 20, marginBottom: 32, fontSize: 14, color: '#0C447C' }}>
          📧 Vérifiez votre boîte mail (et vos spams si nécessaire)
        </div>
        <Link href="/boutique" className="btn-primary">Retourner à la boutique</Link>
      </div>
      <Footer />
    </>
  );
}
