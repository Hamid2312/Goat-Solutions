"use client";

import { ArrowRight, Code2, Megaphone, Palette, Sparkles } from "lucide-react";
import { SERVICES } from "@/lib/services";

const ICONS = [Code2, Sparkles, Palette, Megaphone];

interface ServicesProps {
  onAskAbout: (serviceTitle: string) => void;
}

export function Services({ onAskAbout }: ServicesProps) {
  return (
    <section
      id="services"
      className="scroll-mt-[84px] border-b border-slate-200/80 bg-[#fafafa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            Everything your business needs online
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Pick one service, or let one team handle all of it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <article
                key={service.id}
                className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FA4616]/10 text-[#FA4616]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#101820]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FA4616]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-2">
                  <a
                    href="#contact"
                    onClick={() => onAskAbout(service.title)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#C23008] transition-opacity hover:opacity-80"
                  >
                    Ask about this
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
