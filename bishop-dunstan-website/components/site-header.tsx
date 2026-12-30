import Image from "next/image";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/school%20badge.png"
            alt="Bishop Dunstan School badge"
            width={70}
            height={70}
            priority
            className="h-14 w-14 rounded-xl object-contain sm:h-16 sm:w-16"
          />

          <div>
            <h1 className="text-lg font-extrabold leading-tight text-school-navy sm:text-xl">
              Bishop Dunstan Nsubuga Memorial s.s.s
            </h1>
            <p className="text-xs font-medium tracking-wide text-slate-500">
              Official School Website
            </p>
          </div>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold"
        >
          <Link href="/" className="nav-link">
            Home
          </Link>
          <Link href="/about" className="nav-link">
            About
          </Link>
          <Link href="/academics" className="nav-link">
            Academics
          </Link>
          <Link href="/news" className="nav-link">
            News
          </Link>
          <Link href="/contact" className="nav-link">
            Contact
          </Link>
          <Link href="/admissions" className="btn-primary px-5 py-3">
            Admissions <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
