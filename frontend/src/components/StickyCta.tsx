"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

/** Mobile-only "Start a project" button: appears after the hero, hides at the contact form. */
export function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const update = () => {
      const contactTop = document.getElementById("contact")?.getBoundingClientRect().top ?? Infinity;
      setShow(window.scrollY > 600 && contactTop > window.innerHeight);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <a
      href="#contact"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#FA4616] px-6 text-sm font-semibold text-[#101820] shadow-[0_12px_32px_-8px_rgba(250,70,22,0.7)] transition-all duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}
    >
      Start a project
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
