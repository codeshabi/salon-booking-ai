"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Clock, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDuration, cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const categories = [
  { key: "all", label: "All", icon: "✨" },
  { key: "hair", label: "Hair", icon: "💇" },
  { key: "nails", label: "Nails", icon: "💅" },
  { key: "skincare", label: "Skincare", icon: "🌿" },
  { key: "makeup", label: "Makeup", icon: "💄" },
  { key: "spa", label: "Spa", icon: "🕯️" },
];

export function Services({ onSelect }: { onSelect?: (id: string) => void }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".service-card", {
        y: 60,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".services-grid",
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="services" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Badge variant="primary" className="mb-4">
            Our Services
          </Badge>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Treatments crafted for <span className="text-gradient">you</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            From signature cuts to luxury spa experiences, every service is
            delivered by master professionals.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className="flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-muted transition-all hover:border-primary/50 hover:text-foreground"
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        <div className="services-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card group relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-glow"
            >
              {service.popular && (
                <Badge variant="gold" className="absolute top-4 right-4">
                  Popular
                </Badge>
              )}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-2 text-3xl">
                {service.image}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">
                {service.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="font-display text-2xl font-bold text-gradient">
                    {formatCurrency(service.price)}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(service.duration)}
                  </span>
                </div>
                <button
                  onClick={() => onSelect?.(service.id)}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl border border-border",
                    "transition-all group-hover:border-primary/50 group-hover:bg-primary/10"
                  )}
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
