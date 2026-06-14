import Link from "next/link";
import { Bell } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getNews } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { ITEMS_PER_PAGE } from "@/lib/constants";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { NewsCard } from "@/components/cards/news-card";
import { Pagination } from "@/components/pagination";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = buildMetadata({
  title: "News & Announcements",
  description:
    "Latest news, announcements and notices from South Point Academy, Siliguri.",
  path: "/news",
});

export const revalidate = 60;

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const news = await getNews();
  const notices = news.filter((n) => n.is_notice).slice(0, 5);

  const currentPage = Math.max(1, Number(page) || 1);
  const totalPages = Math.ceil(news.length / ITEMS_PER_PAGE) || 1;
  const pageItems = news.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <>
      <PageHero
        title="News & Announcements"
        description="Keep up with the latest happenings, achievements and important notices."
        breadcrumb={[{ label: "News" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="container grid gap-10 lg:grid-cols-[1fr_320px]">
          {/* Main news list */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="Latest updates"
              title="School news"
              className="mx-0"
            />
            {pageItems.length === 0 ? (
              <p className="mt-10 py-12 text-center text-muted-foreground">
                No news published yet.
              </p>
            ) : (
              <>
                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                  {pageItems.map((item) => (
                    <Reveal key={item.id}>
                      <NewsCard news={item} />
                    </Reveal>
                  ))}
                </div>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  basePath="/news"
                />
              </>
            )}
          </div>

          {/* Notice board sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card className="overflow-hidden">
              <div className="flex items-center gap-2 bg-primary px-5 py-4 text-primary-foreground">
                <Bell className="h-5 w-5 text-accent" />
                <h3 className="font-heading text-lg font-semibold">
                  Notice Board
                </h3>
              </div>
              <ul className="divide-y">
                {notices.length === 0 && (
                  <li className="p-5 text-sm text-muted-foreground">
                    No notices at the moment.
                  </li>
                )}
                {notices.map((notice) => (
                  <li key={notice.id} className="p-4 transition-colors hover:bg-muted/50">
                    <Link href={`/news/${notice.slug}`} className="block">
                      <Badge variant="accent" className="mb-1.5">
                        {formatDate(notice.created_at)}
                      </Badge>
                      <p className="text-sm font-medium leading-snug hover:text-secondary">
                        {notice.title}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>
      </section>
    </>
  );
}
