import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Lightbulb, Trophy, Users } from "lucide-react";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — Prism Agency Web" },
      { name: "description", content: "Prism Agency Web : une agence à taille humaine spécialisée en création de sites web. Créons, innovons, performons." },
      { property: "og:title", content: "À propos — Prism Agency Web" },
      { property: "og:description", content: "Découvrez Prism Agency Web : notre mission, nos valeurs, notre équipe." },
    ],
    links: [{ rel: "canonical", href: "/a-propos" }],
  }),
  component: APropos,
});

function APropos() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.25em] mb-4">À propos</p>
          <h1 className="text-4xl sm:text-5xl font-bold">Une agence à taille humaine, des résultats à grande échelle</h1>
          <p className="mt-6 text-muted-foreground max-w-3xl mx-auto text-lg">
            Prism Agency Web accompagne entrepreneurs, indépendants et entreprises dans
            la création de leur présence en ligne. Notre signature : des sites élégants,
            rapides et conçus pour convertir.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold">Notre mission</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Démocratiser l'accès à un web professionnel. Trop d'entrepreneurs talentueux
              restent invisibles parce qu'un site web semble inaccessible — trop cher, trop
              compliqué, trop technique. On a créé Prism pour changer ça.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Notre approche : un accompagnement humain, des tarifs honnêtes et des sites
              qui ne se contentent pas d'être beaux — ils font grandir votre business.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
            <p className="text-2xl font-display font-bold text-gradient">
              « Créons. Innovons. Performons. »
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Notre devise n'est pas qu'un slogan. C'est la méthode que nous appliquons
              à chaque projet, du premier échange à la mise en ligne.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Nos valeurs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { Icon: Heart, t: "Proximité", d: "Un interlocuteur dédié, à l'écoute du début à la fin." },
            { Icon: Lightbulb, t: "Créativité", d: "Chaque site est unique et reflète votre identité." },
            { Icon: Trophy, t: "Performance", d: "Vitesse, SEO et conversion : on optimise tout." },
            { Icon: Users, t: "Transparence", d: "Tarifs clairs, pas de mauvaise surprise." },
          ].map(({ Icon, t, d }) => (
            <div key={t} className="rounded-xl border border-border bg-card p-6 text-center">
              <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                <Icon size={22} />
              </div>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold">Travaillons ensemble</h2>
        <p className="mt-4 text-muted-foreground">
          Vous avez un projet en tête ? Parlons-en. Le premier échange est toujours offert.
        </p>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
          Me contacter
        </Link>
      </section>
    </>
  );
}
