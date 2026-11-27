import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center bg-bg-primary pt-20">
      <div className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          404 / Not Found
        </p>
        <h1 className="mt-4 font-display-tight text-4xl font-medium text-text-primary sm:text-6xl">
          This page does not exist.
        </h1>
        <p className="mt-4 max-w-md text-base text-text-secondary">
          The route you requested could not be found or has been moved.
        </p>
        <div className="mt-8">
          <ButtonLink href="/" variant="primary">
            Return Home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
