interface EditorialGridOverlayProps {
  tone?: "dark" | "light";
  className?: string;
}

/**
 * Full-height vertical architectural grid rules inspired by editorial print layouts.
 */
export function EditorialGridOverlay({
  tone = "dark",
  className = "",
}: EditorialGridOverlayProps) {
  const lineClass =
    tone === "light" ? "bg-[#0D0D0D]/[0.07]" : "bg-[#F3EEE6]/[0.065]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] mx-auto grid max-w-[1440px] grid-cols-2 px-5 sm:grid-cols-4 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="relative h-full">
        <span className={`absolute inset-y-0 left-0 w-px ${lineClass}`} />
      </div>
      <div className="relative hidden h-full sm:block">
        <span className={`absolute inset-y-0 left-0 w-px ${lineClass}`} />
      </div>
      <div className="relative hidden h-full sm:block">
        <span className={`absolute inset-y-0 left-0 w-px ${lineClass}`} />
      </div>
      <div className="relative h-full">
        <span className={`absolute inset-y-0 left-0 w-px ${lineClass}`} />
        <span className={`absolute inset-y-0 right-0 w-px ${lineClass}`} />
      </div>
    </div>
  );
}
