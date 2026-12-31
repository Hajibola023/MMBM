import Link from "next/link";
import { serif } from "../fonts";

export default function CancelPage() {
  return (
    <main className="min-h-[60vh] px-6 flex flex-col items-center justify-center bg-white text-black">
      <h1 className={`${serif.className} mb-6 text-center text-4xl leading-tight md:text-5xl`}>
        Payment Cancelled
      </h1>

      <p className="text-lg text-zinc-600 mb-8">
        Your order wasn't completed.
      </p>

      <Link
        href="/cart"
        className="bg-black px-8 py-4 text-white font-semibold hover:bg-zinc-800 transition"
      >
        Return to Cart
      </Link>
    </main>
  );
}