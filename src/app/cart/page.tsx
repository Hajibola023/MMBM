"use client";

import Image from "next/image";
import Link from "next/link";
import { serif } from "../fonts";
import { useState } from "react";
import { getPriceBySlug } from "../../data/sale";
import { useCart } from "../context/CartContext";

const LOCAL_SHIPPING = 6;
const INTERNATIONAL_SHIPPING = 15; // TEMP: change when MMBM confirms international rate

const shippingCountries = [
  { code: "GB", name: "United Kingdom" },
  { code: "NG", name: "Nigeria" },
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "IE", name: "Ireland" },
  { code: "FR", name: "France" },
  { code: "DE", name: "Germany" },
  { code: "ES", name: "Spain" },
  { code: "IT", name: "Italy" },
  { code: "NL", name: "Netherlands" },
  { code: "BE", name: "Belgium" },
  { code: "AU", name: "Australia" },
];

export default function CartPage() {
  const {
    cart: savedCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  // Always use today's price, so an old saved cart matches what Stripe charges.
  const cart = savedCart.map((item) => ({
    ...item,
    price: getPriceBySlug(item.slug) ?? item.price,
  }));

  const [shippingCountry, setShippingCountry] = useState("GB");
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shippingFee =
    shippingCountry === "GB" || shippingCountry === "NG"
      ? LOCAL_SHIPPING
      : INTERNATIONAL_SHIPPING;

  const total = subtotal + shippingFee;

  async function handleCheckout() {
    try {
      setIsCheckingOut(true);

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shippingCountry,
          items: cart.map((item) => ({
            slug: item.slug,
            color: item.color,
            size: item.size,
            gender: item.gender,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Checkout failed");
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      throw new Error("Stripe did not return a checkout URL.");
    } catch (error) {
      console.error(error);
      alert("Unable to start checkout. Please try again.");
      setIsCheckingOut(false);
    }
  }

  return (
    <main className="bg-white px-5 py-10 text-black sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/#shop"
          className="text-sm font-semibold text-zinc-600 transition hover:text-black"
        >
          ← Continue Shopping
        </Link>

        <div className="mt-8 flex items-end justify-between gap-6">
          <h1 className={`${serif.className} text-4xl leading-none md:text-5xl`}>
            Shopping Cart
          </h1>

          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-zinc-500 transition hover:text-black"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="mt-12 border-t border-zinc-200 pt-10">
            <p className="text-zinc-500">Your cart is empty.</p>

            <Link
              href="/#shop"
              className="mt-6 inline-block bg-black px-7 py-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              Shop Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-10">
              {cart.map((item) => {
                const lineTotal = item.price * item.quantity;

                return (
                  <div
                    key={`${item.slug}-${item.color}-${item.size}-${item.gender}`}
                    className="grid gap-6 border-b border-zinc-200 py-7 sm:grid-cols-[120px_1fr_auto] sm:items-center"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={120}
                      className="h-28 w-28 rounded-xl bg-zinc-50 object-contain"
                    />

                    <div>
                      <h2 className="text-lg font-semibold sm:text-xl">
                        {item.name}
                      </h2>

                      <div className="mt-3 space-y-1 text-sm text-zinc-500">
                        <p>Gender: {item.gender}</p>
                        <p>Colour: {item.color}</p>
                        <p>Size: {item.size}</p>
                      </div>

                      <p className="mt-4 font-semibold">
                        £{item.price.toFixed(2)}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(
                            item.id,
                            item.color,
                            item.size,
                            item.gender
                          )
                        }
                        className="mt-4 text-sm font-semibold text-zinc-500 transition hover:text-black"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-8 sm:flex-col sm:items-end">
                      <div className="flex items-center rounded-full border border-zinc-300">
                        <button
                          type="button"
                          onClick={() =>
                            decreaseQuantity(
                              item.id,
                              item.color,
                              item.size,
                              item.gender
                            )
                          }
                          className="px-4 py-2 text-lg font-semibold"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>

                        <span className="min-w-10 text-center font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            increaseQuantity(
                              item.id,
                              item.color,
                              item.size,
                              item.gender
                            )
                          }
                          className="px-4 py-2 text-lg font-semibold"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <p className="text-lg font-semibold sm:text-xl">
                        £{lineTotal.toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 ml-auto max-w-md">
              <div className="rounded-2xl border border-zinc-200 p-6">
                <div>
                  <label
                    htmlFor="shippingCountry"
                    className="text-sm font-semibold text-zinc-500"
                  >
                    Delivery Country
                  </label>

                  <select
                    id="shippingCountry"
                    value={shippingCountry}
                    onChange={(event) =>
                      setShippingCountry(event.target.value)
                    }
                    className="mt-3 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold outline-none transition focus:border-black"
                  >
                    {shippingCountries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-7 space-y-4 border-t border-zinc-200 pt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">Subtotal</span>
                    <span className="font-semibold">
                      £{subtotal.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-500">
                      {shippingCountry === "GB" ||
                      shippingCountry === "NG"
                        ? "Standard Shipping"
                        : "International Shipping"}
                    </span>

                    <span className="font-semibold">
                      £{shippingFee.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-zinc-200 pt-5">
                    <h2 className="text-xl font-semibold">
                      Total
                    </h2>

                    <p className="text-2xl font-semibold">
                      £{total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className={`mt-7 w-full px-8 py-4 text-sm font-semibold text-white transition ${
                    isCheckingOut
                      ? "cursor-wait bg-zinc-500"
                      : "bg-black hover:bg-zinc-800"
                  }`}
                >
                  {isCheckingOut
                    ? "Preparing Checkout..."
                    : "Secure Checkout"}
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-zinc-500">
                  Your full delivery address and contact details will be
                  collected securely at checkout.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}