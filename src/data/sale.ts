import { products, type Product } from "./products";

// THE SALE SWITCH
// true  = the flashing bar shows and the discounts below are applied.
// false = no bar, normal prices everywhere (website, cart and Stripe).
export const saleOn: boolean = true;

// Percent off for each product. Use 0 for a product that is not in the sale.
const percentOff: Record<string, number> = {
  "the-hustler-hoodie": 20,
  "the-mindset-beanie": 20,
  "mmbm-bomber-jacket": 20,
  "mmbm-tank-top": 20,
  "mmbm-members-only-tees": 20,
  "mmbm-statement-tees": 20,
};

export const biggestDiscount = Math.max(0, ...Object.values(percentOff));

export function getDiscount(slug: string) {
  return saleOn ? (percentOff[slug] ?? 0) : 0;
}

// The price the customer pays, in pounds. Used by the shop, the cart and Stripe.
export function getPrice(product: Product) {
  const pence = Math.round(product.price * 100);
  return Math.round((pence * (100 - getDiscount(product.slug))) / 100) / 100;
}

export function getPriceBySlug(slug: string) {
  const product = products.find((item) => item.slug === slug);
  return product ? getPrice(product) : undefined;
}
