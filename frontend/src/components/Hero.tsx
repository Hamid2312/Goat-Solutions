/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white md:flex md:min-h-[560px] md:items-center lg:min-h-[680px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 hidden h-[680px] w-[680px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(250,70,22,0.14),transparent)] md:block"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 pt-14 sm:px-6 md:py-24 lg:px-8">
        <div className="md:max-w-[350px] lg:max-w-[410px] xl:max-w-[540px]">
          <p className="eyebrow mb-5">Software · AI · Design · Marketing</p>
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-[#101820] sm:text-5xl lg:text-[56px]">
            We build what makes your business the greatest.
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Software, AI, design and digital marketing from one team, from your first idea
            to launch and beyond.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FA4616] px-6 py-3 text-sm font-semibold gap-2 text-[#101820] shadow-[0_10px_30px_-10px_rgba(250,70,22,0.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(250,70,22,0.7)]"
            >
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-[#101820] transition-colors hover:bg-slate-50"
            >
              See our services
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            {["One team", "Clear price before we start", "Support after launch"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#C23008]" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tablet & Desktop: vertically centred, ~25% cut off by the right edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden select-none md:absolute md:-right-[120px] md:top-1/2 md:block md:w-[480px] md:-translate-y-1/2 lg:-right-[180px] lg:w-[720px]"
      >
        <img
          src="/brand/goat-solutions-symbol-orange.svg"
          alt=""
          width={720}
          height={720}
          loading="eager"
          className="hero-symbol-enter block h-auto w-full"
        />
      </div>

      {/* Phone: placed below buttons, cut off by right and bottom edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-24 -mr-28 ml-auto mt-2 w-[420px] max-w-none select-none md:hidden"
      >
        <img
          src="/brand/goat-solutions-symbol-orange.svg"
          alt=""
          width={420}
          height={420}
          loading="eager"
          className="hero-symbol-enter block h-auto w-[420px]"
        />
      </div>
    </section>
  );
}
