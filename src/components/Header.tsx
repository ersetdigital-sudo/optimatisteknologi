"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="bg-bg">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 border-b-2 border-txt px-6 py-5">
        <Link href="/" aria-label="Optimatisteknologi beranda">
          <Logo />
        </Link>

        <nav className="hidden gap-7 font-medium lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/cek" className="btn hidden bg-txt text-panel sm:inline-block">
          Cek Pesanan
        </Link>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-2 border-txt bg-panel text-xl font-bold lg:hidden"
        >
          <span aria-hidden="true">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Navigasi mobile" className="mx-auto max-w-[1240px] border-b-2 border-txt px-6 py-3 lg:hidden">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-2.5 font-semibold">
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
