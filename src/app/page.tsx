import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { DoctorSection } from "@/components/sections/doctor-section"
import { AppointmentSection } from "@/components/sections/appointment-section"
import { StatisticsSection } from "@/components/sections/statistics-section"
import { LocationSection } from "@/components/sections/location-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CtaBannerSection } from "@/components/sections/cta-banner-section"
import { FaqSection } from "@/components/sections/faq-section"

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col">
        <HeroSection />
        <DoctorSection />
        <AppointmentSection />
        <StatisticsSection />
        <LocationSection />
        <TestimonialsSection />
        <CtaBannerSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}
