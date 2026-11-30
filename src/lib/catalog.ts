import {
  ADDITIONAL_WORKS,
  CATALOG_BOOKS,
  FLAGSHIP_BOOKS,
  OTHER_BOOKS,
} from "@/data/site-content";
import type { PurchaseMode } from "@/components/CheckoutContext";

export interface AuthoritativeCatalogEntry {
  id: string;
  name: string;
  subtitle: string;
  bookOnlyPrice: number;
  supportsTrainingBundle: boolean;
  onlineBundlePrice?: number;
  offlineBundlePrice?: number;
}

const CATALOG_INDEX: ReadonlyMap<string, AuthoritativeCatalogEntry> = (() => {
  const entries = new Map<string, AuthoritativeCatalogEntry>();

  for (const book of [...FLAGSHIP_BOOKS, ...OTHER_BOOKS]) {
    entries.set(book.id, {
      id: book.id,
      name: book.title,
      subtitle: book.subtitle,
      bookOnlyPrice: book.price,
      supportsTrainingBundle: book.supportsTrainingBundle,
      onlineBundlePrice: book.onlineBundlePrice,
      offlineBundlePrice: book.offlineBundlePrice,
    });
  }

  for (const book of CATALOG_BOOKS) {
    entries.set(book.id, {
      id: book.id,
      name: book.title,
      subtitle: book.subtitle,
      bookOnlyPrice: book.price,
      supportsTrainingBundle: false,
    });
  }

  for (const work of ADDITIONAL_WORKS) {
    if (typeof work.price === "number" && work.price > 0) {
      entries.set(work.id, {
        id: work.id,
        name: work.title,
        subtitle: work.subtitle,
        bookOnlyPrice: work.price,
        supportsTrainingBundle: false,
      });
    }
  }

  return entries;
})();

export function resolveCatalogEntry(
  itemId: string
): AuthoritativeCatalogEntry | null {
  return CATALOG_INDEX.get(itemId) ?? null;
}

export function resolveAuthoritativeUnitPrice(
  entry: AuthoritativeCatalogEntry,
  requestedMode: PurchaseMode
): { purchaseMode: PurchaseMode; unitPrice: number } {
  if (entry.supportsTrainingBundle) {
    if (requestedMode === "training-online" && entry.onlineBundlePrice) {
      return {
        purchaseMode: "training-online",
        unitPrice: entry.onlineBundlePrice,
      };
    }
    if (requestedMode === "training-offline" && entry.offlineBundlePrice) {
      return {
        purchaseMode: "training-offline",
        unitPrice: entry.offlineBundlePrice,
      };
    }
  }

  return {
    purchaseMode: "book-only",
    unitPrice: entry.bookOnlyPrice,
  };
}
