import type { Product } from "../../data/products";
import { getDiscount, getPrice } from "../../data/sale";

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export default function Price({ product }: { product: Product }) {
  const discount = getDiscount(product.slug);

  if (discount === 0) return <>{pounds.format(product.price)}</>;

  return (
    <span className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-semibold text-red-700">
        <span className="sr-only">Sale price </span>
        {pounds.format(getPrice(product))}
      </span>
      <s className="text-[0.85em] font-normal text-zinc-500">
        <span className="sr-only">Was </span>
        {pounds.format(product.price)}
      </s>
    </span>
  );
}
