"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SCHOOL } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Utility top bar */}
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="container flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a
              href={`tel:${SCHOOL.contact.phoneRaw}`}
              className="flex items-center gap-1.5 hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" />
              {SCHOOL.contact.phone}
            </a>
            <a
              href={`mailto:${SCHOOL.contact.email}`}
              className="flex items-center gap-1.5 hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5" />
              {SCHOOL.contact.email}
            </a>
          </div>
          <p className="font-medium text-accent">
            Admissions Open for 2026-27 — Apply Today!
          </p>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "w-full border-b bg-background/90 backdrop-blur transition-shadow",
          scrolled && "shadow-sm"
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-secondary",
                  isActive(link.href)
                    ? "text-secondary"
                    : "text-foreground/80"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild className="hidden sm:inline-flex" variant="secondary">
              <Link href="/admissions#apply">Apply Now</Link>
            </Button>

            {/* Mobile menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="xl:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="mb-6 mt-2">
                  <Logo />
                </div>
                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted",
                        isActive(link.href)
                          ? "bg-muted text-secondary"
                          : "text-foreground/80"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <Button
                  asChild
                  variant="secondary"
                  className="mt-6 w-full"
                  onClick={() => setOpen(false)}
                >
                  <Link href="/admissions#apply">Apply Now</Link>
                </Button>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
