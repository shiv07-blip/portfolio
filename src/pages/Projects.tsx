import { ProjectCard } from "@/components/ProjectCard";

const projects = [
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

export default function Projects() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="mb-4">Projects</h1>
          <p className="text-lg text-muted-foreground">
            Full-stack applications built with a focus on performance, user experience, and measurable outcomes. Each project demonstrates technical depth and practical problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </div>
  );
}
