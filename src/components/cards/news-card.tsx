import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Newspaper } from "lucide-react";
import type { NewsRow } from "@/lib/database.types";
import { formatDate, truncate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function NewsCard({ news }: { news: NewsRow }) {
  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <Link
        href={`/news/${news.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
      >
        {news.featured_image ? (
          <Image
            src={news.featured_image}
            alt={news.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <Newspaper className="h-10 w-10" />
          </div>
        )}
        {news.is_notice && (
          <Badge variant="accent" className="absolute left-3 top-3 shadow">
            Notice
          </Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(news.created_at)}
        </span>
        <h3 className="mt-2 font-heading text-lg font-semibold leading-snug">
          <Link href={`/news/${news.slug}`} className="hover:text-secondary">
            {news.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {news.excerpt || truncate(news.content, 140)}
        </p>
        <Link
          href={`/news/${news.slug}`}
          className="mt-4 text-sm font-semibold text-secondary hover:underline"
        >
          Read more →
        </Link>
      </div>
    </Card>
  );
}
