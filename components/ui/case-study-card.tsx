import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TechnologyTag } from "@/components/ui/technology-tag";
import type { caseStudies } from "@/data/case-studies";
import { cn } from "@/lib/utils";

type CaseStudy = (typeof caseStudies)[number];

export function CaseStudyCard({ study, featured = false }: Readonly<{ study: CaseStudy; featured?: boolean }>) {
  const result = study.outcome || "Verified project result to be added.";

  return (
    <article
      className={cn(
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-[var(--border)] bg-[#13161f]/[0.82] p-5 shadow-[var(--shadow-soft)] transition duration-200 hover:-translate-y-1 hover:border-[#635bff]/[0.28] hover:shadow-[var(--shadow-medium)] [overflow-wrap:anywhere] sm:p-7",
        featured && "lg:grid lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:p-8",
      )}
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#635bff]/80 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="min-w-0">
        <p className="cos-eyebrow">
          {study.category}
        </p>
        <h3 className={cn("mt-4 font-semibold leading-tight tracking-normal text-[var(--text-primary)]", featured ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl")}>
          {study.problem}
        </h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {study.technologies.map((tag, i) => (
            <span key={tag} className={i > 2 ? "hidden sm:contents" : "contents"}>
              <TechnologyTag>{tag}</TechnologyTag>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex min-w-0 flex-1 flex-col gap-4 text-sm leading-6 text-[var(--text-secondary)] lg:mt-0">
        <div className="hidden rounded-xl border border-[var(--border)] bg-[#0b0d12]/[0.58] p-4 sm:block">
          <p className="font-semibold text-[var(--text-primary)]">Approach</p>
          <p className="mt-2">{study.approach}</p>
        </div>
        <div className="rounded-xl border border-[#635bff]/[0.18] bg-[#635bff]/[0.08] p-4">
          <p className="font-semibold text-[var(--text-primary)]">Result</p>
          <p className="mt-2 text-[var(--text-secondary)]">{result}</p>
        </div>
        <Link
          href={`/case-studies/${study.slug}`}
          className="mt-auto inline-flex w-fit items-center gap-1.5 text-sm font-medium text-brand-glow transition-colors hover:text-white"
        >
          Read case study
          <span className="sr-only">: {study.problem}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-[3px]" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
