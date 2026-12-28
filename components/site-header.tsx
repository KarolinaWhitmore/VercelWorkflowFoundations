"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";

const NAV_LINKS = [
  { href: "/", label: "Order" },
  { href: "/kitchen", label: "Kitchen" },
  { href: "/driver", label: "Driver" },
];

/** Global sticky Vercel-style navigation header. */
export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-border/80 bg-background/85 backdrop-blur-md dark:border-white/15 dark:bg-black/85">
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 14"
            fill="currentColor"
            className="h-3.5 w-4 text-foreground dark:text-white"
          >
            <path d="M8 0 16 14H0L8 0Z" />
          </svg>
          <span className="text-sm font-semibold tracking-tight text-foreground dark:text-white">
            Sal&apos;s Pizza
          </span>
          <span className="hidden rounded-full border border-border px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground dark:border-white/15 sm:inline-block">
            Workflows
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => {
              const active =
                href === "/" ? pathname === "/" || pathname.startsWith("/orders") : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-muted text-foreground dark:bg-white/15 dark:text-white"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground dark:hover:bg-white/[0.06] dark:hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
