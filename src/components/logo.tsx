import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { SCHOOL } from "@/lib/constants";

export function Logo({
  className,
  showText = true,
  invert = false,
}: {
  className?: string;
  showText?: boolean;
  invert?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5", className)}
      aria-label={`${SCHOOL.name} home`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground shadow-sm">
        <GraduationCap className="h-6 w-6" />
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading text-base font-bold tracking-tight",
              invert ? "text-white" : "text-foreground"
            )}
          >
            {SCHOOL.name}
          </span>
          <span
            className={cn(
              "text-[11px] font-medium",
              invert ? "text-white/70" : "text-muted-foreground"
            )}
          >
            {SCHOOL.address.city}, {SCHOOL.address.state}
          </span>
        </span>
      )}
    </Link>
  );
}
