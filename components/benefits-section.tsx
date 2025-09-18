import { Card, CardContent } from "@/components/ui/card"
import { Zap, Target, TrendingUp } from "lucide-react"

export function BenefitsSection() {
  const benefits = [
    {
      icon: Zap,
      title: "Autonomy",
      description:
        "Conduct independent research without relying on others. Master the complete meta-analysis workflow from start to finish.",
    },
    {
      icon: Target,
      title: "Impact",
      description:
        "Create meaningful contributions to your field. Publish high-quality systematic reviews that influence clinical practice.",
    },
    {
      icon: TrendingUp,
      title: "Speed",
      description:
        "Accelerate your research timeline. Complete meta-analyses in weeks, not months, with proven methodologies.",
    },
  ]

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Choose Our Meta-Analysis Program?</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Transform your research capabilities with our comprehensive, evidence-based approach
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <Card
              key={benefit.title}
              className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow bg-card"
            >
              <CardContent className="p-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
