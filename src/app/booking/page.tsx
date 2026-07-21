"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { AIChatbot } from "@/components/ai-chatbot";
import { services, stylists, generateTimeSlots } from "@/lib/data";
import { useBookingStore, type BookingStep } from "@/store/booking";
import { formatCurrency, formatDuration, cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar,
  User,
  Mail,
  Phone,
  Sparkles,
  Loader2,
} from "lucide-react";
import { Reveal } from "@/components/animations/reveal";

const steps: { key: BookingStep; label: string; icon: typeof Clock }[] = [
  { key: "service", label: "Service", icon: Sparkles },
  { key: "stylist", label: "Stylist", icon: User },
  { key: "datetime", label: "Date & Time", icon: Calendar },
  { key: "confirm", label: "Confirm", icon: Check },
];

export default function BookingPage() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const store = useBookingStore();
  const [loading, setLoading] = useState(false);

  const selectedService = services.find((s) => s.id === store.selectedServiceId);
  const selectedStylist = stylists.find((s) => s.id === store.selectedStylistId);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  if (preselectedService && !store.selectedServiceId) {
    store.setService(preselectedService);
    store.setStep("stylist");
  }

  const timeSlots = useMemo(() => {
    if (!selectedDate || !selectedService) return [];
    return generateTimeSlots(selectedDate, selectedService.duration);
  }, [selectedDate, selectedService]);

  const availableSlots = timeSlots.filter((s) => s.available);

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPad = firstDay.getDay();
    const days: (Date | null)[] = [];
    for (let i = 0; i < startPad; i++) days.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) days.push(new Date(year, month, d));
    return days;
  }, [currentMonth]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentStepIndex = steps.findIndex((s) => s.key === store.step);

  const handleNext = () => {
    const next = steps[currentStepIndex + 1];
    if (next) store.setStep(next.key);
  };

  const handleBack = () => {
    const prev = steps[currentStepIndex - 1];
    if (prev) store.setStep(prev.key);
  };

  const canProceed = () => {
    switch (store.step) {
      case "service": return !!store.selectedServiceId;
      case "stylist": return !!store.selectedStylistId;
      case "datetime": return !!selectedDate && !!store.selectedTime;
      case "confirm": return !!store.customerName && !!store.customerEmail;
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: store.selectedServiceId,
          stylistId: store.selectedStylistId,
          date: selectedDate?.toISOString(),
          time: store.selectedTime,
          customerName: store.customerName,
          customerEmail: store.customerEmail,
          customerPhone: store.customerPhone,
          notes: store.notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      toast.success("Booking confirmed!", {
        description: `${selectedService?.name} on ${selectedDate?.toLocaleDateString()} at ${store.selectedTime}`,
      });
      store.reset();
      store.setStep("service");
    } catch {
      toast.error("Booking failed", { description: "Please try again" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 mesh-bg pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="text-center">
              <Badge variant="primary" className="mb-4">Book Your Appointment</Badge>
              <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Let's get you <span className="text-gradient">booked</span>
              </h1>
              <p className="mt-3 text-muted">Follow the steps below — it only takes a minute.</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex items-center justify-center gap-2 sm:gap-4">
              {steps.map((step, i) => (
                <div key={step.key} className="flex items-center">
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all",
                      i <= currentStepIndex
                        ? "border-primary bg-gradient-primary text-white"
                        : "border-border bg-surface text-muted"
                    )}
                  >
                    <step.icon className="h-4 w-4" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className={cn("h-0.5 w-8 sm:w-16", i < currentStepIndex ? "bg-primary" : "bg-border")} />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-center gap-2 sm:gap-4 text-xs">
              {steps.map((step, i) => (
                <span key={step.key} className={cn("w-10 sm:w-16 text-center", i === currentStepIndex ? "text-foreground font-medium" : "text-muted")}>
                  {step.label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <Card className="mt-8 min-h-[400px]">
              {store.step === "service" && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Choose a service</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => store.setService(service.id)}
                        className={cn(
                          "flex items-start gap-4 rounded-2xl border p-4 text-left transition-all",
                          store.selectedServiceId === service.id
                            ? "border-primary bg-primary/10 shadow-glow"
                            : "border-border bg-surface-2 hover:border-primary/40"
                        )}
                      >
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-surface text-3xl">{service.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{service.name}</h3>
                            {store.selectedServiceId === service.id && <Check className="h-4 w-4 text-primary-glow" />}
                          </div>
                          <p className="mt-1 text-xs text-muted">{service.description}</p>
                          <div className="mt-2 flex items-center gap-3">
                            <span className="font-bold text-gradient">{formatCurrency(service.price)}</span>
                            <span className="flex items-center gap-1 text-xs text-muted"><Clock className="h-3 w-3" />{formatDuration(service.duration)}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {store.step === "stylist" && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Pick your stylist</h2>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {stylists.map((stylist) => (
                      <button
                        key={stylist.id}
                        onClick={() => store.setStylist(stylist.id)}
                        className={cn(
                          "rounded-2xl border p-4 text-center transition-all",
                          store.selectedStylistId === stylist.id
                            ? "border-accent bg-accent/10 shadow-glow-accent"
                            : "border-border bg-surface-2 hover:border-accent/40"
                        )}
                      >
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-surface text-4xl">{stylist.image}</div>
                        <h3 className="mt-3 font-semibold">{stylist.name}</h3>
                        <p className="text-xs text-primary-glow">{stylist.role}</p>
                        <div className="mt-1 text-xs text-muted">⭐ {stylist.rating} ({stylist.reviews})</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {store.step === "datetime" && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Select date & time</h2>
                  <div className="mt-6 grid gap-8 lg:grid-cols-2">
                    <div>
                      <div className="flex items-center justify-between">
                        <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-surface-2">
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="font-medium">{currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                        <button onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border hover:bg-surface-2">
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-muted">
                        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <div key={i} className="py-2">{d}</div>)}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day, i) => {
                          if (!day) return <div key={i} />;
                          const isPast = day < today;
                          const isSunday = day.getDay() === 0;
                          const isSelected = selectedDate?.toDateString() === day.toDateString();
                          return (
                            <button
                              key={i}
                              disabled={isPast || isSunday}
                              onClick={() => { setSelectedDate(day); store.setTime(null); }}
                              className={cn(
                                "aspect-square rounded-lg text-sm transition-all",
                                isSelected ? "bg-gradient-primary text-white shadow-glow" : "hover:bg-surface-2",
                                (isPast || isSunday) && "cursor-not-allowed opacity-30"
                              )}
                            >
                              {day.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      {selectedDate ? (
                        <>
                          <p className="text-sm text-muted">{availableSlots.length} slots available on {selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                          <div className="mt-4 grid max-h-[300px] grid-cols-3 gap-2 overflow-y-auto">
                            {timeSlots.map((slot) => (
                              <button
                                key={slot.time}
                                disabled={!slot.available}
                                onClick={() => store.setTime(slot.time)}
                                className={cn(
                                  "rounded-lg border py-2 text-sm transition-all",
                                  !slot.available && "cursor-not-allowed border-border opacity-30",
                                  slot.available && store.selectedTime === slot.time && "border-primary bg-primary/10 text-primary-glow",
                                  slot.available && store.selectedTime !== slot.time && "border-border hover:border-primary/40"
                                )}
                              >
                                {slot.time}
                              </button>
                            ))}
                          </div>
                        </>
                      ) : (
                        <div className="flex h-full min-h-[200px] items-center justify-center text-center text-muted">
                          <div>
                            <Calendar className="mx-auto h-10 w-10 opacity-30" />
                            <p className="mt-2 text-sm">Select a date to see available times</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {store.step === "confirm" && (
                <div>
                  <h2 className="font-display text-2xl font-semibold">Confirm your booking</h2>
                  <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-border bg-surface-2 p-4">
                        <label className="flex items-center gap-2 text-sm text-muted"><User className="h-4 w-4" /> Full Name</label>
                        <input value={store.customerName} onChange={(e) => store.setCustomer({ name: e.target.value, email: store.customerEmail, phone: store.customerPhone })} placeholder="Jane Doe" className="mt-2 w-full bg-transparent text-sm outline-none" />
                      </div>
                      <div className="rounded-2xl border border-border bg-surface-2 p-4">
                        <label className="flex items-center gap-2 text-sm text-muted"><Mail className="h-4 w-4" /> Email</label>
                        <input type="email" value={store.customerEmail} onChange={(e) => store.setCustomer({ name: store.customerName, email: e.target.value, phone: store.customerPhone })} placeholder="jane@example.com" className="mt-2 w-full bg-transparent text-sm outline-none" />
                      </div>
                      <div className="rounded-2xl border border-border bg-surface-2 p-4">
                        <label className="flex items-center gap-2 text-sm text-muted"><Phone className="h-4 w-4" /> Phone</label>
                        <input value={store.customerPhone} onChange={(e) => store.setCustomer({ name: store.customerName, email: store.customerEmail, phone: e.target.value })} placeholder="(555) 123-4567" className="mt-2 w-full bg-transparent text-sm outline-none" />
                      </div>
                    </div>

                    <div className="rounded-2xl border border-border bg-gradient-surface p-5">
                      <h3 className="font-display font-semibold">Booking Summary</h3>
                      <div className="mt-4 space-y-3 text-sm">
                        <div className="flex justify-between"><span className="text-muted">Service</span><span className="font-medium">{selectedService?.name}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Stylist</span><span className="font-medium">{selectedStylist?.name}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Date</span><span className="font-medium">{selectedDate?.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Time</span><span className="font-medium">{store.selectedTime}</span></div>
                        <div className="flex justify-between"><span className="text-muted">Duration</span><span className="font-medium">{formatDuration(selectedService?.duration || 0)}</span></div>
                        <div className="border-t border-border pt-3 flex justify-between"><span className="text-muted">Total</span><span className="font-display text-xl font-bold text-gradient">{formatCurrency(selectedService?.price || 0)}</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-6 flex items-center justify-between">
              <Button variant="ghost" size="lg" onClick={handleBack} disabled={currentStepIndex === 0}>
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
              {store.step === "confirm" ? (
                <Button variant="primary" size="lg" onClick={handleConfirm} disabled={!canProceed() || loading}>
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" />}
                  {loading ? "Confirming..." : "Confirm Booking"}
                </Button>
              ) : (
                <Button variant="primary" size="lg" onClick={handleNext} disabled={!canProceed()}>
                  Continue <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </>
  );
}
