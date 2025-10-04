"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle, Users, Award, ArrowRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ParticlesBackground } from "@/components/particles-background";

export function HeroSection() {
  const scrollToWaitlist = () => {
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      <div className="absolute inset-0 w-full h-full z-0">
        <ParticlesBackground />
      </div>

      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      <div className="container mx-auto max-w-5xl text-center px-4 relative z-10">
        <div className="flex justify-center items-center gap-4 mb-12 text-sm text-muted-foreground animate-fade-in">
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
            <Users className="h-4 w-4 text-primary" />
            <span className="font-medium">
              65+ Students including public health experts, researchers and data
              scientists
            </span>
          </div>
          <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
            <Award className="h-4 w-4 text-secondary" />
            <span className="font-medium">95% Success Rate</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight mb-6 animate-slide-up">
          Master <span className="text-primary font-bold">Meta-Analysis</span>
          <br />
          in 10 Modules
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-10 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
          Transform your research career with{" "}
          <strong className="text-foreground">autonomy</strong>, create{" "}
          <strong className="text-foreground">meaningful impact</strong>, and
          accelerate your success
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10 animate-slide-up animation-delay-400">
          {[
            { text: "No experience required", icon: CheckCircle },
            { text: "Publication-ready skills", icon: Award },
          ].map((benefit, index) => (
            <div
              key={benefit.text}
              className="flex items-center gap-2 bg-card/90 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50 hover:bg-card transition-all duration-300"
            >
              <benefit.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">{benefit.text}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-slide-up animation-delay-600">
          <Button
            size="lg"
            className="group text-lg px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-300"
            onClick={scrollToWaitlist}
          >
            Join the Waitlist
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="text-lg px-8 py-4 border-2 border-primary/30 hover:bg-primary/10 transition-all duration-300 bg-transparent"
            onClick={() =>
              document
                .getElementById("course-structure")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Curriculum
          </Button>
        </div>

        <div className="animate-slide-up animation-delay-800">
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-6 py-3 rounded-full border border-secondary/20">
            <p className="text-sm font-medium">
              <strong className="text-secondary">Limited:</strong> Only 5
              students per cohort
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
