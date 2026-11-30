"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { FLAGSHIP_BOOKS } from "@/data/site-content";
import { sanitizeUtmValue } from "@/lib/order-security";

export type PurchaseMode =
  | "book-only"
  | "training-online"
  | "training-offline";

export interface CheckoutItemPayload {
  id: string;
  name: string;
  subtitle: string;
  bookOnlyPrice: number;
  bookOnlyOriginalPrice?: number;
  supportsTrainingBundle: boolean;
  onlineBundlePrice?: number;
  offlineBundlePrice?: number;
  defaultMode?: PurchaseMode;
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

const DEFAULT_BOOK = FLAGSHIP_BOOKS[0];

const DEFAULT_ITEM: CheckoutItemPayload = {
  id: DEFAULT_BOOK.id,
  name: DEFAULT_BOOK.title,
  subtitle: DEFAULT_BOOK.subtitle,
  bookOnlyPrice: DEFAULT_BOOK.price,
  bookOnlyOriginalPrice: DEFAULT_BOOK.originalPrice,
  supportsTrainingBundle: true,
  onlineBundlePrice: DEFAULT_BOOK.onlineBundlePrice,
  offlineBundlePrice: DEFAULT_BOOK.offlineBundlePrice,
  defaultMode: "training-online",
  quantityLabel: "1 Eks. Hardcover",
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

function readCurrentUtm(): string {
  if (typeof window === "undefined") return "";
  try {
    const params = new URLSearchParams(window.location.search);
    const source = sanitizeUtmValue(params.get("utm_source"));
    const campaign = sanitizeUtmValue(params.get("utm_campaign"));
    const combined = sanitizeUtmValue(
      [source, campaign].filter(Boolean).join(" / ")
    );
    if (combined) {
      window.sessionStorage.setItem("ayat_learning_center_utm", combined);
      return combined;
    }
    return sanitizeUtmValue(
      window.sessionStorage.getItem("ayat_learning_center_utm")
    );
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
