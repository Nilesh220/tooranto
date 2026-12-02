"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  night?: boolean;
  /** Shift the city to the right on wide screens (world units, negative = right). */
  focusX?: number;
  /** Show the floating pickup / captain / drop labels. */
  labels?: boolean;
  /** Camera distance multiplier: below 1 moves closer. */
  zoom?: number;
  className?: string;
};

/** Live 3D Patna. three.js loads only in the browser, after the page is interactive. */
export default function CityScene({ night = false, focusX = 0, labels = false, zoom = 1, className = "" }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pickup = useRef<HTMLDivElement>(null);
  const captain = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("@/lib/scene3d")
      .then(({ createCity }) => {
        if (cancelled || !canvas.current) return;
        const l =
          labels && pickup.current && captain.current && drop.current
            ? [
                { el: pickup.current, anchor: "pickup" as const },
                { el: captain.current, anchor: "captain" as const },
                { el: drop.current, anchor: "drop" as const },
              ]
            : undefined;
        const city = createCity(canvas.current, { night, focusX, labels: l, zoom });
        dispose = city.dispose;
        setReady(true);
      })
      .catch((err) => {
        console.error("[Tooranto 3D]", err);
        setFailed(true);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [night, focusX, labels, zoom]);

  return (
    <div className={`city ${night ? "is-night" : ""} ${ready ? "is-ready" : ""} ${failed ? "is-failed" : ""} ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvas} className="city-canvas" />
      {labels && (
        <>
          <div ref={pickup} className="city-label">
            <span className="city-dot is-orange" />
            <span>
              <b>Pickup</b> Patna Junction
            </span>
          </div>
          <div ref={captain} className="city-label is-captain">
            <Image src="/brand/tooranto-mark-blue.svg" alt="" width={28} height={28} unoptimized />
            <span>
              <b>Captain</b> 2 min away
            </span>
          </div>
          <div ref={drop} className="city-label">
            <span className="city-dot is-blue" />
            <span>
              <b>Drop</b> Gandhi Maidan
            </span>
          </div>
        </>
      )}
    </div>
  );
}
