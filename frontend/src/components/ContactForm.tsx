"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Clock, Send } from "lucide-react";
import { submitContact } from "@/lib/api";

const SERVICE_OPTIONS = [
  "Web Platforms & SaaS",
  "Backend & API Architecture",
  "Cloud & Delivery Automation",
  "Product & Technical Advisory",
  "General Inquiry",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const response = await submitContact({
        name,
        email,
        company: company.trim() || undefined,
        service,
        message,
      });
      setSuccessMessage(`${response.message} (Reference #${response.id})`);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message. Please ensure the FastAPI backend is running."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23008]">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            Let&apos;s discuss your next initiative.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Send us a brief note about your project, timeline, or technical challenge.
            Submissions are validated and stored directly by the FastAPI backend.
          </p>

          <dl className="mt-8 space-y-4 text-sm text-slate-700">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#FA4616]" aria-hidden="true" />
              <dt className="sr-only">Email</dt>
              <dd>hello@goatsolutions.dev</dd>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-[#FA4616]" aria-hidden="true" />
              <dt className="sr-only">Response time</dt>
              <dd>Typical response within one business day</dd>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#FA4616]" aria-hidden="true" />
              <dt className="sr-only">Location</dt>
              <dd>Remote-first · Working across time zones</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-800">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-800">
                  Work email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-800">
                  Company <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <input
                  id="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Northstar Labs"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-800">
                  Topic
                </label>
                <select
                  id="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="block text-sm font-medium text-slate-800">
                Project details
              </label>
              <textarea
                id="message"
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about what you are building, your goals, and any target timeline…"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                <span>{successMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FA4616] px-5 py-3 text-sm font-semibold text-[#101820] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitting ? "Sending…" : "Send message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
