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

/** Sticky header that gains a soft glass background once you scroll. */
export default function Header(_props: { startLight?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="header-logo" aria-label={`${site.name} home`}>
          <Image src="/brand/tooranto-lockup-blue.png" alt="Tooranto" width={514} height={178} priority sizes="132px" className="header-logo-img" />
        </Link>
        <nav aria-label="Main" className="header-nav">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="header-link">
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/#waitlist" className="btn btn-primary btn-sm">
          Join waitlist <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
