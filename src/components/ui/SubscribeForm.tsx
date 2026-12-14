"use client";

import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

import { roleLabels, subscribeRoles, type SubscribeRole } from "@/lib/validation";

type FormState = "idle" | "submitting" | "success" | "error";

export function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<SubscribeRole>("founder");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const honeypotRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const normalizedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setStatus("error");
      setMessage("Enter a valid email address so we know where to send the build notes.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Please confirm we may email you about BrandOS build updates.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: normalizedEmail,
          role,
          consent: true,
          companyWebsite: honeypotRef.current?.value ?? "",
        }),
      });

      if (response.ok) {
        setStatus("success");
        setMessage("You're on the list.");
        return;
      }

      if (response.status === 429) {
        setStatus("error");
        setMessage("Too many attempts from this connection. Try again a little later.");
        return;
      }

      if (response.status === 400) {
        setStatus("error");
        setMessage("Check the email address and try again.");
        return;
      }

      setStatus("error");
      setMessage("We couldn't save that just now. Please try again in a moment.");
    } catch {
      setStatus("error");
      setMessage("Network error. Check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="subscribe-success" role="status" aria-live="polite">
        <span className="subscribe-success-icon" aria-hidden>
          <Check size={22} />
        </span>
        <div>
          <h3>You&apos;re on the list.</h3>
          <p>
            We&apos;ll write when the next Pre-Alpha Prototype build or a new product film ships. No
            noise, no list sharing, unsubscribe any time.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="subscribe-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="subscribe-email">Email address</label>
        <input
          id="subscribe-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          placeholder="you@studio.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby={status === "error" ? "subscribe-message" : undefined}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="subscribe-role">Which best describes you?</label>
        <select
          id="subscribe-role"
          name="role"
          value={role}
          onChange={(event) => setRole(event.target.value as SubscribeRole)}
        >
          {subscribeRoles.map((item) => (
            <option key={item} value={item}>
              {roleLabels[item]}
            </option>
          ))}
        </select>
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="subscribe-company-website">Company website</label>
        <input
          ref={honeypotRef}
          id="subscribe-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <label className="checkbox-row" htmlFor="subscribe-consent">
        <input
          id="subscribe-consent"
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          required
        />
        <span>
          Email me occasional BrandOS build updates. I&apos;ve read the{" "}
          <Link href="/privacy">privacy policy</Link>.
        </span>
      </label>

      <button type="submit" className="btn btn--primary subscribe-submit" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <LoaderCircle size={16} className="spin" aria-hidden />
            Joining…
          </>
        ) : (
          <>
            Send me build updates
            <ArrowRight size={16} aria-hidden />
          </>
        )}
      </button>

      <p
        id="subscribe-message"
        className={status === "error" ? "form-message form-message--error" : "form-message"}
        role={status === "error" ? "alert" : undefined}
        aria-live="polite"
      >
        {message || "Pre-Alpha build notes, release news and product films. Nothing else."}
      </p>
    </form>
  );
}
