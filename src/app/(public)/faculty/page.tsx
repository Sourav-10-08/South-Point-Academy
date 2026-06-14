import { buildMetadata } from "@/lib/seo";
import { getTeachers } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { FacultyDirectory } from "@/components/faculty-directory";

export const metadata = buildMetadata({
  title: "Faculty",
  description:
    "Meet the experienced and dedicated teaching faculty of South Point Academy, Siliguri.",
  path: "/faculty",
});

// Revalidate periodically so newly added teachers appear without a redeploy.
export const revalidate = 60;

export default async function FacultyPage() {
  const teachers = await getTeachers();

  return (
    <>
      <PageHero
        title="Our Faculty"
        description="Passionate, qualified and caring educators who inspire our students every day."
        breadcrumb={[{ label: "Faculty" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container">
          <FacultyDirectory teachers={teachers} />
        </div>
      </section>
    </>
  );
}
