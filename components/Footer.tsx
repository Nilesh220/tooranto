import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowUpRight, MailIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Image src="/brand/tooranto-lockup-white.png" alt="Tooranto" width={514} height={178} sizes="190px" className="footer-logo" />
          <p className="footer-blurb">Rides, parcels and safer nights for {site.city}. A {site.parent} company.</p>
          <ul className="footer-mails">
            {site.team.map((member) => (
              <li key={member.email}>
                <MailIcon size={15} />
                <a href={`mailto:${member.email}`}>{member.email}</a>
                <span className="footer-mail-role">
                  {member.name} · {member.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-cols">
          <div>
            <p className="footer-heading">Ride</p>
            <ul className="footer-list">
              <li><Link href="/#services">Bike, Auto &amp; Cab</Link></li>
              <li><Link href="/#services">Parcel</Link></li>
              <li><Link href="/#services">Airport</Link></li>
              <li><Link href="/#women-captains">Women Captains</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-heading">Company</p>
            <ul className="footer-list">
              <li><Link href="/#captains">Become a captain</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
              <li><Link href="/#contact">Leadership &amp; contact</Link></li>
              <li><Link href="/brand">Brand guidelines</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-heading">City</p>
            <ul className="footer-list">
              <li>{site.city}, Bihar</li>
              <li>
                <Link href="/#waitlist" className="footer-cta">
                  Join the waitlist <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {year} {site.name}. All rights reserved.</p>
        <p className="tagline tagline-on-dark" aria-label="Get, set, go">
          GET <span>•</span> SET <span>•</span> GO
        </p>
      </div>
    </footer>
  );
}
