import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  BookOpen,
  Search,
  BarChart3,
  FileText,
  CheckSquare,
  Users,
  Database,
  TrendingUp,
  Award,
  Presentation,
  Globe,
} from "lucide-react"

export function CourseStructureSection() {
  const modules = [
    {
      id: "intro",
      title: "Introduction to Meta-Analysis",
      description: "Foundation concepts, research questions, and systematic review principles",
      icon: BookOpen,
      isIntro: true,
    },
    {
      id: "module1",
      title: "Literature Search Strategies",
      description: "Advanced database searching, grey literature, and comprehensive search protocols",
      icon: Search,
    },
    {
      id: "module2",
      title: "Study Selection & Screening",
      description: "Inclusion/exclusion criteria, screening tools, and inter-rater reliability",
      icon: CheckSquare,
    },
    {
      id: "module3",
      title: "Data Extraction Methods",
      description: "Standardized forms, quality assessment, and data management systems",
      icon: Database,
    },
    {
      id: "module4",
      title: "Statistical Analysis Fundamentals",
      description: "Effect sizes, confidence intervals, and heterogeneity assessment",
      icon: BarChart3,
    },
    {
      id: "module5",
      title: "Advanced Statistical Methods",
      description: "Random effects models, subgroup analysis, and meta-regression",
      icon: TrendingUp,
    },
    {
      id: "module6",
      title: "Quality Assessment Tools",
      description: "Risk of bias assessment, GRADE methodology, and quality frameworks",
      icon: Award,
    },
    {
      id: "module7",
      title: "Publication Bias & Sensitivity",
      description: "Funnel plots, Egger's test, and sensitivity analysis techniques",
      icon: Globe,
    },
    {
      id: "module8",
      title: "Writing & Reporting Standards",
      description: "PRISMA guidelines, manuscript structure, and journal submission",
      icon: FileText,
    },
    {
      id: "module9",
      title: "Presentation & Dissemination",
      description: "Conference presentations, stakeholder engagement, and impact strategies",
      icon: Presentation,
    },
    {
      id: "module10",
      title: "Collaborative Research",
      description: "Team management, international collaborations, and network building",
      icon: Users,
    },
  ]

  return (
    <section id="course-structure" className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Comprehensive 10-Module Curriculum</h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            From beginner to expert: Master every aspect of meta-analysis with our structured approach
          </p>
        </div>

        <div className="grid gap-6">
          {/* Intro Module - Special styling */}
          <Card className="border-2 border-secondary bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-secondary/20 rounded-lg">
                  <BookOpen className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <span className="text-secondary font-medium">Introduction Module</span>
                  <h3 className="text-xl font-bold">Introduction to Meta-Analysis</h3>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Foundation concepts, research questions, and systematic review principles
              </p>
            </CardContent>
          </Card>

          {/* Main Modules - Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {modules.slice(1).map((module, index) => (
              <AccordionItem key={module.id} value={module.id} className="border rounded-lg bg-card">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center gap-4 text-left">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                      <module.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground font-medium">Module {index + 1}</div>
                      <div className="text-lg font-bold">{module.title}</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <p className="text-muted-foreground leading-relaxed">{module.description}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Course highlights */}
        <div className="mt-16 grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <div className="text-3xl font-bold text-primary mb-2">10</div>
            <div className="text-sm text-muted-foreground">Comprehensive Modules</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-primary mb-2">40+</div>
            <div className="text-sm text-muted-foreground">Hours of Content</div>
          </div>
          <div className="p-6">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Practical Application</div>
          </div>
        </div>
      </div>
    </section>
  )
}
