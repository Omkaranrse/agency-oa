import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageTransition } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.legalName}.`,
};

export default function PrivacyPage() {
  return (
    <PageTransition>
      <section className="bg-bg-primary">
        <div className="mx-auto max-w-[900px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Legal / Privacy
          </p>
          <h1 className="mt-4 font-display-tight text-4xl font-medium text-text-primary sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono text-xs text-text-secondary">
            Effective Date: November 2026 · {siteConfig.legalName}
          </p>

          <div className="mt-10 space-y-8 border-t border-border-subtle pt-10 text-sm leading-relaxed text-text-secondary sm:text-base">
            <section className="space-y-3">
              <h2 className="font-display-tight text-xl font-medium text-text-primary">
                1. Information We Collect
              </h2>
              <p>
                When you submit a project enquiry through our contact form, we
                collect the details you provide—such as your name, email address,
                business name, country, and project description—solely to
                evaluate and respond to your request.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display-tight text-xl font-medium text-text-primary">
                2. How We Use Information
              </h2>
              <p>
                We use submitted information to communicate regarding your
                potential project, prepare proposals, and maintain basic
                operational security (such as rate-limiting abusive requests). We
                do not sell or rent your personal data to third parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display-tight text-xl font-medium text-text-primary">
                3. Data Retention &amp; Contact
              </h2>
              <p>
                You may request access to, correction of, or deletion of your
                enquiry records at any time by contacting{" "}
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
