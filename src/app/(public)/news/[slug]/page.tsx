import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { getNews, getNewsBySlug } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";
import { formatDateLong, truncate } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);
  if (!news) return buildMetadata({ title: "Article not found" });
  return buildMetadata({
    title: news.title,
    description: news.excerpt ?? truncate(news.content, 160),
    path: `/news/${news.slug}`,
    image: news.featured_image ?? undefined,
    type: "article",
  });
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const news = await getNewsBySlug(slug);
  if (!news) notFound();

  const related = (await getNews())
    .filter((n) => n.slug !== news.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        title={news.title}
        breadcrumb={[{ label: "News", href: "/news" }, { label: "Article" }]}
      />

      <article className="py-16 sm:py-20">
        <div className="container max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            {news.is_notice && <Badge variant="accent">Notice</Badge>}
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-secondary" />
              {formatDateLong(news.created_at)}
            </span>
          </div>

          {news.featured_image && (
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={news.featured_image}
                alt={news.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
              />
            </div>
          )}

          <div className="space-y-4 text-base">
            {news.content
              .split("\n")
              .filter(Boolean)
              .map((para, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
          </div>

          <Button asChild variant="outline" className="mt-10">
            <Link href="/news">
              <ArrowLeft className="h-4 w-4" /> Back to all news
            </Link>
          </Button>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t bg-muted/40 py-14">
          <div className="container">
            <h2 className="mb-8 font-heading text-2xl font-bold">
              More news
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((n) => (
                <Link
                  key={n.id}
                  href={`/news/${n.slug}`}
                  className="group rounded-xl border bg-card p-5 transition-shadow hover:shadow-md"
                >
                  <p className="text-xs text-muted-foreground">
                    {formatDateLong(n.created_at)}
                  </p>
                  <h3 className="mt-1 font-heading font-semibold group-hover:text-secondary">
                    {n.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
