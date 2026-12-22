const STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "We clarify goals, technical constraints, and user workflows to define a focused, achievable plan.",
  },
  {
    step: "02",
    title: "Architecture",
    description:
      "We align on API contracts, data models, UI structure, and deployment requirements before heavy build work.",
  },
  {
    step: "03",
    title: "Iterative Build",
    description:
      "Short delivery cycles with continuous reviews, type safety, linting, and automated backend testing.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Smooth rollout with clear runbooks, environment configuration, and optional ongoing engineering support.",
  },
];

export function Process() {
  return (
    <section id="process" className="border-b border-slate-200/80 bg-[#fafafa] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C23008]">
            How We Work
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            A straightforward four-step delivery process.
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
              <h3 className="mt-3 text-base font-semibold text-[#101820]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
