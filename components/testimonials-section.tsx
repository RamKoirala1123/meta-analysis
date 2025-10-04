import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Apil Tiwari",
      title: "Cardiologist",
      affiliation: "Mayo Clinic",
      image: "/pramit.png",
      outcome: "Published 3 meta-analyses in top-tier journals",
      quote:
        "This program transformed my research capabilities. I went from struggling with basic concepts to publishing high-impact meta-analyses within 6 months.",
      rating: 5,
    },
    {
      name: "Dr. Aakash Neupane",
      title: "MBBS",
      affiliation: "BP Koirala Institute of Health and Sciences",
      image: "/aakash.jpg",
      outcome: "Received prestigious research fellowship",
      quote:
        "The structured approach and expert guidance helped me complete my dissertation meta-analysis ahead of schedule. Highly recommended!",
      rating: 5,
    },
    {
      name: "Dr. Alisha Bhattarai",
      title: "Emergency Medicine Physician",
      affiliation: "Johns Hopkins",
      image: "/professional-headshot-emergency-doctor.jpg",
      outcome: "Led department's first systematic review",
      quote:
        "As a busy clinician, I needed efficient methods. This program provided exactly that - practical tools I could implement immediately.",
      rating: 5,
    },
    {
      name: "Dr. Pramit Khatiwada",
      title: "Public Health Researcher",
      affiliation: "CDC",
      image: "/pramit.JPG",
      quote:
        "The skills I learned directly contributed to my promotion. The program's emphasis on quality and rigor set me apart from my peers.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Success Stories from Our Alumni
          </h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Join hundreds of researchers who have transformed their careers
            through our program
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow"
            >
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote className="h-6 w-6 text-muted-foreground/30 absolute -top-2 -left-1" />
                  <p className="text-sm leading-relaxed pl-6 italic">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Profile */}
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.title}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.affiliation}
                    </div>
                  </div>
                </div>

                {/* Outcome badge */}
                <div className="mt-4 p-2 bg-secondary/10 rounded-lg">
                  <div className="text-xs font-medium text-secondary">
                    ✓ {testimonial.outcome}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">95%</div>
            <div className="text-sm text-muted-foreground">
              Publication Success Rate
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
