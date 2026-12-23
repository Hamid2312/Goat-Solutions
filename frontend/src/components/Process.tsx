import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Talk",
    description: "You tell us what you need. We ask the right questions.",
  },
  {
    step: "02",
    title: "Plan",
    description: "You get a clear scope, price and timeline.",
  },
  {
    step: "03",
    title: "Build",
    description: "We build it and show you progress along the way.",
  },
  {
    step: "04",
    title: "Launch and grow",
    description: "We put it live, support it and help it grow.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="scroll-mt-[84px] bg-[#0b1116] py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow-dark mb-4">Our process</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            How we work
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, index) => (
            <Reveal key={item.step} delay={index * 100} className="h-full">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FA4616]/40 hover:bg-white/[0.07]">
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#FA4616] transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span className="text-3xl font-semibold tracking-tight text-[#FA4616]/60">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
