"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".testimonial-card", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".testimonials-grid",
          start: "top 80%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="testimonials" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Badge variant="gold" className="mb-4">
            Client Love
          </Badge>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Loved by <span className="text-gradient-gold">thousands</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Don't just take our word for it. Here's what our clients say about
            their Aurea experience.
          </p>
        </div>

        <div className="testimonials-grid mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="testimonial-card mb-6 break-inside-avoid rounded-3xl border border-border bg-gradient-surface p-6"
            >
              <Quote className="h-8 w-8 text-primary/30" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                "{testimonial.content}"
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-xl">
                  {testimonial.image}
                </div>
                <div>
                  <div className="text-sm font-semibold">{testimonial.name}</div>
                  <div className="text-xs text-muted">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
