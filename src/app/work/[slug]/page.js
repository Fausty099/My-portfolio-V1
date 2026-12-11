import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { PageTransition } from "@/components/Motion";
import ScrollProgress from "@/components/ScrollProgress";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectCaseStudy({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <ScrollProgress />
      <PageTransition>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs tracking-wide text-[var(--color-muted)] transition-colors hover:text-[var(--color-sharp)]"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          Back to Work
        </Link>

        <header className="mt-10 border-b border-[var(--color-border)] pb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider">
            <span className="text-[var(--color-muted)]">{project.year}</span>
            <span className="text-[var(--color-border)]">/</span>
            <span className="text-[var(--color-sharp)]">
              {project.category}
            </span>
            <span className="text-[var(--color-border)]">/</span>
            <span className="text-[var(--color-muted)]">{project.metric}</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.2] text-[var(--color-ink)] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.8] text-[var(--color-muted)]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--color-ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--color-ink)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--color-ink)] transition-colors hover:border-[var(--color-sharp)] hover:bg-[var(--color-sharp)] hover:text-white"
              >
                View Repository
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            )}
          </div>
        </header>

        <article className="mt-14 grid max-w-3xl gap-14">
          <section>
            <h2 className="font-mono text-xs tracking-[0.2em] text-[var(--color-sharp)] uppercase">
              01 · The Problem
            </h2>
            <p className="mt-4 text-base leading-[1.85] text-[var(--color-ink)]/90">
              {project.problem}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs tracking-[0.2em] text-[var(--color-sharp)] uppercase">
              02 · Engineering Approach
            </h2>
            <p className="mt-4 text-base leading-[1.85] text-[var(--color-ink)]/90">
              {project.approach}
            </p>
          </section>

          <section>
            <h2 className="font-mono text-xs tracking-[0.2em] text-[var(--color-sharp)] uppercase">
              03 · Outcome &amp; Validation
            </h2>
            <p className="mt-4 text-base leading-[1.85] text-[var(--color-ink)]/90">
              {project.outcome}
            </p>
          </section>
        </article>
      </PageTransition>
    </>
  );
}
