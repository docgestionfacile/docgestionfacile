import Link from 'next/link';
import { useState } from 'react';

export default function Navbar({ cartCount = 0, onCartOpen }) {
  return (
    <nav>
      <Link href="/" className="logo">Gestion<span>Facile</span>.fr</Link>
      <div className="nav-links">
        <Link href="/boutique">Documents</Link>
        <Link href="/sci">Création SCI</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/contact">Contact</Link>
        <button
          onClick={onCartOpen}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'none', border: '1px solid #E5E7EB',
            borderRadius: 6, padding: '7px 14px', cursor: 'pointer',
            fontSize: 13, color: '#111827'
          }}
        >
          🛒 Panier {cartCount > 0 && (
            <span style={{
              background: '#185FA5', color: '#fff',
              borderRadius: 99, padding: '1px 7px', fontSize: 11
            }}>{cartCount}</span>
          )}
        </button>
        <Link href="/boutique" className="nav-cta">Voir les offres</Link>
      </div>
    </nav>
  );
}
