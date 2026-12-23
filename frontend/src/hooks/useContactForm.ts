"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

export type FormStatus = "idle" | "sending" | "sent" | "error" | "mailto";

export function useContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.botcheck) return; // filled in only by spam bots
    delete data.botcheck;

    if (!site.formKey) {
      const subject = `New website message: ${data.service} (${data.name})`;
      const body = `Name: ${data.name}\nCompany: ${data.company || "-"}\nService: ${data.service}\n\n${data.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: site.formKey,
          subject: `New website message: ${data.service} (${data.name})`,
          from_name: "Goat Solutions website",
          replyto: data.email,
        }),
      });
      if (!response.ok) throw new Error(`Form error ${response.status}`);
      const result = (await response.json()) as { success?: boolean };
      if (result.success === false) throw new Error("Form submission rejected");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function resetStatus() {
    setStatus("idle");
  }

  return { status, onSubmit, resetStatus };
}
