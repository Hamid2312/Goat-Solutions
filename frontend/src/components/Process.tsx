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
      className="scroll-mt-[84px] border-b border-slate-200/80 bg-[#fafafa] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            How we work
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="font-mono text-xs font-semibold text-[#C23008]">
                {item.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-[#101820]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
