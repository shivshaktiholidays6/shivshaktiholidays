"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Compass,
  Phone,
  Mail,
  ArrowRight,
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
  { to: "/plan-trip", label: "Plan My Trip" },
  { to: "/contact", label: "Contact Us" },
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
        <span
          className={cn(
            "whitespace-nowrap font-display font-semibold tracking-[-0.055em] drop-shadow-sm transition-colors duration-300 sm:text-[1.7rem] lg:text-[1.8rem]",
            compact ? "text-[1.15rem]" : "text-[1.3rem]",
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
              "block whitespace-nowrap text-[0.48rem] font-extrabold uppercase tracking-[0.38em] transition-colors duration-300 xs:text-[0.54rem] sm:text-[0.64rem] sm:tracking-[0.52em]",
              light
                ? "text-[#e5a92f] group-hover:text-[#f1bd52]"
                : "text-[#6b3f00] group-hover:text-[#8a5100]",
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

function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.148-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.52-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.67-.51-.173-.009-.371-.011-.57-.011-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.478 0 1.462 1.065 2.875 1.214 3.074.148.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.886-9.885 9.886m8.413-18.3A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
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
      <div className="hidden border-b border-white/15 bg-[#8f0d1b]/95 py-1 text-[0.68rem] text-white/90 shadow-sm">
        <div className="container-x flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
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
              <Phone className="size-3 text-white" />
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
              <WhatsAppIcon className="size-3 text-white" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hidden h-7 items-center justify-center border-b border-white/15 bg-[#8f0d1b] text-white shadow-sm max-sm:flex">
        <a
          href={`tel:${site.phone}`}
          aria-label={`Call ${site.phone}`}
          className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-wide transition-colors hover:text-accent"
        >
          <Phone className="size-3 text-white" />
          <span>{site.phone.replace(/^\+91\s*/, "")}</span>
        </a>
      </div>

      {/* Main Navbar */}
      <div
        className={cn(
          "relative mx-auto mt-1 flex h-16 w-[calc(100%-1rem)] max-w-[96rem] items-center gap-2 border px-2.5 transition-all duration-300 sm:mt-3 sm:h-[4.75rem] sm:w-[calc(100%-2.5rem)] sm:gap-3 sm:px-4 lg:mt-5 lg:h-[5.5rem] lg:border-0 lg:px-0",
          scrolled
            ? "border-white/20 bg-[#8f0d1b]/95 text-white shadow-lift backdrop-blur-xl"
            : "border-white/40 bg-gradient-to-r from-[#8f0d1b]/90 via-[#bd1426]/90 to-[#e0202e]/85 text-white shadow-lift backdrop-blur-md",
        )}
      >
        <div className="flex h-full shrink-0 items-center bg-white px-2 shadow-xl sm:px-3 lg:-my-5 lg:h-[7.75rem] lg:w-[17rem] lg:justify-center lg:px-5">
          <Logo compact />
        </div>

        {/* Desktop Navigation Links - Perfectly Aligned */}
        <nav className="ml-4 hidden h-full flex-1 items-center justify-center gap-1 xl:flex 2xl:gap-2">
          {navStart.map((n) => (
            <Link
              key={n.to}
              href={n.to}
              prefetch={false}
              className={`group relative inline-flex h-full items-center justify-center whitespace-nowrap px-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/10 hover:text-white 2xl:px-3 2xl:text-base ${path === n.to ? "bg-black/10" : ""}`}
            >
              <span>{n.label}</span>
              <span
                className={`absolute left-1/2 top-5 h-0.5 -translate-x-1/2 rounded-full bg-white transition-all duration-300 group-hover:w-10 ${path === n.to ? "w-10" : "w-0"}`}
              />
            </Link>
          ))}

          <details className="group/packages relative">
            <summary
              className={`relative inline-flex h-[5.5rem] list-none items-center justify-center gap-1 whitespace-nowrap px-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/10 2xl:px-3 2xl:text-base [&::-webkit-details-marker]:hidden ${packageNav.some((item) => item.to === path) ? "bg-black/10" : ""}`}
            >
              <span>Packages</span>
              <ChevronDown className="size-3.5 transition-transform duration-200 group-open/packages:rotate-180" />
            </summary>
            <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 overflow-hidden border border-white/15 bg-[#8f0d1b] p-2 text-white shadow-lift">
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
              className={`group relative inline-flex h-full items-center justify-center whitespace-nowrap px-2.5 text-sm font-semibold text-white transition-colors hover:bg-black/10 hover:text-white 2xl:px-3 2xl:text-base ${path === n.to ? "bg-black/10" : ""}`}
            >
              <span>{n.label}</span>
              <span
                className={`absolute left-1/2 top-5 h-0.5 -translate-x-1/2 rounded-full bg-white transition-all duration-300 group-hover:w-10 ${path === n.to ? "w-10" : "w-0"}`}
              />
            </Link>
          ))}
        </nav>

        {/* Right Action Buttons */}
        <div className="ml-auto flex h-full shrink-0 items-center gap-1.5 sm:gap-3 xl:border-l xl:border-white/30 xl:px-3 2xl:px-4">
          <div className="hidden items-center gap-2 xl:flex" aria-label="Social media and WhatsApp">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Follow Shiv Shakti Holidays on Instagram"
              title="Instagram"
              className="grid size-9 place-items-center rounded-full bg-gradient-to-tr from-[#fcb045] via-[#e1306c] to-[#833ab4] text-white shadow-sm transition hover:scale-105"
            >
              <Instagram className="size-4" strokeWidth={2} />
            </a>
            {site.social.facebook === "#" ? (
              <span
                role="link"
                aria-disabled="true"
                aria-label="Shiv Shakti Holidays on Facebook — link coming soon"
                title="Facebook — link coming soon"
                className="grid size-9 cursor-not-allowed place-items-center rounded-full bg-[#1877f2] text-white shadow-sm"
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
                className="grid size-9 place-items-center rounded-full bg-[#1877f2] text-white shadow-sm transition hover:scale-105 hover:bg-[#0f68dc]"
              >
                <Facebook className="size-4 fill-current" strokeWidth={1.8} />
              </a>
            )}
            <a
              href={waLink(waMessages.general)}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Shiv Shakti Holidays on WhatsApp"
              title="WhatsApp"
              className="grid size-9 place-items-center rounded-full bg-[#25d366] text-[#082c19] shadow-sm transition hover:scale-105 hover:bg-[#20c35e]"
            >
              <WhatsAppIcon className="size-[1.125rem]" />
            </a>
          </div>

          <div className="hidden h-full min-w-[15.5rem] flex-col justify-center gap-1 border-l border-white/30 bg-[#d71928]/55 px-5 text-sm font-semibold text-white 2xl:flex">
            <a
              href={`tel:${site.phone}`}
              className="inline-flex items-center gap-2 hover:text-white/80"
            >
              <Phone className="size-4 fill-white" />
              <span>{site.phone}</span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 hover:text-white/80"
            >
              <Mail className="size-4 fill-white" />
              <span>{site.email}</span>
            </a>
          </div>

          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full border border-white/40 bg-white/10 text-white transition-all hover:border-white hover:bg-white/20 sm:size-10 xl:hidden",
              scrolled
                ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
                : "border-white/40 bg-white/10 text-white hover:bg-white/20",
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
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 border-t border-primary/10 pt-3">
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
                <a
                  href={waLink(waMessages.general)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-[#25d366] px-4 py-2 text-xs font-semibold text-[#082c19] shadow-sm transition hover:scale-[1.02] hover:bg-[#20c35e]"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
