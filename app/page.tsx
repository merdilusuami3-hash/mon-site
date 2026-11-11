import Link from "next/link";
import IdeaBuilder from "@/app/components/idea-builder";

const features = [
  {
    number: "01",
    title: "De l’idée au plan",
    description:
      "Décrivez le problème que vous voulez résoudre et clarifiez votre première version.",
  },
  {
    number: "02",
    title: "Tout au même endroit",
    description:
      "Retrouvez vos projets, leurs fonctionnalités et les prochaines étapes dans un studio unique.",
  },
  {
    number: "03",
    title: "Prêt pour la suite",
    description:
      "Une base pensée pour accueillir bientôt la génération de code, les paiements et la mise en ligne.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="maxbus.com, accueil">
          <span className="brand-mark">M</span>
          <span>maxbus<span className="brand-light">.com</span></span>
        </Link>
        <nav className="top-nav" aria-label="Navigation principale">
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#studio">Le studio</a>
        </nav>
        <a className="top-cta" href="#studio">Essayer le studio <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot" /> VOTRE PROCHAIN PROJET COMMENCE ICI</span>
          <h1>Une idée mérite<br />de <span className="gradient-text">devenir réelle.</span></h1>
          <p>
            Passez de l’intuition à un projet SaaS clair. Décrivez votre idée,
            obtenez un premier plan et construisez la suite à votre rythme.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#studio">Créer mon premier projet <span aria-hidden="true">→</span></a>
            <a className="text-link" href="#fonctionnalites">Découvrir le studio <span aria-hidden="true">↓</span></a>
          </div>
          <div className="trust-line"><span className="avatar-stack" aria-hidden="true"><i>M</i><i>A</i><i>K</i></span><span>Un espace pour faire grandir vos idées.</span></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="hero-card">
            <div className="card-top"><span className="window-dots"><i /><i /><i /></span><span className="card-label">NOUVEAU PROJET</span><span className="card-menu">···</span></div>
            <div className="sparkle">✳</div>
            <p className="card-kicker">VOTRE IDÉE, EN MOUVEMENT</p>
            <h2>Le début de<br />quelque chose.</h2>
            <div className="mini-prompt"><span>✦</span><span>Une plateforme pour…</span><span className="prompt-arrow">↗</span></div>
            <div className="card-bottom"><span><i className="tiny-dot" /> Espace de création</span><span>01 / 03</span></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon">✦</span><span><b>Une idée claire</b><small>La première étape</small></span></div>
          <div className="floating-note note-bottom"><span className="note-check">✓</span><span><b>Votre projet prend forme</b><small>À votre rythme, sans pression</small></span></div>
        </div>
      </section>

      <section className="metrics" aria-label="Étapes de création">
        <div><span className="metric-number">01</span><span>Décrivez votre idée</span></div>
        <span className="metric-divider" />
        <div><span className="metric-number">02</span><span>Structurez votre projet</span></div>
        <span className="metric-divider" />
        <div><span className="metric-number">03</span><span>Préparez le lancement</span></div>
      </section>

      <section className="builder-section" id="studio">
        <div className="section-heading">
          <span className="eyebrow">LE STUDIO · VERSION 01</span>
          <h2>Commençons par votre idée.</h2>
          <p>Quelques mots suffisent pour créer votre première fiche projet.</p>
        </div>
        <IdeaBuilder />
      </section>

      <section className="features-section" id="fonctionnalites">
        <div className="section-heading">
          <span className="eyebrow">UN ESPACE POUR CONSTRUIRE</span>
          <h2>Moins de friction.<br /><span className="gradient-text">Plus de projets lancés.</span></h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <span className="feature-number">{feature.number}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <Link className="brand" href="/" aria-label="maxbus.com, accueil"><span className="brand-mark">M</span><span>maxbus<span className="brand-light">.com</span></span></Link>
        <span>Un projet à la fois. © 2026 maxbus.com</span>
        <a href="#studio">Créer un projet <span aria-hidden="true">↑</span></a>
      </footer>
    </main>
  );
}
