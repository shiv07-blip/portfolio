import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowRight, Award } from "lucide-react";
import { Link } from "react-router-dom";

const featuredProjects = [
  {
    title: "Repo Sensei - GitHub Repository Analyzer",
    description: "Full-stack web app that analyzes GitHub repositories to deliver insights on commit trends, contributor activity, and file-level metrics.",
    impact: "Reduces manual effort in codebase audits",
    stack: ["React", "Tailwind CSS", "WebRTC", "Express.js", "GitHub API"],
    githubUrl: "https://github.com/repo-sensei",
    liveUrl: "https://reposensei-93e6.vercel.app/",
    detailsUrl: "/projects/repo-sensei",
  },
  {
    title: "Hackatron - Hackathon Website",
    description: "High-performance landing page for the HACKATRON event using Next.js with server-side rendering.",
    impact: "Achieved 60% faster load times",
    stack: ["Next.js", "Framer Motion", "GSAP", "Tailwind CSS"],
    githubUrl: "https://github.com/hncc-bits/Hackatron25",
    liveUrl: "https://hackatron.hnccbits.com/",
    detailsUrl: "/projects/hackatron",
  },
  {
    title: "Automatic Number Plate Recognition (ANPR)",
    description: "Real-time ANPR system using computer vision and deep learning for automatic license plate detection.",
    impact: "~98% detection accuracy",
    stack: ["OpenCV", "YOLOv8", "React", "Socket.IO", "MongoDB"],
    githubUrl: "https://github.com/arsrivastawa/KAVACH",
    detailsUrl: "/projects/anpr",
  },
];

const achievements = [
  "CoachIn Program 2025 (80 mentees in India)",
  "Amazon ML Summer School 2025 (3,000 mentees in India)",
  "Top 5 in HackFest IIT ISM-Dhanbad",
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-4xl">
          <h1 className="mb-6">
            Shivangi Kumari
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium mb-6">
            Full-Stack Developer
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl leading-relaxed">
            I design and build practical, performant web apps, measured by load times, developer productivity, and real user outcomes.
          </p>

          {/* Achievement Badges */}
          <div className="flex flex-wrap gap-3 mb-8">
            {achievements.map((achievement) => (
              <Badge key={achievement} variant="secondary" className="text-xs py-1.5 px-3">
                <Award className="h-3 w-3 mr-1.5" />
                {achievement}
              </Badge>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <Link to="/projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="mailto:kumarishivangi65782@gmail.com">
                Email Me
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="bg-card/50 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="mb-4">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl">
              A selection of recent work that showcases measurable outcomes and technical depth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
