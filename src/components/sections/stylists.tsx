"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Star, Sparkles } from "lucide-react";
import { stylists } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Stylists() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".stylist-card", {
        y: 60,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stylists-grid",
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="stylists" className="relative py-24">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Badge variant="accent" className="mb-4">
            Meet the Team
          </Badge>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            World-class <span className="text-gradient">artists</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Our stylists are masters of their craft, trained at the finest
            academies and passionate about making you look extraordinary.
          </p>
        </div>

        <div className="stylists-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stylists.map((stylist) => (
            <div
              key={stylist.id}
              className="stylist-card group relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-glow-accent"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-5xl">
                  {stylist.image}
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold">
                    {stylist.name}
                  </h3>
                  <p className="text-sm text-primary-glow">{stylist.role}</p>
                  <div className="mt-1 flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    <span className="text-sm font-medium">{stylist.rating}</span>
                    <span className="text-xs text-muted">
                      ({stylist.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {stylist.bio}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {stylist.specialties.map((spec) => (
                  <Badge key={spec} variant="default">
                    {spec}
                  </Badge>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="text-xs text-muted">
                  {stylist.experience} years experience
                </span>
                <Link
                  href="/booking"
                  className="flex items-center gap-1 text-sm font-medium text-primary-glow transition-colors hover:text-primary"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Book with {stylist.name.split(" ")[0]}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
