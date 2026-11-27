"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  showArrow?: boolean;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  showArrow = true,
}: ButtonLinkProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-medium tracking-tight transition-colors duration-200";

  const variants = {
    primary:
      "bg-accent text-bg-primary hover:bg-[#ff6d3a] active:bg-accent-burnt",
    secondary:
      "border border-border-subtle bg-bg-secondary text-text-primary hover:border-accent hover:text-accent",
    ghost:
      "px-0 py-1 text-text-primary hover:text-accent",
  };

  return (
    <motion.div
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.15 }}
      className="inline-block"
    >
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        <span>{children}</span>
        {showArrow && (
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        )}
      </Link>
    </motion.div>
  );
}
