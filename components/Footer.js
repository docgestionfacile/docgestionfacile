import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-logo">Gestion<span>Facile</span>.fr</div>
      <p>Documents professionnels pour TPE, micro-entrepreneurs et artisans · Conformes à la réglementation française</p>
      <p style={{ marginTop: 12 }}>
        <Link href="/boutique" style={{ marginRight: 16 }}>Boutique</Link>
        <Link href="/sci" style={{ marginRight: 16 }}>Création SCI</Link>
        <Link href="/blog" style={{ marginRight: 16 }}>Blog</Link>
        <Link href="/contact">Contact</Link>
      </p>
      <p style={{ marginTop: 12 }}>© {new Date().getFullYear()} GestionFacile.fr · Propulsé par AC Services</p>
    </footer>
  );
}
