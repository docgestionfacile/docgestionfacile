export default function CartDrawer({ cart, onRemove, onClose, onCheckout }) {
  const total = cart.reduce((s, p) => s + p.price, 0);
  return (
    <>
      <div onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 200
      }} />
      <div style={{
        position: 'fixed', top: 0, right: 0, width: 360, height: '100vh',
        background: '#fff', zIndex: 201, padding: 24, overflowY: 'auto',
        boxShadow: '-4px 0 24px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600 }}>Mon panier</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#6B7280' }}>✕</button>
        </div>

        {cart.length === 0 ? (
          <p style={{ color: '#6B7280', fontSize: 14, textAlign: 'center', marginTop: 40 }}>Votre panier est vide</p>
        ) : (
          <>
            {cart.map(p => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #E5E7EB' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: 13, color: '#185FA5', fontWeight: 600 }}>{p.price.toFixed(2).replace('.', ',')} €</div>
                </div>
                <button onClick={() => onRemove(p.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9CA3AF', fontSize: 16 }}>✕</button>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', fontWeight: 600, fontSize: 16 }}>
              <span>Total TTC</span>
              <span style={{ color: '#185FA5' }}>{total.toFixed(2).replace('.', ',')} €</span>
            </div>
            <button onClick={onCheckout} style={{
              width: '100%', padding: 12, background: '#185FA5', color: '#fff',
              border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 500,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
            }}>
              🔒 Payer en sécurité
            </button>
            <p style={{ fontSize: 11, color: '#9CA3AF', textAlign: 'center', marginTop: 8 }}>
              Téléchargement immédiat après paiement · Stripe
            </p>
          </>
        )}
      </div>
    </>
  );
}
