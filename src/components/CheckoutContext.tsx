"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRICING_TIERS } from "@/data/site-content";

export interface CheckoutItemPayload {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  quantityLabel?: string;
}

interface CheckoutContextValue {
  isOpen: boolean;
  sessionKey: number;
  selectedItem: CheckoutItemPayload;
  utmSource: string;
  openCheckout: (item?: CheckoutItemPayload) => void;
  closeCheckout: () => void;
}

const DEFAULT_ITEM: CheckoutItemPayload = {
  id: PRICING_TIERS[1].id,
  name: PRICING_TIERS[1].name,
  subtitle: PRICING_TIERS[1].quantityLabel,
  price: PRICING_TIERS[1].price,
  originalPrice: PRICING_TIERS[1].originalPrice,
  quantityLabel: PRICING_TIERS[1].quantityLabel,
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

function readCurrentUtm(): string {
  if (typeof window === "undefined") return "";
  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get("utm_source");
    const campaign = params.get("utm_campaign");
    const combined = [source, campaign].filter(Boolean).join(" / ");
    if (combined) {
      window.sessionStorage.setItem("uz_imat_utm", combined);
      return combined;
    }
    return window.sessionStorage.getItem("uz_imat_utm") ?? "";
  } catch {
    return "";
  }
}

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [selectedItem, setSelectedItem] =
    useState<CheckoutItemPayload>(DEFAULT_ITEM);
  const [utmSource, setUtmSource] = useState("");

  useEffect(() => {
    // Persist incoming UTM tags on initial visit without triggering React state updates
    readCurrentUtm();
  }, []);

  const value = useMemo<CheckoutContextValue>(
    () => ({
      isOpen,
      sessionKey,
      selectedItem,
      utmSource,
      openCheckout: (item) => {
        if (item) setSelectedItem(item);
        setUtmSource(readCurrentUtm());
        setSessionKey((k) => k + 1);
        setIsOpen(true);
      },
      closeCheckout: () => setIsOpen(false),
    }),
    [isOpen, sessionKey, selectedItem, utmSource]
  );

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) {
    throw new Error("useCheckout must be used within CheckoutProvider");
  }
  return ctx;
}
