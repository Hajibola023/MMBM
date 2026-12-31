"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { cutouts } from "../../data/cutouts";
import { products, type Product } from "../../data/products";
import Price from "./Price";

// Other words customers may type for each category.
const otherWords: Record<string, string> = {
  Hoodies: "hoodie hoody hooded jumper sweatshirt sweater top",
  Accessories: "beanie hat cap head warmer headwarmer winter",
  Jackets: "jacket bomber coat zip tracksuit",
  "Tank Tops": "tank top vest armless sleeveless gym",
  "T-Shirts": "tshirt t shirt tee tees shirt top",
};

function clean(text: string) {
  return text
    .toLowerCase()
    .replace(/t-shirt/g, "tshirt")
    .replace(/grey/g, "gray")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function findProducts(query: string): Product[] {
  const words = clean(query).split(" ").filter(Boolean);
  if (words.length === 0) return products;

  return products.filter((product) => {
    const text = clean(
      [
        product.name,
        product.category,
        product.colors.join(" "),
        product.genders.join(" "),
        otherWords[product.category] ?? "",
      ].join(" ")
    ).split(" ");

    // "hoodies" also finds "hoodie", and half a word like "bom" finds "bomber".
    return words.every((word) =>
      text.some(
        (part) =>
          part.startsWith(word) ||
          (word.endsWith("s") && word.length > 3 && part === word.slice(0, -1))
      )
    );
  });
}

export default function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  const results = findProducts(query);
  const hasQuery = query.trim() !== "";

  useEffect(() => {
    inputRef.current?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      className="fixed inset-0 z-[110] flex flex-col bg-black/50"
      onClick={onClose}
    >
      <div
        className="max-h-full overflow-y-auto bg-white text-black"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto max-w-3xl px-5 pb-8 pt-4 sm:px-6">
          <form
            role="search"
            className="flex h-14 items-center gap-3 border-b-2 border-black"
            onSubmit={(event) => {
              event.preventDefault();
              if (hasQuery && results.length > 0) {
                router.push(`/products/${results[0].slug}`);
                onClose();
              }
            }}
          >
            <Search size={22} strokeWidth={1.7} aria-hidden="true" />

            {/* 16px text stops iPhones from zooming in on the box */}
            <input
              ref={inputRef}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search hoodies, tees, beanies"
              aria-label="Search products"
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-zinc-500 md:text-lg"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="-mr-2.5 flex h-11 w-11 shrink-0 items-center justify-center"
            >
              <X size={24} strokeWidth={1.7} />
            </button>
          </form>

          <p aria-live="polite" className="pb-1 pt-5 text-sm text-zinc-600">
            {!hasQuery
              ? "All products"
              : results.length === 0
                ? `Nothing found for "${query.trim()}". Try hoodie, tee, jacket or beanie.`
                : results.length === 1
                  ? "1 product"
                  : `${results.length} products`}
          </p>

          <ul className="grid sm:grid-cols-2 sm:gap-x-8">
            {results.map((product) => (
              <li key={product.id} className="border-b border-zinc-200">
                <Link
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-4 py-3 transition-colors hover:text-zinc-600"
                >
                  <span className="relative h-[72px] w-[60px] shrink-0 overflow-hidden bg-[#E4E4E7]">
                    <Image
                      src={cutouts[product.slug] ?? product.images[1] ?? product.images[0]}
                      alt=""
                      fill
                      sizes="60px"
                      className="object-contain p-1.5 mix-blend-multiply"
                    />
                  </span>
                  <span className="min-w-0 text-[15px]">
                    <span className="block font-semibold leading-snug">
                      {product.name}
                    </span>
                    <span className="mt-0.5 block text-zinc-600">
                      <Price product={product} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
