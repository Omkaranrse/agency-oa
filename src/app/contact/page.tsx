import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageTransition } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with STUDIO. Share your scope, timeline, and goals.",
};

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="bg-bg-primary">
        <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <div className="space-y-5">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  01 / Project Enquiry
                </p>
                <h1 className="font-display-tight text-4xl font-medium leading-[0.98] text-text-primary sm:text-6xl">
                  Start a Project.
                </h1>
                <p className="text-base leading-relaxed text-text-secondary">
                  Tell us what you are building. Every submission is reviewed
                  directly by our principals—no automated sales sequences.
                </p>
              </div>

              <div className="space-y-6 border-t border-border-subtle pt-8 text-sm">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1.5 inline-block text-base text-text-primary transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    Availability
                  </p>
                  <p className="mt-1.5 text-text-secondary">
                    {siteConfig.availability}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    Location
                  </p>
                  <p className="mt-1.5 text-text-secondary">
                    {siteConfig.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-border-subtle bg-bg-secondary/40 p-6 sm:p-10 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
