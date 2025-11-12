import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Users, Trophy, Code2 } from "lucide-react";

const achievements = [
  {
    title: "CoachIn Program 2025",
    organization: "LinkedIn",
    description: "Selected as one of 80 mentees in India for LinkedIn's prestigious mentorship initiative aimed at fostering growth and industry exposure.",
    date: "2025",
    icon: Users,
    impact: "Elite mentorship program",
  },
  {
    title: "Amazon ML Summer School 2025",
    organization: "Amazon",
    description: "Selected as one of 3,000 mentees for an exclusive program providing hands-on learning in ML fundamentals, including supervised/unsupervised learning, deep learning, reinforcement learning, and practical industry applications.",
    date: "2025",
    icon: Award,
    impact: "Advanced ML training",
  },
  {
    title: "HackFest Top 5",
    organization: "IIT (ISM) Dhanbad",
    description: "Ranked top 5 among 100 participants in HackFest, demonstrating strong problem-solving and development skills under pressure.",
    date: "2024",
    icon: Trophy,
    impact: "Top 5% performance",
  },
  {
    title: "Level SuperMind & Code Cubicle Finalist",
    organization: "Multiple Hackathons",
    description: "Secured finalist positions in multiple competitive hackathons, outperforming 1000+ competitors with innovative solutions.",
    date: "2024",
    icon: Trophy,
    impact: "1000+ competitors",
  },
  {
    title: "500+ Coding Problems Solved",
    organization: "LeetCode & Other Platforms",
    description: "Solved over 500 coding problems across various platforms to strengthen algorithmic efficiency and problem-solving skills.",
    date: "Ongoing",
    icon: Code2,
    impact: "Strong algorithmic foundation",
  },
  {
    title: "Innovathon'24 Consolation Prize",
    organization: "Institution's Innovation Cell (IIC), BIT Sindri",
    description: "Won Mentor's Best Choice Consolation Prize for innovative project development and presentation.",
    date: "2024",
    icon: Award,
    impact: "Innovation recognition",
  },
];

export default function Achievements() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="mb-4">Achievements</h1>
          <p className="text-lg text-muted-foreground">
            Recognition for technical excellence, competitive performance, and continuous learning in software development and machine learning.
          </p>
        </div>

        <div className="space-y-6 max-w-4xl">
          {achievements.map((achievement, index) => (
            <Card key={index} className="border-border bg-card hover:border-primary/50 transition-all">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <achievement.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-xl font-semibold">{achievement.title}</h3>
                        <p className="text-sm text-primary">{achievement.organization}</p>
                      </div>
                      <Badge variant="secondary">{achievement.date}</Badge>
                    </div>
                    
                    <p className="text-muted-foreground mb-3">
                      {achievement.description}
                    </p>
                    
                    <Badge variant="outline" className="text-success border-success/50">
                      {achievement.impact}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
