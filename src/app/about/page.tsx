import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"] });

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-16 text-black md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <h1
          className={`${serif.className} mb-8 text-5xl leading-none md:text-7xl`}
        >
          About MMBM
        </h1>

        <p className="mb-6 text-lg leading-8 text-zinc-700">
          Money Must Be Made (MMBM) is a premium streetwear brand
          built for dream chasers, entrepreneurs, creators and
          people committed to discipline, patience and consistency.
        </p>

        <p className="mb-10 text-lg leading-8 text-zinc-700">
          We don&apos;t simply sell clothing.
          We represent a mindset that believes success comes from
          showing up every single day and putting in the work.
        </p>

        <Link
          href="/#shop"
          className="inline-flex h-12 items-center bg-black px-7 font-semibold text-white hover:bg-zinc-800"
        >
          Shop the collection
        </Link>
      </div>
    </main>
  );
}