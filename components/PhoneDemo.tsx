"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AutoIcon, BikeIcon, CabIcon, KeyIcon, PinIcon, SosIcon } from "./Icons";

const steps = [
  { word: "Get", title: "Set your pickup", text: "Open Tooranto and we find you on the map. Type where you're going, or tap a saved place." },
  { word: "Set", title: "Pick your ride", text: "Bike, auto or cab. You see the fare before you book, so there are no surprises at the drop." },
  { word: "Go", title: "Ride with your captain", text: "Watch your captain arrive live. Share your OTP to start, and SOS is always one tap away." },
];

const ROUTE = "M70 330 C70 270 90 250 150 240 S230 200 236 120";

function MapBg({ route = false, rider = false }: { route?: boolean; rider?: boolean }) {
  return (
    <svg className="ph-map" viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="300" height="420" fill="#eaf1f8" />
      <path d="M-10 40 C80 60 160 20 310 50 L310 -10 L-10 -10Z" fill="#cfe5f9" />
      <rect x="160" y="150" width="100" height="70" rx="10" fill="#cdebd6" />
      <g stroke="#fff" strokeWidth="14" strokeLinecap="round" fill="none">
        <path d="M-10 120 L310 110" />
        <path d="M-10 240 L310 236" />
        <path d="M-10 350 L310 344" />
        <path d="M70 430 L74 70" />
        <path d="M236 430 L232 70" />
      </g>
      <g stroke="#fff" strokeWidth="6" fill="none" opacity="0.9">
        <path d="M-10 180 L310 172" />
        <path d="M150 430 L154 70" />
      </g>
      {route && (
        <>
          <path d={ROUTE} stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
          <path d={ROUTE} stroke="#F36523" strokeWidth="5" fill="none" strokeLinecap="round" className="ph-route" pathLength={1} />
          <circle cx="236" cy="120" r="8" fill="#1789E1" stroke="#fff" strokeWidth="3" />
          <circle cx="70" cy="330" r="7" fill="#F36523" stroke="#fff" strokeWidth="3" />
        </>
      )}
      {rider && (
        <g>
          <circle r="13" fill="#F36523" opacity="0.25">
            <animate attributeName="r" values="11;18;11" dur="1.6s" repeatCount="indefinite" />
          </circle>
          <circle r="9" fill="#F36523" stroke="#fff" strokeWidth="3" />
          <animateMotion dur="5s" repeatCount="indefinite" path="M236 120 C230 200 160 236 150 240 S70 270 70 330" keyPoints="0;0.8;0.8" keyTimes="0;0.85;1" calcMode="linear" />
        </g>
      )}
    </svg>
  );
}

/** Sticky phone that plays the three steps of booking as you scroll past them. */
export default function PhoneDemo() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // Phones: no scroll story, the steps play on their own (tap a tab to take over).
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px)");
    if (picked || !mq.matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 3800);
    return () => window.clearInterval(id);
  }, [picked]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="demo">
      <ol className="demo-steps">
        {steps.map((s, i) => (
          <li
            key={s.word}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`demo-step ${active === i ? "is-on" : ""}`}
          >
            <span className="demo-word">{s.word}</span>
            <h3 className="demo-title">{s.title}</h3>
            <p className="demo-text">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="demo-phone-wrap">
        <div className="demo-tabs" role="tablist" aria-label="Booking steps">
          {steps.map((st, i) => (
            <button
              key={st.word}
              type="button"
              role="tab"
              aria-selected={active === i}
              className={`demo-tab ${active === i ? "is-on" : ""}`}
              onClick={() => {
                setPicked(true);
                setActive(i);
              }}
            >
              {st.word}
              {active === i && !picked && <span className="demo-tab-timer" key={`t${i}`} />}
            </button>
          ))}
        </div>
        <div className="phone" style={{ "--step": active } as CSSProperties}>
          <div className="phone-notch" />
          {/* Screen 1: pickup */}
          <div className={`ph-screen ${active === 0 ? "is-on" : ""}`}>
            <MapBg />
            <div className="ph-top">
              <Image src="/brand/tooranto-mark-blue.svg" alt="" width={30} height={30} unoptimized />
              <div className="ph-search">
                <span className="ph-dot is-green" />
                <span>
                  <small>Pickup</small>Patna Junction
                </span>
              </div>
            </div>
            <span className="ph-me" style={{ left: "24%", top: "56%" }} />
            <div className="ph-sheet">
              <div className="ph-handle" />
              <div className="ph-input">
                <PinIcon size={18} /> Where to?
              </div>
              <div className="ph-recent">
                <span>Gandhi Maidan</span>
                <span>Boring Road</span>
                <span>Airport</span>
              </div>
            </div>
          </div>

          {/* Screen 2: choose ride */}
          <div className={`ph-screen ${active === 1 ? "is-on" : ""}`}>
            <MapBg route />
            <div className="ph-sheet is-tall">
              <div className="ph-handle" />
              <p className="ph-sheet-title">Choose a ride</p>
              {[
                { icon: BikeIcon, name: "Bike", eta: "2 min", fare: "₹42", on: true },
                { icon: AutoIcon, name: "Auto", eta: "4 min", fare: "₹68" },
                { icon: CabIcon, name: "Cab", eta: "6 min", fare: "₹129" },
              ].map(({ icon: Icon, ...r }) => (
                <div key={r.name} className={`ph-ride ${r.on ? "is-on" : ""}`}>
                  <span className="ph-ride-icon">
                    <Icon size={22} />
                  </span>
                  <span className="ph-ride-name">
                    {r.name}
                    <small>{r.eta} away</small>
                  </span>
                  <span className="ph-ride-fare">{r.fare}</span>
                </div>
              ))}
              <div className="ph-book">Book Bike</div>
            </div>
          </div>

          {/* Screen 3: captain arriving */}
          <div className={`ph-screen ${active === 2 ? "is-on" : ""}`}>
            <MapBg route rider />
            <div className="ph-sheet">
              <div className="ph-handle" />
              <div className="ph-captain">
                <Image src="/brand/tooranto-mark-blue.svg" alt="" width={44} height={44} unoptimized />
                <span>
                  <small>Your captain</small>
                  Arriving in 2 min
                </span>
                <span className="ph-sos">
                  <SosIcon size={18} /> SOS
                </span>
              </div>
              <div className="ph-otp">
                <KeyIcon size={18} /> Share OTP <b>4 8 2 1</b>
              </div>
            </div>
          </div>
        </div>
        <div className="demo-mtext" aria-live="polite">
          <h3 className="demo-title">{steps[active]!.title}</h3>
          <p className="demo-text">{steps[active]!.text}</p>
        </div>
        <p className="demo-note">Sample screens. Fares shown are examples only.</p>
      </div>
    </div>
  );
}
