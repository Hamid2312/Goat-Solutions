import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ApiStatusBadge } from "@/components/ApiStatusBadge";

const STACK_HIGHLIGHTS = [
  "Next.js App Router & TypeScript frontend",
  "FastAPI REST backend with OpenAPI docs",
  "Structured validation, CORS & SQLite persistence",
  "Production-ready linting, types & test suite",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <div className="mb-6">
            <ApiStatusBadge />
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-[#101820] sm:text-5xl lg:text-6xl">
            Reliable software built for teams ready to grow.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Goat Solutions partners with ambitious organizations to design, build, and
            maintain modern web platforms and high-performance APIs—cleanly engineered from
            day one.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FA4616] px-5 py-3 text-sm font-semibold text-[#101820] transition-opacity hover:opacity-90"
            >
              Schedule a consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#101820] transition-colors hover:bg-slate-50"
            >
              Explore services
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C23008]">
                  Foundation Ready
                </p>
                <p className="mt-1 text-base font-semibold text-[#101820]">
                  Full-Stack Architecture
                </p>
              </div>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                v1.0
              </span>
            </div>

            <ul className="mt-5 space-y-3.5">
              {STACK_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FA4616]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
              <div className="rounded-lg bg-white p-3.5 ring-1 ring-slate-200/80">
                <p className="text-xs text-slate-500">Frontend</p>
                <p className="mt-1 text-sm font-semibold text-[#101820]">Next.js 15</p>
              </div>
              <div className="rounded-lg bg-white p-3.5 ring-1 ring-slate-200/80">
                <p className="text-xs text-slate-500">Backend</p>
                <p className="mt-1 text-sm font-semibold text-[#101820]">FastAPI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
