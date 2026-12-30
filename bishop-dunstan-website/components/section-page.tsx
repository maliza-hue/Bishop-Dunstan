import Link from "next/link";

type SectionPageProps = {
  title: string;
  description: string;
};

export default function SectionPage({
  title,
  description,
}: SectionPageProps) {
  return (
    <main className="bg-white px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <p className="font-bold uppercase tracking-widest text-[#168ACB]">
          Bishop Dunstan School
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-school-navy">
          {title}
        </h1>
        <p className="mt-6 leading-8 text-slate-600">{description}</p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
