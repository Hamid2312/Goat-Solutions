import { ShieldCheck, Layers, Zap } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Layers,
    title: "Maintainable by default",
    description:
      "Clear module boundaries, strong typing, and concise documentation ensure every handoff is painless.",
  },
  {
    icon: ShieldCheck,
    title: "Security & quality first",
    description:
      "Input validation, explicit CORS policies, and automated backend tests are built into the foundation.",
  },
  {
    icon: Zap,
    title: "Pragmatic velocity",
    description:
      "We prioritize working software and direct communication over unnecessary complexity.",
  },
];

export function About() {
  return (
    <section id="about" className="border-b border-slate-200/80 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23008]">
            Why Goat Solutions
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            Built for clarity, durability, and real business needs.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Whether you are launching a new product or modernizing core internal systems,
            our engineering approach keeps codebases readable, deployments predictable, and
            stakeholders aligned at every milestone.
          </p>
        </div>

        <div className="grid gap-6 lg:col-span-7">
          {PRINCIPLES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#FA4616] ring-1 ring-slate-200">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#101820]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
