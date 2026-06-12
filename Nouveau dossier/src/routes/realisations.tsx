import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/realisations")({
  head: () => ({
    meta: [
      { title: "Réalisations — Prism Agency Web" },
      { name: "description", content: "Découvrez nos projets de création de sites web : vitrine, e-commerce, refonte. Des designs modernes et performants." },
      { property: "og:title", content: "Réalisations — Prism Agency Web" },
      { property: "og:description", content: "Quelques exemples de sites web créés par notre agence." },
    ],
    links: [{ rel: "canonical", href: "/realisations" }],
  }),
  component: Realisations,
});

const projects = [
  { title: "Studio Lumière", tag: "Site vitrine · Photographe", color: "from-rose-500/30 to-orange-500/20" },
  { title: "Café des Arts", tag: "Site vitrine · Restaurant", color: "from-amber-500/30 to-red-500/20" },
  { title: "Boutique Nova", tag: "E-commerce · Mode", color: "from-pink-500/30 to-fuchsia-500/20" },
  { title: "Atelier Bois & Fer", tag: "Site vitrine · Artisan", color: "from-emerald-500/30 to-cyan-500/20" },
  { title: "Coach Performance", tag: "Landing page · Coach sportif", color: "from-red-500/30 to-yellow-500/20" },
  { title: "Cabinet Sérénité", tag: "Site vitrine · Avocat", color: "from-blue-500/30 to-indigo-500/20" },
];

function Realisations() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.25em] mb-4">Nos réalisations</p>
          <h1 className="text-4xl sm:text-5xl font-bold">Des projets pensés pour performer</h1>
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
            Chaque site est unique : design sur-mesure, performances irréprochables
            et un référencement optimisé pour faire grandir votre activité.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="group rounded-2xl border border-border overflow-hidden bg-card hover:border-primary/60 transition">
              <div className={`aspect-[4/3] bg-gradient-to-br ${p.color} relative flex items-center justify-center`}>
                <span className="font-display text-2xl font-bold text-foreground/80 px-6 text-center">
                  {p.title}
                </span>
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition" />
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{p.tag}</p>
                </div>
                <ExternalLink size={18} className="text-muted-foreground group-hover:text-primary" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center rounded-3xl border border-primary/30 bg-gradient-to-br from-card to-background p-10 shadow-glow">
          <h2 className="text-2xl font-bold">Votre projet pourrait être le prochain</h2>
          <p className="mt-3 text-muted-foreground">Parlons-en autour d'un café (ou d'un appel) ☕</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
            Démarrer mon projet <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
