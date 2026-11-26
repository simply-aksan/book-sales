"use client";

import type { ReactNode } from "react";
import { CheckoutProvider } from "@/components/CheckoutContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckoutDrawer } from "@/components/CheckoutDrawer";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <CheckoutProvider>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CheckoutDrawer />
    </CheckoutProvider>
  );
}
