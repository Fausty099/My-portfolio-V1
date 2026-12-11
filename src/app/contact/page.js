"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PageTransition } from "@/components/Motion";

const EMAIL = "your.email@example.com"; // Replace with your actual email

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
        <p className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
          Contact
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
          Open to Data Engineering, ML, and{" "}
          <span className="italic text-[var(--color-accent)]">
            National Service
          </span>{" "}
          opportunities.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--color-muted)]">
          Based in Accra, Ghana. Available for junior Machine Learning, Data
          Engineering, LLMOps roles, and technical collaborations.
        </p>

        <div className="mt-12 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {/* Email Row with Copy */}
          <div className="flex items-center justify-between py-6">
            <div>
              <p className="font-mono text-xs text-[var(--color-muted)] uppercase">
                Email
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 block font-serif text-2xl text-[var(--color-ink)] hover:text-[var(--color-accent)]"
              >
                {EMAIL}
              </a>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 border border-[var(--color-border)] px-3.5 py-2 font-mono text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={1.5} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.5} />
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
            className="group flex items-center justify-between py-6"
          >
            <div>
              <p className="font-mono text-xs text-[var(--color-muted)] uppercase">
                GitHub
              </p>
              <p className="mt-1 font-serif text-2xl text-[var(--color-ink)]">
                github.com/Fausty099
              </p>
            </div>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-ink)]"
            />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between py-6"
          >
            <div>
              <p className="font-mono text-xs text-[var(--color-muted)] uppercase">
                LinkedIn
              </p>
              <p className="mt-1 font-serif text-2xl text-[var(--color-ink)]">
                Faustina Afua Afriyie
              </p>
            </div>
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-ink)]"
            />
          </a>
        </div>
      </section>
    </PageTransition>
  );
}