"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  Bot,
  X,
  Send,
  Sparkles,
  Calendar,
  Clock,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { services, stylists } from "@/lib/data";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

gsap.registerPlugin(useGSAP);

type Message = {
  role: "user" | "assistant";
  content: string;
  suggestions?: string[];
};

const initialMessages: Message[] = [
  {
    role: "assistant",
    content:
      "Hi! I'm Aurea, your AI booking assistant. ✨ I can help you book appointments, find the right service, or answer any questions. What are you looking for today?",
    suggestions: [
      "Book a haircut",
      "What services do you offer?",
      "I need a manicure this weekend",
    ],
  },
];

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useGSAP(
    () => {
      if (isOpen) {
        gsap.fromTo(
          chatRef.current,
          { y: 30, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
        );
      }
    },
    { dependencies: [isOpen], scope: chatRef }
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const message = text || input.trim();
    if (!message || loading) return;

    setHasInteracted(true);
    const userMsg: Message = { role: "user", content: message };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history: messages }),
      });

      if (!res.ok) throw new Error("Failed to get response");

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.content,
          suggestions: data.suggestions,
        },
      ]);

      if (data.action === "book" && data.serviceId) {
        toast.success("Let's get you booked!", {
          description: "Redirecting to booking page...",
        });
        setTimeout(() => {
          router.push(`/booking?service=${data.serviceId}`);
        }, 1500);
      }
    } catch {
      const fallback = generateFallback(message);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: fallback.content,
          suggestions: fallback.suggestions,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary glow-primary transition-transform hover:scale-110 active:scale-95"
        aria-label="Open AI assistant"
      >
        {isOpen ? (
          <X className="h-7 w-7 text-white" />
        ) : (
          <Bot className="h-7 w-7 text-white" />
        )}
        {!isOpen && !hasInteracted && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white">
            1
          </span>
        )}
      </button>

      {isOpen && (
        <div
          ref={chatRef}
          className="fixed bottom-24 right-6 z-50 flex h-[520px] w-[calc(100vw-3rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-border glass-strong"
        >
          <div className="flex items-center gap-3 border-b border-border bg-surface-2/50 px-5 py-4">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary">
              <Bot className="h-5 w-5 text-white" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-success" />
            </div>
            <div>
              <div className="font-display text-sm font-semibold">Aurea AI</div>
              <div className="text-xs text-success">● Online now</div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="ml-auto text-muted hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                    msg.role === "user"
                      ? "rounded-tr-sm bg-gradient-primary text-white"
                      : "rounded-tl-sm bg-surface-2 text-foreground"
                  )}
                >
                  {msg.content}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {msg.suggestions.map((sug) => (
                        <button
                          key={sug}
                          onClick={() => handleSend(sug)}
                          className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary-glow transition-all hover:bg-primary/20"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-2 w-2 rounded-full bg-muted"
                        style={{
                          animation: `pulse 1s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-border p-4">
            <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface-2 px-4 py-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask anything..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
              <button
                onClick={() => handleSend()}
                disabled={loading || !input.trim()}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary text-white transition-transform hover:scale-110 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-muted">
              Powered by AI • Book in seconds
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function generateFallback(message: string): {
  content: string;
  suggestions?: string[];
} {
  const lower = message.toLowerCase();

  if (lower.includes("book") || lower.includes("appointment")) {
    return {
      content:
        "I'd love to help you book! Here are some of our most popular services. Which one interests you?",
      suggestions: services
        .filter((s) => s.popular)
        .map((s) => `Book ${s.name}`),
    };
  }

  if (lower.includes("haircut") || lower.includes("hair")) {
    return {
      content:
        "Great choice! Our Signature Hair Cut & Style is $85 and takes about 60 minutes. Our top stylist Isabella is available this week. Want me to set that up?",
      suggestions: ["Yes, book it", "Show me other hair services"],
    };
  }

  if (lower.includes("nail") || lower.includes("manicure")) {
    return {
      content:
        "We have amazing nail services! Our Gel Manicure & Art is $65 with Aria, our nail art specialist. Shall I book it for you?",
      suggestions: ["Yes, book manicure", "Show pedicure options"],
    };
  }

  if (lower.includes("price") || lower.includes("cost") || lower.includes("how much")) {
    return {
      content:
        "Our services range from $65 to $250. Hair cuts start at $85, nails at $65, facials at $145, and spa treatments at $110. What are you interested in?",
      suggestions: ["Hair services", "Nail services", "Spa services"],
    };
  }

  if (lower.includes("stylist") || lower.includes("who")) {
    return {
      content: `We have ${stylists.length} expert stylists! Our top-rated ones are Isabella (hair color), Sophia (skincare), and Aria (nails). Who would you like to book with?`,
      suggestions: stylists
        .slice(0, 3)
        .map((s) => `Book with ${s.name.split(" ")[0]}`),
    };
  }

  return {
    content:
      "I can help you book appointments, find services, or answer questions about our salon. What would you like to do?",
    suggestions: ["Book an appointment", "See services", "Check prices"],
  };
}
