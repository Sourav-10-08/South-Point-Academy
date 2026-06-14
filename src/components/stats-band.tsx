import { ACHIEVEMENTS } from "@/lib/content";
import { Reveal } from "@/components/reveal";

export function StatsBand() {
  return (
    <section className="bg-secondary py-12 text-secondary-foreground">
      <div className="container grid grid-cols-2 gap-6 md:grid-cols-4">
        {ACHIEVEMENTS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.1} className="text-center">
            <p className="font-heading text-4xl font-bold sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-white/80">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
