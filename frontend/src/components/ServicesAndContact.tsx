"use client";

import { useState } from "react";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { Process } from "@/components/Process";
import { Faq } from "@/components/Faq";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_SERVICE_OPTIONS } from "@/lib/services";

export function ServicesAndContact() {
  const [selectedService, setSelectedService] = useState(CONTACT_SERVICE_OPTIONS[0]);

  return (
    <>
      <Services onAskAbout={setSelectedService} />
      <WhyUs />
      <Process />
      <Faq />
      <ContactForm
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />
    </>
  );
}
