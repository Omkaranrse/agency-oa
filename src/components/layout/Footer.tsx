import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-border-subtle bg-bg-primary">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-border-subtle pb-14 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display-tight text-2xl font-semibold text-text-primary"
            >
              <span className="h-2.5 w-2.5 bg-accent" aria-hidden="true" />
              <span>{siteConfig.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              {siteConfig.description}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              {siteConfig.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-text-primary transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/contact"
                    className="text-text-primary transition-colors hover:text-accent"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
                Contact
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-text-primary transition-colors hover:text-accent"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="text-text-secondary">{siteConfig.location}</li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm">
                {siteConfig.footer.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-text-primary transition-colors hover:text-accent"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p className="font-mono">
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.footer.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
