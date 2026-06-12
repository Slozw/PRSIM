import { createFileRoute, Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Quels sont les tarifs de vos sites web ?",
    a: "Nos sites vitrines démarrent à 389€, les sites pro à 690€ et les e-commerce à 890€. Chaque devis est personnalisé selon votre projet — aucun frais caché, aucun abonnement obligatoire.",
  },
  {
    q: "Combien de temps pour créer un site ?",
    a: "Un site vitrine est livré en 1 à 2 semaines, un site e-commerce en 3 à 4 semaines. Tout dépend de la rapidité à laquelle vous nous fournissez vos contenus (textes, photos, logo).",
  },
  {
    q: "Mon site sera-t-il référencé sur Google ?",
    a: "Oui. Tous nos sites sont optimisés SEO dès la conception : balises meta, structure sémantique, vitesse, mobile, sitemap, robots.txt. Pour aller plus loin, nous proposons un pack SEO avancé.",
  },
  {
    q: "Le site fonctionnera-t-il sur mobile ?",
    a: "Absolument. Tous nos sites sont 100% responsive : ils s'adaptent parfaitement aux smartphones, tablettes et ordinateurs. Aujourd'hui, plus de 60% du trafic web est mobile.",
  },
  {
    q: "Puis-je modifier mon site moi-même après la livraison ?",
    a: "Oui, sur demande nous pouvons intégrer un système simple pour modifier vos textes, images et articles. Sinon, nous proposons une formule de maintenance à 29€/mois.",
  },
  {
    q: "Le nom de domaine et l'hébergement sont-ils inclus ?",
    a: "Ils peuvent l'être en option : 79€/an pour un nom de domaine .fr et un hébergement performant. Si vous en avez déjà, nous travaillons avec votre prestataire actuel.",
  },
  {
    q: "Que se passe-t-il après la mise en ligne ?",
    a: "Vous bénéficiez d'1 mois de support gratuit pour tout ajustement. Ensuite, nous restons disponibles pour des évolutions ponctuelles ou via un contrat de maintenance.",
  },
  {
    q: "Travaillez-vous avec des clients partout en France ?",
    a: "Oui. Nous travaillons 100% à distance avec des clients partout en France (et au-delà). Les échanges se font par téléphone, visio ou email selon votre préférence.",
  },
  {
    q: "Comment se passe le paiement ?",
    a: "30% à la commande pour démarrer, 70% à la livraison. Le paiement se fait par virement. Possibilité d'étaler en plusieurs fois sur demande.",
  },
  {
    q: "Comment obtenir un devis ?",
    a: "Remplissez simplement notre formulaire de contact ou appelez-nous au 06 50 03 68 77. Nous vous répondons sous 24h avec une proposition claire et chiffrée.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => {
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };
    return {
      meta: [
        { title: "FAQ — Questions fréquentes | Prism Agency Web" },
        { name: "description", content: "Toutes les réponses à vos questions sur la création de site web : tarifs, délais, SEO, maintenance." },
        { property: "og:title", content: "FAQ — Prism Agency Web" },
        { property: "og:description", content: "Toutes les réponses à vos questions sur la création de site web." },
      ],
      links: [{ rel: "canonical", href: "/faq" }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(jsonLd) },
      ],
    };
  },
  component: FAQ,
});

function FAQ() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.25em] mb-4">FAQ</p>
          <h1 className="text-4xl sm:text-5xl font-bold">Questions fréquentes</h1>
          <p className="mt-5 text-muted-foreground">
            Tout ce que vous devez savoir avant de démarrer votre projet web.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-xl border border-border bg-card px-5">
              <AccordionTrigger className="text-left font-semibold hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center rounded-2xl border border-border bg-card p-8">
          <h2 className="text-2xl font-bold">Une autre question ?</h2>
          <p className="mt-2 text-muted-foreground">On se fera un plaisir d'y répondre.</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow">
            Nous contacter
          </Link>
        </div>
      </section>
    </>
  );
}
