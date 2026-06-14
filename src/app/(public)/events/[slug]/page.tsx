import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { getEventBySlug, getEvents } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { formatDateLong, isUpcoming } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return buildMetadata({ title: "Event not found" });
  return buildMetadata({
    title: event.title,
    description: event.description.slice(0, 160),
    path: `/events/${event.slug}`,
    image: event.image ?? undefined,
    type: "article",
  });
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const upcoming = isUpcoming(event.event_date);
  const related = (await getEvents())
    .filter((e) => e.slug !== event.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        title={event.title}
        breadcrumb={[
          { label: "Events", href: "/events" },
          { label: event.title },
        ]}
      />

      <article className="py-16 sm:py-20">
        <div className="container max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Badge variant={upcoming ? "accent" : "secondary"}>
              {upcoming ? "Upcoming" : "Past Event"}
            </Badge>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-secondary" />
              {formatDateLong(event.event_date)}
            </span>
            {event.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-secondary" />
                {event.location}
              </span>
            )}
          </div>

          {event.image && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="space-y-4 text-base">
            {event.description
              .split("\n")
              .filter(Boolean)
              .map((para, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
          </div>

          <Button asChild variant="outline" className="mt-10">
            <Link href="/events">
              <ArrowLeft className="h-4 w-4" /> Back to all events
            </Link>
          </Button>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t bg-muted/40 py-14">
          <div className="container">
            <h2 className="mb-8 font-heading text-2xl font-bold">
              Other events
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((e) => (
                <Link
                  key={e.id}
                  href={`/events/${e.slug}`}
                  className="group rounded-xl border bg-card p-5 transition-shadow hover:shadow-md"
                >
                  <p className="text-xs text-muted-foreground">
                    {formatDateLong(e.event_date)}
                  </p>
                  <h3 className="mt-1 font-heading font-semibold group-hover:text-secondary">
                    {e.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
