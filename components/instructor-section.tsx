import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, GraduationCap, Award, BookOpen } from "lucide-react"

export function InstructorSection() {
  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Learn from a Leading Expert</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Gain insights from a renowned researcher with decades of meta-analysis experience
          </p>
        </div>

        <Card className="max-w-4xl mx-auto border-0 shadow-lg">
          <CardContent className="p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Profile Image */}
              <div className="text-center md:text-left">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sandip%20pandey%5D-ltLxzFyFxwhAc0ggH0idJCJ6Iw7Kuh.jpeg"
                  alt="Dr. Sandip Pandey"
                  className="w-48 h-48 rounded-full mx-auto md:mx-0 object-cover border-4 border-primary/20"
                />
                <div className="mt-4">
                  <h3 className="text-2xl font-bold">Dr. Sandip Pandey</h3>
                  <p className="text-lg text-primary font-medium">Founder and Director</p>
                  <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>Kathmandu, Nepal</span>
                  </div>
                </div>
              </div>

              {/* Bio Content */}
              <div className="md:col-span-2 space-y-6">
                <p className="text-lg leading-relaxed">
                  Dr. Pandey is a dedicated medical professional and researcher with expertise in cardiology and public
                  health. He has established this academy to share knowledge and mentor the next generation of
                  researchers in systematic reviews and meta-analysis.
                </p>

                {/* Credentials */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium">Education</div>
                      <div className="text-sm text-muted-foreground">
                        MBBS • Specialized training in Cardiology and Public Health Research
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium">Recognition</div>
                      <div className="text-sm text-muted-foreground">
                        Founder of Meta-Analysis Academy • Expert in Evidence-Based Medicine
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div className="font-medium">Publications</div>
                      <div className="text-sm text-muted-foreground">
                        4+ Peer-reviewed articles in cardiology and public health • 3+ Ongoing systematic reviews and
                        meta-analyses
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expertise badges */}
                <div className="flex flex-wrap gap-2">
                  {[
                    "Systematic Reviews",
                    "Meta-Analysis",
                    "Cardiology",
                    "Public Health",
                    "Evidence-Based Medicine",
                  ].map((expertise) => (
                    <Badge key={expertise} variant="secondary" className="bg-primary/10 text-primary">
                      {expertise}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
