"use client";

import { useState, type FormEvent } from "react";
import { subscribeNewsletter } from "@/lib/api";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "idle" | "ok" | "error"; text: string }>({
    type: "idle",
    text: "",
  });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", text: "" });

    try {
      const response = await subscribeNewsletter(email);
      setStatus({ type: "ok", text: response.message });
      setEmail("");
    } catch (err) {
      setStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Subscription failed. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-white">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-xs font-bold tracking-tight text-white"
                aria-hidden="true"
              >
                GS
              </span>
              <span className="text-base font-semibold tracking-tight">Goat Solutions</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Modern web platforms, FastAPI services, and pragmatic engineering support for
              growing teams.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white">
                  Process
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Stay updated
            </h3>
            <p className="mt-3 text-sm text-slate-400">
              Occasional engineering notes and release updates. No spam.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full min-w-0 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-teal-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="shrink-0 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-500 disabled:opacity-60"
              >
                {submitting ? "…" : "Join"}
              </button>
            </form>
            {status.type !== "idle" && (
              <p
                className={`mt-2 text-xs ${
                  status.type === "ok" ? "text-teal-300" : "text-red-300"
                }`}
              >
                {status.text}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Goat Solutions. All rights reserved.</p>
          <p>Powered by Next.js &amp; FastAPI</p>
        </div>
      </div>
    </footer>
  );
}
