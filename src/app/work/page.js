"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, CATEGORIES } from "@/data/projects";
import { PageTransition } from "@/components/Motion";

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <section className="pb-12">
        <p className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
          Archive
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[var(--color-ink)] sm:text-5xl">
          Selected Work &amp; Case Studies
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
          Production data pipelines, LLMOps observability, applied machine
          learning benchmarks, and full-stack software systems.
        </p>

        {/* Smooth Gliding Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-4">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-1.5 text-xs tracking-wide transition-colors ${
                  isActive
                    ? "text-[var(--color-bg)]"
                    : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 bg-[var(--color-ink)]"
                  />
                )}
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Animated Project List */}
      <motion.div
        layout
        className="divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group flex flex-col justify-between gap-5 py-8 transition-colors hover:bg-[var(--color-surface)]/50 sm:flex-row sm:items-start sm:px-3"
              >
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[var(--color-muted)]">
                      {project.year}
                    </span>
                    <span className="text-[var(--color-border)]">/</span>
                    <span className="text-[var(--color-accent)]">
                      {project.category}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--color-border)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3 pt-1">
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
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </PageTransition>
  );
}
