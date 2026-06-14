"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" }, [
    Autoplay({ delay: 4500, stopOnInteraction: false }),
  ]);

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            className="min-w-0 flex-[0_0_100%] px-3 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
          >
            <Card className="flex h-full flex-col p-6">
              <Quote className="h-8 w-8 text-accent" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                “{t.quote}”
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-secondary/10 text-secondary">
                    {t.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
