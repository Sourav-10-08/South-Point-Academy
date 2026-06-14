import { buildMetadata } from "@/lib/seo";
import { FACILITIES } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";

export const metadata = buildMetadata({
  title: "Facilities",
  description:
    "Smart classrooms, library, science and computer labs, sports facilities, transportation and more at South Point Academy.",
  path: "/facilities",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title="Campus Facilities"
        description="Modern, purpose-built infrastructure designed to support learning, creativity, health and safety."
        breadcrumb={[{ label: "Facilities" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Infrastructure"
            title="Everything your child needs to flourish"
            description="From smart classrooms to expansive sports grounds, our campus is built for holistic growth."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map((facility, i) => (
              <Reveal key={facility.title} delay={i * 0.04}>
                <Card className="group h-full overflow-hidden p-6 transition-shadow hover:shadow-lg">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-colors group-hover:bg-secondary group-hover:text-secondary-foreground">
                    <facility.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {facility.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
