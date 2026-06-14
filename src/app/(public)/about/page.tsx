import Image from "next/image";
import { Eye, Quote, Target } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SCHOOL } from "@/lib/constants";
import { CORE_VALUES, LEADERSHIP, PRINCIPAL } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";

export const metadata = buildMetadata({
  title: "About Us",
  description: `Learn about ${SCHOOL.name}'s history, vision, mission, core values and leadership team.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About South Point Academy"
        description="A legacy of nurturing young minds with knowledge, values and character in the heart of Siliguri."
        breadcrumb={[{ label: "About" }]}
      />

      {/* History */}
      <section className="py-16 sm:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=900"
                alt="South Point Academy campus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="A journey of educational excellence"
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Founded in {SCHOOL.foundingYear}, South Point Academy began with
                a simple yet powerful vision — to provide quality, holistic
                education that empowers every child to reach their fullest
                potential. Located in Badrajote, Siliguri, the school has grown
                into one of the region&apos;s most trusted institutions.
              </p>
              <p>
                Over the years, we have built a reputation for academic
                excellence, a caring environment and a commitment to developing
                well-rounded individuals. Our modern campus, experienced faculty
                and student-centred approach continue to set us apart.
              </p>
              <p>
                Today, South Point Academy is home to thousands of students who
                learn, grow and thrive together — guided by values, inspired by
                curiosity and prepared for a bright future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card className="h-full p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To be a centre of educational excellence that nurtures confident,
                compassionate and capable individuals who contribute positively
                to society and lead with integrity in an ever-changing world.
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.1}>
            <Card className="h-full p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To provide a stimulating, inclusive learning environment that
                combines academic rigour with character building, sports and the
                arts — empowering students to become lifelong learners and
                responsible global citizens.
              </p>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Core values */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="What we stand for"
            title="Our core values"
            description="The principles that guide everything we do at South Point Academy."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.05}>
                <Card className="h-full p-6 transition-shadow hover:shadow-lg">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Principal message */}
      <section className="bg-muted/50 py-16 sm:py-24">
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

      {/* Leadership */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Leadership"
            title="Meet our leadership team"
            description="Experienced leaders steering South Point Academy towards excellence."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((leader, i) => (
              <Reveal key={leader.name} delay={i * 0.05}>
                <Card className="overflow-hidden text-center transition-shadow hover:shadow-lg">
                  <div className="relative aspect-square w-full bg-muted">
                    <Image
                      src={leader.photo}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-base font-semibold">
                      {leader.name}
                    </h3>
                    <p className="text-sm text-secondary">{leader.role}</p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
