import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-10 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Faustina Afua Afriyie — Accra, Ghana</p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Fausty099"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--color-ink)]"
          >
            GitHub
          </a>
          <Link href="/work" className="transition-colors hover:text-[var(--color-ink)]">
            Work
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[var(--color-ink)]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}