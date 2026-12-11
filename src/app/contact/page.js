"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PageTransition } from "@/components/Motion";

const EMAIL = "afriyie.faustinaafia@gmail.com";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageTransition>
      <section className="max-w-2xl">
        <p className="font-mono text-xs tracking-[0.2em] text-[var(--color-sharp)] uppercase">
          Contact
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.2] text-[var(--color-ink)] sm:text-5xl">
          Open to Data Engineering, ML, and{" "}
          <span className="italic text-[var(--color-sharp)]">
            National Service
          </span>{" "}
          opportunities.
        </h1>
        <p className="mt-6 text-base leading-[1.85] text-[var(--color-muted)]">
          Based in Accra, Ghana. Available for junior Machine Learning, Data
          Engineering, LLMOps roles, and technical collaborations.
        </p>

        <div className="mt-14 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {/* Email Row with Copy */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-8">
            <div>
              <p className="font-mono text-xs tracking-wider text-[var(--color-sharp)] uppercase">
                Email
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1.5 block font-serif text-xl text-[var(--color-ink)] transition-colors hover:text-[var(--color-sharp)] sm:text-2xl"
              >
                {EMAIL}
              </a>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 font-mono text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-sharp)] hover:text-[var(--color-sharp)]"
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={1.75} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.75} />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* GitHub */}
          <a
            href="https://github.com/Fausty099"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-8"
          >
            <div>
              <p className="font-mono text-xs tracking-wider text-[var(--color-sharp)] uppercase">
                GitHub
              </p>
              <p className="mt-1.5 font-serif text-xl text-[var(--color-ink)] sm:text-2xl">
                github.com/Fausty099
              </p>
            </div>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-sharp)]"
            />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/faustina-afriyie/"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-8"
          >
            <div>
              <p className="font-mono text-xs tracking-wider text-[var(--color-sharp)] uppercase">
                LinkedIn
              </p>
              <p className="mt-1.5 font-serif text-xl text-[var(--color-ink)] sm:text-2xl">
                linkedin.com/in/faustina-afriyie
              </p>
            </div>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-sharp)]"
            />
          </a>
        </div>
      </section>
    </PageTransition>
  );
}
