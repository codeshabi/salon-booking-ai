import Link from "next/link";
import { Sparkles, X, Heart, Share2, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Services: ["Hair Styling", "Color & Highlights", "Skincare", "Nails", "Spa", "Makeup"],
  Company: ["About Us", "Our Team", "Careers", "Press", "Blog"],
  Support: ["Contact", "FAQ", "Cancellation Policy", "Gift Cards", "Membership"],
};

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-primary">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-2xl font-bold">Aurea</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              The future of salon experiences. AI-powered booking, expert stylists,
              and luxury treatments — all in one place.
            </p>
            <div className="mt-6 flex gap-3">
              {[X, Heart, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 text-muted transition-all hover:border-primary/50 hover:text-primary-glow"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {title}
              </h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-6 text-sm text-muted">
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> hello@aurea.salon
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> (555) 123-4567
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> 123 Luxury Ave, NYC
            </span>
          </div>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Aurea Salon. Crafted with AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
