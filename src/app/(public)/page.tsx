import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Quote,
} from "lucide-react";
import { getEvents, getGallery, getNews, getTeachers } from "@/lib/data";
import {
  ACADEMIC_LEVELS,
  FACILITIES,
  PRINCIPAL,
  WHY_CHOOSE_US,
} from "@/lib/content";
import { SCHOOL } from "@/lib/constants";
import { isUpcoming } from "@/lib/utils";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { StatsBand } from "@/components/stats-band";
import { HeroSlider } from "@/components/home/hero-slider";
import { Testimonials } from "@/components/home/testimonials";
import { EventCard } from "@/components/cards/event-card";
import { NewsCard } from "@/components/cards/news-card";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata = buildMetadata({
  title: "Home",
  path: "/",
});

const aboutPoints = [
  "Experienced and dedicated teaching faculty",
  "Smart, technology-enabled classrooms",
  "Strong focus on values and character building",
  "Vibrant sports, arts and co-curricular programmes",
];

export default async function HomePage() {
  const [teachers, events, news, gallery] = await Promise.all([
    getTeachers(),
    getEvents(),
    getNews(),
    getGallery(),
  ]);

  const upcomingEvents = events
    .filter((e) => isUpcoming(e.event_date))
    .slice(0, 3);
  const displayEvents = (upcomingEvents.length ? upcomingEvents : events).slice(
    0,
    3
  );
  const latestNews = news.slice(0, 3);
  const galleryPreview = gallery.slice(0, 8);

  return (
    <>
      <HeroSlider />

      {/* About */}
      <section className="py-16 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=900"
                alt="Students at South Point Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-accent px-6 py-5 text-accent-foreground shadow-lg sm:block">
              <p className="font-heading text-3xl font-bold">
                {new Date().getFullYear() - SCHOOL.foundingYear}+
              </p>
              <p className="text-sm font-medium">Years of Excellence</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="Welcome to our school"
              title="A nurturing space where every child thrives"
              description={SCHOOL.description}
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {aboutPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-8" variant="secondary">
              <Link href="/about">
                Learn More About Us <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Why South Point Academy"
            title="Reasons families choose us"
            description="We combine academic rigour with holistic development to prepare students for life."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <Card className="h-full p-6 transition-shadow hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principal message */}
      <section className="py-16 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-[2fr_3fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[4/5] max-w-sm overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={PRINCIPAL.photo}
                alt={PRINCIPAL.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-wider text-secondary">
              Principal&apos;s Message
            </span>
            <Quote className="h-10 w-10 text-accent" />
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              {PRINCIPAL.message}
            </p>
            <div className="mt-6">
              <p className="font-heading text-lg font-semibold">
                {PRINCIPAL.name}
              </p>
              <p className="text-sm text-muted-foreground">{PRINCIPAL.title}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      {/* Academic excellence */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Academics"
            title="Academic excellence at every stage"
            description="A continuous, well-structured learning journey from early years to higher secondary."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_LEVELS.map((level, i) => (
              <Reveal key={level.id} delay={i * 0.05}>
                <Card className="flex h-full flex-col p-6 transition-shadow hover:shadow-lg">
                  <GraduationCap className="h-8 w-8 text-secondary" />
                  <h3 className="mt-3 font-heading text-lg font-semibold">
                    {level.name}
                  </h3>
                  <p className="text-xs font-medium text-accent">
                    {level.grades}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {level.tagline}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="secondary">
              <Link href="/academics">
                Explore Academics <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Campus Facilities"
            title="World-class infrastructure"
            description="Purpose-built facilities that support learning, creativity and well-being."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITIES.slice(0, 8).map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04}>
                <Card className="h-full p-6 transition-shadow hover:shadow-lg">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <SectionHeading
              align="left"
              eyebrow="What's happening"
              title="Upcoming events"
              className="mx-0"
            />
            <Button asChild variant="outline">
              <Link href="/events">View all events</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayEvents.map((event) => (
              <Reveal key={event.id}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <SectionHeading
              align="left"
              eyebrow="Stay informed"
              title="News & announcements"
              className="mx-0"
            />
            <Button asChild variant="outline">
              <Link href="/news">View all news</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestNews.map((item) => (
              <Reveal key={item.id}>
                <NewsCard news={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Life at SPA"
            title="Glimpses from our campus"
            description="A look at the vibrant moments that make our school special."
          />
          <div className="mt-12">
            <GalleryGrid images={galleryPreview} showFilter={false} />
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="secondary">
              <Link href="/gallery">
                View Full Gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Testimonials"
            title="What our community says"
          />
          <div className="mt-12">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Faculty preview */}
      {teachers.length > 0 && (
        <section className="py-16 sm:py-24">
          <div className="container">
            <SectionHeading
              eyebrow="Our Educators"
              title="Meet our dedicated faculty"
              description="Experienced mentors committed to bringing out the best in every student."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teachers.slice(0, 4).map((t) => (
                <Reveal key={t.id}>
                  <FacultyMini name={t.name} subject={t.subject} photo={t.photo} />
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button asChild variant="outline">
                <Link href="/faculty">Meet the full team</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-secondary blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-accent blur-3xl" />
        </div>
        <div className="container relative text-center">
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            Ready to join the South Point Academy family?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/80">
            Admissions for the 2026-27 academic session are now open. Secure your
            child&apos;s seat today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="accent">
              <Link href="/admissions#apply">
                Apply Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white hover:text-primary"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

function FacultyMini({
  name,
  subject,
  photo,
}: {
  name: string;
  subject: string;
  photo: string | null;
}) {
  return (
    <Card className="overflow-hidden text-center transition-shadow hover:shadow-lg">
      <div className="relative aspect-square w-full bg-muted">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-3xl font-bold text-muted-foreground">
            {name.charAt(0)}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-heading text-base font-semibold">{name}</h3>
        <p className="text-sm text-secondary">{subject}</p>
      </div>
    </Card>
  );
}
