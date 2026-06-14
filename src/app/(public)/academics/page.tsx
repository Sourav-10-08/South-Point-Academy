import { BookOpen, CheckCircle2, Sparkles, Trophy } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { ACADEMIC_LEVELS } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const metadata = buildMetadata({
  title: "Academics",
  description:
    "Explore the curriculum, subjects, learning approach and activities across Nursery, Primary, Secondary and Higher Secondary at South Point Academy.",
  path: "/academics",
});

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Academics"
        description="A continuous, well-rounded learning journey from early years to higher secondary — designed to build knowledge, skills and character."
        breadcrumb={[{ label: "Academics" }]}
      />

      <section className="py-16 sm:py-24">
        <div className="container">
          <Tabs defaultValue={ACADEMIC_LEVELS[0].id} className="w-full">
            <TabsList className="mx-auto flex w-full max-w-3xl">
              {ACADEMIC_LEVELS.map((level) => (
                <TabsTrigger
                  key={level.id}
                  value={level.id}
                  className="flex-1 text-xs sm:text-sm"
                >
                  {level.name.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {ACADEMIC_LEVELS.map((level) => (
              <TabsContent key={level.id} value={level.id} className="mt-10">
                <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
                  <Reveal>
                    <Card className="h-full bg-primary p-8 text-primary-foreground">
                      <Badge variant="accent">{level.grades}</Badge>
                      <h2 className="mt-4 font-heading text-3xl font-bold">
                        {level.name}
                      </h2>
                      <p className="mt-2 text-white/80">{level.tagline}</p>
                      <div className="mt-6 space-y-3">
                        <div className="flex items-start gap-3">
                          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                          <p className="text-sm leading-relaxed text-white/80">
                            {level.curriculum}
                          </p>
                        </div>
                        <div className="flex items-start gap-3">
                          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                          <p className="text-sm leading-relaxed text-white/80">
                            <span className="font-semibold text-white">
                              Learning approach:{" "}
                            </span>
                            {level.approach}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </Reveal>

                  <Reveal delay={0.1}>
                    <div className="grid gap-6">
                      <Card className="p-6">
                        <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                          <BookOpen className="h-5 w-5 text-secondary" />
                          Subjects Offered
                        </h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {level.subjects.map((subject) => (
                            <Badge key={subject} variant="secondary">
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </Card>

                      <Card className="p-6">
                        <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                          <Trophy className="h-5 w-5 text-secondary" />
                          Activities &amp; Enrichment
                        </h3>
                        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                          {level.activities.map((activity) => (
                            <li
                              key={activity}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>
                  </Reveal>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </>
  );
}
