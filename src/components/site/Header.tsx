"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Compass,
  Phone,
  MessageCircle,
  ArrowRight,
  Flower2,
  Facebook,
  Instagram,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResponsiveImage } from "@/components/site/ResponsiveImage";
import { site, waLink, waMessages } from "@/config/site";
import { cn } from "@/lib/utils";
import type { Promotion } from "@/lib/promotions";
import { PromotionBanner } from "@/components/site/PromotionBanner";

const navStart = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
] as const;

const packageNav = [
  { to: "/international", label: "International" },
  { to: "/domestic", label: "Domestic" },
  { to: "/honeymoon", label: "Honeymoon" },
  { to: "/packages", label: "More Packages" },
] as const;

const navEnd = [
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo({ light, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex min-w-0 shrink items-center select-none sm:gap-3",
        compact ? "gap-1.5" : "gap-2.5",
      )}
    >
      {/* Animated Glowing Emblem Badge */}
      <div className="relative shrink-0">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent/40 via-accent to-accent/40 blur-xs opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-emblem-glow" />
        <ResponsiveImage
          src="/logoimg.jpeg"
          alt="Shiv Shakti Holidays"
          width={96}
          height={96}
          sizes={compact ? "(min-width: 640px) 68px, 44px" : "(min-width: 640px) 68px, 58px"}
          className={cn(
            "relative shrink-0 rounded-full bg-white object-cover p-0.5 shadow-lift ring-1 ring-accent/70 transition-all duration-500 group-hover:scale-105 sm:size-[4.25rem] sm:ring-2",
            compact ? "size-11" : "size-[3.625rem]",
          )}
        />
      </div>

      {/* Luxury serif wordmark inspired by the approved brand reference */}
      <div className="flex min-w-0 flex-col items-center justify-center leading-none">
        <div className="mb-0.5 flex w-full items-center justify-center gap-1 text-accent sm:mb-1 sm:gap-1.5">
          <span className="h-px w-5 bg-gradient-to-r from-transparent to-accent/80 sm:w-8" />
          <Flower2
            className="size-3.5 shrink-0 sm:size-4.5"
            strokeWidth={1.35}
            aria-hidden="true"
          />
          <span className="h-px w-5 bg-gradient-to-l from-transparent to-accent/80 sm:w-8" />
        </div>
        <span
          className={cn(
            "whitespace-nowrap font-display font-semibold tracking-[-0.055em] drop-shadow-sm transition-colors duration-300 sm:text-[1.55rem] lg:text-[1.65rem]",
            compact ? "text-[1.05rem]" : "text-[1.2rem]",
            light
              ? "text-[#fff8e8] group-hover:text-white"
              : "text-primary group-hover:text-secondary",
          )}
        >
          Shiv Shakti
        </span>
        <div className="mt-1 flex w-full items-center justify-center gap-1.5 sm:mt-1.5 sm:gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/80" />
          <span
            className={cn(
              "block whitespace-nowrap text-[0.42rem] font-extrabold uppercase tracking-[0.38em] transition-colors duration-300 xs:text-[0.48rem] sm:text-[0.58rem] sm:tracking-[0.52em]",
              light
                ? "text-accent group-hover:text-[#ffe3a1]"
                : "text-[#925800] group-hover:text-[#b97800]",
            )}
          >
            Holidays
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/80" />
        </div>
      </div>
    </Link>
  );
}

