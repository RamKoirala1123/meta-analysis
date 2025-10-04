"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CheckCircle,
  Shield,
  Clock,
  Gift,
  Sparkles,
  Users,
} from "lucide-react";

export function WaitlistSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("[v0] Form submitted:", formData);
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    return (
      <section
        id="waitlist"
        className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background"
      >
        <div className="container mx-auto max-w-2xl text-center">
          <Card className="border-0 shadow-xl hover-lift animate-slide-up">
            <CardContent className="p-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-secondary to-accent rounded-full mb-6 animate-pulse-glow">
                <CheckCircle className="h-10 w-10 text-white animate-bounce" />
              </div>
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Welcome to the Waitlist!
              </h3>
              <p className="text-muted-foreground mb-8 text-lg">
                Thank you for joining! You'll receive early access notifications
                and exclusive updates about the program.
              </p>
              <div className="bg-gradient-to-r from-secondary/20 to-accent/20 p-6 rounded-xl border border-secondary/30">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
                  <p className="font-bold text-secondary">
                    Early Bird Discount Secured!
                  </p>
                  <Sparkles className="h-5 w-5 text-secondary animate-pulse" />
                </div>
                <p className="text-sm text-muted-foreground">
                  You'll save 30% when enrollment opens + get priority access
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section
      id="waitlist"
      className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Limited Enrollment
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
            Join the Waitlist for Early Access
          </h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Be the first to know when enrollment opens and secure your spot with
            exclusive early-bird pricing
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Card className="border-0 shadow-xl hover-lift animate-slide-up animation-delay-200">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Reserve Your Spot
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="h-12 transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="h-12 transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="h-12 transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="+97798000000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role" className="text-sm font-medium">
                    Professional Role *
                  </Label>
                  <Select
                    required
                    onValueChange={(value) =>
                      setFormData({ ...formData, role: value })
                    }
                  >
                    <SelectTrigger className="h-12 transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                      <SelectValue placeholder="Select your professional role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="physician">Physician</SelectItem>
                      <SelectItem value="researcher">Researcher</SelectItem>
                      <SelectItem value="student">Graduate Student</SelectItem>
                      <SelectItem value="resident">Medical Resident</SelectItem>
                      <SelectItem value="fellow">Fellow</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-lg font-semibold btn-animate transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Joining Waitlist...
                    </div>
                  ) : (
                    "Join the Waitlist"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6 animate-slide-up animation-delay-400">
            <Card className="border-secondary/20 bg-gradient-to-r from-secondary/5 to-accent/5 hover-lift transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-xl shadow-lg">
                    <Gift className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">
                      Early Bird Special
                    </h3>
                    <p className="text-muted-foreground">
                      Save 30% off the regular price when you join from the
                      waitlist
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-primary/80 rounded-xl shadow-lg">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">Priority Access</h3>
                    <p className="text-muted-foreground">
                      Get notified 48 hours before public enrollment opens
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-accent to-accent/80 rounded-xl shadow-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-lg">
                      7-Day Money-Back Guarantee
                    </h3>
                    <p className="text-muted-foreground">
                      Full refund if you're not completely satisfied within the
                      first week
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center p-6 bg-gradient-to-r from-card to-muted/20 rounded-xl border border-border/50 animate-pulse-glow">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="h-5 w-5 text-primary" />
                <p className="font-bold text-primary">
                  Limited Spots Available
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Only 50 students per cohort to ensure personalized attention
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
