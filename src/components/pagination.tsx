import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getPageRange } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

/** Server-friendly pagination using query string (?page=N). */
export function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const href = (page: number) =>
    page <= 1 ? basePath : `${basePath}?page=${page}`;
  const pages = getPageRange(currentPage, totalPages);

  const linkClass = (active: boolean) =>
    cn(
      "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors",
      active
        ? "border-secondary bg-secondary text-secondary-foreground"
        : "hover:bg-muted"
    );

  return (
    <nav
      className="mt-12 flex items-center justify-center gap-2"
      aria-label="Pagination"
    >
      {currentPage > 1 && (
        <Link href={href(currentPage - 1)} className={linkClass(false)} aria-label="Previous page">
          <ChevronLeft className="h-4 w-4" />
        </Link>
      )}
      {pages[0] > 1 && (
        <>
          <Link href={href(1)} className={linkClass(false)}>
            1
          </Link>
          {pages[0] > 2 && <span className="px-1 text-muted-foreground">…</span>}
        </>
      )}
      {pages.map((page) => (
        <Link
          key={page}
          href={href(page)}
          className={linkClass(page === currentPage)}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </Link>
      ))}
      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && (
            <span className="px-1 text-muted-foreground">…</span>
          )}
          <Link href={href(totalPages)} className={linkClass(false)}>
            {totalPages}
          </Link>
        </>
      )}
      {currentPage < totalPages && (
        <Link href={href(currentPage + 1)} className={linkClass(false)} aria-label="Next page">
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  );
}