export function Header({ promotion = null }: { promotion?: Promotion | null }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header className="absolute inset-x-0 top-0 z-50 bg-transparent text-primary transition-all duration-500">
      {/* Top micro concierge strip (desktop) */}
      <div className="hidden border-b border-white/10 bg-primary/95 py-1 text-[0.68rem] text-primary-foreground/85 shadow-sm lg:block">
        <div className="container-x flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-accent">
              <Compass className="size-3" />
              <span>Personalized Holidays & Curated Escapes</span>
            </span>
            <span className="text-primary-foreground/30">·</span>
            <span className="text-primary-foreground/70">Personalized Luxury Travel Planning</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${site.phone}`}
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <Phone className="size-3 text-accent" />
              <span>{site.phone}</span>
            </a>
            <span className="text-primary-foreground/30">/</span>
            <a href={`tel:${site.phoneSecondary}`} className="hover:text-accent transition-colors">
              {site.phoneSecondary}
            </a>
            <span className="text-primary-foreground/30">|</span>
            <a
              href={waLink(waMessages.general)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <MessageCircle className="size-3 text-accent" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hidden h-7 items-center justify-center border-b border-primary-foreground/10 bg-primary text-primary-foreground shadow-sm max-sm:flex">
        <a
          href={`tel:${site.phone}`}
          aria-label={`Call ${site.phone}`}
          className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-wide transition-colors hover:text-accent"
        >
          <Phone className="size-3 text-accent" />
          <span>{site.phone.replace(/^\+91\s*/, "")}</span>
        </a>
      </div>

      {/* Main Navbar */}
      <div
        className={cn(
          "relative mx-auto mt-1 flex h-16 w-[calc(100%-1rem)] max-w-[82rem] items-center gap-2 rounded-[1.35rem] border px-2.5 transition-all duration-300 sm:mt-3 sm:h-auto sm:w-[calc(100%-2.5rem)] sm:gap-3 sm:rounded-[2rem] sm:px-6",
          scrolled
            ? "border-white/20 bg-primary/95 text-white shadow-lift backdrop-blur-xl"
            : "border-white/50 bg-primary/10 text-primary shadow-lift backdrop-blur-[2px]",
          scrolled ? "sm:h-[5.25rem]" : "sm:h-[5.5rem]",
        )}
      >
        <Logo light={scrolled} compact />

        {/* Desktop Navigation Links - Perfectly Aligned */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1.5 xl:flex">
          {navStart.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              prefetch={false}
              className={`relative inline-flex items-center justify-center px-2 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-all hover:text-accent rounded-full group whitespace-nowrap ${scrolled ? "text-white hover:bg-white/10" : "text-primary hover:bg-white/20"} ${path === n.to ? (scrolled ? "bg-white/10" : "bg-white/25") : ""}`}
            >
              <span>{n.label}</span>
              <span
                className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-accent rounded-full transition-all duration-300 group-hover:w-4 ${path === n.to ? "w-4" : "w-0"}`}
              />
            </Link>
          ))}

          <details className="group/packages relative">
            <summary
              className={`relative inline-flex list-none items-center justify-center gap-1 px-2 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-all hover:text-accent rounded-full whitespace-nowrap [&::-webkit-details-marker]:hidden ${scrolled ? "text-white hover:bg-white/10" : "text-primary hover:bg-white/20"} ${packageNav.some((item) => item.to === path) ? (scrolled ? "bg-white/10" : "bg-white/25") : ""}`}
            >
              <span>Packages</span>
              <ChevronDown className="size-3.5 transition-transform duration-200 group-open/packages:rotate-180" />
            </summary>
            <div className="absolute left-1/2 top-[calc(100%+0.75rem)] w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/15 bg-primary p-2 text-primary-foreground shadow-lift">
              {packageNav.map((item) => (
                <Link
                  key={item.to}
                  href={item.to}
                  prefetch={false}
                  onClick={(event) =>
                    event.currentTarget.closest("details")?.removeAttribute("open")
                  }
                  className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-colors hover:bg-white/10 hover:text-accent ${path === item.to ? "bg-white/10 text-accent" : "text-white/85"}`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="size-3.5 opacity-55" />
                </Link>
              ))}
            </div>
          </details>

          {navEnd.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              prefetch={false}
              className={`relative inline-flex items-center justify-center px-2 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-all hover:text-accent rounded-full group whitespace-nowrap ${scrolled ? "text-white hover:bg-white/10" : "text-primary hover:bg-white/20"} ${path === n.to ? (scrolled ? "bg-white/10" : "bg-white/25") : ""}`}
            >
              <span>{n.label}</span>
              <span
                className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-accent rounded-full transition-all duration-300 group-hover:w-4 ${path === n.to ? "w-4" : "w-0"}`}
              />
            </Link>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div className="hidden items-center gap-1 2xl:flex" aria-label="Social media">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Shiv Shakti Holidays on Instagram"
              title="Instagram"
              className="grid size-9 place-items-center rounded-full border border-white/60 bg-gradient-to-br from-[#833ab4] via-[#e1306c] to-[#fcb045] text-white shadow-sm transition hover:scale-105 hover:shadow-md"
            >
              <Instagram className="size-4" strokeWidth={2} />
            </a>
            {site.social.facebook === "#" ? (
              <span
                role="link"
                aria-disabled="true"
                aria-label="Shiv Shakti Holidays on Facebook — link coming soon"
                title="Facebook — link coming soon"
                className="grid size-9 cursor-not-allowed place-items-center rounded-full border border-white/60 bg-[#1877f2] text-white shadow-sm opacity-75"
              >
                <Facebook className="size-4 fill-current" strokeWidth={1.8} />
              </span>
            ) : (
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow Shiv Shakti Holidays on Facebook"
                title="Facebook"
                className="grid size-9 place-items-center rounded-full border border-white/60 bg-[#1877f2] text-white shadow-sm transition hover:scale-105 hover:bg-[#0f68dc] hover:shadow-md"
              >
                <Facebook className="size-4 fill-current" strokeWidth={1.8} />
              </a>
            )}
          </div>

          <Button
            asChild
            variant="gold"
            size="xl"
            className="hidden h-9 shrink-0 px-3 text-[0.68rem] font-semibold uppercase tracking-wider shadow-soft hover:scale-103 hover:shadow-lift sm:inline-flex sm:px-4"
          >
            <Link href="/plan-trip" className="inline-flex items-center gap-1.5">
              <span>Plan My Trip</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>

          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full border transition-all hover:border-accent hover:text-accent sm:size-10 xl:hidden",
              scrolled
                ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
                : "border-primary/15 bg-primary/5 text-primary hover:bg-accent/10",
            )}
          >
            {open ? <X className="size-4.5 sm:size-5" /> : <Menu className="size-4.5 sm:size-5" />}
          </button>
        </div>
      </div>

      <PromotionBanner promotion={promotion} />

      {/* Luxury Mobile Navigation Drawer */}
      {open && (
        <nav className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-primary/10 bg-white text-primary shadow-soft xl:hidden">
          <div className="container-x flex flex-col py-3 sm:py-5 space-y-1">
            {navStart.map((n) => (
              <Link
                key={n.to}
                href={n.to}
                prefetch={false}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary/5 hover:text-accent sm:py-3 ${path === n.to ? "bg-accent/10 text-accent" : "text-primary/85"}`}
              >
                <span>{n.label}</span>
                <ArrowRight className="size-4 opacity-50" />
              </Link>
            ))}

            <details className="group/mobile-packages rounded-xl bg-primary/[0.03]">
              <summary
                className={`flex list-none items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary/5 hover:text-accent sm:py-3 [&::-webkit-details-marker]:hidden ${packageNav.some((item) => item.to === path) ? "bg-accent/10 text-accent" : "text-primary/85"}`}
              >
                <span>Packages</span>
                <ChevronDown className="size-4 transition-transform duration-200 group-open/mobile-packages:rotate-180" />
              </summary>
              <div className="mx-3 mb-2 space-y-1 border-l-2 border-accent/35 pl-2">
                {packageNav.map((item) => (
                  <Link
                    key={item.to}
                    href={item.to}
                    prefetch={false}
                    onClick={(event) =>
                      event.currentTarget.closest("details")?.removeAttribute("open")
                    }
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-primary/5 hover:text-accent ${path === item.to ? "bg-accent/10 font-medium text-accent" : "text-primary/70"}`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="size-3.5 opacity-45" />
                  </Link>
                ))}
              </div>
            </details>

            {navEnd.map((n) => (
              <Link
                key={n.to}
                href={n.to}
                prefetch={false}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary/5 hover:text-accent sm:py-3 ${path === n.to ? "bg-accent/10 text-accent" : "text-primary/85"}`}
              >
                <span>{n.label}</span>
                <ArrowRight className="size-4 opacity-50" />
              </Link>
            ))}

            <div className="mt-3 space-y-3 border-t border-primary/10 pt-4">
              <Button asChild variant="gold" size="xl" className="w-full shadow-soft">
                <Link href="/plan-trip" className="inline-flex items-center justify-center gap-2">
                  <span>Plan My Trip</span>
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <div className="flex items-center justify-around pt-2 text-xs text-primary/70">
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Phone className="size-3.5 text-accent" />
                  <span>Call Us</span>
                </a>
                <span className="text-primary/25">|</span>
                <a
                  href={waLink(waMessages.general)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <MessageCircle className="size-3.5 text-accent" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
              <div className="flex items-center justify-center gap-3 border-t border-primary/10 pt-3">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow Shiv Shakti Holidays on Instagram"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#fcb045] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:shadow-md"
                >
                  <Instagram className="size-4" />
                  Instagram
                </a>
                {site.social.facebook === "#" ? (
                  <span
                    role="link"
                    aria-disabled="true"
                    title="Facebook — link coming soon"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-white/60 bg-[#1877f2] px-4 py-2 text-xs font-semibold text-white shadow-sm opacity-75"
                  >
                    <Facebook className="size-4 fill-current" />
                    Facebook
                  </span>
                ) : (
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Follow Shiv Shakti Holidays on Facebook"
                    className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-[#1877f2] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-[#0f68dc] hover:shadow-md"
                  >
                    <Facebook className="size-4 fill-current" />
                    Facebook
                  </a>
                )}
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
