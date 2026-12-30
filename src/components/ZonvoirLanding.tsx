"use client";

import { useCallback, useState } from "react";
import { SERVICE_OPTIONS } from "@/data/site-data";
import { ClosingSection } from "./sections/ClosingSection";
import { FaqSection } from "./sections/FaqSection";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { HeroSection } from "./sections/HeroSection";
import { LocationsSection } from "./sections/LocationsSection";
import { OutsourcedSection } from "./sections/OutsourcedSection";
import { ProcessSection } from "./sections/ProcessSection";
import { ReviewsSection } from "./sections/ReviewsSection";
import { ServicesSection } from "./sections/ServicesSection";
import { StatsBar } from "./sections/StatsBar";
import { WhySection } from "./sections/WhySection";
import { WorkSection } from "./sections/WorkSection";

export function ZonvoirLanding() {
  const [selectedService, setSelectedService] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handlePickService = useCallback((pickIndex: number) => {
    const picked = SERVICE_OPTIONS[pickIndex - 1];
    if (picked) {
      setSelectedService(picked);
      setSubmitted(false);
    }
  }, []);

  const handleResetNotice = useCallback(() => {
    setSubmitted(false);
  }, []);

  const handleSubmitSuccess = useCallback(() => {
    setSubmitted(true);
  }, []);

  return (
    <>
      <Header />
      <main>
        <HeroSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          submitted={submitted}
          onResetNotice={handleResetNotice}
          onSubmitSuccess={handleSubmitSuccess}
        />
        <StatsBar />
        <ServicesSection onPickService={handlePickService} />
        <OutsourcedSection onPickService={handlePickService} />
        <WorkSection onPickService={handlePickService} />
        <WhySection />
        <LocationsSection />
        <ProcessSection />
        <ReviewsSection />
        <FaqSection />
        <ClosingSection />
      </main>
      <Footer />
    </>
  );
}
