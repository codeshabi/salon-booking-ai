"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, User, Sparkles, Trash2, Loader2, CheckCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { toast } from "sonner";
import { Reveal } from "@/components/animations/reveal";

const fakeBookings = [
  {
    id: "bkg-001",
    service: { name: "Signature Hair Cut & Style", icon: "✂️" },
    stylist: { name: "Isabella Rossi", image: "👩🦰" },
    date: new Date("2026-07-25T14:00:00"),
    duration: 60,
    price: 85,
    status: "confirmed",
  },
  {
    id: "bkg-002",
    service: { name: "Luxury Gel Manicure", icon: "💅" },
    stylist: { name: "Aria Patel", image: "👩" },
    date: new Date("2026-07-28T11:30:00"),
    duration: 75,
    price: 65,
    status: "pending",
  },
  {
    id: "bkg-003",
    service: { name: "Anti-Aging Facial", icon: "✨" },
    stylist: { name: "Sophia Laurent", image: "👩🦱" },
    date: new Date("2026-08-01T16:00:00"),
    duration: 90,
    price: 145,
    status: "confirmed",
  },
];

export default function DashboardPage() {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleCancel = async (id: string) => {
    setLoading(true);
    try {
      await new Promise((res) => setTimeout(res, 1000));
      toast.success("Booking cancelled");
    } catch {
      toast.error("Failed to cancel");
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await new Promise((res) => setTimeout(res, 1500));
    } finally {
      setRefreshing(false);
    }
  };

  const formatDateTime = (date: Date) => ({
    date: date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
    time: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
  });

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-border px-6 bg-surface/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-primary">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold">Dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleRefresh} disabled={refreshing}>
            {refreshing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            Refresh
          </Button>
          <Button variant="primary" size="sm" asChild>
            <Link href="/booking">
              <Calendar className="h-4 w-4" /> Book Now
            </Link>
          </Button>
        </div>
      </div>

      <main className="pt-16 pb-12">
        <div className="mx-auto max-w-5xl px-6 space-y-10">
          <Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
              {[
                { icon: <Calendar className="h-6 w-6 text-primary" />, bg: "bg-primary/10", label: "Upcoming", value: fakeBookings.filter((b) => b.status === "confirmed").length, sub: "appointments" },
                { icon: <CheckCircle className="h-6 w-6 text-success" />, bg: "bg-success/10", label: "Completed", value: fakeBookings.filter((b) => b.status === "completed").length, sub: "services" },
                { icon: <User className="h-6 w-6 text-accent" />, bg: "bg-accent/10", label: "Loyalty", value: "GOLD", sub: "member since 2025" },
                { icon: <Sparkles className="h-6 w-6 text-gold" />, bg: "bg-gold/10", label: "Saved", value: "$240", sub: "this year" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-border bg-gradient-surface p-6">
                  <div className="flex items-center justify-center mb-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>{stat.icon}</div>
                  </div>
                  <h3 className="font-display font-semibold">{stat.label}</h3>
                  <p className="mt-2 text-2xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-xs text-muted">{stat.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Card className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-2xl font-semibold">Upcoming Appointments</h2>
                    <Button variant="outline" size="sm">View All</Button>
                  </div>
                  <div className="space-y-4">
                    {fakeBookings.map((booking) => (
                      <div key={booking.id} className="flex items-start gap-4 p-5 rounded-2xl border border-border">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-2xl">
                          {booking.service.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="font-medium">{booking.service.name}</h3>
                              <div className="flex items-center gap-2 text-sm text-muted">
                                {booking.stylist.image} {booking.stylist.name}
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-1 text-sm">
                              <span className="font-medium">{formatDateTime(booking.date).date}</span>
                              <span className="text-primary">{formatDateTime(booking.date).time}</span>
                            </div>
                          </div>
                          <div className="mt-2 flex items-center justify-between text-sm">
                            <span className="text-muted">
                              {booking.duration} min • {formatCurrency(booking.price)}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleCancel(booking.id)}
                              disabled={loading}
                            >
                              {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {!fakeBookings.length && (
                      <div className="flex h-40 items-center justify-center text-center">
                        <p className="text-muted">
                          No upcoming bookings.{" "}
                          <Link href="/booking" className="text-primary font-medium hover:underline">
                            Book your first appointment →
                          </Link>
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-1">
                <Card className="h-full">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-2xl font-semibold">Profile</h2>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 p-4 rounded-xl border border-border">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary">
                        <Sparkles className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold">Jane Doe</h3>
                        <p className="text-sm text-muted">jane@example.com • (555) 123-4567</p>
                        <div className="mt-2 flex items-center gap-2 text-xs">
                          <Sparkles className="h-3 w-3 text-primary-glow" />
                          Member since Mar 2025
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: "Total visits", value: "12" },
                        { label: "Favorite service", value: "Hair Color" },
                        { label: "Favorite stylist", value: "Isabella Rossi" },
                        { label: "Amount spent", value: "$1,840" },
                      ].map((item) => (
                        <div key={item.label} className="flex justify-between text-sm">
                          <span className="text-muted">{item.label}</span>
                          <span className="font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-4 border-t border-border">
                      <Button variant="outline" size="sm" className="w-full">Update Profile</Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}
