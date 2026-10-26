"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/useCartStore";
import { useFilterStore } from "@/store/useFilterStore";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  // Product detail pages belong to COLLECTIONS
  if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/product");
  return pathname === href || pathname.startsWith(`${href}/`);
}

const ICON_BUTTON =
  "relative flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/5 hover:text-neon";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const cartCount = useCartStore((s) => s.items.reduce((total, item) => total + item.qty, 0));
  const query = useFilterStore((s) => s.query);
  const setQuery = useFilterStore((s) => s.setQuery);

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pathname !== "/shop") router.push("/shop");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="mx-auto grid h-[72px] max-w-[1680px] grid-cols-[1fr_auto] items-center gap-6 px-6 md:grid-cols-[1fr_auto_1fr] lg:px-16">
        {/* Logo */}
        <Link href="/" aria-label="KGL Watches home" className="flex items-baseline gap-2 text-xl sm:text-2xl">
          <span className="font-display font-extrabold tracking-tight text-white">KGL</span>
          <span className="font-display font-light tracking-[0.04em] text-white">WATCHES</span>
        </Link>

        {/* Center links */}
        <nav aria-label="Primary" className="hidden items-center gap-12 md:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors",
                  active ? "text-white" : "text-white/65 hover:text-white",
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-neon shadow-glow-sm"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right icons */}
        <div className="flex items-center justify-self-end gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
            className={cn(ICON_BUTTON, searchOpen && "text-neon")}
          >
            <Search className="h-5 w-5" strokeWidth={1.6} />
          </button>

          <button type="button" aria-label="Account" className={ICON_BUTTON}>
            <User className="h-5 w-5" strokeWidth={1.6} />
          </button>

          <button type="button" aria-label={`Cart, ${cartCount} items`} className={ICON_BUTTON}>
            <ShoppingBag className="h-5 w-5" strokeWidth={1.6} />
            <motion.span
              key={cartCount}
              initial={{ scale: 1.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 18 }}
              className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-neon px-1 text-[10px] font-bold leading-none text-black shadow-glow-sm"
            >
              {cartCount}
            </motion.span>
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={cn(ICON_BUTTON, "md:hidden")}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Search panel */}
      <AnimatePresence initial={false}>
        {searchOpen && (
          <motion.div
            key="search"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10"
          >
            <form
              role="search"
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-[1680px] items-center gap-4 px-6 py-4 lg:px-16"
            >
              <Search className="h-4 w-4 shrink-0 text-neon" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the collection…"
                aria-label="Search the collection"
                className="w-full bg-transparent text-sm tracking-wide text-white placeholder:text-muted focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="text-muted transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            key="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={cn(
                        "block border-b border-white/5 py-4 text-xs font-semibold uppercase tracking-[0.25em]",
                        active ? "text-neon" : "text-white/80",
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
