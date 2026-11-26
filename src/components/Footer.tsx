"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  EnvelopeSimple,
  InstagramLogo,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { SITE_CONFIG } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="border-t border-ivory/12 bg-abyss text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-navy-surface font-editorial italic text-lg text-gold">
                {SITE_CONFIG.brandMonogram}
              </span>
              <div>
                <div className="font-editorial text-2xl tracking-wide text-ivory">
                  {SITE_CONFIG.brandName}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
                  {SITE_CONFIG.publisherName}
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory-muted">
              Ruang resmi publikasi karya tulis, panduan metode menghafal
              Al-Qur&apos;an, dan pemesanan langsung edisi cetak bersama{" "}
              {SITE_CONFIG.brandName}.
            </p>
            {SITE_CONFIG.isDemoMode && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy-surface px-3.5 py-1.5 font-mono text-[11px] text-gold-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                <span>
                  Prototipe Demo · Data terpusat di src/data/site-content.ts
                </span>
              </div>
            )}
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
              Navigasi
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory-muted">
              <li>
                <Link href="/" className="hover:text-ivory transition-colors">
                  Buku &amp; Metode 3-Jangkar
                </Link>
              </li>
              <li>
                <Link
                  href="/#intip-isi"
                  className="hover:text-ivory transition-colors"
                >
                  Intip Isi Buku
                </Link>
              </li>
              <li>
                <Link
                  href="/#penawaran"
                  className="hover:text-ivory transition-colors"
                >
                  Paket Harga &amp; Pemesanan
                </Link>
              </li>
              <li>
                <Link
                  href="/penulis"
                  className="hover:text-ivory transition-colors"
                >
                  Biografi Penulis
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover:text-ivory transition-colors"
                >
                  Kontak &amp; Pemesanan Lembaga
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-gold">
              Layanan Pembaca &amp; Undangan
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory-muted">
              <li className="flex items-start gap-2.5">
                <WhatsappLogo
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ivory transition-colors"
                >
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRight size={14} weight="regular" />
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <EnvelopeSimple
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span>{SITE_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramLogo
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span>{SITE_CONFIG.instagram}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  size={18}
                  weight="regular"
                  className="mt-0.5 shrink-0 text-gold"
                />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.publisherName}. Hak cipta dilindungi.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-ivory-muted/80">
            Dirancang khusus sebagai Book Marketing &amp; Author Experience
          </p>
        </div>
      </div>
    </footer>
  );
}
