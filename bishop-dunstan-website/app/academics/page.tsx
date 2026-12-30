
import Link from "next/link";

const academicAreas = [
  {
    icon: "📚",
    number: "01",
    title: "Curriculum",
    description:
      "Discover the curriculum followed at Bishop Dunstan School and how learning is structured across different levels.",
  },
  {
    icon: "🎓",
    number: "02",
    title: "Subjects & Programmes",
    description:
      "Explore the subjects and academic programmes offered to support learners in their educational journey.",
  },
  {
    icon: "👩‍🏫",
    number: "03",
    title: "Teaching & Learning",
    description:
      "Learn about our teaching approach and the ways learners are supported to develop knowledge and skills.",
  },
  {
    icon: "📝",
    number: "04",
    title: "Assessment",
    description:
      "Understand how learner progress, academic performance and development are evaluated.",
  },
];

const learningFeatures = [
  "A supportive learning environment",
  "Guidance from dedicated teachers",
  "Opportunities for academic development",
  "Encouragement of independent learning",
];

export default function AcademicsPage() {
  return (
    <>
      {/* PAGE HERO
      <PageHero
        eyebrow="Academics"
        title="Learning Today,"
        highlight="Leading Tomorrow"
        description="Discover the academic environment, learning opportunities and educational programmes at Bishop Dunstan School."
      /> */}

      {/* INTRODUCTION */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div className="reveal">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Academic Excellence
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#18344D] md:text-4xl">
              Building Knowledge, Skills and Confidence
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Education plays an important role in preparing learners
              for future opportunities. At Bishop Dunstan School,
              this page provides information about the academic
              programmes, subjects and learning experiences offered
              by the school.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Explore the different academic areas below to learn
              more about the school's educational environment.
            </p>

            <Link
              href="/admissions"
              className="btn-primary mt-8"
            >
              Explore Admissions →
            </Link>
          </div>

          {/* ACADEMIC VISUAL */}
          <div className="reveal relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#83CFFF] via-[#EAF7FF] to-[#E9EDF0] p-8 shadow-lg">

            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/40" />

            <div className="relative z-10 w-full max-w-sm rounded-3xl bg-white/90 p-9 text-center shadow-xl backdrop-blur-sm">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAF7FF] text-5xl">
                📚
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-[#18344D]">
                Learning for a Brighter Future
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Discover knowledge, develop skills and explore
                opportunities.
              </p>

              <div className="mx-auto mt-6 h-1.5 w-16 rounded-full bg-[#168ACB]" />
            </div>
          </div>
        </div>
      </section>

      {/* ACADEMIC AREAS */}
      <section className="bg-[#E9EDF0] py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="reveal mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Explore Our Academics
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D] md:text-4xl">
              Our Academic Programmes
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Find out more about the different aspects of learning
              and academic development.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {academicAreas.map((area) => (
              <article
                key={area.number}
                className="feature-card reveal group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl transition duration-300 group-hover:scale-110">
                    {area.icon}
                  </div>

                  <span className="text-sm font-extrabold tracking-widest text-[#168ACB]">
                    {area.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#18344D]">
                  {area.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {area.description}
                </p>

                <div className="mt-6 h-1 w-12 rounded-full bg-[#83CFFF] transition-all duration-300 group-hover:w-24" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING ENVIRONMENT */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div className="reveal rounded-3xl bg-gradient-to-br from-[#EAF7FF] to-[#E9EDF0] p-8 md:p-10">

            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Our Learning Environment
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#18344D]">
              Creating Opportunities to Grow
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A positive learning environment encourages learners
              to explore ideas, develop confidence and work towards
              their educational goals.
            </p>

          </div>

          <div className="reveal">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Supporting Learners
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#18344D]">
              Opportunities for Development
            </h2>

            <div className="mt-7 space-y-5">
              {learningFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF7FF] font-bold text-[#168ACB]">
                    ✓
                  </span>

                  <p className="pt-1 leading-6 text-slate-600">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-gradient-to-r from-[#83CFFF] to-[#EAF7FF] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 px-6 text-center md:flex-row md:text-left">

          <div className="reveal">
            <p className="text-sm font-bold uppercase tracking-widest text-[#18344D]">
              Discover More
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D]">
              Interested in Joining Our School?
            </h2>

            <p className="mt-3 text-[#18344D]/75">
              Find out more about the admissions process.
            </p>
          </div>

          <Link
            href="/admissions"
            className="btn-primary reveal bg-[#18344D] text-white hover:bg-[#168ACB]"
          >
            View Admissions →
          </Link>
        </div>
      </section>
    </>
  );
}
