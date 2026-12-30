"use client";

import Image from "next/image";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";
import { useEffect, useState } from "react";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"] });

type Slide = {
  // Used on tablets and computers, and on phones if "phone" is missing.
  image: string;
  // Taller crop for phones.
  phone?: string;
  alt: string;
  // Which part of the phone picture to keep in view.
  phonePosition?: string;
};

// To add or remove a picture, edit this list. The order here is the order
// they show on the site.
const heroSlides: Slide[] = [
  {
    image: "/campaign/mmbm-tee-front-wide.webp",
    phone: "/campaign/mmbm-tee-front-phone.webp",
    alt: "Man in sunglasses wearing the black MMBM tee",
    phonePosition: "55% center",
  },
  {
    image: "/campaign/campaign-01-wide.webp",
    phone: "/campaign/campaign-01-phone.webp",
    alt: "MMBM campaign look one",
  },
  {
    image: "/campaign/members-only-back-wide.webp",
    phone: "/campaign/members-only-back-phone.webp",
    alt: "Back of the black MMBM tee with Members Only print",
  },
  {
    image: "/campaign/campaign-02-wide.webp",
    phone: "/campaign/campaign-02-phone.webp",
    alt: "MMBM campaign look two",
  },
  {
    image: "/campaign/mmbm-tee-close-wide.webp",
    phone: "/campaign/mmbm-tee-close-phone.webp",
    alt: "Man looking down, wearing the black MMBM tee and silver chains",
    phonePosition: "35% center",
  },
  {
    image: "/campaign/campaign-03-wide.webp",
    phone: "/campaign/campaign-03-phone.webp",
    alt: "MMBM campaign look three",
  },
  {
    image: "/campaign/money-must-be-made-nyc-wide.webp",
    phone: "/campaign/money-must-be-made-nyc-phone.webp",
    alt: "Man in New York seen from behind, wearing the Money Must Be Made tee",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Restarts the 6 seconds whenever the picture changes or someone taps a bar.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearTimeout(timer);
  }, [activeSlide]);

  return (
    <main className="bg-black text-white">
      <section className="relative min-h-[88vh] overflow-hidden bg-black md:min-h-[calc(100svh-77px)]">
        {/* Images */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => {
            const isActive = index === activeSlide;
            const loading = index === 0 ? "eager" : "lazy";
            const motion = `origin-top object-cover transition-transform duration-[7000ms] ease-out motion-reduce:transition-none ${
              isActive ? "scale-105" : "scale-100"
            }`;

            return (
              <div
                key={slide.image}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                {slide.phone && (
                  <Image
                    src={slide.phone}
                    alt={slide.alt}
                    fill
                    loading={loading}
                    sizes="(max-width: 767px) 160vw, 1px"
                    style={{ objectPosition: slide.phonePosition ?? "center" }}
                    className={`${motion} md:hidden`}
                  />
                )}

                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  loading={loading}
                  sizes="100vw"
                  className={`${motion} object-top ${slide.phone ? "hidden md:block" : ""}`}
                />
              </div>
            );
          })}
        </div>

        {/* Shade behind the text only, so the clothes stay bright */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 via-40% to-transparent to-65% md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/85 via-black/45 via-35% to-transparent to-65% md:block" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl items-end px-5 pb-3 pt-14 sm:px-6 md:min-h-[calc(100svh-77px)] md:items-center md:py-8">
          <div className="w-full max-w-[520px]">
            {/* IKA Nation (tablets and computers) */}
            <div className="mb-6 hidden items-center gap-4 md:flex">
              <div className="relative h-20 w-20 overflow-hidden rounded-full">
                <Image
                  src="/campaign/ika-nation-logo.png"
                  alt="IKA Nation logo"
                  fill
                  sizes="80px"
                  className="scale-110 object-contain"
                />
              </div>

              <div>
                <p className="text-base font-semibold">IKA Nation</p>
                <p className="text-sm text-zinc-300">Limited Edition</p>
              </div>
            </div>

            <h1
              className={`${serif.className} text-[54px] leading-[0.95] tracking-[-0.01em] md:text-7xl lg:text-[84px]`}
            >
              Money Must
              <br />
              Be Made
            </h1>

            <p className="mt-4 hidden max-w-[440px] text-base leading-7 text-zinc-100 md:block">
              Premium streetwear for dream chasers, creators, entrepreneurs,
              and everyone committed to the mindset.
            </p>

            {/* Phones: small logo beside the slogan, clear of the shirt print */}
            <div className="mt-4 flex items-center gap-3 md:hidden">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="/campaign/ika-nation-logo.png"
                  alt="IKA Nation logo"
                  fill
                  sizes="40px"
                  className="scale-110 object-contain"
                />
              </div>
              <p className="text-[15px] text-zinc-100">
                Discipline. Patience. Consistency.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-5 flex gap-3 md:mt-6">
              <Link
                href="/#shop"
                className="inline-flex h-12 items-center justify-center bg-white px-6 text-[15px] font-semibold text-black transition-colors duration-300 hover:bg-zinc-200 md:px-8"
              >
                Shop the collection
              </Link>

              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center border border-white/60 px-5 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black md:px-7"
              >
                Our story
              </Link>
            </div>

            {/* Slider indicator */}
            <div className="mt-3 flex items-center gap-2 md:mt-5">
              {heroSlides.map((slide, index) => {
                const isActive = index === activeSlide;

                return (
                  <button
                    key={slide.image}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show campaign image ${index + 1}`}
                    aria-current={isActive}
                    className="group py-3"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-500 ${
                        isActive
                          ? "w-10 bg-white"
                          : "w-6 bg-white/40 group-hover:bg-white/70"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}