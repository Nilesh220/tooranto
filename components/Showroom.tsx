"use client";

import { useEffect, useRef, useState } from "react";
import type { Showroom as ShowroomApi, ShowroomModel } from "@/lib/scene3d";
import { AutoIcon, BikeIcon, CabIcon, CircleCheck, ParcelIcon, PlaneIcon, WomenCaptainIcon } from "./Icons";

const items: { id: ShowroomModel; name: string; line: string; points: string[]; icon: typeof BikeIcon }[] = [
  { id: "bike", name: "Bike", line: "The quickest way across Patna for one.", points: ["Book in one tap", "Beat the Boring Road jam", "Fare shown before you ride"], icon: BikeIcon },
  { id: "auto", name: "Auto", line: "Book an auto from where you stand.", points: ["No bargaining at the stand", "Upfront fare", "Track it live"], icon: AutoIcon },
  { id: "cab", name: "Cab", line: "Comfortable rides for the whole family.", points: ["Room for four", "Book now or later", "Fare shown upfront"], icon: CabIcon },
  { id: "parcel", name: "Parcel", line: "Send it across the city, tracked to the door.", points: ["Pickup at your door", "Live tracking", "Documents, tiffins, packages"], icon: ParcelIcon },
  { id: "airport", name: "Airport", line: "Rides to and from Patna airport, on time.", points: ["Schedule in advance", "Bike, auto or cab", "Space for luggage"], icon: PlaneIcon },
  { id: "women", name: "Women Captains", line: "Dedicated women captains for women riders at night.", points: ["Choose a woman captain", "SOS in every ride", "OTP to start every trip"], icon: WomenCaptainIcon },
];

/** Services as a 3D showroom: pick a service, its vehicle spins on the turntable. */
export default function Showroom() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<ShowroomApi | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    let cancelled = false;
    import("@/lib/scene3d")
      .then(({ createShowroom }) => {
        if (cancelled || !canvas.current) return;
        api.current = createShowroom(canvas.current, items[0]!.id);
      })
      .catch((err) => console.error("[Tooranto 3D]", err));
    return () => {
      cancelled = true;
      api.current?.dispose();
      api.current = null;
    };
  }, []);

  useEffect(() => {
    api.current?.show(items[active]!.id);
    // On phones the list is a sideways chip row: keep the active chip in view without moving the page.
    const el = list.current;
    const btn = el?.querySelectorAll<HTMLElement>(".sr-item")[active];
    if (el && btn && el.scrollWidth > el.clientWidth) {
      el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.clientWidth) / 2, behavior: "smooth" });
    }
  }, [active]);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % items.length), 4200);
    return () => window.clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div className="showroom">
      <ul ref={list} className="sr-list" role="tablist" aria-label="Tooranto services">
        {items.map((it, i) => {
          const Icon = it.icon;
          const on = i === active;
          return (
            <li key={it.id}>
              <button
                type="button"
                role="tab"
                aria-selected={on}
                className={`sr-item ${on ? "is-on" : ""}`}
                onClick={() => pick(i)}
              >
                <span className="sr-icon">
                  <Icon size={22} />
                </span>
                <span className="sr-text">
                  <span className="sr-name">{it.name}</span>
                  <span className="sr-line">{it.line}</span>
                  <span className="sr-points">
                    {it.points.map((p) => (
                      <span key={p}>
                        <CircleCheck size={15} /> {p}
                      </span>
                    ))}
                  </span>
                </span>
                {on && auto && <span className="sr-timer" key={active} />}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="sr-stage">
        <canvas ref={canvas} className="sr-canvas" aria-label={`3D model: ${items[active]!.name}`} role="img" />
        <div className="sr-caption">
          <span className="sr-caption-name">{items[active]!.name}</span>
          <span>Drag to turn</span>
        </div>
      </div>
      <div className="sr-detail" aria-live="polite">
        <p className="sr-detail-line">{items[active]!.line}</p>
        <div className="sr-detail-points">
          {items[active]!.points.map((pt) => (
            <span key={pt}>
              <CircleCheck size={16} /> {pt}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
