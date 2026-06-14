import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  title: string;
  description?: string;
  breadcrumb?: { label: string; href?: string }[];
  className?: string;
}

export function PageHero({
  title,
  description,
  breadcrumb,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-primary py-16 text-primary-foreground sm:py-20",
        className
      )}
    >
      {/* Decorative gradient blobs */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-secondary blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-accent blur-3xl" />
      </div>

      <div className="container relative">
        <nav className="mb-3 flex items-center gap-1.5 text-sm text-white/70">
          <Link href="/" className="hover:text-accent">
            Home
          </Link>
          {breadcrumb?.map((crumb) => (
            <span key={crumb.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-accent">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
