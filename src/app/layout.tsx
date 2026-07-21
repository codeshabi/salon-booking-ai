import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metaMetadata = {
  title: "Aurea — AI-Powered Luxury Salon & Booking",
  description:
    "Experience the future of salon booking with Aurea. AI-powered scheduling, expert stylists, and luxury treatments. Book your appointment in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "var(--color-surface-2)",
              border: "1px solid var(--color-border)",
              color: "var(--color-foreground)",
            },
          }}
        />
      </body>
    </html>
  );
}
