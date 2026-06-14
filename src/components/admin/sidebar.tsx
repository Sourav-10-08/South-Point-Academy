"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  GraduationCap,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SCHOOL } from "@/lib/constants";
import { logout } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Admissions", href: "/admin/admissions", icon: GraduationCap },
  { label: "Teachers", href: "/admin/teachers", icon: Users },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "News", href: "/admin/news", icon: Newspaper },
  { label: "Gallery", href: "/admin/gallery", icon: Images },
  { label: "Messages", href: "/admin/messages", icon: Mail },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <nav className="flex flex-1 flex-col gap-1">
      {NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            isActive(item.href)
              ? "bg-secondary text-secondary-foreground"
              : "text-foreground/70 hover:bg-muted"
          )}
        >
          <item.icon className="h-5 w-5" />
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function SignOutButton() {
  return (
    <form action={logout}>
      <Button
        type="submit"
        variant="outline"
        className="w-full justify-start gap-3"
      >
        <LogOut className="h-5 w-5" /> Sign Out
      </Button>
    </form>
  );
}

export function AdminSidebar() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r bg-card lg:flex lg:flex-col">
        <div className="border-b p-5">
          <Logo />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-4">
          <NavList />
          <SignOutButton />
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b bg-card p-4 lg:hidden">
        <Logo />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex w-72 flex-col">
            <SheetTitle className="sr-only">Admin menu</SheetTitle>
            <div className="mb-6 mt-2">
              <Logo />
            </div>
            <div className="flex flex-1 flex-col gap-4">
              <NavList onNavigate={() => setOpen(false)} />
              <SignOutButton />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

export { NAV as ADMIN_NAV };
