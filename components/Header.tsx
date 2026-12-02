"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#how", label: "How it works" },
  { href: "/#women-captains", label: "Women Captains" },
  { href: "/#captains", label: "Captains" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

/** Sticky header that gains a soft glass background once you scroll, plus a mobile menu drawer. */
export default function Header(_props: { startLight?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="header-logo" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Image src="/brand/tooranto-lockup-blue.svg" alt="Tooranto" width={1389} height={450} priority unoptimized className="header-logo-img" />
        </Link>
        <nav aria-label="Main" className="header-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="header-link">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link href="/#waitlist" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>
            Join waitlist <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="header-menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" className={`mobile-drawer ${open ? "is-open" : ""}`} hidden={!open}>
        <div className="container mobile-drawer-inner">
          <div className="mobile-drawer-links">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="mobile-drawer-link" onClick={() => setOpen(false)}>
                <span>{l.label}</span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
            <Link href="/brand" className="mobile-drawer-link" onClick={() => setOpen(false)}>
              <span>Brand guidelines</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <Link href="/#waitlist" className="btn btn-primary btn-lg mobile-drawer-cta" onClick={() => setOpen(false)}>
            Join the waitlist <ArrowUpRight size={18} />
          </Link>
        </div>
      </nav>
    </header>
  );
}
