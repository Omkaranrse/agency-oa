import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getJournalEntryBySlug, journalEntries } from "@/data/journal";
import { PageTransition } from "@/components/motion/Reveal";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";

export function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) return { title: "Article Not Found" };
  return {
    title: entry.title,
    description: entry.excerpt,
  };
}

function JournalDetailFallback() {
  return (
    <div aria-hidden="true" className="mt-8 space-y-6">
      <div className="space-y-4 border-b border-border-subtle pb-10">
        <div className="h-4 w-48 bg-bg-secondary" />
        <div className="h-12 w-4/5 bg-bg-secondary" />
        <div className="h-6 w-full max-w-xl bg-bg-secondary" />
      </div>
      <div className="space-y-4 pt-4">
        <div className="h-5 w-full bg-bg-secondary" />
        <div className="h-5 w-11/12 bg-bg-secondary" />
        <div className="h-5 w-4/5 bg-bg-secondary" />
      </div>
    </div>
  );
}

async function JournalDetailContent({
  params,
}: Pick<PageProps<"/journal/[slug]">, "params">) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <>
      <header className="mt-8 space-y-6 border-b border-border-subtle pb-10">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.16em]">
          <span className="text-accent">{entry.category}</span>
          <span className="text-text-secondary">·</span>
          <time dateTime={entry.date} className="text-text-secondary">
            {entry.date}
          </time>
          <span className="text-text-secondary">·</span>
          <span className="text-text-secondary">{entry.readTime}</span>
        </div>

        <h1 className="font-display-tight text-3xl font-medium leading-[1.04] text-text-primary sm:text-5xl">
          {entry.title}
        </h1>

        <p className="text-lg leading-relaxed text-text-secondary">
          {entry.excerpt}
        </p>
      </header>

      <div className="mt-10 space-y-6 text-base leading-[1.75] text-text-secondary sm:text-lg">
        {entry.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}

export default function JournalArticlePage({
  params,
}: PageProps<"/journal/[slug]">) {
  return (
    <PageTransition>
      <article className="border-b border-border-subtle bg-bg-primary">
        <div className="mx-auto max-w-[900px] px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-12">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>

          <Suspense fallback={<JournalDetailFallback />}>
            <JournalDetailContent params={params} />
          </Suspense>
        </div>
      </article>

      <ContactCtaSection />
    </PageTransition>
  );
}
