import Link from "next/link";
import type { CSSProperties } from "react";
import CityScene from "@/components/CityScene";
import Countdown from "@/components/Countdown";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ArrowUpRight, CircleCheck, KeyIcon, MailIcon, PlusIcon, ShieldIcon, SosIcon, WomenCaptainIcon } from "@/components/Icons";
import PhoneDemo from "@/components/PhoneDemo";
import Reveal from "@/components/Reveal";
import Showroom from "@/components/Showroom";
import WaitlistForm from "@/components/WaitlistForm";
import { site } from "@/lib/site";

const localities = [
  "Boring Road",
  "Kankarbagh",
  "Gandhi Maidan",
  "Patna Junction",
  "Rajendra Nagar",
  "Bailey Road",
  "Patliputra",
  "Frazer Road",
  "Danapur",
  "Ashok Rajpath",
  "Exhibition Road",
  "Patna Airport",
];

const faqs = [
  { q: "When does Tooranto launch?", a: "Very soon, starting with Patna. Join the waitlist with your mobile number and we'll message you the day the app goes live." },
  { q: "Which parts of Patna will you cover?", a: "We're starting across the city, from Boring Road and Kankarbagh to Patna Junction and the airport. The full service map will be in the app at launch." },
  { q: "Is the first ride really free?", a: "Yes. Your first ride on Tooranto is on us, and so is every 11th ride after that. No codes to remember." },
  { q: "How do Women Captains rides work?", a: "After dark, women riders can choose a verified woman captain for their ride. Every Tooranto ride also has an OTP to start and an SOS button." },
  { q: "How much will rides cost?", a: "You'll always see the fare before you book, so there are no surprises at the drop. Exact fares will be in the app at launch." },
  { q: "How do I become a captain?", a: "Switch the form to “I want to drive” and leave your number. Joining is free, and with the Captain Welcome Offer Tooranto takes zero commission, so 100% of every fare is yours." },
  { q: "Does Tooranto take a cut of my fare?", a: "Not with the Captain Welcome Offer. Zero commission: what the rider pays is what you earn. Full details will be in the captain app." },
];

