import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & devis gratuit — Prism Agency Web" },
      { name: "description", content: "Contactez Prism Agency Web pour votre projet de site web. Devis gratuit sous 24h. Tél: 06 50 03 68 77 · prism.agency@outlook.fr" },
      { property: "og:title", content: "Contact — Prism Agency Web" },
      { property: "og:description", content: "Demandez votre devis gratuit. Réponse sous 24h." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const schema = z.object({
  name: z.string().trim().min(2, "Nom trop court").max(120),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Message trop court (min 10 caractères)").max(5000),
});

function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[issue.path[0] as string] = issue.message;
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      // Envoi par e-mail via FormSubmit vers prism.agency@outlook.fr (aucune config de domaine)
      const fd = new FormData();
      fd.append("name", parsed.data.name);
      fd.append("email", parsed.data.email);
      fd.append("phone", parsed.data.phone || "");
      fd.append("subject", parsed.data.subject || "");
      fd.append("message", parsed.data.message);
      fd.append("_subject", `Prism Agency — ${parsed.data.subject || "Nouveau message"}`);
      fd.append("_replyto", parsed.data.email);
      fd.append("_template", "table");
      fd.append("_captcha", "false");

      const res = await fetch("https://formsubmit.co/ajax/prism.agency@outlook.fr", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (!res.ok) throw new Error("Échec de l'envoi");

      // Sauvegarde best-effort en base (non bloquante)
      supabase.from("contact_messages").insert({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
      }).then(({ error }) => { if (error) console.warn("DB log failed", error); });

      toast.success("Message envoyé ! Nous vous répondons sous 24h.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Une erreur est survenue. Réessayez ou écrivez-nous directement.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.25em] mb-4">Contact</p>
          <h1 className="text-4xl sm:text-5xl font-bold">Parlons de votre projet</h1>
          <p className="mt-5 text-muted-foreground max-w-2xl mx-auto">
            Une question, un devis, un brief ? Remplissez le formulaire ou contactez-nous directement.
            Réponse garantie sous 24h.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Téléphone</p>
                <a href="tel:0650036877" className="font-semibold hover:text-primary">06 50 03 68 77</a>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                <a href="mailto:prism.agency@outlook.fr" className="font-semibold hover:text-primary break-all">
                  prism.agency@outlook.fr
                </a>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Zone</p>
                <p className="font-semibold">France · 100% à distance</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-primary-gradient p-6 text-primary-foreground shadow-glow">
            <p className="font-display font-bold text-xl">Devis gratuit sous 24h</p>
            <p className="text-sm mt-2 opacity-90">Sans engagement. Confidentialité garantie.</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-2 rounded-2xl border border-border bg-card p-8 space-y-5 shadow-card">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Nom complet *" error={errors.name}>
              <input value={form.name} onChange={update("name")} className="input" placeholder="Jean Dupont" required maxLength={120} />
            </Field>
            <Field label="Email *" error={errors.email}>
              <input type="email" value={form.email} onChange={update("email")} className="input" placeholder="jean@exemple.fr" required maxLength={255} />
            </Field>
            <Field label="Téléphone" error={errors.phone}>
              <input value={form.phone} onChange={update("phone")} className="input" placeholder="06 12 34 56 78" maxLength={30} />
            </Field>
            <Field label="Sujet" error={errors.subject}>
              <input value={form.subject} onChange={update("subject")} className="input" placeholder="Création site vitrine" maxLength={200} />
            </Field>
          </div>
          <Field label="Votre message *" error={errors.message}>
            <textarea
              value={form.message}
              onChange={update("message")}
              className="input min-h-[160px] resize-y"
              placeholder="Parlez-nous de votre projet : type de site, objectifs, délais..."
              required
              maxLength={5000}
            />
          </Field>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-primary-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow disabled:opacity-60"
          >
            {loading ? "Envoi..." : <>Envoyer le message <Send size={16} /></>}
          </button>
          <p className="text-xs text-muted-foreground">
            Vos données sont uniquement utilisées pour vous recontacter. Aucun spam.
          </p>
        </form>
      </section>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium mb-1.5 block">{label}</span>
      {children}
      {error && <span className="text-xs text-primary mt-1 block">{error}</span>}
    </label>
  );
}
