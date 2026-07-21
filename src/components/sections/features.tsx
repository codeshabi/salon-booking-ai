"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Bot, Calendar, Bell, CreditCard, Sparkles, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const features = [
  {
    icon: Bot,
    title: "AI Conversational Booking",
    description:
      "Just tell our AI what you want — it understands natural language and finds the perfect appointment for you.",
    color: "primary",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description:
      "Real-time availability with intelligent stylist matching based on your preferences and service history.",
    color: "accent",
  },
  {
    icon: Bell,
    title: "Automated Reminders",
    description:
      "Never miss an appointment. AI sends personalized SMS and email reminders at the perfect time.",
    color: "gold",
  },
  {
    icon: CreditCard,
    title: "Seamless Payments",
    description:
      "Secure checkout with Stripe. Pay online or in-salon — your choice, always encrypted.",
    color: "primary",
  },
  {
    icon: Sparkles,
    title: "Personalized Recommendations",
    description:
      "Our AI learns your preferences and suggests treatments you'll love based on your style and history.",
    color: "accent",
  },
  {
    icon: Shield,
    title: "Satisfaction Guaranteed",
    description:
      "Not happy with your service? Our AI support team will make it right, instantly.",
    color: "gold",
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".feature-card", {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%",
        },
      });

      gsap.from(".feature-showcase", {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".feature-showcase",
          start: "top 85%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <Badge variant="primary" className="mb-4">
            Why Aurea
          </Badge>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            An experience powered by <span className="text-gradient">AI</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            We've reimagined every step of the salon journey with intelligent
            technology that puts you first.
          </p>
        </div>

        <div className="features-grid mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="feature-card group relative overflow-hidden rounded-3xl border border-border bg-gradient-surface p-6 transition-all duration-300 hover:border-primary/40"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-${feature.color}/15 transition-transform group-hover:scale-110`}
              >
                <feature.icon
                  className={`h-7 w-7 text-${feature.color === "primary" ? "primary-glow" : feature.color}`}
                />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="feature-showcase mt-16 overflow-hidden rounded-3xl border border-border bg-gradient-surface p-8 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <Badge variant="gold" className="mb-4">
                AI Assistant Demo
              </Badge>
              <h3 className="font-display text-3xl font-bold">
                Just say what you want
              </h3>
              <p className="mt-3 text-muted">
                Our AI assistant understands natural language. No more clicking
                through menus — just tell it what you need and it handles the
                rest.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Book a haircut with Isabella next Friday afternoon",
                  "I need a gel manicure and pedicure this weekend",
                  "Reschedule my facial to next week",
                ].map((msg) => (
                  <div
                    key={msg}
                    className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3"
                  >
                    <Bot className="h-4 w-4 shrink-0 text-primary-glow" />
                    <span className="text-sm text-muted">"{msg}"</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-border bg-surface-2 p-6">
                <div className="flex items-center gap-2 border-b border-border pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Aurea AI</div>
                    <div className="text-xs text-success">● Online</div>
                  </div>
                </div>
                <div className="space-y-4 pt-4">
                  <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-primary px-4 py-2.5 text-sm text-white">
                    I want a haircut next Friday afternoon
                  </div>
                  <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-surface px-4 py-2.5 text-sm">
                    Perfect! I found 3 available slots with Isabella (our top-rated
                    stylist) on Friday:
                    <div className="mt-2 space-y-1.5">
                      <div className="rounded-lg bg-surface-2 px-3 py-1.5 text-xs">
                        2:00 PM — 3:00 PM ✓ Available
                      </div>
                      <div className="rounded-lg bg-surface-2 px-3 py-1.5 text-xs">
                        3:30 PM — 4:30 PM ✓ Available
                      </div>
                      <div className="rounded-lg bg-surface-2 px-3 py-1.5 text-xs">
                        5:00 PM — 6:00 PM ✓ Available
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-primary-glow">
                      Shall I book 2:00 PM for you?
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
