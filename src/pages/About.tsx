import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, BookOpen } from "lucide-react";

const education = {
  degree: "B.Tech in Chemical Engineering",
  institution: "Birsa Institute of Technology, Sindri",
  location: "Dhanbad, Jharkhand, India",
  duration: "2023 – 2027",
  cgpa: "8.71",
};

const relevantCourses = [
  "Discrete Mathematics for Computer Science (NPTEL - Prof. Nitin Saxena)",
  "Database Management System (Prof. Pratha Pratim Das, Prof. Samiran Chattopadhyay)",
  "Linear Algebra",
  "Basic Calculus",
  "Probability & Random Processes",
];

export default function About() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="mb-4">About</h1>
          <p className="text-lg text-muted-foreground">
            My journey in software development, what drives my work, and the education that shapes my technical foundation.
          </p>
        </div>

        <div className="max-w-4xl space-y-8">
          {/* Why Software Development */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Why Software Development
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                I'm drawn to software development because it enables me to build solutions that create measurable impact. Whether optimizing load times, reducing manual effort, or improving accuracy in detection systems, I value <strong className="text-foreground">clean architecture</strong>, <strong className="text-foreground">measurable outcomes</strong>, and the <strong className="text-foreground">respectful use of new tools</strong>.
              </p>
              <p>
                My approach combines technical rigor with practical problem-solving. I believe in choosing the right technology for the job, not chasing trends, whether that's implementing SSR for performance, using AI for contextual insights, or optimizing database operations for efficiency.
              </p>
            </CardContent>
          </Card>

          {/* Education */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">{education.degree}</h3>
                <p className="text-primary mb-1">{education.institution}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span>{education.location}</span>
                  <span>•</span>
                  <span>{education.duration}</span>
                  <span>•</span>
                  <span className="text-success font-medium">CGPA: {education.cgpa}</span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium mb-3">Relevant Courses</h4>
                <ul className="space-y-2">
                  {relevantCourses.map((course, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1.5">→</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Additional Background */}
          <Card className="border-border bg-card/50">
            <CardContent className="pt-6">
              <p className="text-muted-foreground">
                My background in Chemical Engineering, combined with self-directed learning in computer science, gives me a unique perspective on system thinking and optimization. I approach software development with the same rigor applied to engineering problems: identifying constraints, measuring outcomes, and iterating toward better solutions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
