import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-28 border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-12 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:px-10">
        <p>© {new Date().getFullYear()} Faustina Afua Afriyie — Accra, Ghana</p>
        <div className="flex items-center gap-7">
          <a
            href="https://github.com/Fausty099"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--color-sharp)]"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/faustina-afriyie/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--color-sharp)]"
          >
            LinkedIn
          </a>
          <Link href="/work" className="transition-colors hover:text-[var(--color-sharp)]">
            Work
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[var(--color-sharp)]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
