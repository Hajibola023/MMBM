"use client";

import Link from "next/link";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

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
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/85 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-6 lg:px-8">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex items-center md:hidden"
            aria-label="Open navigation menu"
          >
            <Menu size={24} strokeWidth={1.8} />
          </button>

          {/* Brand */}
          <Link
            href="/"
            onClick={closeMenu}
            className="text-xl font-black tracking-[0.3em] md:text-[22px]"
            aria-label="MMBM home"
          >
            MMBM
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-7 text-[11px] font-bold uppercase tracking-[0.2em] md:flex">
            <li>
              <Link
                href="/"
                className="transition duration-300 hover:text-zinc-400"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/#shop"
                className="transition duration-300 hover:text-zinc-400"
              >
                Shop
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                className="transition duration-300 hover:text-zinc-400"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="transition duration-300 hover:text-zinc-400"
              >
                Contact
              </Link>
            </li>

            <li>
              <Link
                href="/cart"
                className="relative ml-1 flex items-center gap-2 transition duration-300 hover:text-zinc-400"
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                <ShoppingCart size={17} strokeWidth={1.8} />
                <span>Cart</span>

                {cartCount > 0 && (
                  <span className="absolute -right-4 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[9px] font-black text-black">
                    {cartCount}
                  </span>
                )}
              </Link>
            </li>
          </ul>

          {/* Mobile cart */}
          <Link
            href="/cart"
            className="relative flex items-center md:hidden"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingCart size={22} strokeWidth={1.8} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[9px] font-black text-black">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-[100] bg-black text-white transition-all duration-300 md:hidden ${
          menuOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible -translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
          <span className="text-xl font-black tracking-[0.3em]">
            MMBM
          </span>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <X size={26} strokeWidth={1.8} />
          </button>
        </div>

        <div className="flex min-h-[calc(100vh-76px)] flex-col justify-between px-6 py-8">
          <nav>
            <ul className="space-y-6 text-[28px] font-black uppercase tracking-[-0.03em]">
              <li>
                <Link href="/" onClick={closeMenu}>
                  Home
                </Link>
              </li>

              <li>
                <Link href="/#shop" onClick={closeMenu}>
                  Shop
                </Link>
              </li>

              <li>
                <Link href="/about" onClick={closeMenu}>
                  About
                </Link>
              </li>

              <li>
                <Link href="/contact" onClick={closeMenu}>
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  href="/cart"
                  onClick={closeMenu}
                  className="flex items-center gap-3"
                >
                  Cart

                  {cartCount > 0 && (
                    <span className="rounded-full bg-white px-3 py-1 text-xs text-black">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="border-t border-white/10 pt-5">
            <p className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
              Discipline • Patience • Consistency
            </p>
          </div>
        </div>
      </div>
    </>
  );
}