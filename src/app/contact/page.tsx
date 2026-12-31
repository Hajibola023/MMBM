import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactDetails } from "../../data/contact";
import ContactIcon from "../components/ContactIcon";
import { serif } from "../fonts";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="bg-white px-5 py-14 text-black md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className={`${serif.className} text-5xl leading-none md:text-6xl`}>
          Contact us
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-700">
          For order support, shipping enquiries, collaborations or general
          questions, message the MMBM team.
        </p>

        <ul className="mt-8 border-t border-zinc-200 md:mt-10">
          {contactDetails.map((item) => (
            <li key={item.kind} className="border-b border-zinc-200">
              <a
                href={item.href}
                {...(item.kind === "email"
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex items-center gap-4 py-5 md:gap-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-zinc-300 transition-colors group-hover:border-black group-hover:bg-black group-hover:text-white">
                  <ContactIcon kind={item.kind} />
                </span>
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="block text-[15px] text-zinc-600">
                    {item.label}
                  </span>
                  <span className="block break-words text-lg font-semibold">
                    {item.value}
                  </span>
                </span>
                <ArrowUpRight
                  size={22}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="shrink-0 text-zinc-500 transition-colors group-hover:text-black"
                />
              </a>
            </li>
          ))}
        </ul>

        <h2 className={`${serif.className} mt-12 text-3xl leading-none md:mt-14`}>
          Returns
        </h2>
        <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-700">
          Returns are accepted within 14 days of delivery, provided items are
          unworn, unwashed, and returned in their original condition with all
          tags attached.
        </p>

        <Link
          href="/#shop"
          className="mt-10 inline-flex h-12 items-center bg-black px-7 font-semibold text-white hover:bg-zinc-800"
        >
          Shop the collection
        </Link>
      </div>
    </main>
  );
}