const ring = Array.from({ length: 11 }, (_, i) => i);

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        {/* ═════════ HERO: live 3D Patna ═════════ */}
        <section className="hero">
          <CityScene labels focusX={-12} className="hero-city" />
          <div className="hero-fade" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="hero-date">01 Apr</span>
                <span>{site.city}&rsquo;s own ride app</span>
              </p>
              <h1 className="hero-title">
                <span>{site.city},</span>
                <span>get set.</span>
              </h1>
              <p className="hero-hindi" lang="hi">
                पटना, तैयार हो जाइए।
              </p>
              <p className="hero-lead">
                Bike, auto and cab rides at fair prices, parcels across the city, and safe rides with women captains at
                night. One app, made for {site.city}.
              </p>
              <div className="hero-form" id="waitlist">
                <span id="join-captain" className="anchor" aria-hidden="true" />
                <span id="join-rider" className="anchor" aria-hidden="true" />
                <WaitlistForm tone="light" />
              </div>
              <Countdown launchDate={site.launchDate} />
            </div>
          </div>
        </section>

        {/* ═════════ OFFER BAND ═════════ */}
        <section className="band" aria-label="Launch offers">
          <div className="container band-grid">
            {[
              { big: "1st", small: "ride free for every rider" },
              { big: "11th", small: "ride free, every time" },
              { big: "100%", small: "of every fare goes to the captain" },
              { big: "OTP", small: "to start every single trip" },
            ].map((s, i) => (
              <Reveal key={s.big} className="band-item" delay={i * 90}>
                <span className="band-big">{s.big}</span>
                <span className="band-small">{s.small}</span>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═════════ SERVICES: 3D showroom ═════════ */}
        <section className="section" id="services">
          <div className="container">
            <Reveal className="head">
              <h2 className="title">Six ways to move. One app.</h2>
              <p className="sub">Pick a service to see what's coming to {site.city}. Drag the model to turn it.</p>
            </Reveal>
            <Reveal delay={120}>
              <Showroom />
            </Reveal>
          </div>
        </section>

        {/* ═════════ HOW IT WORKS: phone demo ═════════ */}
        <section className="section is-soft" id="how">
          <div className="container">
            <Reveal className="head">
              <h2 className="title">Three taps. That's the whole idea.</h2>
              <p className="sub">Get your pickup, set your ride, go. Here's how a ride plays out.</p>
            </Reveal>
            <PhoneDemo />
          </div>
        </section>

        {/* ═════════ OFFERS ═════════ */}
        <section className="section" id="offers">
          <div className="container offers">
            <Reveal className="offer is-rider" as="article">
              <p className="offer-kicker">For riders</p>
              <h2 className="offer-title">Your first ride is free. So is every 11th.</h2>
              <p className="offer-text">No codes to remember. Ride ten times and the eleventh is on us, again and again.</p>
              <div className="ring" aria-label="Every 11th ride free">
                <svg viewBox="0 0 200 200" className="ring-svg" aria-hidden="true">
                  {ring.map((i) => {
                    const a0 = (i / 11) * Math.PI * 2 - Math.PI / 2 + 0.05;
                    const a1 = ((i + 1) / 11) * Math.PI * 2 - Math.PI / 2 - 0.05;
                    const r = 84;
                    const d = `M ${100 + r * Math.cos(a0)} ${100 + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${100 + r * Math.cos(a1)} ${100 + r * Math.sin(a1)}`;
                    return <path key={i} d={d} className={`ring-seg ${i === 10 ? "is-free" : ""}`} style={{ "--i": i } as CSSProperties} />;
                  })}
                </svg>
                <span className="ring-center">
                  <b>11th</b>
                  <small>ride free</small>
                </span>
              </div>
            </Reveal>

            <Reveal className="offer is-captain" as="article" delay={120}>
              <p className="offer-kicker">For captains</p>
              <h2 className="offer-title">Zero commission. 100% of the fare is yours.</h2>
              <p className="offer-text">
                With the Captain Welcome Offer, Tooranto takes no cut. What the rider pays is what you take home, ride after
                ride.
              </p>
              <div className="split" aria-label="Fare split: 100% to the captain, 0% to Tooranto">
                <div className="split-row">
                  <span>Your share</span>
                  <b>100%</b>
                </div>
                <div className="split-bar">
                  <span className="split-fill" />
                </div>
                <div className="split-row is-dim">
                  <span>Tooranto’s cut</span>
                  <b>₹0</b>
                </div>
              </div>
              <Link href="#join-captain" className="btn btn-white btn-lg">
                Join as a captain <ArrowUpRight size={18} />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ═════════ WOMEN CAPTAINS: the same city at night ═════════ */}
        <section className="night" id="women-captains">
          <div className="night-stars" aria-hidden="true" />
          <div className="container night-grid">
            <Reveal className="night-copy">
              <p className="night-kicker">
                <WomenCaptainIcon size={18} /> Women Captains
              </p>
              <h2 className="title is-light">Same streets. Safer nights.</h2>
              <p className="sub is-light">
                After dark, women riders can choose to be matched with a verified woman captain. And every Tooranto ride, day or
                night, comes with these built in.
              </p>
              <div className="women-toggle" aria-hidden="true">
                <WomenCaptainIcon size={22} />
                <span>
                  <b>Women Captains</b> Matched with a woman captain
                </span>
                <span className="switch">
                  <i />
                </span>
              </div>
              <ul className="night-list">
                <li>
                  <KeyIcon size={20} /> <span><b>OTP to start.</b> Your ride begins only when you share your code.</span>
                </li>
                <li>
                  <SosIcon size={20} /> <span><b>SOS in every trip.</b> One tap alerts our safety team.</span>
                </li>
                <li>
                  <ShieldIcon size={20} /> <span><b>Verified captains.</b> Documents checked before the first ride.</span>
                </li>
              </ul>
            </Reveal>
            <div className="night-city">
              <CityScene night zoom={0.78} />
            </div>
          </div>
        </section>

        {/* ═════════ LOCALITIES ═════════ */}
        <section className="places" aria-label="Launching across Patna">
          <Reveal className="container head is-center">
            <h2 className="title">From Boring Road to the airport.</h2>
          </Reveal>
          {[0, 1].map((row) => (
            <div className={`places-row ${row ? "is-reverse" : ""}`} key={row} aria-hidden={row === 1}>
              <div className="places-track">
                {[0, 1].map((dup) => (
                  <span className="places-group" key={dup}>
                    {(row ? [...localities].reverse() : localities).map((p, i) => (
                      <span key={`${dup}-${p}`} className={`place ${i % 2 ? "is-outline" : ""}`}>
                        {p}
                        <i />
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ═════════ CAPTAINS ═════════ */}
        <section className="section is-soft" id="captains">
          <div className="container captains">
            <Reveal>
              <h2 className="title">Your vehicle. Your hours. Your city.</h2>
              <p className="sub">
                Bike, auto and cab captains are welcome. Joining is free, and with zero commission every rupee the rider pays
                is yours. Sign up early and be first on the road in {site.city}.
              </p>
              <ul className="ticks">
                <li><CircleCheck size={20} /> Keep 100% of every fare</li>
                <li><CircleCheck size={20} /> Free to join, no registration fee</li>
                <li><CircleCheck size={20} /> Upload documents from your phone</li>
                <li><CircleCheck size={20} /> OTP-verified riders on every trip</li>
              </ul>
              <Link href="#join-captain" className="btn btn-primary btn-lg">
                Register as a captain <ArrowUpRight size={18} />
              </Link>
            </Reveal>
            <Reveal className="captain-card" delay={150}>
              <span className="captain-badge">Captain Welcome Offer</span>
              <span className="captain-zero">100%</span>
              <span className="captain-for">of every fare is yours</span>
              <span className="captain-line" />
              <span className="captain-then">
                Commission <b>₹0</b>
              </span>
            </Reveal>
          </div>
        </section>

        {/* ═════════ FAQ ═════════ */}
        <section className="section" id="faq">
          <div className="container narrow">
            <Reveal className="head is-center">
              <h2 className="title">Questions, answered.</h2>
            </Reveal>
            <div className="faq">
              {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 50}>
                  <details className="faq-item">
                    <summary>
                      <span className="faq-q">{f.q}</span>
                      <span className="faq-plus">
                        <PlusIcon size={16} />
                      </span>
                    </summary>
                    <p className="faq-a">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ LEADERSHIP & CONTACT ═════════ */}
        <section className="section is-soft" id="contact">
          <div className="container">
            <Reveal className="head">
              <h2 className="title">Built in {site.city}. Reach us directly.</h2>
              <p className="sub">Questions, partnerships, or press — write straight to the people building {site.name}.</p>
            </Reveal>
            <div className="team-grid">
              {site.team.map((member, i) => (
                <Reveal key={member.email} as="article" className="team-card" delay={i * 90}>
                  <p className="team-role">{member.role}</p>
                  <h3 className="team-name">{member.name}</h3>
                  <a href={`mailto:${member.email}`} className="team-mail">
                    <MailIcon size={16} />
                    <span>{member.email}</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ FINAL CTA ═════════ */}
        <section className="final">
          <div className="final-tag" aria-hidden="true">
            <span>GET</span>
            <span>SET</span>
            <span>GO</span>
          </div>
          <div className="container final-inner">
            <Reveal className="final-card">
              <h2 className="final-title">Be first to ride in {site.city}.</h2>
              <p className="final-sub">Leave your number. We'll message you once, on the day we launch.</p>
              <WaitlistForm tone="light" />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
