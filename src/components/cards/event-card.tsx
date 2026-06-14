import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { EventRow } from "@/lib/database.types";
import { formatDate, isUpcoming } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function EventCard({ event }: { event: EventRow }) {
  const upcoming = isUpcoming(event.event_date);
  const date = new Date(event.event_date);

  return (
    <Card className="group flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <Link
        href={`/events/${event.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
      >
        {event.image ? (
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <CalendarDays className="h-10 w-10" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-col items-center rounded-lg bg-background px-3 py-1.5 text-center shadow">
          <span className="text-lg font-bold leading-none text-secondary">
            {date.getDate()}
          </span>
          <span className="text-[10px] font-semibold uppercase text-muted-foreground">
            {date.toLocaleString("en-IN", { month: "short" })}
          </span>
        </div>
        <Badge
          variant={upcoming ? "accent" : "secondary"}
          className="absolute right-3 top-3 shadow"
        >
          {upcoming ? "Upcoming" : "Past"}
        </Badge>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold leading-snug">
          <Link href={`/events/${event.slug}`} className="hover:text-secondary">
            {event.title}
          </Link>
        </h3>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(event.event_date)}
          </span>
          {event.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {event.location}
            </span>
          )}
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {event.description}
        </p>
        <Link
          href={`/events/${event.slug}`}
          className="mt-4 text-sm font-semibold text-secondary hover:underline"
        >
          Read more →
        </Link>
      </div>
    </Card>
  );
}
