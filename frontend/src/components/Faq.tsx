import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const FAQS = [
  {
    question: "How much does a project cost?",
    answer:
      "It depends on what you need. Send us the details and you will get a clear price before any work begins.",
  },
  {
    question: "How long does it take?",
    answer:
      "That depends on the size of the project. We agree on a timeline with you before we start.",
  },
  {
    question: "I only have an idea. Can you still help?",
    answer:
      "Yes. Tell us the idea in simple words and we will help you turn it into a plan.",
  },
  {
    question: "Can you work on my existing website?",
    answer: "Yes. Send us the link and tell us what you want to change.",
  },
  {
    question: "Do you help after launch?",
    answer: "Yes. We can maintain, update and improve what we build.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-[84px] border-b border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4">FAQ</p>
          <h2 className="text-3xl font-semibold tracking-tight text-[#101820] sm:text-4xl">
            Common questions
          </h2>
        </Reveal>

        <Reveal delay={100}>
        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {FAQS.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#101820] marker:content-none [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#C23008] transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
