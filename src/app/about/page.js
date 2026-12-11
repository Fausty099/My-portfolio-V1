import { PageTransition, FadeIn } from "@/components/Motion";

const EXPERIENCE = [
  {
    period: "2026 — Present",
    role: "Project Manager",
    org: "MOONDOOG Technologies",
    details:
      "Lead technical cohorts and corporate CSR sponsorship outreach, including the 12-week MOONDOOG AI Skills Initiative for 100 young learners alongside Python x AI and MERN Stack tracks.",
  },
  {
    period: "2025 — 2026",
    role: "Cohort Lead & Software Development Intern",
    org: "MOONDOOG Technologies",
    details:
      "Onboarded trainee developers, coordinated technical assessments, mentored students, and built full-stack web applications using PHP, MySQL, HTML, and CSS.",
  },
  {
    period: "2026",
    role: "AWS Cloud Training (University Edition)",
    org: "AmaliTech",
    details:
      "Enrolled in cloud architecture and AWS engineering fundamentals focused on scalable data and application deployment.",
  },
];

const STACK = [
  {
    group: "Data & Machine Learning",
    items: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "XGBoost",
      "SHAP",
      "SMOTE",
      "NLTK",
      "Matplotlib",
      "Seaborn",
    ],
  },
  {
    group: "Data Engineering & LLMOps",
    items: [
      "DuckDB",
      "SQL / MySQL",
      "SQLite",
      "Pydantic v2",
      "Docker",
      "Streamlit",
      "GitHub Actions",
    ],
  },
  {
    group: "Web & Workflow",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "PHP",
      "Git / GitHub",
      "Vercel",
      "Postman",
    ],
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="max-w-3xl pb-16">
        <p className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
          About
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[var(--color-ink)] sm:text-5xl">
          Data Science student, ML engineer in training, and{" "}
          <span className="italic text-[var(--color-accent)]">
            technical builder.
          </span>
        </h1>
        <p className="mt-6 text-base leading-relaxed text-[var(--color-muted)]">
          I&apos;m a Level 400 B.Sc. Data Science and Analytics student at Ghana
          Communication Technology University (GCTU) based in Accra, Ghana. My
          work sits at the intersection of FinTech data engineering, LLMOps
          observability, and applied machine learning—turning messy, real-world
          datasets into validated, production-minded pipelines.
        </p>
      </section>

      {/* Experience */}
      <FadeIn>
        <section className="border-t border-[var(--color-border)] py-14">
          <h2 className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
            Experience &amp; Training
          </h2>

          <div className="mt-8 divide-y divide-[var(--color-border)]">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.role}-${item.org}`}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12"
              >
                <p className="font-mono text-xs text-[var(--color-muted)] md:col-span-3">
                  {item.period}
                </p>
                <div className="md:col-span-9">
                  <h3 className="font-serif text-2xl text-[var(--color-ink)]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--color-accent)]">
                    {item.org}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>

      {/* Education & Hackathons */}
      <FadeIn>
        <section className="grid grid-cols-1 gap-12 border-t border-[var(--color-border)] py-14 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
              Education
            </h2>
            <div className="mt-6">
              <h3 className="font-serif text-2xl text-[var(--color-ink)]">
                B.Sc. Data Science &amp; Analytics
              </h3>
              <p className="mt-1 text-sm text-[var(--color-accent)]">
                Ghana Communication Technology University (GCTU)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                Coursework in Machine Learning, Data Structures &amp;
                Algorithms, Statistical Modeling, Database Systems (SQL), Python
                OOP, and Data Visualization.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
              Hackathons &amp; Competitions
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-[var(--color-muted)]">
              <li>
                <span className="text-[var(--color-ink)]">
                  NASA Space Apps Challenge Accra (2026)
                </span>{" "}
                — Evaluated microgravity combustion research using RAG and LLM
                tooling.
              </li>
              <li>
                <span className="text-[var(--color-ink)]">
                  Zindi ML Competitions
                </span>{" "}
                — Competitive machine learning including Financial Health
                Prediction.
              </li>
              <li>
                <span className="text-[var(--color-ink)]">
                  Tekyeremapa Hackathon (2025)
                </span>{" "}
                — University of Ghana.
              </li>
            </ul>
          </div>
        </section>
      </FadeIn>

      {/* Technical Stack */}
      <FadeIn>
        <section className="border-t border-[var(--color-border)] pt-14">
          <h2 className="font-mono text-xs tracking-widest text-[var(--color-muted)] uppercase">
            Technical Stack
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STACK.map((group) => (
              <div key={group.group}>
                <h3 className="font-serif text-xl text-[var(--color-ink)]">
                  {group.group}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-xs text-[var(--color-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </FadeIn>
    </PageTransition>
  );
}