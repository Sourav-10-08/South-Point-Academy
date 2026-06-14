import Link from "next/link";
import {
  CalendarDays,
  GraduationCap,
  Images,
  Mail,
  Newspaper,
  TriangleAlert,
  Users,
} from "lucide-react";
import {
  getAdmissions,
  getContactMessages,
  getDashboardStats,
} from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const statusVariant = {
  Pending: "warning",
  Approved: "success",
  Rejected: "destructive",
} as const;

export default async function AdminDashboardPage() {
  const [stats, admissions, messages] = await Promise.all([
    getDashboardStats(),
    getAdmissions(),
    getContactMessages(),
  ]);

  const cards = [
    {
      label: "Admission Requests",
      value: stats.admissions,
      sub: `${stats.pendingAdmissions} pending`,
      icon: GraduationCap,
      href: "/admin/admissions",
      color: "text-secondary bg-secondary/10",
    },
    {
      label: "Teachers",
      value: stats.teachers,
      icon: Users,
      href: "/admin/teachers",
      color: "text-emerald-600 bg-emerald-500/10",
    },
    {
      label: "Events",
      value: stats.events,
      icon: CalendarDays,
      href: "/admin/events",
      color: "text-violet-600 bg-violet-500/10",
    },
    {
      label: "News Posts",
      value: stats.news,
      icon: Newspaper,
      href: "/admin/news",
      color: "text-amber-600 bg-amber-500/10",
    },
    {
      label: "Gallery Images",
      value: stats.gallery,
      icon: Images,
      href: "/admin/gallery",
      color: "text-pink-600 bg-pink-500/10",
    },
    {
      label: "Messages",
      value: stats.unreadMessages,
      sub: "unread",
      icon: Mail,
      href: "/admin/messages",
      color: "text-blue-600 bg-blue-500/10",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold sm:text-3xl">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Overview of your school&apos;s activity.
        </p>
      </div>

      {!isSupabaseConfigured() && (
        <Card className="flex items-start gap-3 border-amber-300 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-semibold">Demo mode</p>
            <p>
              Supabase is not configured. Counts reflect bundled demo data and
              changes won&apos;t be saved. Add your keys to{" "}
              <code className="font-mono">.env.local</code> to go live.
            </p>
          </div>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.label} href={card.href}>
            <Card className="p-5 transition-shadow hover:shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.label}</p>
                  <p className="mt-1 font-heading text-3xl font-bold">
                    {card.value}
                  </p>
                  {card.sub && (
                    <p className="text-xs text-muted-foreground">{card.sub}</p>
                  )}
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color}`}
                >
                  <card.icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent admissions */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">
              Recent Admissions
            </h2>
            <Link
              href="/admin/admissions"
              className="text-sm text-secondary hover:underline"
            >
              View all
            </Link>
          </div>
          {admissions.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No admission requests yet.
            </p>
          ) : (
            <ul className="divide-y">
              {admissions.slice(0, 5).map((a) => (
                <li
                  key={a.id}
                  className="flex items-center justify-between py-3"
                >
                  <div>
                    <p className="text-sm font-medium">{a.student_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.class_applied} · {formatDate(a.created_at)}
                    </p>
                  </div>
                  <Badge variant={statusVariant[a.status]}>{a.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Recent messages */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">
              Recent Messages
            </h2>
            <Link
              href="/admin/messages"
              className="text-sm text-secondary hover:underline"
            >
              View all
            </Link>
          </div>
          {messages.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No messages yet.
            </p>
          ) : (
            <ul className="divide-y">
              {messages.slice(0, 5).map((m) => (
                <li key={m.id} className="py-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{m.name}</p>
                    {!m.is_read && <Badge variant="accent">New</Badge>}
                  </div>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {m.message}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
