"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Calendar, Sparkles } from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".cta-content", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cta-section",
          start: "top 80%",
        },
      });

      gsap.to(".cta-glow", {
        scale: 1.3,
        opacity: 0.3,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="cta-section relative overflow-hidden rounded-[2.5rem] border border-border bg-gradient-surface px-8 py-16 text-center lg:px-16 lg:py-24">
          <div className="cta-glow absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]" />
          <div className="cta-glow absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[80px]" />

          <div className="cta-content relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary glow-primary">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h2 className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Ready for your <span className="text-gradient">glow up?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
              Book your appointment in seconds with our AI assistant. Your
              best self is just one conversation away.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button variant="primary" size="xl" asChild>
                <Link href="/booking">
                  <Calendar className="h-5 w-5" />
                  Book Now — It's Free
                </Link>
              </Button>
              <Button variant="glass" size="xl" asChild>
                <Link href="#services">
                  Browse Services
                </Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted">
              No credit card required • Cancel anytime • 4.9★ rated
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
