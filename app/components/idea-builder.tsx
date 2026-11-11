"use client";

import { FormEvent, useState } from "react";

type Project = {
  id: string;
  name: string;
  summary: string;
  audience: string;
  features: string[];
  nextStep: string;
};

export default function IdeaBuilder() {
  const [idea, setIdea] = useState("");
  const [project, setProject] = useState<Project | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setProject(null);
    setLoading(true);

    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });
      const data: Project | { error: string } = await response.json();

      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "La création a échoué.");
      }

      setProject(data);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Une erreur est survenue. Réessayez.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="builder-layout">
      <form className="idea-form" onSubmit={handleSubmit}>
        <label htmlFor="idea">Quelle idée voulez-vous concrétiser ?</label>
        <textarea
          id="idea"
          name="idea"
          maxLength={500}
          minLength={10}
          onChange={(event) => setIdea(event.target.value)}
          placeholder="Ex. Une plateforme qui aide les petits restaurants à gérer leurs réservations et fidéliser leurs clients…"
          required
          value={idea}
        />
        <div className="form-footer">
          <span>{idea.length}/500 caractères</span>
          <button className="button button-primary" disabled={loading} type="submit">
            {loading ? "Création…" : "Structurer mon idée"} <span aria-hidden="true">→</span>
          </button>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
      </form>

      <aside className={`project-preview${project ? " has-project" : ""}`} aria-live="polite">
        {project ? (
          <>
            <div className="preview-header"><span className="preview-icon">✳</span><span>VOTRE FICHE PROJET</span><span className="preview-status">BROUILLON</span></div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="preview-detail"><span>POUR QUI</span><strong>{project.audience}</strong></div>
            <div className="preview-detail"><span>FONCTIONNALITÉS DE DÉPART</span><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>
            <div className="preview-next"><span>PROCHAINE ÉTAPE</span><strong>{project.nextStep}</strong></div>
            <small className="prototype-note">Fiche de démonstration · aucune donnée n’est encore enregistrée.</small>
          </>
        ) : (
          <>
            <div className="preview-header"><span className="preview-icon">✳</span><span>APERÇU DU PROJET</span><span className="preview-status">EN ATTENTE</span></div>
            <div className="empty-preview"><span className="empty-sparkle">✦</span><h3>Votre prochaine idée<br />commence ici.</h3><p>Votre fiche projet apparaîtra ici après avoir décrit votre idée.</p></div>
            <div className="preview-skeleton"><i /><i /><i /></div>
          </>
        )}
      </aside>
    </div>
  );
}
