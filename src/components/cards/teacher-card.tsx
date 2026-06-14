import Image from "next/image";
import { Briefcase, GraduationCap } from "lucide-react";
import type { Teacher } from "@/lib/database.types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function TeacherCard({ teacher }: { teacher: Teacher }) {
  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
        {teacher.photo ? (
          <Image
            src={teacher.photo}
            alt={teacher.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold text-muted-foreground">
            {teacher.name.charAt(0)}
          </div>
        )}
        <Badge variant="secondary" className="absolute left-3 top-3 shadow">
          {teacher.subject}
        </Badge>
      </div>
      <div className="space-y-2 p-5">
        <h3 className="font-heading text-lg font-semibold leading-tight">
          {teacher.name}
        </h3>
        <p className="flex items-start gap-2 text-sm text-muted-foreground">
          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
          {teacher.qualification}
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Briefcase className="h-4 w-4 shrink-0 text-secondary" />
          {teacher.experience} experience
        </p>
        {teacher.bio && (
          <p className="pt-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {teacher.bio}
          </p>
        )}
      </div>
    </Card>
  );
}
