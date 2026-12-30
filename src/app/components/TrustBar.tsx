import { ShieldCheck, Star, Truck } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    text: "Safe payments powered by Stripe",
  },
  {
    icon: Truck,
    title: "Worldwide Shipping",
    text: "Fast delivery across the globe",
  },
  {
    icon: Star,
    title: "Premium Quality",
    text: "Designed for creators and hustlers",
  },
];

export default function TrustBar() {
  return (
    <section className="border-b border-zinc-200 bg-white py-5 text-black md:py-7">
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 px-3.5 sm:px-6 md:gap-5">
        {items.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex flex-col items-center gap-2 text-center md:flex-row md:justify-center md:gap-4 md:text-left"
          >
            <Icon className="h-6 w-6 shrink-0" strokeWidth={1.6} />
            <div>
              <h3 className="text-[13px] font-semibold leading-tight md:text-[15px]">
                {title}
              </h3>
              <p className="mt-1 hidden text-sm text-zinc-600 md:block">
                {text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}