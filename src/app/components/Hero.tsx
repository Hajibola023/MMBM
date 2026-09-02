"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const heroSlides = [
  {
    image: "/campaign/campaign-01.jpg",
    alt: "MMBM campaign look one",
  },
  {
    image: "/campaign/campaign-02.jpg",
    alt: "MMBM campaign look two",
  },
  {
    image: "/campaign/campaign-03.jpg",
    alt: "MMBM campaign look three",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-black text-white">
      <section className="relative min-h-[88vh] overflow-hidden bg-black sm:min-h-[92vh]">
        {/* Images */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                index === activeSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover object-center transition-transform duration-[7000ms] ease-out ${
                  index === activeSlide ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          ))}
        </div>

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl items-center px-6 py-14 sm:min-h-[92vh] lg:px-8">
          <div className="w-full max-w-[560px] lg:-translate-x-3">
            {/* IKA Nation */}
            <div className="mb-8 flex items-center gap-5 lg:-ml-3">
  <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/20 bg-black/20 shadow-[0_0_30px_rgba(255,255,255,0.08)] backdrop-blur-sm sm:h-24 sm:w-24">
    <Image
      src="/campaign/ika-nation-logo.png"
      alt="IKA Nation logo"
      fill
      sizes="96px"
      className="object-contain scale-110"
    />
  </div>

  <div className="pt-1">
    <p className="text-[12px] font-extrabold uppercase tracking-[0.32em] text-zinc-100 sm:text-[13px]">
      IKA Nation
    </p>

    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-zinc-300">
      Limited Edition
    </p>
  </div>
</div>

            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.38em] text-zinc-300 sm:text-[11px]">
              Discipline • Patience • Consistency
            </p>

            <h1 className="max-w-[560px] text-[52px] font-black uppercase leading-[0.86] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[78px]">
              Money Must
              <br />
              Be Made
            </h1>

            <p className="mt-6 max-w-[500px] text-sm leading-7 text-zinc-200 sm:text-base">
              Premium streetwear for dream chasers, creators, entrepreneurs,
              and everyone committed to the mindset.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#shop"
                className="min-w-[210px] rounded-full bg-white px-10 py-5 text-center text-sm font-black uppercase tracking-[0.18em] text-black transition duration-300 hover:scale-[1.02] hover:bg-zinc-200"
              >
                Shop Collection
              </Link>

              <Link
                href="/about"
                className="rounded-full border border-white/30 bg-black/20 px-7 py-4 text-center text-xs font-black uppercase tracking-[0.16em] text-white backdrop-blur-sm transition duration-300 hover:border-white hover:bg-white hover:text-black"
              >
                Our Story
              </Link>
            </div>

            {/* Slider indicator */}
<div className="mt-10 flex items-center gap-3">
  {heroSlides.map((_, index) => {
    const isActive = index === activeSlide;

    return (
      <button
        key={index}
        type="button"
        onClick={() => setActiveSlide(index)}
        aria-label={`Show campaign image ${index + 1}`}
        className="group"
      >
        <span
          className={`block h-[2px] transition-all duration-500 ${
            isActive
              ? "w-12 bg-white"
              : "w-7 bg-white/30 group-hover:bg-white/60"
          }`}
        />
      </button>
    );
  })}
</div>
          </div>
        </div>

        <div className="absolute bottom-6 right-6 z-10 hidden text-[9px] font-semibold uppercase tracking-[0.32em] text-zinc-400 md:block lg:right-8">
          MMBM Campaign
        </div>
      </section>
    </main>
  );
}