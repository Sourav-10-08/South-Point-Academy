import { CalendarRange } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getEvents } from "@/lib/data";
import { isUpcoming } from "@/lib/utils";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { EventCard } from "@/components/cards/event-card";
import { Pagination } from "@/components/pagination";

export const metadata = buildMetadata({
  title: "Events",
  description:
    "Upcoming and past events at South Point Academy — sports days, cultural festivals, science fairs and more.",
  path: "/events",
});

export const revalidate = 60;

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const events = await getEvents();

  const upcoming = events.filter((e) => isUpcoming(e.event_date));
  const past = events.filter((e) => !isUpcoming(e.event_date));

  const currentPage = Math.max(1, Number(page) || 1);
  const totalPages = Math.ceil(past.length / ITEMS_PER_PAGE) || 1;
  const pastPage = past.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <PageHero
        title="School Events"
        description="Stay up to date with everything happening at South Point Academy."
        breadcrumb={[{ label: "Events" }]}
      />

      {upcoming.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="container">
            <SectionHeading
              align="left"
              eyebrow="Mark your calendar"
              title="Upcoming events"
              className="mx-0"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((event) => (
                <Reveal key={event.id}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-muted/50 py-16 sm:py-20">
        <div className="container">
          <SectionHeading
            align="left"
            eyebrow="Looking back"
            title="Past events"
            className="mx-0"
          />
          {pastPage.length === 0 ? (
            <div className="mt-10 flex flex-col items-center gap-3 py-12 text-center text-muted-foreground">
              <CalendarRange className="h-10 w-10" />
              <p>No past events to show yet.</p>
            </div>
          ) : (
            <>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {pastPage.map((event) => (
                  <Reveal key={event.id}>
                    <EventCard event={event} />
                  </Reveal>
                ))}
              </div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath="/events"
              />
            </>
          )}
        </div>
      </section>
    </>
  );
}
