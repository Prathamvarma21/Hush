"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { HushWordmark } from "@/components/brand/HushWordmark";
import { useHydrated } from "@/hooks/useHydrated";
import { selectCartCount, useHushStore } from "@/store/useStore";

const LEFT_NAV_LINKS = [
  { label: "Explore", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/#reviews" },
];

/**
 * Section 02 — Editorial Navigation
 * Minimal white header with vertically stacked left editorial links, centered pink
 * HUSH wordmark, and right-aligned search, wishlist, and shopping bag controls.
 */
export function HeaderNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hydrated = useHydrated();
  const rawCartCount = useHushStore(selectCartCount);
  const rawWishlistCount = useHushStore((s) => s.wishlist.length);
  const cartCount = hydrated ? rawCartCount : 0;
  const wishlistCount = hydrated ? rawWishlistCount : 0;
  const openCart = useHushStore((s) => s.openCart);
  const openSearch = useHushStore((s) => s.openSearch);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (!pathname) return false;
    if (href === "/#reviews") return false;
    if (href === "/collections") return pathname.startsWith("/collections");
    return pathname === href || (href === "/shop" && pathname.startsWith("/product"));
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-none transition-colors duration-300 ${
          scrolled ? "border-b border-[#FCE8EE]" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-3 items-start px-5 py-4 sm:px-8 md:px-12 md:py-5">
          {/* Left: Vertically stacked links on desktop, hamburger on mobile */}
          <div className="flex items-start">
            <nav
              aria-label="Primary Editorial Navigation"
              className="hidden flex-col items-start gap-0.5 md:flex"
            >
              {LEFT_NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group relative inline-flex items-center gap-2 py-0.5 text-[12px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB859F]"
                  >
                    <span
                      className={`inline-block h-1.5 w-1.5 rounded-full bg-[#DB859F] transition-all duration-300 ${
                        active
                          ? "scale-100 opacity-100"
                          : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-70"
                      }`}
                    />
                    <span className={active ? "text-[#DB859F]" : ""}>
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111] transition-colors hover:border-[#DB859F] hover:text-[#DB859F] md:hidden"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>

          {/* Center: Pink HUSH Wordmark */}
          <div className="flex items-center justify-center pt-0.5">
            <Link
              href="/"
              aria-label="HUSH Home"
              className="group inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB859F]"
            >
              <HushWordmark
                variant="pink"
                className="h-7 w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-9 md:h-10"
              />
            </Link>
          </div>

          {/* Right: Search, Wishlist, Shopping Bag */}
          <div className="flex items-center justify-end gap-2 sm:gap-5 pt-1">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search HUSH catalogue"
              className="group inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB859F]"
            >
              <Search className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} />
              <span className="hidden lg:inline">Search</span>
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="group relative inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB859F]"
            >
              <Heart
                className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.75}
                fill={wishlistCount > 0 ? "#DB859F" : "none"}
                color={wishlistCount > 0 ? "#DB859F" : "currentColor"}
              />
              <span className="hidden lg:inline">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FCE8EE] px-1 text-[10px] font-semibold text-[#DB859F]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="group inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#111111] transition-colors hover:text-[#DB859F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB859F]"
            >
              <ShoppingBag
                className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.75}
              />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#DB859F] px-1.5 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-white px-6 py-6 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <HushWordmark variant="pink" className="h-8 w-auto" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FCE8EE] text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 py-8">
              {[
                { label: "Home", href: "/" },
                ...LEFT_NAV_LINKS,
                { label: "Search", href: "/search" },
                { label: "Shopping Bag", href: "/cart" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-[#111111] transition-colors hover:text-[#DB859F]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="border-t border-[#FCE8EE] pt-5 text-xs uppercase tracking-[0.16em] text-[#DB859F]">
              HUSH Atelier — Not Made to Blend In.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
