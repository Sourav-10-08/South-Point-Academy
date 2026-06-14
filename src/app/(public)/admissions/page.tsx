import { ClipboardList, FileCheck2, IndianRupee } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import {
  ADMISSION_STEPS,
  ELIGIBILITY,
  FEE_STRUCTURE,
  REQUIRED_DOCUMENTS,
} from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdmissionForm } from "@/components/forms/admission-form";

export const metadata = buildMetadata({
  title: "Admissions",
  description:
    "Admissions are open at South Point Academy for 2026-27. Learn about the admission process, eligibility, documents required, fee structure and apply online.",
  path: "/admissions",
});

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions 2026-27"
        description="Begin your child's journey with South Point Academy. Admissions are now open from Nursery to Class 11."
        breadcrumb={[{ label: "Admissions" }]}
      />

      {/* Process */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="How to apply"
            title="Admission process"
            description="A simple, transparent four-step process to join our school family."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.05}>
                <Card className="relative h-full p-6 pt-8 transition-shadow hover:shadow-lg">
                  <span className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground shadow">
                    {step.step}
                  </span>
                  <h3 className="font-heading text-base font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Documents */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-8">
              <h3 className="flex items-center gap-2 font-heading text-xl font-bold">
                <ClipboardList className="h-5 w-5 text-secondary" />
                Eligibility Criteria
              </h3>
              <div className="mt-5">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class</TableHead>
                      <TableHead>Age / Requirement</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ELIGIBILITY.map((row) => (
                      <TableRow key={row.level}>
                        <TableCell className="font-medium">
                          {row.level}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {row.age}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="h-full p-8">
              <h3 className="flex items-center gap-2 font-heading text-xl font-bold">
                <FileCheck2 className="h-5 w-5 text-secondary" />
                Documents Required
              </h3>
              <ul className="mt-5 space-y-3">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    {doc}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Fee structure */}
      <section className="py-16 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Transparent pricing"
            title="Fee structure"
            description="Indicative annual fees. Please contact the admissions office for the latest details."
          />
          <Reveal className="mx-auto mt-10 max-w-3xl">
            <Card className="overflow-hidden p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Level</TableHead>
                    <TableHead className="flex items-center gap-1">
                      <IndianRupee className="h-3 w-3" /> Admission
                    </TableHead>
                    <TableHead>Monthly</TableHead>
                    <TableHead>Annual Charges</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {FEE_STRUCTURE.map((row) => (
                    <TableRow key={row.level}>
                      <TableCell className="font-medium">{row.level}</TableCell>
                      <TableCell>{row.admission}</TableCell>
                      <TableCell>{row.monthly}</TableCell>
                      <TableCell>{row.annual}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              * Fees are indicative and subject to revision. One-time and annual
              charges may apply separately.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Online form */}
      <section id="apply" className="scroll-mt-24 bg-muted/50 py-16 sm:py-24">
        <div className="container max-w-3xl">
          <SectionHeading
            eyebrow="Apply online"
            title="Online admission form"
            description="Fill in the form below and our admissions team will get in touch with you."
          />
          <Reveal className="mt-10">
            <Card className="p-6 sm:p-8">
              <AdmissionForm />
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}
