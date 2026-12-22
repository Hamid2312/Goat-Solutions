"use client";

import { useEffect, useState } from "react";
import { Cloud, Code2, Compass, Server } from "lucide-react";
import { FALLBACK_SERVICES, fetchServices, type ServiceItem } from "@/lib/api";

const ICONS = [Code2, Server, Cloud, Compass];

export function Services() {
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [source, setSource] = useState<"fallback" | "api">("fallback");

  useEffect(() => {
    let active = true;
    fetchServices()
      .then((items) => {
        if (!active || items.length === 0) return;
        setServices(items);
        setSource("api");
      })
      .catch(() => {
        // Keep static fallback so the page stays usable when the API is offline.
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="services" className="border-b border-slate-200/80 bg-[#fafafa] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C23008]">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
              Practical engineering across the stack.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From initial architecture to ongoing delivery, we focus on clean foundations
              your team can trust and extend.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            Data source:{" "}
            <span className={source === "api" ? "text-[#C23008]" : "text-slate-600"}>
              {source === "api" ? "FastAPI live catalog" : "Local fallback catalog"}
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <article
                key={service.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FA4616]/10 text-[#FA4616]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold text-[#101820]">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FA4616]" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
