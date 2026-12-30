"use client";

import Link from "next/link";
import { DM_Serif_Display } from "next/font/google";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const serif = DM_Serif_Display({ weight: "400", subsets: ["latin"] });

const links = [
  { href: "/", label: "Home" },
  { href: "/#shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white text-black">
        <div className="mx-auto grid h-[76px] max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-6">
          <div>
            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu size={24} strokeWidth={1.7} />
            </button>

            {/* Desktop navigation */}
            <ul className="hidden items-center gap-7 text-[15px] font-medium md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="py-3 transition-colors duration-300 hover:text-zinc-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className={`${serif.className} text-[32px] leading-none md:text-4xl`}
            aria-label="MMBM home"
          >
            MMBM
          </Link>

          {/* Cart */}
          <div className="flex justify-end">
            <Link
              href="/cart"
              className="relative flex h-11 min-w-11 items-center justify-center gap-2 text-[15px] font-medium transition-colors duration-300 hover:text-zinc-500"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <span className="relative">
                <ShoppingBag size={23} strokeWidth={1.7} />

                {cartCount > 0 && (
                  <span className="absolute -right-2.5 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[11px] font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </span>
              <span className="ml-1.5 hidden md:inline">Cart</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[100] flex flex-col bg-white text-black transition-all duration-300 md:hidden ${
          menuOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible -translate-x-full opacity-0"
        }`}
      >
        <div className="grid h-[76px] shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-zinc-200 px-3">
          <button
            type="button"
            onClick={closeMenu}
            className="flex h-11 w-11 items-center justify-center"
            aria-label="Close navigation menu"
          >
            <X size={26} strokeWidth={1.7} />
          </button>

          <span className={`${serif.className} text-[32px] leading-none`}>
            MMBM
          </span>
        </div>

        <ul className={`${serif.className} flex-1 px-6 py-6 text-[40px]`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="block py-1.5 leading-tight"
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li>
            <Link
              href="/cart"
              onClick={closeMenu}
              className="block py-1.5 leading-tight"
            >
              Cart{cartCount > 0 ? ` (${cartCount})` : ""}
            </Link>
          </li>
        </ul>

        <p className="border-t border-zinc-200 px-6 py-6 text-[15px] text-zinc-600">
          Discipline. Patience. Consistency.
        </p>
      </div>
    </>
  );
}