import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageTransition } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.legalName}.`,
};

export default function TermsPage() {
  return (
    <PageTransition>
      <section className="bg-bg-primary">
        <div className="mx-auto max-w-[900px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Legal / Terms
          </p>
          <h1 className="mt-4 font-display-tight text-4xl font-medium text-text-primary sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 font-mono text-xs text-text-secondary">
            Effective Date: November 2026 · {siteConfig.legalName}
          </p>

          <div className="mt-10 space-y-8 border-t border-border-subtle pt-10 text-sm leading-relaxed text-text-secondary sm:text-base">
            <section className="space-y-3">
              <h2 className="font-display-tight text-xl font-medium text-text-primary">
                1. Website Use
              </h2>
              <p>
                This website provides information about {siteConfig.name}&apos;s
                services, self-initiated products, and case studies. Submitting
                an enquiry does not establish a client-agency contract until a
                written agreement is executed by both parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display-tight text-xl font-medium text-text-primary">
                2. Intellectual Property
              </h2>
              <p>
                All original editorial copy, visual assets, and code presented on
                this site are the property of {siteConfig.legalName} unless
                otherwise stated.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display-tight text-xl font-medium text-text-primary">
                3. Contact
              </h2>
              <p>
                Questions regarding these terms may be directed to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-accent underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
