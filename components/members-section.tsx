"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Users, UserCheck, GraduationCap, HeadphonesIcon } from "lucide-react";
import { useState } from "react";

export function MembersSection() {
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const memberCategories = [
    {
      title: "Core Members",
      icon: Users,
      members: [
        {
          name: "Dr. Apil Tiwari",
          role: "Senior Researcher",
          expertise: "Cardiovascular Medicine",
        },
        {
          name: "Dr. Aakash Neupane",
          role: "Research Coordinator",
          expertise: "Public Health",
        },
        {
          name: "Dr. Alisha Bhattarai",
          role: "Clinical Research Lead",
          expertise: "Emergency Medicine",
        },
        {
          name: "Dr. Pramit Khatiwada",
          role: "Data Analysis Specialist",
          expertise: "Biostatistics",
        },
        {
          name: "Dr. Deepak Subedi",
          role: "Research Methodologist",
          expertise: "Systematic Reviews",
        },
      ],
    },
    {
      title: "Research Assistants",
      icon: UserCheck,
      members: [
        {
          name: "Dr. Bipana Gurung",
          role: "Research Assistant",
          expertise: "Literature Review",
        },
        {
          name: "Dr. Aakriti Sapkota",
          role: "Research Assistant",
          expertise: "Data Extraction",
        },
      ],
    },
    {
      title: "Mentors / Advisors",
      icon: GraduationCap,
      members: [
        {
          name: "Dr. Lila Bdr Basnet",
          role: "Senior Advisor | PhD University of lowa",
          expertise: "Meta-Analysis Methodology",
        },
        {
          name: "Dr. Jeevan Thapa",
          role: "Clinical Mentor",
          expertise: "Evidence-Based Medicine",
        },
        {
          name: "Anisha Shrestha Neupane",
          role: "Public Health Expert | MPH epidemiology, University of Toledo",
          expertise: "Publication Strategy",
        },
      ],
    },
    {
      title: "Student Support & Community Lead",
      icon: HeadphonesIcon,
      members: [
        {
          name: "Asmit Pandey",
          role: "Community Manager",
          expertise: "Student Engagement & Support",
        },
      ],
    },
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
            Our Team Members
          </h2>
          <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
            Meet the dedicated professionals who make our program exceptional
          </p>
        </div>

        <div className="space-y-8">
          {memberCategories.map((category) => (
            <div key={category.title}>
              <div className="flex items-center gap-3 mb-6">
                <category.icon className="h-6 w-6 text-primary" />
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.members.map((member) => (
                  <Card
                    key={member.name}
                    className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                      selectedMember === member.name
                        ? "ring-2 ring-primary shadow-lg"
                        : ""
                    }`}
                    onClick={() =>
                      setSelectedMember(
                        selectedMember === member.name ? null : member.name
                      )
                    }
                  >
                    <CardContent className="p-4">
                      <div className="font-medium text-sm mb-1">
                        {member.name}
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {member.role}
                      </div>
                      {/* {selectedMember === member.name && (
                        <div className="mt-3 p-2 bg-primary/10 rounded-lg">
                          <div className="text-xs font-medium text-primary">
                            Expertise: {member.expertise}
                          </div>
                        </div>
                      )} */}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
