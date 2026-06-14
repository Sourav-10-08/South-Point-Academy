"use client";

import * as React from "react";
import { Search } from "lucide-react";
import type { Teacher } from "@/lib/database.types";
import { Input } from "@/components/ui/input";
import { TeacherCard } from "@/components/cards/teacher-card";

export function FacultyDirectory({ teachers }: { teachers: Teacher[] }) {
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return teachers;
    return teachers.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.qualification.toLowerCase().includes(q)
    );
  }, [teachers, query]);

  return (
    <div>
      <div className="mx-auto mb-10 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or subject..."
            className="pl-9"
            aria-label="Search faculty"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No faculty members match your search.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
      )}
    </div>
  );
}
