"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, Mail, ExternalLink, Send } from "lucide-react";
import { useContactForm } from "@/hooks/useContactForm";
import { CONTACT_SERVICE_OPTIONS } from "@/lib/services";
import { site, socialLinks } from "@/lib/site";

interface ContactFormProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export function ContactForm({ selectedService, onServiceChange }: ContactFormProps) {
  const { status, onSubmit, resetStatus } = useContactForm();
  const sentHeadingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent") {
      sentHeadingRef.current?.focus();
    }
  }, [status]);

  return (
    <section id="contact" className="scroll-mt-[84px] bg-[#fafafa] py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            Tell us about your project
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Write a few lines about what you need. We will reply by email.
          </p>

          <dl className="mt-8 space-y-3 text-sm text-[#101820]">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Email
              </dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2.5 font-medium text-[#C23008] hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FA4616]" aria-hidden="true" />
                  <span>{site.email}</span>
                </a>
              </dd>
            </div>

            {socialLinks.map((social) => (
              <div key={social.key}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {social.name}
                </dt>
                <dd className="mt-1">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[#101820] hover:text-[#C23008]"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          {status === "sent" ? (
            <div
              ref={sentHeadingRef}
              role="status"
              tabIndex={-1}
              className="rounded-2xl border border-slate-200 bg-white p-8 outline-none sm:p-10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FA4616]/10 text-[#FA4616]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xl font-semibold text-[#101820]">
                Thank you. Your message has been sent.
              </p>
              <button
                type="button"
                onClick={resetStatus}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FA4616] px-5 py-2.5 text-sm font-semibold text-[#101820] transition-opacity hover:opacity-90"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ display: "none" }}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#101820]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#101820]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@business.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-medium text-[#101820]"
                  >
                    Business name <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your business name"
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-[#101820]"
                  >
                    What do you need?
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={selectedService}
                    onChange={(event) => onServiceChange(event.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                  >
                    {CONTACT_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#101820]"
                >
                  Tell us a little more
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={4}
                  placeholder="Write a few lines about your project…"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101820] placeholder:text-slate-400 focus:border-[#FA4616] focus:outline-none focus:ring-2 focus:ring-[#FA4616]/20"
                />
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  Your message could not be sent. Please email us at{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold text-[#C23008] underline"
                  >
                    {site.email}
                  </a>
                  .
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#FA4616] px-6 py-3 text-sm font-semibold text-[#101820] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              <p className="mt-3 text-xs text-slate-500">
                We use your details only to reply to you.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
