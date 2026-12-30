
import Link from "next/link";
// import PageHero from "@/components/PageHero";
import ContactForm from "@/components/contactForm";

// Replace these with verified school contact details.
const SCHOOL_EMAIL = "";
const SCHOOL_PHONE = "";

const contactOptions = [
  {
    icon: "🏫",
    title: "School Administration",
    description:
      "For general enquiries, school information, appointments and assistance from the school administration.",
    contact: "General enquiries",
    subject: "General School Enquiry",
  },
  {
    icon: "👩‍🏫",
    title: "Headteacher's Office",
    description:
      "For official school matters, appointments and enquiries that require the attention of the Headteacher.",
    contact: "Administrative matters",
    subject: "Headteacher Enquiry",
  },
  {
    icon: "🎓",
    title: "Admissions Office",
    description:
      "For questions about admission requirements, applications, available places and joining the school.",
    contact: "Admission enquiries",
    subject: "Admissions Enquiry",
  },
  {
    icon: "👨‍👩‍👧",
    title: "Parents & Guardians",
    description:
      "For communication regarding learners, parent meetings, school activities and student-related concerns.",
    contact: "Parent enquiries",
    subject: "Parent or Guardian Enquiry",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* PAGE HERO
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start"
        highlight="a Conversation"
        description="Have a question or need assistance? Get in touch with Bishop Dunstan School. We are here to help direct your enquiry to the right person."
      /> */}

      {/* INTRODUCTION */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center reveal">
          <p className="font-bold uppercase tracking-widest text-[#168ACB]">
            We Are Here to Help
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#18344D] md:text-4xl">
            Get in Touch With Our School
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Whether you are a parent, guardian, prospective student,
            current learner or visitor, we welcome your questions
            and feedback.

            Contact our school administration and let us know how
            we can assist you.
          </p>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="bg-[#E9EDF0] py-16">
        <div className="mx-auto max-w-7xl px-6">

          <div className="reveal mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Our Contact Channels
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#18344D]">
              Reach the Right Office
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Choose the contact category that best matches your
              enquiry so that it can be directed to the appropriate
              school office.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactOptions.map((item) => (
              <article
                key={item.title}
                className="feature-card reveal group"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF7FF] text-3xl transition duration-300 group-hover:scale-110">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#18344D]">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-28 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <Link
                  href={`mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent(item.subject)}`}
                  className={`mt-5 inline-flex font-bold text-sm transition hover:translate-x-1 ${
                    SCHOOL_EMAIL
                      ? "text-[#168ACB]"
                      : "text-slate-400 pointer-events-none"
                  }`}
                  aria-disabled={!SCHOOL_EMAIL}
                  tabIndex={SCHOOL_EMAIL ? undefined : -1}
                >
                  {item.contact} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM AND DIRECT CONTACT */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-5">

          {/* LEFT SIDE: DIRECT CONTACT */}
          <div className="reveal lg:col-span-2">
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Contact Information
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#18344D]">
              Speak to Our Team
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Reach out through our official communication channels
              for assistance with school-related matters.
            </p>

            <div className="mt-9 space-y-7">

              {/* PHONE */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl text-[#168ACB]">
                  ☎
                </div>

                <div>
                  <h3 className="font-bold text-[#18344D]">
                    Call the School
                  </h3>

                  {SCHOOL_PHONE ? (
                    <a
                      href={`tel:${SCHOOL_PHONE}`}
                      className="mt-2 block text-sm text-[#168ACB] hover:underline"
                    >
                      {SCHOOL_PHONE}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500">
                      Official school telephone number to be added.
                    </p>
                  )}

                  <p className="mt-1 text-xs text-slate-400">
                    For direct enquiries and assistance.
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl text-[#168ACB]">
                  ✉
                </div>

                <div>
                  <h3 className="font-bold text-[#18344D]">
                    Email the School
                  </h3>

                  {SCHOOL_EMAIL ? (
                    <a
                      href={`mailto:${SCHOOL_EMAIL}`}
                      className="mt-2 block break-all text-sm text-[#168ACB] hover:underline"
                    >
                      {SCHOOL_EMAIL}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500">
                      Official school email to be added.
                    </p>
                  )}

                  <p className="mt-1 text-xs text-slate-400">
                    For written enquiries and official communication.
                  </p>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl text-[#168ACB]">
                  ⌖
                </div>

                <div>
                  <h3 className="font-bold text-[#18344D]">
                    Visit the School
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Official school physical address to be added.
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    For in-person enquiries and appointments.
                  </p>
                </div>
              </div>

              {/* OFFICE HOURS */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF7FF] text-xl text-[#168ACB]">
                  ◷
                </div>

                <div>
                  <h3 className="font-bold text-[#18344D]">
                    Office Hours
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Official school administrative hours to be confirmed.
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Contact the school before visiting.
                  </p>
                </div>
              </div>
            </div>

            {/* ADMISSIONS LINK */}
            <div className="mt-10 rounded-2xl bg-[#EAF7FF] p-6">
              <h3 className="font-bold text-[#18344D]">
                Interested in Joining Our School?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Visit our admissions page for information about
                becoming part of Bishop Dunstan School.
              </p>

              <Link
                href="/admissions"
                className="mt-5 inline-flex font-bold text-sm text-[#168ACB] hover:translate-x-1 transition"
              >
                Explore Admissions →
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: ENQUIRY FORM */}
          <div
            id="enquiry-form"
            className="reveal rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_12px_40px_rgba(24,52,77,0.08)] md:p-10 lg:col-span-3"
          >
            <p className="font-bold uppercase tracking-widest text-[#168ACB]">
              Send Us a Message
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-[#18344D] md:text-3xl">
              How Can We Assist You?
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Complete the form below and direct your enquiry to
              the school administration.
            </p>

            <ContactForm email={SCHOOL_EMAIL} />
          </div>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="bg-gradient-to-r from-[#83CFFF] to-[#EAF7FF] py-16">
        <div className="mx-auto max-w-5xl px-6 text-center reveal">
          <p className="font-bold uppercase tracking-widest text-[#18344D]">
            Bishop Dunstan School
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#18344D] md:text-4xl">
            We Look Forward to Hearing From You
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            Thank you for reaching out to our school. We appreciate
            your interest and look forward to assisting you.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#18344D] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#168ACB]"
          >
            Return to Homepage →
          </Link>
        </div>
      </section>
    </>
  );
}
