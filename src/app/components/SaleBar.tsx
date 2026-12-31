import Link from "next/link";
import { biggestDiscount, saleOn } from "../../data/sale";

export default function SaleBar() {
  if (!saleOn || biggestDiscount === 0) return null;

  return (
    <Link
      href="/#shop"
      className="sale-bar relative block h-10 overflow-hidden bg-[#0B0B0B] text-center text-[13px] font-bold uppercase leading-10 tracking-[0.12em] sm:text-sm"
    >
      <span className="sr-only">
        End of year discount sale, up to {biggestDiscount}% off. Shop now.
      </span>

      <span aria-hidden="true" className="sale-led sale-led-red">
        End of year discount sale
      </span>
      <span aria-hidden="true" className="sale-led sale-led-white">
        Up to {biggestDiscount}% off
      </span>
    </Link>
  );
}
