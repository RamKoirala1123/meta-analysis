import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "Do I need prior experience with meta-analysis?",
      answer:
        "No prior experience is required! Our program is designed for beginners and starts with fundamental concepts. We'll guide you through every step, from basic statistical concepts to advanced meta-analysis techniques.",
    },
    {
      question: "How long does it take to complete the program?",
      answer:
        "The program is designed to be completed in 10 weeks with approximately 4-6 hours of study per week. However, you have lifetime access to all materials and can progress at your own pace.",
    },
    {
      question: "Is publication guaranteed after completing the program?",
      answer:
        "While we cannot guarantee publication (as this depends on many factors including journal selection and peer review), 95% of our graduates successfully publish their meta-analyses within 12 months of completion. We provide ongoing support throughout the publication process.",
    },
    {
      question: "What software will I need?",
      answer:
        "We primarily use R and RevMan (Review Manager) for statistical analysis, both of which are free. We provide step-by-step installation guides and tutorials. No prior programming experience is necessary.",
    },
    {
      question: "Can I get continuing education credits?",
      answer:
        "Yes! Our program is accredited for 40 hours of continuing medical education (CME) credits and continuing education units (CEUs) for various healthcare professions.",
    },
    {
      question: "What kind of support is available during the program?",
      answer:
        "You'll have access to weekly live Q&A sessions with Dr. Chen, a private discussion forum with fellow students, and email support for technical questions. We also provide one-on-one consultations for your specific research project.",
    },
    {
      question: "Is there a refund policy?",
      answer:
        "Yes, we offer a 7-day money-back guarantee. If you're not completely satisfied within the first week, we'll provide a full refund, no questions asked.",
    },
    {
      question: "Can I access the materials after the program ends?",
      answer:
        "You have lifetime access to all course materials, including future updates and new content. You'll also remain part of our alumni network for ongoing support and collaboration opportunities.",
    },
  ]

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Get answers to common questions about our meta-analysis program
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg bg-card">
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                <span className="font-medium">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4">
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a href="mailto:info@metaanalysisacademy.com" className="text-primary hover:underline font-medium">
            Contact us at info@metaanalysisacademy.com
          </a>
        </div>
      </div>
    </section>
  )
}
