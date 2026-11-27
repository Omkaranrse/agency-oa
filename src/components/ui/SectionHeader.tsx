import type { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 border-b border-border-subtle pb-10 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl space-y-4">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
          <span className="text-accent">{index}</span>
          <span className="h-px w-6 bg-border-subtle" aria-hidden="true" />
          <span className="text-text-secondary">{label}</span>
        </div>
        <h2 className="font-display-tight text-3xl font-medium leading-[1.02] text-text-primary sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </div>

      {(description || action) && (
        <div className="flex max-w-sm flex-col items-start gap-5 md:items-end md:text-right">
          {description && (
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
  );
}
