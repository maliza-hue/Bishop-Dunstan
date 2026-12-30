import Image from "next/image";
import ScrollReveal from "@/components/scrollreveal";

const highlights = [
  {
    icon: "◎",
    title: "Quality Education",
    description: "Learning that builds knowledge, confidence and practical skills.",
  },
  {
    icon: "✦",
    title: "Dedicated Teachers",
    description: "Supporting every learner to discover and reach their potential.",
  },
  {
    icon: "★",
    title: "Student Achievement",
    description: "Encouraging growth, excellence and academic progress.",
  },
  {
    icon: "✿",
    title: "School Life",
    description: "Explore sports, clubs, friendships and extracurricular activities.",
  },
];

const quickLinks = [
  {
    number: "01",
    title: "Admissions",
    description: "Discover how to join our school community.",
    href: "#admissions",
  },
  {
    number: "02",
    title: "Academics",
    description: "Explore our learning and academic programmes.",
    href: "#academics",
  },
  {
    number: "03",
    title: "School News",
    description: "Stay informed about school activities and events.",
    href: "#news",
  },
  {
    number: "04",
    title: "Contact Us",
    description: "Get in touch with the school.",
    href: "#contact",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-white text-school-navy">
      <ScrollReveal />

      {/* TOP BAR */}
      <div className="bg-school-navy px-4 py-3 text-center text-xs font-medium tracking-wide text-white sm:text-sm">
        Welcome to Bishop Dunstan School&apos;s official website
      </div>

      <main>
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#EAF7FF] via-white to-[#E9EDF0]">
          {/* Decorative background shapes */}
          <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-[#83CFFF]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-[#83CFFF]/20 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            {/* HERO TEXT */}
            <div className="hero-content">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#83CFFF] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-school-navy shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#168ACB]" />
                Welcome to Bishop Dunstan School
              </div>

              <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-school-navy md:text-6xl">
                Shaping Minds.
                <br />
                <span className="text-school-accent">
                  Building Futures.
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg">
                Discover our school community, explore learning
                opportunities and stay connected with school life.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="/admissions" className="btn-primary">
                  Explore Admissions <span aria-hidden="true">→</span>
                </a>

                <a href="/about" className="btn-outline">
                  Discover Our School
                </a>
              </div>

              <div className="mt-10 flex items-center gap-3 text-sm text-slate-500">
                <span className="h-px w-10 bg-school-accent" />
                Learning, growth and opportunity
              </div>
            </div>

            {/* HERO IMAGE AREA */}
            <div className="hero-image relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-[#83CFFF] via-[#D8F0FF] to-[#E9EDF0] p-8 shadow-[0_25px_65px_rgba(24,52,77,0.15)] md:min-h-[450px]">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/30" />
              <div className="absolute -bottom-12 -left-12 h-52 w-52 rounded-full bg-white/30 blur-sm" />

              <div className="relative z-10 max-w-sm rounded-3xl border border-white/70 bg-white/80 p-8 text-center shadow-xl backdrop-blur-sm">
                <Image
                  src="/school%20badge.png"
                  alt="Bishop Dunstan School badge"
                  width={100}
                  height={100}
                  className="mx-auto h-24 w-24 object-contain"
                />

                <h3 className="mt-5 text-2xl font-extrabold text-school-navy">
                  Your School,
                  <br />
                  Your Future
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  A place to learn, grow and build a brighter future.
                </p>

                <div className="mx-auto mt-6 h-1.5 w-16 rounded-full bg-school-accent" />
              </div>

              {/* Replace this visual with an actual school photograph
                  when one is available in your public folder. */}
            </div>
          </div>

          <div className="h-2 bg-gradient-to-r from-[#83CFFF] via-[#168ACB] to-[#83CFFF]" />
        </section>

        {/* SCHOOL HIGHLIGHTS */}
        <section id="academics" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="reveal mb-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-school-accent">
                What makes us special
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-school-navy md:text-4xl">
                A Foundation for Success
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
                Discover the values and opportunities that contribute
                to a rewarding school experience.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item, index) => (
                <article
                  key={item.title}
                  style={{ transitionDelay: `${index * 90}ms` }}
                  className="feature-card reveal group"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-school-sky-light text-3xl text-school-accent transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                    {item.icon}
                  </div>

                  <h3 className="text-lg font-bold text-school-navy">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-6 h-1 w-10 rounded-full bg-school-sky transition-all duration-300 group-hover:w-20" />
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT THE SCHOOL */}
        <section id="about" className="bg-school-grey py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
            {/* ABOUT IMAGE PLACEHOLDER */}
            <div className="reveal relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#83CFFF] to-[#F7FBFE] p-8 shadow-lg">
              <div className="absolute -left-14 -top-14 h-48 w-48 rounded-full bg-white/40" />
              <div className="absolute -bottom-16 -right-12 h-56 w-56 rounded-full border-[28px] border-white/40" />

              <div className="relative z-10 rounded-2xl bg-white/90 p-8 text-center shadow-md">
                <Image
                  src="/school%20badge.png"
                  alt="Bishop Dunstan School badge"
                  width={85}
                  height={85}
                  className="mx-auto object-contain"
                />
                <p className="mt-4 font-bold text-school-navy">
                  Bishop Dunstan School
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  School campus photograph
                </p>
              </div>
            </div>

            {/* ABOUT TEXT */}
            <div className="reveal">
              <p className="font-bold uppercase tracking-[0.2em] text-school-accent">
                About Our School
              </p>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-school-navy md:text-4xl">
                Welcome to the
                <span className="text-school-accent">
                  {" "}Bishop Dunstan Community
                </span>
              </h2>

              <p className="mt-6 leading-8 text-slate-600">
                Learn more about Bishop Dunstan School, its history,
                educational programmes and school community. This
                section introduces visitors to the values and
                opportunities that make the school unique.
              </p>

              <a
                href="#contact"
                className="btn-primary mt-8"
              >
                Learn More <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* QUICK LINKS / ADMISSIONS */}
        <section id="admissions" className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="font-bold uppercase tracking-[0.2em] text-school-accent">
                  Explore
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-school-navy md:text-4xl">
                  Find Your Way Around
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-slate-500">
                  Access important information about our school.
                </p>
              </div>

              <div className="hidden h-1 w-24 rounded-full bg-school-sky md:block" />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {quickLinks.map((link, index) => (
                <a
                  key={link.title}
                  href={link.href}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  className="feature-card reveal group relative overflow-hidden"
                >
                  <span className="text-sm font-bold tracking-widest text-school-accent">
                    {link.number}
                  </span>

                  <h3 className="mt-6 text-xl font-extrabold text-school-navy transition-colors group-hover:text-school-accent">
                    {link.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-6 text-slate-500">
                    {link.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between font-bold text-school-accent">
                    <span className="text-sm">Explore</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* LATEST NEWS */}
        <section id="news" className="bg-school-grey py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="reveal mb-10">
              <p className="font-bold uppercase tracking-[0.2em] text-school-accent">
                Stay Connected
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-school-navy md:text-4xl">
                Latest News & Events
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                Keep up with official announcements, school activities
                and upcoming events.
              </p>
            </div>

            <div className="news-card reveal flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-left md:p-10">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-school-sky-light text-4xl text-school-accent">
                ✦
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-bold text-school-navy">
                  School Updates Coming Soon
                </h3>

                <p className="mt-2 leading-7 text-slate-500">
                  Official school announcements and upcoming events
                  will be shared here. Visit this section to stay
                  connected with school life.
                </p>
              </div>

              <a
                href="#contact"
                className="btn-outline shrink-0"
              >
                Get in Touch →
              </a>
            </div>
          </div>
        </section>

        {/* ADMISSIONS CALL TO ACTION */}
        <section className="relative overflow-hidden bg-gradient-to-r from-[#83CFFF] to-[#DDF3FF] py-16">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/30" />

          <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:text-left">
            <div className="reveal">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-school-navy">
                Take the next step
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-school-navy md:text-4xl">
                Discover Your Opportunities
              </h2>

              <p className="mt-3 max-w-xl text-school-navy/75">
                Connect with Bishop Dunstan School to learn more
                about admissions and the school community.
              </p>
            </div>

            <a
              href="#contact"
              className="btn-primary reveal bg-school-navy text-white hover:border-school-navy hover:bg-[#254D70]"
            >
              Contact the School →
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contact" className="bg-school-navy px-6 pb-8 pt-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src="/school%20badge.png"
                alt="Bishop Dunstan School badge"
                width={65}
                height={65}
                className="rounded-lg bg-white p-1 object-contain"
              />

              <div>
                <h2 className="text-xl font-extrabold">
                  Bishop Dunstan School
                </h2>
                <p className="mt-1 text-sm text-blue-100">
                  Official School Website
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm leading-7 text-blue-100">
              Discover our school community, learning opportunities
              and the experiences that contribute to student growth.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-school-sky">
              Contact Information
            </h3>

            <p className="mt-4 text-sm leading-7 text-blue-100">
              Official contact information coming soon.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/20 pt-6 text-center text-xs text-blue-100">
          © 2026 Bishop Dunstan School.
          All rights reserved.
        </div>
      </footer>
    </div>
  );
}