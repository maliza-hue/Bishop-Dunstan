import Image from "next/image";
import Link from "next/link";

const schoolValues = [
  {
    icon: "✦",
    title: "Excellence",
    description: "Add the school's approved statement about academic and personal excellence.",
  },
  {
    icon: "◎",
    title: "Discipline",
    description: "Describe the school's approach to discipline and responsible behaviour.",
  },
  {
    icon: "★",
    title: "Integrity",
    description: "Explain the importance of honesty, respect and responsibility.",
  },
];

export default function AboutPage() {
  return (
    <>
      
      {/* INTRODUCTION */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          <div className="reveal">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Who We Are
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#18344D] md:text-4xl">
              Welcome to Our School Community
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Welcome to Bishop Dunstan School. This section provides
              an introduction to the school, its history, educational
              environment and the opportunities available to learners.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Add the school&apos;s official background, founding history,
              location and other approved institutional information here.
            </p>

            <Link
              href="/admissions"
              className="mt-8 inline-flex rounded-full bg-[#83CFFF] px-7 py-4 font-bold text-[#18344D] transition hover:-translate-y-1 hover:bg-[#168ACB] hover:text-white"
            >
              Explore Admissions →
            </Link>
          </div>

          {/* CAMPUS IMAGE PLACEHOLDER */}
          <div className="reveal flex min-h-[340px] items-center justify-center rounded-3xl bg-gradient-to-br from-[#83CFFF] to-[#E9EDF0] p-8 shadow-lg">
            <div className="rounded-2xl bg-white/90 p-8 text-center shadow-md">
              <Image
                src="/school%20badge.png"
                alt="Bishop Dunstan School badge"
                width={100}
                height={100}
                className="mx-auto object-contain"
              />
              <p className="mt-4 font-bold text-[#18344D]">
                Our School Campus
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Replace this area with an official campus photograph.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#E9EDF0] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Our Direction
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D] md:text-4xl">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="reveal rounded-3xl bg-white p-9 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7FF] text-2xl text-[#168ACB]">
                ◎
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#18344D]">
                Our Mission
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Insert the school&apos;s officially approved mission statement here.
              </p>
            </article>

            <article className="reveal rounded-3xl bg-white p-9 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7FF] text-2xl text-[#168ACB]">
                ✦
              </div>

              <h3 className="mt-6 text-2xl font-bold text-[#18344D]">
                Our Vision
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Insert the school&apos;s officially approved vision statement here.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SCHOOL VALUES */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="reveal mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              What Guides Us
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D]">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {schoolValues.map((value) => (
              <article
                key={value.title}
                className="feature-card reveal text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl text-[#168ACB]">
                  {value.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#18344D]">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}