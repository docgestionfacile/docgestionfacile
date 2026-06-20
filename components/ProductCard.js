import { CAT_COLORS, CAT_LABELS } from '../data/products';

export default function ProductCard({ product, onAdd, inCart }) {
  const colors = CAT_COLORS[product.cat];
  return (
    <div className="card">
      <span className="badge" style={{ background: colors.bg, color: colors.text }}>
        {CAT_LABELS[product.cat]}
      </span>
      <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.4 }}>{product.name}</div>
      <div style={{ fontSize: 12, color: '#6B7280', lineHeight: 1.6, flex: 1 }}>{product.desc}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid #E5E7EB', marginTop: 4 }}>
        <span style={{ fontSize: 16, fontWeight: 600 }}>{product.price.toFixed(2).replace('.', ',')} €</span>
        <button
          onClick={() => onAdd(product)}
          style={{
            fontSize: 12, fontWeight: 500, padding: '5px 12px',
            borderRadius: 6, border: 'none', cursor: 'pointer',
            background: inCart ? '#1D9E75' : '#185FA5',
            color: '#fff', transition: 'background 0.2s'
          }}
        >
          {inCart ? 'Ajouté ✓' : 'Ajouter'}
        </button>
      </div>
    </div>
  );
}
