
import Link from "next/link";
// import PageHero from "@/components/PageHero";

// Replace these sample entries with verified school news.
const newsItems = [
  {
    id: 1,
    category: "School Announcement",
    date: "Date to be added",
    title: "Important School Announcements",
    description:
      "Add the latest official announcements from Bishop Dunstan School, including notices and important information for parents and learners.",
    icon: "📢",
    featured: true,
  },
  {
    id: 2,
    category: "Academics",
    date: "Date to be added",
    title: "Academic Updates",
    description:
      "Share updates about academic activities, examinations, learning programmes and important academic information.",
    icon: "📚",
    featured: false,
  },
  {
    id: 3,
    category: "Sports & Activities",
    date: "Date to be added",
    title: "Sports and School Activities",
    description:
      "Highlight sports events, competitions, extracurricular activities and student participation.",
    icon: "🏆",
    featured: false,
  },
  {
    id: 4,
    category: "Student Achievement",
    date: "Date to be added",
    title: "Celebrating Student Achievement",
    description:
      "Recognise student accomplishments, talents, contributions and other verified school achievements.",
    icon: "🌟",
    featured: false,
  },
  {
    id: 5,
    category: "School Events",
    date: "Date to be added",
    title: "School Events and Important Dates",
    description:
      "Keep parents, students and guardians informed about school functions, meetings and upcoming activities.",
    icon: "📅",
    featured: false,
  },
  {
    id: 6,
    category: "Community",
    date: "Date to be added",
    title: "Our School Community",
    description:
      "Share news about school initiatives, community participation and activities involving parents and learners.",
    icon: "🤝",
    featured: false,
  },
];

const eventItems = [
  {
    title: "School Calendar Updates",
    date: "Date to be confirmed",
    description:
      "Important dates and activities will be communicated through official school announcements.",
    icon: "📆",
  },
  {
    title: "Parent and Guardian Meetings",
    date: "Date to be confirmed",
    description:
      "Information about parent meetings and school engagement activities will be published here.",
    icon: "👨‍👩‍👧",
  },
  {
    title: "School Activities",
    date: "Date to be confirmed",
    description:
      "Updates about academic, sports and extracurricular activities will be shared here.",
    icon: "🎯",
  },
];

export default function NewsPage() {
  const featuredNews = newsItems.find((item) => item.featured);
  const otherNews = newsItems.filter((item) => !item.featured);

  return (
    <>
      {/* PAGE HERO
      <PageHero
        eyebrow="News & Events"
        title="Stay Informed."
        highlight="Stay Connected."
        description="Discover the latest announcements, school activities, achievements and upcoming events at Bishop Dunstan School."
      /> */}

      {/* NEWS INTRODUCTION */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="font-bold uppercase tracking-[0.2em] text-[#168ACB]">
              What's Happening at Our School
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#18344D] md:text-4xl">
              Latest News & Announcements
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Stay connected with Bishop Dunstan School through
              official updates, important notices, student
              achievements and school activities.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED NEWS */}
      {featuredNews && (
        <section className="bg-[#E9EDF0] py-16">
          <div className="mx-auto max-w-7xl px-6">

            <div className="reveal mb-9 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold uppercase tracking-widest text-[#168ACB]">
                  Featured Update
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-[#18344D]">
                  Important School News
                </h2>
              </div>

              <span className="rounded-full bg-[#83CFFF]/40 px-4 py-2 text-sm font-bold text-[#18344D]">
                Latest Updates
              </span>
            </div>

            <article className="reveal grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm md:grid-cols-2">

              {/* FEATURED IMAGE PLACEHOLDER */}
              <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#83CFFF] to-[#EAF7FF] p-8">
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/30" />

                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl bg-white text-6xl shadow-xl">
                  {featuredNews.icon}
                </div>

                <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#168ACB]">
                  Featured School Update
                </span>
              </div>

              {/* FEATURED NEWS CONTENT */}
              <div className="flex flex-col justify-center p-8 md:p-12">

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#EAF7FF] px-4 py-2 text-xs font-bold text-[#168ACB]">
                    {featuredNews.category}
                  </span>

                  <span className="text-xs text-slate-400">
                    {featuredNews.date}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-extrabold leading-tight text-[#18344D] md:text-3xl">
                  {featuredNews.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  {featuredNews.description}
                </p>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 font-bold text-[#168ACB] transition hover:translate-x-2"
                >
                  Make an Enquiry <span>→</span>
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* LATEST NEWS GRID */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="reveal mb-12">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Explore Our Updates
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D] md:text-4xl">
              More From Our School
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              Explore updates from different areas of school life.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {otherNews.map((item, index) => (
              <article
                key={item.id}
                style={{ transitionDelay: `${index * 80}ms` }}
                className="news-card reveal group overflow-hidden rounded-2xl border border-slate-100 bg-white p-0 shadow-sm"
              >

                {/* NEWS IMAGE / VISUAL PLACEHOLDER */}
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF7FF] to-[#E9EDF0]">
                  <span className="text-6xl transition duration-500 group-hover:scale-125">
                    {item.icon}
                  </span>

                  <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#168ACB] shadow-sm">
                    {item.category}
                  </span>
                </div>

                {/* NEWS DESCRIPTION */}
                <div className="p-6">

                  <p className="text-xs font-medium text-slate-400">
                    {item.date}
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-[#18344D] transition-colors group-hover:text-[#168ACB]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-7 border-t border-slate-100 pt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#168ACB] transition group-hover:translate-x-1"
                    >
                      Make an Enquiry <span>→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* SCHOOL EVENTS */}
      <section className="bg-[#E9EDF0] py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="reveal mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Stay Updated
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D] md:text-4xl">
              School Events & Activities
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Find information about school events, meetings
              and important activities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {eventItems.map((event, index) => (
              <article
                key={event.title}
                style={{ transitionDelay: `${index * 100}ms` }}
                className="feature-card reveal group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl transition duration-300 group-hover:scale-110">
                  {event.icon}
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-widest text-[#168ACB]">
                  {event.date}
                </p>

                <h3 className="mt-3 text-lg font-bold text-[#18344D]">
                  {event.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {event.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-gradient-to-r from-[#83CFFF] to-[#EAF7FF] py-16">
        <div className="mx-auto max-w-7xl px-6 text-center reveal">

          <p className="font-bold uppercase tracking-widest text-[#18344D]">
            Stay Connected With Us
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#18344D] md:text-4xl">
            Have Questions About Our School?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            Contact the school administration for more information
            about announcements, events and school activities.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/contact"
              className="rounded-full bg-[#18344D] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#168ACB]"
            >
              Contact the School →
            </Link>

            <Link
              href="/"
              className="rounded-full border border-[#18344D] px-7 py-4 font-bold text-[#18344D] transition hover:bg-white"
            >
              Back to Homepage
            </Link>

          </div>
        </div>
      </section>
    </>
  );
}
