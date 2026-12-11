import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { PageTransition, FadeIn } from "@/components/Motion";
import PortraitAvatar from "@/components/PortraitAvatar";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-14 pb-24 md:grid-cols-12">
        <div className="md:col-span-8">
          <div className="mb-6 inline-flex items-center gap-2.5 border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sharp)]" />
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--color-muted)] uppercase">
              Data Science · Machine Learning · LLMOps
            </p>
          </div>

          <h1 className="font-serif text-4xl leading-[1.2] tracking-normal text-[var(--color-ink)] sm:text-5xl lg:text-[3.4rem]">
            Building reliable data systems,{" "}
            <span className="italic text-[var(--color-sharp)]">
              applied ML pipelines
            </span>
            , and technical products.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-[1.8] text-[var(--color-muted)]">
            I&apos;m Faustina Afua Afriyie — a Data Science &amp; Analytics
            undergraduate and Technical Project Manager based in Accra, Ghana.
            My work focuses on FinTech data engineering, LLMOps telemetry, and
            interpretable machine learning.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-7">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2.5 border border-[var(--color-ink)] bg-[var(--color-ink)] px-6 py-3 text-sm font-medium tracking-wide text-[var(--color-bg)] transition-colors hover:border-[var(--color-sharp)] hover:bg-[var(--color-sharp)] hover:text-white"
            >
              Explore Work
              <ArrowRight
                size={15}
                strokeWidth={1.75}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="text-sm tracking-wide text-[var(--color-muted)] underline-offset-8 transition-colors hover:text-[var(--color-sharp)] hover:underline"
            >
              Background &amp; Experience
            </Link>
          </div>
        </div>

        {/* Circular Monochrome Portrait / Monogram */}
        <div className="flex justify-start md:col-span-4 md:justify-end">
          <PortraitAvatar />
        </div>
      </section>

      {/* Selected Work */}
      <FadeIn>
        <section className="border-t border-[var(--color-border)] pt-16">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--color-sharp)] uppercase">
                Selected Work
              </p>
              <h2 className="mt-2.5 font-serif text-3xl leading-snug text-[var(--color-ink)] sm:text-4xl">
                Recent Pipelines &amp; Research
              </h2>
            </div>
            <Link
              href="/work"
              className="hidden items-center gap-1.5 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-sharp)] sm:inline-flex"
            >
              View all ({PROJECTS.length})
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </div>

          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group flex flex-col justify-between gap-6 py-9 transition-colors hover:bg-[var(--color-surface)]/60 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3 font-mono text-xs tracking-wider">
                    <span className="text-[var(--color-muted)]">
                      {project.year}
                    </span>
                    <span className="text-[var(--color-border)]">/</span>
                    <span className="text-[var(--color-sharp)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl leading-snug text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-[1.7rem]">
                    {project.title}
                  </h3>

                  <p className="max-w-2xl text-sm leading-[1.75] text-[var(--color-muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-mono text-xs text-[var(--color-muted)]">
                    {project.metric}
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="text-[var(--color-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-sharp)]"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </FadeIn>
    </PageTransition>
  );
}
