"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowUp, Sparkles } from "lucide-react"

export function StickyWaitlistButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToWaitlist = () => {
    console.log("[v0] Scrolling to waitlist section")
    document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToTop = () => {
    console.log("[v0] Scrolling to top")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (!isVisible) {
    return null
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 animate-slide-up">
      <Button
        variant="outline"
        size="icon"
        className="rounded-full shadow-xl bg-card/90 backdrop-blur-sm border-2 border-border/50 hover:bg-card hover:border-primary/30 transition-all duration-300 hover:scale-110 hover-lift"
        onClick={scrollToTop}
      >
        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
      </Button>

      <Button
        className="group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-xl px-6 py-3 rounded-full font-semibold text-white btn-animate transition-all duration-300 hover:scale-105 animate-pulse-glow"
        onClick={scrollToWaitlist}
      >
        <Sparkles className="h-4 w-4 mr-2 animate-pulse" />
        Join Waitlist
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Button>
    </div>
  )
}
