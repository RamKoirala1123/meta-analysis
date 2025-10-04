import { HeroSection } from "@/components/hero-section";
import { BenefitsSection } from "@/components/benefits-section";
import { CourseStructureSection } from "@/components/course-structure-section";
import { InstructorSection } from "@/components/instructor-section";
import { MembersSection } from "@/components/members-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { WaitlistSection } from "@/components/waitlist-section";
import { FAQSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { StickyWaitlistButton } from "@/components/sticky-waitlist-button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background relative">
      <HeroSection />
      <BenefitsSection />
      <CourseStructureSection />
      <InstructorSection />
      <MembersSection />
      {/* <TestimonialsSection /> */}
      <WaitlistSection />
      <FAQSection />
      <Footer />
      <StickyWaitlistButton />
    </main>
  );
}
