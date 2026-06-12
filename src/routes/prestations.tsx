import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/prestations")({
  head: () => ({
    meta: [
      { title: "Prestations & tarifs — Prism Agency Web" },
      { name: "description", content: "Création de site vitrine, e-commerce, refonte, SEO et maintenance. Tarifs transparents à partir de 389€. Devis gratuit." },
      { property: "og:title", content: "Prestations & tarifs — Prism Agency Web" },
      { property: "og:description", content: "Sites vitrines, e-commerce, SEO. Tarifs clairs à partir de 389€." },
    ],
    links: [{ rel: "canonical", href: "/prestations" }],
  }),
  component: Prestations,
});

const offers = [
  {
    name: "Site Vitrine",
    price: "389€",
    tagline: "Idéal pour les indépendants & TPE",
    popular: false,
    features: [
      "Jusqu'à 5 pages personnalisées",
      "Design sur-mesure & responsive",
      "Formulaire de contact",
      "Référencement (SEO) de base",
      "Mise en ligne incluse",
      "1 mois de support gratuit",
    ],
  },
  {
    name: "Site Pro",
    price: "690€",
    tagline: "Pour les PME ambitieuses",
    popular: true,
    features: [
      "Jusqu'à 10 pages sur-mesure",
      "Design premium & animations",
      "Blog ou actualités intégré",
      "SEO avancé + Google Business",
      "Formulaire multi-étapes",
      "3 mois de support gratuit",
    ],
  },
  {
    name: "E-commerce",
    price: "890€",
    tagline: "Boutique en ligne complète",
    popular: false,
    features: [
      "Boutique illimitée (Stripe / PayPal)",
      "Gestion produits & stocks",
      "Tunnel de commande optimisé",
      "SEO produits inclus",
      "Tableau de bord vendeur",
      "Formation à l'utilisation",
    ],
  },
];

const addons = [
  { t: "Refonte de site existant", p: "à partir de 490€" },
  { t: "Optimisation SEO", p: "à partir de 190€" },
  { t: "Nom de domaine + hébergement", p: "à partir de 79€/an" },
  { t: "Maintenance mensuelle", p: "29€/mois" },
  { t: "Rédaction de contenu (par page)", p: "à partir de 39€" },
  { t: "Logo & identité visuelle", p: "à partir de 149€" },
];

function Prestations() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.25em] mb-4">Nos prestations</p>
          <h1 className="text-4xl sm:text-5xl font-bold">Des offres claires, des prix transparents</h1>
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
            Chaque projet est unique : nos formules s'adaptent à vos besoins et à votre budget.
            Tous nos sites sont 100% sur-mesure, sans abonnement caché.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {offers.map((o) => (
            <div
              key={o.name}
              className={`relative rounded-2xl border p-8 flex flex-col ${o.popular ? "border-primary bg-card shadow-glow" : "border-border bg-card"}`}
            >
              {o.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-gradient text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  Le plus choisi
                </span>
              )}
              <h3 className="text-2xl font-bold">{o.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{o.tagline}</p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gradient">{o.price}</span>
                <span className="text-muted-foreground text-sm">à partir de</span>
              </div>
              <ul className="mt-6 space-y-3 flex-1">
                {o.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check size={18} className="text-primary shrink-0 mt-0.5" /> <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold ${o.popular ? "bg-primary-gradient text-primary-foreground shadow-glow" : "border border-border hover:bg-secondary"}`}
              >
                Demander un devis <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Options & services complémentaires</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {addons.map((a) => (
            <div key={a.t} className="flex justify-between items-center rounded-xl border border-border bg-card p-5">
              <span className="font-medium">{a.t}</span>
              <span className="text-primary font-semibold text-sm whitespace-nowrap">{a.p}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-8">
          Tarifs indicatifs hors taxes. Devis personnalisé gratuit selon votre cahier des charges.
        </p>
      </section>
    </>
  );
}
