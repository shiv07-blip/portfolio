import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    category: "Languages",
    skills: ["C++", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Express", "Node.js", "Tailwind CSS", "Langflow"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "PostgreSQL", "AstraDB"],
  },
  {
    category: "Developer Tools",
    skills: ["Git", "GitHub", "Postman", "Docker", "VS Code"],
  },
  {
    category: "Operating Systems",
    skills: ["Windows", "Linux"],
  },
  {
    category: "Cloud Platforms",
    skills: ["AWS"],
  },
];

export default function Skills() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="mb-4">Skills & Stack</h1>
          <p className="text-lg text-muted-foreground">
            A comprehensive overview of technologies and tools I work with to build modern, performant web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.category} className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-xl">{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-sm py-1.5 px-3">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Context */}
        <div className="mt-12 max-w-3xl">
          <Card className="border-border bg-card/50">
            <CardHeader>
              <CardTitle className="text-xl">Technical Approach</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                I prioritize <strong className="text-foreground">clean architecture</strong>, <strong className="text-foreground">measurable outcomes</strong>, and <strong className="text-foreground">performance optimization</strong> in every project. My stack choices reflect a focus on developer productivity and user experience.
              </p>
              <p>
                Whether building real-time applications with Socket.IO, optimizing database queries, or implementing server-side rendering for faster load times, I ensure technical decisions align with project goals.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
