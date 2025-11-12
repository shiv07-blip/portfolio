import { Card, CardContent } from "@/components/ui/card";
import { Users, Wrench, Lightbulb } from "lucide-react";

const roles = [
  {
    title: "Technical Member",
    organization: "Hackathon and Coding Club (HnCC)",
    institution: "BIT Sindri",
    description: "Contributing to technical initiatives, organizing coding events, and mentoring junior students in software development and competitive programming.",
    icon: Wrench,
    impact: "Event organization and technical mentorship",
  },
  {
    title: "Member",
    organization: "Aero and Robotics Club (ARC)",
    institution: "Technical wing of Institution's Innovation Cell (IIC)",
    description: "Part of the technical wing of IIC, focusing on robotics, automation, and innovative technology projects. Collaborating on interdisciplinary technical solutions.",
    icon: Lightbulb,
    impact: "Innovation and technical collaboration",
  },
  {
    title: "Student Coordinator",
    organization: "Institution's Innovation Cell (IIC)",
    institution: "BIT Sindri",
    description: "Coordinating innovation initiatives, facilitating workshops, and managing student engagement in entrepreneurship and technology-driven projects.",
    icon: Users,
    impact: "Student engagement and innovation management",
  },
];

export default function Leadership() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="mb-4">Leadership & Responsibilities</h1>
          <p className="text-lg text-muted-foreground">
            Active involvement in technical clubs and innovation initiatives, contributing to student development and technical community building.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl">
          {roles.map((role, index) => (
            <Card key={index} className="border-border bg-card hover:border-primary/50 transition-all">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <role.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold mb-1">{role.title}</h3>
                    <p className="text-sm text-primary mb-1">{role.organization}</p>
                    <p className="text-xs text-muted-foreground mb-3">{role.institution}</p>
                    
                    <p className="text-muted-foreground mb-3">
                      {role.description}
                    </p>
                    
                    <div className="inline-block px-3 py-1 bg-success/10 text-success text-sm rounded-md">
                      {role.impact}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Context */}
        <div className="mt-12 max-w-3xl">
          <Card className="border-border bg-card/50">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                Through these roles, I focus on <strong className="text-foreground">fostering technical collaboration</strong>, <strong className="text-foreground">organizing impactful events</strong>, and <strong className="text-foreground">mentoring peers</strong> in software development and innovation. Leadership in technical communities allows me to contribute to a culture of continuous learning and practical problem-solving.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
