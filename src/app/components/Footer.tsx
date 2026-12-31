import Image from "next/image";
import Link from "next/link";
import { contactDetails } from "../../data/contact";
import { serif } from "../fonts";
import ContactIcon from "./ContactIcon";

const links = [
  { href: "/", label: "Home" },
  { href: "/#shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-10 sm:px-6 md:pb-8 md:pt-16">
        <div className="grid gap-7 md:grid-cols-[1.5fr_0.8fr_1.3fr] md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4">
              <Image
                src="/logo/mmbm-logo-white.png"
                alt="MMBM London"
                width={960}
                height={438}
                sizes="170px"
                className="h-[62px] w-auto md:h-[76px]"
              />
              <span aria-hidden="true" className="h-11 w-px bg-zinc-700" />
              <Image
                src="/campaign/ika-nation-logo.png"
                alt="IKA Nation logo"
                width={56}
                height={56}
                className="h-12 w-12 md:h-14 md:w-14"
              />
            </div>

            <p className="mt-5 max-w-xs text-[15px] leading-6 text-zinc-300 md:text-base md:leading-7">
              Premium streetwear built for dream chasers, creators and
              entrepreneurs.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className={`${serif.className} text-2xl leading-none`}>
              Quick links
            </h2>

            <ul className="mt-2 flex gap-x-7 text-[15px] md:mt-4 md:block md:text-base">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 text-zinc-300 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={`${serif.className} text-2xl leading-none`}>
              Contact us
            </h2>

            <ul className="mt-3 md:mt-4">
              {contactDetails.map((item) => (
                <li key={item.kind}>
                  <a
                    href={item.href}
                    {...(item.kind === "email"
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center gap-4 py-1.5 md:py-2"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-700 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
                      <ContactIcon kind={item.kind} />
                    </span>
                    <span className="min-w-0 leading-snug">
                      <span className="block text-sm text-zinc-400">
                        {item.label}
                      </span>
                      <span className="block break-words text-[15px] underline-offset-4 group-hover:underline md:text-base">
                        {item.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-1 border-t border-zinc-800 pt-5 text-sm text-zinc-400 md:mt-12 md:flex-row md:justify-between md:pt-6">
          <p>© 2026 MMBM London</p>
          <p>Discipline. Patience. Consistency.</p>
        </div>
      </div>
    </footer>
  );
}
