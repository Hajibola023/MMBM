import Image from "next/image";
import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";
import { products } from "../../data/products";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"] });

const price = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

// Homepage pictures with the background removed (public/cutouts).
// A product that is not listed here uses its normal first picture.
const cutouts: Record<string, string> = {
  "the-hustler-hoodie": "/cutouts/hustler-hoodie-cutout.webp",
  "the-mindset-beanie": "/cutouts/mindset-beanie-cutout.webp",
  "mmbm-bomber-jacket": "/cutouts/bomber-jacket-cutout.webp",
  "mmbm-tank-top": "/cutouts/tank-top-cutout.webp",
  "mmbm-statement-tees": "/cutouts/statement-tee-cutout.webp",
};

export default function ProductGrid() {
  return (
    <section
      id="shop"
      className="scroll-mt-[76px] bg-white py-12 text-black md:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <h2
          className={`${serif.className} mb-6 text-4xl leading-none md:mb-10 md:text-5xl`}
        >
          The collection
        </h2>

        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-12 lg:grid-cols-3">
          {products.map((product) => {
            const cutout = cutouts[product.slug];
            const isMembersTee = product.slug === "mmbm-members-only-tees";

            // The black Members Only tee is the second picture.
            const src =
              cutout ??
              (isMembersTee ? product.images[1] : undefined) ??
              product.images[0];

            // The beanie is a small item, so it gets more space around it.
            const isBeanie = product.slug === "the-mindset-beanie";

            // The white tank top needs a darker tile to stand out.
            const tile =
              product.slug === "mmbm-tank-top" ? "bg-[#D9D9DD]" : "bg-[#EDEDEF]";

            const fit = cutout
              ? `object-contain ${isBeanie ? "p-[21%]" : "p-[12%]"}`
              : isMembersTee
                ? "object-contain p-[4%] mix-blend-multiply"
                : "object-cover";

            return (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group block"
              >
                <div
                  className={`relative aspect-[4/5] overflow-hidden ${tile}`}
                >
                  <Image
                    src={src}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className={`${fit} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                </div>

                <h3 className="mt-3 text-[15px] font-semibold leading-snug">
                  {product.name}
                </h3>

                <p className="mt-0.5 text-[15px] text-zinc-600">
                  {price.format(product.price)}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}