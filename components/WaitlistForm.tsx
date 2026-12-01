"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckIcon } from "./Icons";

type Role = "rider" | "captain";
type Status = "idle" | "loading" | "success" | "error";

const INDIAN_MOBILE = /^[6-9]\d{9}$/;

/** Phone-number waitlist with a Rider / Captain switch. Posts to /api/waitlist. */
export default function WaitlistForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [role, setRole] = useState<Role>("rider");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const phoneId = useId();
  const msgId = useId();

  // "#join-captain" links (e.g. from the captain section) switch the form to Captain.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#join-captain") setRole("captain");
      if (window.location.hash === "#join-rider") setRole("rider");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!INDIAN_MOBILE.test(digits)) {
      setStatus("error");
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    const company = (new FormData(e.currentTarget).get("company") as string) || "";
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: digits, role, company }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
      setStatus("success");
      setMessage(
        role === "captain"
          ? "You're on the captain list. We'll reach out before launch to get you on the road."
          : "You're on the list. We'll let you know the day we go live in Patna.",
      );
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className={`waitlist waitlist-done is-${tone}`} role="status">
        <span className="waitlist-done-icon">
          <CheckIcon size={22} />
        </span>
        <div>
          <p className="waitlist-done-title">{role === "captain" ? "Welcome aboard, captain." : "You're in."}</p>
          <p className="waitlist-done-text">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <form className={`waitlist is-${tone}`} onSubmit={onSubmit} noValidate>
      <div className="role-switch" role="radiogroup" aria-label="I want to join as">
        {(["rider", "captain"] as Role[]).map((r) => (
          <button
            key={r}
            type="button"
            role="radio"
            aria-checked={role === r}
            className={`role-option ${role === r ? "is-active" : ""}`}
            onClick={() => setRole(r)}
          >
            {r === "rider" ? "I want to ride" : "I want to drive"}
          </button>
        ))}
        <span className={`role-thumb ${role === "captain" ? "is-right" : ""}`} aria-hidden="true" />
      </div>

      <div className="waitlist-row">
        <label htmlFor={phoneId} className="sr-only">
          Mobile number
        </label>
        <div className={`phone-field ${status === "error" ? "has-error" : ""}`}>
          <span className="phone-prefix" aria-hidden="true">
            +91
          </span>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="Your mobile number"
            maxLength={14}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            aria-invalid={status === "error"}
            aria-describedby={msgId}
            required
          />
        </div>
        {/* Honeypot: hidden from people, bots fill it in. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />
        <button type="submit" className="btn btn-primary btn-lg" disabled={status === "loading"}>
          <span>{status === "loading" ? "Joining…" : "Notify me"}</span>
          {status !== "loading" && <ArrowUpRight size={18} />}
        </button>
      </div>

      <p id={msgId} className={`waitlist-note ${status === "error" ? "is-error" : ""}`} aria-live="polite">
        {status === "error"
          ? message
          : role === "captain"
            ? "Captain Welcome Offer: zero commission. Keep 100% of every fare."
            : "Your first ride is on us. No spam, just one message when we launch."}
      </p>
    </form>
  );
}
