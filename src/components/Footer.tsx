import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logoAsset from "@/assets/prism-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <img src={logoAsset.url} alt="Prism Agency Web" className="h-10 w-10 object-contain" />
            <span className="font-display font-bold tracking-wider">PRISM <span className="text-primary">AGENCY</span></span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Créons. Innovons. Performons. Agence web spécialisée en création de sites
            modernes, rapides et optimisés SEO.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Navigation</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary">Accueil</Link></li>
            <li><Link to="/prestations" className="hover:text-primary">Prestations</Link></li>
            <li><Link to="/realisations" className="hover:text-primary">Réalisations</Link></li>
            <li><Link to="/a-propos" className="hover:text-primary">À propos</Link></li>
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-primary" />
              <a href="tel:0650036877" className="hover:text-foreground">06 50 03 68 77</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-primary" />
              <a href="mailto:prism.agency@outlook.fr" className="hover:text-foreground break-all">
                prism.agency@outlook.fr
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              <span>France · 100% à distance</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">Prêt à démarrer ?</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Demandez votre devis gratuit, réponse sous 24h.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary-gradient px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
          >
            Demander un devis
          </Link>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Prism Agency Web. Tous droits réservés.</p>
          <p>Créons. Innovons. Performons.</p>
        </div>
      </div>
    </footer>
  );
}
