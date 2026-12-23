import { IntroVideo } from "@/components/IntroVideo";

const ACRONYM = [
  { initial: "G", rest: "reatest" },
  { initial: "O", rest: "f" },
  { initial: "A", rest: "ll" },
  { initial: "T", rest: "ime" },
];

const POINTS = [
  {
    title: "One team.",
    description:
      "Development, AI, design and marketing work together, so you explain your idea once.",
  },
  {
    title: "Clear from the start.",
    description:
      "You know the scope, the price and the timeline before work begins.",
  },
  {
    title: "With you after launch.",
    description: "We fix, improve and grow what we build.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-[84px] bg-[#101820] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            GOAT means Greatest Of All Time
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            That is the standard we want for your business, so every project gets the same
            care, whatever its size.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6" aria-label="Greatest Of All Time">
            <ul className="space-y-2 sm:space-y-3">
              {ACRONYM.map(({ initial, rest }) => (
                <li
                  key={initial + rest}
                  className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
                >
                  <span className="text-[#FA4616]">{initial}</span>
                  <span className="text-white">{rest}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 lg:col-span-6">
            {POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <h3 className="text-lg font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="mx-auto w-full max-w-[1184px] px-4 sm:px-6 lg:px-8"
        style={{ marginTop: "clamp(56px, 8vw, 112px)" }}
      >
        <IntroVideo />
      </div>
    </section>
  );
}
