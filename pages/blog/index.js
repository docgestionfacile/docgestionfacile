import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ARTICLES = [
  { slug: 'comptabilite-micro-entreprise', cat: 'Comptabilité', title: 'Comment tenir sa comptabilité en micro-entreprise en 2024', excerpt: 'Obligations légales, outils gratuits et modèles prêts à l\'emploi pour gérer votre comptabilité d\'auto-entrepreneur sans stress.', read: '8 min' },
  { slug: 'creer-sci-familiale-sans-notaire', cat: 'SCI', title: 'Créer une SCI familiale : les étapes à suivre sans notaire', excerpt: 'Guide complet pour créer votre SCI familiale étape par étape, de la rédaction des statuts à l\'immatriculation au greffe.', read: '12 min' },
  { slug: 'embaucher-premier-salarie-tpe', cat: 'RH', title: 'Embaucher son premier salarié : guide complet pour les TPE', excerpt: 'Contrat, déclarations, fiche de paie... Tout ce qu\'il faut savoir avant de recruter votre premier employé.', read: '10 min' },
  { slug: 'modele-facture-conforme-2024', cat: 'Facturation', title: 'Modèle de facture conforme 2024 : mentions obligatoires', excerpt: 'Les mentions légales obligatoires sur une facture en France, les erreurs à éviter et un modèle gratuit téléchargeable.', read: '6 min' },
  { slug: 'sci-ir-ou-is-quel-regime-choisir', cat: 'SCI', title: 'SCI à l\'IR ou à l\'IS : quel régime fiscal choisir ?', excerpt: 'Comparatif complet des deux régimes fiscaux pour votre SCI : avantages, inconvénients et cas pratiques.', read: '15 min' },
  { slug: 'bilan-comptable-simplifie-tpe', cat: 'Comptabilité', title: 'Le bilan comptable simplifié pour les TPE : mode d\'emploi', excerpt: 'Comment établir votre bilan annuel simplifié sans comptable : actif, passif, résultat. Avec modèle Excel gratuit.', read: '9 min' },
];

const CAT_COLORS = {
  'Comptabilité': { bg: '#E6F1FB', color: '#0C447C' },
  'SCI': { bg: '#E1F5EE', color: '#085041' },
  'RH': { bg: '#FAEEDA', color: '#633806' },
  'Facturation': { bg: '#EAF3DE', color: '#27500A' },
};

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog — Guides et conseils gestion d'entreprise | GestionFacile.fr</title>
        <meta name="description" content="Guides pratiques pour les TPE et micro-entrepreneurs : comptabilité, facturation, RH, création SCI. Conseils gratuits." />
      </Head>

      <Navbar cartCount={0} onCartOpen={() => {}} />

      <div className="section">
        <div className="section-label">Blog</div>
        <h1 className="section-title">Guides et conseils gratuits</h1>
        <p className="section-sub">Pour vous aider à gérer votre entreprise au quotidien.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
          {ARTICLES.map(a => (
            <Link key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ height: '100%' }}>
                <span style={{ fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 99, background: CAT_COLORS[a.cat]?.bg, color: CAT_COLORS[a.cat]?.color, display: 'inline-block', width: 'fit-content' }}>
                  {a.cat}
                </span>
                <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{a.title}</div>
                <div style={{ fontSize: 13, color: '#6B7280', lineHeight: 1.6, flex: 1 }}>{a.excerpt}</div>
                <div style={{ fontSize: 12, color: '#9CA3AF' }}>⏱ {a.read} de lecture</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
