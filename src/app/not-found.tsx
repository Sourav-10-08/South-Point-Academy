import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Logo />
      <p className="mt-10 font-heading text-7xl font-bold text-secondary">404</p>
      <h1 className="mt-2 font-heading text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        Sorry, the page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">
            <Search className="h-4 w-4" /> Contact Us
          </Link>
        </Button>
      </div>
    </div>
  );
}
