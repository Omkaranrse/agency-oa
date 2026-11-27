"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { journalEntries } from "@/data/journal";

function getNavCount(href: string): string | null {
  if (href === "/work") return String(projects.length).padStart(2, "0");
  if (href === "/services") return String(services.length).padStart(2, "0");
  if (href === "/journal") return String(journalEntries.length).padStart(2, "0");
  return null;
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isServicesTop = pathname === "/services" && !scrolled && !mobileOpen;
  const isHomeTop = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle bg-bg-primary/88 backdrop-blur-md"
          : isServicesTop
          ? "border-b border-[#0D0D0D]/10 bg-[#F3EEE6]/80 backdrop-blur-sm"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link
          href="/"
          className={`group flex items-center gap-2.5 font-display-tight text-lg font-bold tracking-tight transition-colors sm:text-xl ${
            isServicesTop ? "text-[#0D0D0D]" : "text-text-primary"
          }`}
        >
          <span
            className={`inline-flex h-5 w-5 items-center justify-center text-[10px] font-bold transition-all duration-200 group-hover:scale-105 ${
              isHomeTop
                ? "bg-[#F3EEE6] text-[#0D0D0D]"
                : "bg-accent text-bg-primary"
            }`}
            aria-hidden="true"
          >
            S
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <div className="flex items-center gap-6 lg:gap-8">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-7"
          >
            {siteConfig.nav.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              const count = getNavCount(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative inline-flex items-baseline gap-1 py-1 text-xs font-medium tracking-tight transition-colors duration-200 sm:text-sm ${
                    isServicesTop
                      ? isActive
                        ? "text-[#F15A24]"
                        : "text-[#0D0D0D]/80 hover:text-[#0D0D0D]"
                      : isActive
                      ? "text-accent"
                      : "text-text-primary/85 hover:text-text-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  {count && (
                    <sup
                      className={`text-[9px] font-mono ${
                        isActive
                          ? "text-accent"
                          : isServicesTop
                          ? "text-[#0D0D0D]/45"
                          : "text-text-secondary/75"
                      }`}
                    >
                      {count}
                    </sup>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-diamond"
                      className="ml-0.5 inline-block h-1.5 w-1.5 rotate-45 bg-accent"
                      transition={{ duration: 0.2 }}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Studio status indicator */}
          <div
            className={`hidden items-center gap-2 border-l pl-6 font-mono text-[10px] uppercase tracking-[0.16em] xl:flex ${
              isServicesTop
                ? "border-[#0D0D0D]/15 text-[#0D0D0D]/70"
                : "border-border-subtle text-text-secondary"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>{siteConfig.location}</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={siteConfig.cta.href}
              className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-tight transition-all duration-200 sm:inline-flex ${
                isServicesTop
                  ? "border-[#0D0D0D]/20 bg-[#0D0D0D]/5 text-[#0D0D0D] hover:border-accent hover:bg-accent hover:text-bg-primary"
                  : scrolled
                  ? "border-border-subtle bg-bg-secondary/80 text-text-primary backdrop-blur-md hover:border-accent hover:bg-accent hover:text-bg-primary"
                  : "border-[#F3EEE6]/30 bg-[#F3EEE6]/12 text-[#F3EEE6] backdrop-blur-md hover:border-[#F3EEE6] hover:bg-[#F3EEE6] hover:text-[#0D0D0D]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isServicesTop ? "bg-accent" : "bg-[#F3EEE6]"
                }`}
                aria-hidden="true"
              />
              <span>{siteConfig.cta.label}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden ${
                isServicesTop
                  ? "border-[#0D0D0D]/20 text-[#0D0D0D] hover:border-accent hover:text-accent"
                  : "border-border-subtle bg-bg-primary/60 text-text-primary hover:border-accent hover:text-accent"
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between border-t border-border-subtle bg-bg-primary px-5 py-8 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {siteConfig.nav.map((item, idx) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                const count = getNavCount(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between border-b border-border-subtle py-5"
                  >
                    <span
                      className={`font-display-tight text-3xl font-medium ${
                        isActive ? "text-accent" : "text-text-primary"
                      }`}
                    >
                      {item.label}
                      {count && (
                        <sup className="ml-1.5 font-mono text-xs text-text-secondary">
                          {count}
                        </sup>
                      )}
                    </span>
                    <span className="font-mono text-xs text-text-secondary">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="space-y-6 border-t border-border-subtle pt-6">
              <div className="space-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  New Enquiries
                </p>
                <p className="text-sm text-text-secondary">
                  {siteConfig.availability}
                </p>
              </div>
              <Link
                href={siteConfig.cta.href}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-between bg-accent px-5 py-4 text-sm font-medium uppercase tracking-[0.12em] text-bg-primary"
              >
                <span>{siteConfig.cta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
