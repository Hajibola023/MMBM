import Image from "next/image";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"] });

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-9 sm:px-6 md:pb-8 md:pt-20">
        <div className="grid grid-cols-[auto_1fr] gap-x-12 gap-y-7 md:grid-cols-[2fr_1fr_1fr] md:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="relative h-11 w-11 shrink-0 md:h-14 md:w-14 overflow-hidden rounded-full">
                <Image
                  src="/campaign/ika-nation-logo.png"
                  alt="IKA Nation logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <h2 className={`${serif.className} text-4xl leading-none md:text-5xl`}>
                MMBM
              </h2>
            </div>

            <p className="mt-3 max-w-sm text-[15px] leading-6 text-zinc-300 md:mt-5 md:text-base md:leading-7">
              Premium streetwear built for dream chasers, creators and
              entrepreneurs.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-1 text-[15px] font-semibold md:mb-2 md:text-base">Quick links</h3>

            <div className="text-[15px] text-zinc-300 md:text-base">
              <Link href="/" className="block py-1.5 transition-colors hover:text-white">
                Home
              </Link>
              <Link href="/#shop" className="block py-1.5 transition-colors hover:text-white">
                Shop
              </Link>
              <Link href="/about" className="block py-1.5 transition-colors hover:text-white">
                About
              </Link>
              <Link href="/contact" className="block py-1.5 transition-colors hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-1 text-[15px] font-semibold md:mb-2 md:text-base">Contact</h3>

            <div className="text-[15px] text-zinc-300 md:text-base">
              <a
                href="mailto:mmbmshop01@gmail.com"
                className="block py-1.5 transition-colors hover:text-white"
              >
                mmbmshop01@gmail.com
              </a>
              <a
                href="https://instagram.com/mmbm_shop"
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1.5 transition-colors hover:text-white"
              >
                Instagram @mmbm_shop
              </a>
            </div>
          </div>
        </div>

        <p className="mt-7 border-t border-zinc-800 pt-5 md:mt-12 md:pt-6 text-sm text-zinc-400">
          © 2026 MMBM. Built for the mindset.
        </p>
      </div>
    </footer>
  );
}