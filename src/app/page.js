import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { PageTransition, FadeIn } from "@/components/Motion";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-12 pb-20 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="mb-4 font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
            Data Science · Machine Learning · LLMOps
          </p>
          <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-[var(--color-ink)] sm:text-6xl">
            Building reliable data systems,{" "}
            <span className="italic text-[var(--color-accent)]">
              applied ML pipelines
            </span>
            , and technical products.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
            I&apos;m Faustina Afua Afriyie — a Data Science &amp; Analytics
            undergraduate and Technical Project Manager based in Accra, Ghana.
            My work focuses on FinTech data engineering, LLMOps telemetry, and
            interpretable machine learning.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-5 py-2.5 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-transparent hover:text-[var(--color-ink)]"
            >
              Explore Work
              <ArrowRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="text-sm text-[var(--color-muted)] underline-offset-4 transition-colors hover:text-[var(--color-ink)] hover:underline"
            >
              Background &amp; Experience
            </Link>
          </div>
        </div>

        {/* Circular Monochrome Portrait */}
        <div className="flex justify-start md:col-span-4 md:justify-end">
          <div className="relative h-44 w-44 overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] sm:h-52 sm:w-52">
            <img
              src="/portrait.jpg"
              alt="Faustina Afua Afriyie"
              className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <FadeIn>
        <section className="border-t border-[var(--color-border)] pt-14">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
                Selected Work
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[var(--color-ink)]">
                Recent Pipelines &amp; Research
              </h2>
            </div>
            <Link
              href="/work"
              className="hidden items-center gap-1 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)] sm:inline-flex"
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
                className="group flex flex-col justify-between gap-4 py-7 transition-colors hover:bg-[var(--color-surface)]/50 sm:flex-row sm:items-center sm:px-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[var(--color-muted)]">
                      {project.year}
                    </span>
                    <span className="text-xs text-[var(--color-border)]">/</span>
                    <span className="font-mono text-xs text-[var(--color-accent)]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1">
                    {project.title}
                  </h3>
                  <p className="max-w-xl text-sm text-[var(--color-muted)]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="font-mono text-xs text-[var(--color-muted)]">
                    {project.metric}
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.5}
                    className="text-[var(--color-muted)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-ink)]"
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