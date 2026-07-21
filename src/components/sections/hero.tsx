"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Calendar, Bot, Star } from "lucide-react";
import { stats } from "@/lib/data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-badge", { y: 20, opacity: 0, duration: 0.6 })
        .from(
          ".hero-word",
          { yPercent: 120, opacity: 0, stagger: 0.15, duration: 1 },
          "-=0.3"
        )
        .from(
          ".hero-desc",
          { y: 30, opacity: 0, duration: 0.8 },
          "-=0.5"
        )
        .from(
          ".hero-cta",
          { y: 30, opacity: 0, stagger: 0.1, duration: 0.6 },
          "-=0.4"
        )
        .from(
          ".hero-stat",
          { y: 30, opacity: 0, stagger: 0.1, duration: 0.5 },
          "-=0.3"
        );

      gsap.to(".floating-card", {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      });

      gsap.to(".hero-glow", {
        scale: 1.2,
        opacity: 0.4,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".orbit-dot", {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
        transformOrigin: "0px 200px",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden mesh-bg pt-32"
    >
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="hero-glow absolute top-1/4 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <div className="hero-glow absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-accent/15 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <div className="hero-badge inline-flex">
              <Badge variant="primary" className="mb-6 px-4 py-2">
                <Bot className="h-3.5 w-3.5" />
                AI-Powered Booking Experience
              </Badge>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="block overflow-hidden">
                <span className="hero-word inline-block">Beauty</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-word inline-block">meets</span>{" "}
                <span className="hero-word inline-block text-gradient">AI</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-word inline-block text-gradient-gold">
                  brilliance
                </span>
              </span>
            </h1>

            <p className="hero-desc mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted lg:mx-0">
              Book your next salon appointment in seconds with our AI assistant.
              Expert stylists, luxury treatments, and a seamless experience —
              all at your fingertips.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <div className="hero-cta">
                <Button variant="primary" size="lg" asChild>
                  <Link href="/booking">
                    <Calendar className="h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
              </div>
              <div className="hero-cta">
                <Button variant="glass" size="lg" asChild>
                  <Link href="#services">
                    <Sparkles className="h-5 w-5" />
                    Explore Services
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="hero-stat text-center lg:text-left">
                  <div className="text-2xl">{stat.icon}</div>
                  <div className="mt-1 font-display text-2xl font-bold text-gradient">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto h-[500px] w-[500px]">
              <div className="absolute inset-0 rounded-full border border-border/50" />
              <div className="absolute inset-8 rounded-full border border-border/30" />
              <div className="absolute inset-16 rounded-full border border-border/20" />

              <div className="orbit-dot absolute top-0 left-1/2 -translate-x-1/2">
                <div className="floating-card glass flex h-24 w-24 flex-col items-center justify-center rounded-2xl">
                  <Bot className="h-8 w-8 text-primary-glow" />
                  <span className="mt-1 text-[10px] font-medium">AI Book</span>
                </div>
              </div>

              <div className="floating-card glass absolute top-1/2 left-0 -translate-y-1/2 flex h-28 w-28 flex-col items-center justify-center rounded-3xl">
                <span className="text-3xl">💇</span>
                <span className="mt-1 text-[10px] font-medium">Hair</span>
              </div>

              <div className="floating-card glass absolute top-1/2 right-0 -translate-y-1/2 flex h-28 w-28 flex-col items-center justify-center rounded-3xl">
                <span className="text-3xl">💅</span>
                <span className="mt-1 text-[10px] font-medium">Nails</span>
              </div>

              <div className="floating-card glass absolute bottom-0 left-1/2 -translate-x-1/2 flex h-28 w-28 flex-col items-center justify-center rounded-3xl">
                <span className="text-3xl">✨</span>
                <span className="mt-1 text-[10px] font-medium">Glow</span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-strong flex h-44 w-44 flex-col items-center justify-center rounded-full glow-primary">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-primary">
                    <Sparkles className="h-14 w-14 text-white" />
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-card glass absolute -bottom-4 -left-4 flex items-center gap-3 rounded-2xl px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20">
                <Star className="h-5 w-5 fill-gold text-gold" />
              </div>
              <div>
                <div className="text-sm font-semibold">4.9 Rating</div>
                <div className="text-xs text-muted">12,000+ reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
