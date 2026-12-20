const highlights = [
  {
    icon: "◎",
    title: "Quality Education",
    description: "Learning that builds knowledge and skills.",
  },
  {
    icon: "✦",
    title: "Dedicated Teachers",
    description: "Supporting learners to reach their potential.",
  },
  {
    icon: "★",
    title: "Student Achievement",
    description: "Celebrating growth and academic progress.",
  },
  {
    icon: "✿",
    title: "School Life",
    description: "Discover sports, clubs and activities.",
  },
];

const quickLinks = [
  { title: "Admissions", href: "#admissions" },
  { title: "Academics", href: "#academics" },
  { title: "School News", href: "#news" },
  { title: "Contact Us", href: "#contact" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* TOP BAR */}
      <div className="bg-[#102344] px-6 py-3 text-center text-sm text-white">
        Welcome to Bishop Dunstan School's official website
      </div>

      {/* NAVIGATION */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102344] font-bold text-amber-400">
              BD
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-[#102344]">
                Bishop Dunstan
              </h1>
              <p className="text-xs text-slate-500">
                School Website
              </p>
            </div>
          </a>

          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-5 text-sm font-semibold"
          >
            <a href="#" className="text-[#102344] hover:text-amber-600">
              Home
            </a>
            <a href="#about" className="hover:text-amber-600">
              About
            </a>
            <a href="#academics" className="hover:text-amber-600">
              Academics
            </a>
            <a href="#news" className="hover:text-amber-600">
              News
            </a>
            <a href="#contact" className="hover:text-amber-600">
              Contact
            </a>
            <a
              href="#admissions"
              className="rounded-lg bg-amber-400 px-5 py-3 text-slate-950 hover:bg-amber-500"
            >
              Admissions
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="bg-gradient-to-br from-[#102344] via-[#193861] to-[#27527c] text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <p className="mb-4 font-bold uppercase tracking-[0.2em] text-amber-400">
                Welcome to
              </p>

              <h2 className="text-4xl font-extrabold leading-tight md:text-6xl">
                Bishop Dunstan
                <br />
                School
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">
                Discover our school community, explore learning
                opportunities and stay connected with school life.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#admissions"
                  className="rounded-lg bg-amber-400 px-7 py-4 font-bold text-slate-950 hover:bg-amber-500"
                >
                  Explore Admissions
                </a>

                <a
                  href="#about"
                  className="rounded-lg border border-white px-7 py-4 font-bold text-white hover:bg-white/10"
                >
                  Discover Our School
                </a>
              </div>
            </div>

            <div className="flex min-h-72 items-center justify-center rounded-3xl border border-white/20 bg-white/10 p-8 text-center shadow-2xl md:min-h-96">
              <div>
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-400 text-3xl font-bold text-amber-400">
                  BD
                </div>
                <p className="text-xl font-bold">
                  Your School, Your Future
                </p>
                <p className="mt-3 text-sm text-slate-200">
                  School photograph coming soon
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section id="academics" className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-7 shadow-sm"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl text-[#102344]">
                    {item.icon}
                  </div>

                  <h3 className="text-xl font-bold text-[#102344]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-slate-50 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
            <div className="flex min-h-72 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-200 to-blue-100 p-8 text-center text-slate-500">
              School campus photograph
            </div>

            <div>
              <p className="font-bold uppercase tracking-widest text-amber-600">
                About Our School
              </p>

              <h2 className="mt-4 text-3xl font-extrabold text-[#102344] md:text-4xl">
                Welcome to the Bishop Dunstan Community
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Learn more about Bishop Dunstan School, its
                history, educational programmes and school
                community. This section will introduce visitors
                to the values and opportunities that make the
                school unique.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-block rounded-lg bg-[#102344] px-7 py-4 font-semibold text-white hover:bg-[#1c416f]"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* QUICK LINKS */}
        <section id="admissions" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <p className="font-bold uppercase tracking-widest text-amber-600">
                Explore
              </p>

              <h2 className="mt-3 text-4xl font-extrabold text-[#102344]">
                Quick Links
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {quickLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center font-bold text-[#102344] shadow-sm transition hover:-translate-y-1 hover:border-amber-400 hover:shadow-lg"
                >
                  {link.title} →
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* NEWS */}
        <section id="news" className="bg-slate-100 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-4xl font-extrabold text-[#102344]">
              Latest News & Events
            </h2>

            <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">
              <p className="text-slate-600">
                Official school announcements and upcoming
                events will appear here.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#102344] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold">
              Bishop Dunstan School
            </h2>
            <p className="mt-3 text-slate-300">
              Official school website
            </p>
          </div>

          <div>
            <h3 className="font-bold text-amber-400">
              Contact
            </h3>
            <p className="mt-3 text-slate-300">
              Official contact information coming soon.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/20 pt-6 text-center text-sm text-slate-300">
          © Bishop Dunstan School. All rights reserved.
        </div>
      </footer>
    </div>
  );
}