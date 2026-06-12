import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles, Rocket, Search, ShieldCheck, Smartphone, Gauge } from "lucide-react";
import logoAsset from "@/assets/prism-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prism Agency Web — Création de sites web à partir de 389€" },
      { name: "description", content: "Sites web sur-mesure, rapides et optimisés SEO. Vitrine, e-commerce, refonte. Devis gratuit en 24h. À partir de 389€." },
      { property: "og:title", content: "Prism Agency Web — Création de sites web sur-mesure" },
      { property: "og:description", content: "Sites modernes, rapides et optimisés SEO à partir de 389€." },
      { name: "twitter:title", content: "Prism Agency Web" },
      { name: "twitter:description", content: "Création de sites web sur-mesure à partir de 389€." },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.04)_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-[0.25em] mb-5">
              Sites web sur-mesure
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Un site web qui <span className="text-primary">révèle votre image</span> et développe votre activité.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Nous créons des sites modernes, rapides et optimisés pour attirer
              plus de clients et booster votre visibilité. À partir de <span className="text-foreground font-semibold">389€</span>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/prestations" className="inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90">
                Découvrir nos offres <ArrowRight size={16} />
              </Link>
              <Link to="/realisations" className="inline-flex items-center gap-2 rounded-md border border-border bg-card/50 px-6 py-3 text-sm font-semibold text-foreground hover:bg-card">
                Nos réalisations
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
              <span className="flex items-center gap-2"><ShieldCheck size={14} className="text-primary" /> Devis gratuit</span>
              <span className="flex items-center gap-2"><Rocket size={14} className="text-primary" /> Livraison rapide</span>
              <span className="flex items-center gap-2"><Search size={14} className="text-primary" /> SEO inclus</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 bg-primary/20 blur-3xl rounded-full" />
            <img src={logoAsset.url} alt="Logo Prism Agency Web" className="relative mx-auto w-full max-w-md drop-shadow-[0_0_60px_rgba(220,40,40,0.5)]" />
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.25em] mb-3">Nos prestations</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Tout ce dont vous avez besoin pour briller en ligne</h2>
          <p className="mt-4 text-muted-foreground">Une équipe agile pour donner vie à vos projets digitaux.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, title: "Sites vitrines", desc: "Présentez votre activité avec un site élégant et performant.", price: "à partir de 389€" },
            { icon: Rocket, title: "Sites e-commerce", desc: "Vendez en ligne avec une boutique optimisée pour convertir.", price: "à partir de 890€" },
            { icon: Gauge, title: "Refonte de site", desc: "Modernisez votre site existant et boostez votre image.", price: "à partir de 490€" },
            { icon: Search, title: "SEO & visibilité", desc: "Apparaissez en première page de Google et attirez des clients.", price: "à partir de 190€" },
            { icon: Smartphone, title: "Responsive design", desc: "Un rendu parfait sur mobile, tablette et ordinateur.", price: "inclus" },
            { icon: ShieldCheck, title: "Maintenance", desc: "Mises à jour, sauvegardes et support technique mensuel.", price: "29€ / mois" },
          ].map(({ icon: Icon, title, desc, price }) => (
            <div key={title} className="group rounded-xl border border-border bg-card p-6 shadow-card hover:border-primary/60 transition">
              <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-lg">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              <p className="mt-4 text-primary text-sm font-semibold">{price}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/prestations" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            Voir toutes les prestations <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Process */}
      <section className="bg-card/40 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-primary text-xs font-semibold uppercase tracking-[0.25em] mb-3">Notre méthode</p>
            <h2 className="text-3xl sm:text-4xl font-bold">Un process simple et transparent</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Échange", d: "On discute de votre projet et de vos objectifs." },
              { n: "02", t: "Maquettes", d: "On vous propose un design unique et moderne." },
              { n: "03", t: "Développement", d: "On code votre site avec les meilleures technologies." },
              { n: "04", t: "Mise en ligne", d: "Votre site est lancé et optimisé pour Google." },
            ].map((s) => (
              <div key={s.n} className="relative rounded-xl border border-border bg-background p-6">
                <span className="text-primary font-display text-3xl font-bold">{s.n}</span>
                <h3 className="mt-2 font-semibold text-lg">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-card to-background p-10 md:p-16 text-center shadow-glow">
          <h2 className="text-3xl sm:text-4xl font-bold">Prêt à lancer votre projet ?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Contactez-nous pour un devis gratuit, sans engagement. Réponse sous 24h.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
              Devis gratuit <ArrowRight size={16} />
            </Link>
            <a href="tel:0650036877" className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-sm font-semibold">
              06 50 03 68 77
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
