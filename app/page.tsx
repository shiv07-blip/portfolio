"use client"

import { useState, useEffect } from "react"
import {
  Moon,
  Sun,
  Github,
  Linkedin,
  Code,
  Trophy,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Star,
  Award,
  Users,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const skills = {
    languages: ["C++", "HTML", "CSS", "JavaScript", "TypeScript"],
    frameworks: ["React", "Next.js", "Express", "Node.js", "Tailwind CSS", "Langflow"],
    databases: ["MongoDB", "AstraDB"],
    tools: ["Postman", "VS Code", "Git", "GitHub", "Docker"],
    os: ["Windows", "Linux"],
  }

  const projects = [
    {
      title: "Repo Sensei - GitHub Repository Analyzer",
      date: "June 2025",
      description:
        "Built a full-stack web app that analyzes GitHub repositories to deliver insights on commit trends, contributor activity, and file-level metrics—simplifying complex codebase audits.",
      highlights: [
        "Crafted a sleek dashboard using React.js, Tailwind CSS, and Chart.js for interactive visualizations",
        "Engineered AI Pairing Mode with real-time conversations and contextual code explanations",
        "Constructed scalable backend with Express.js and GitHub API, reducing manual effort by 70%",
      ],
      tech: ["React.js", "Express.js", "GitHub API", "Chart.js", "Tailwind CSS"],
      github: "#",
      demo: "#",
    },
    {
      title: "Hackatron - Hackathon Website",
      date: "April 2025",
      description:
        "Designed a high performance landing page for the HACKATRON event using Next.js, achieving 60% faster load times with server-side rendering.",
      highlights: [
        "Implemented Framer Motion and GSAP for seamless animations",
        "Optimized styling with Tailwind CSS for 30% improved visual consistency",
      ],
      tech: ["Next.js", "Framer Motion", "GSAP", "Tailwind CSS"],
      github: "#",
      demo: "#",
    },
    {
      title: "Automatic Number Plate Recognition System",
      date: "May 2024",
      description:
        "Engineered an ANPR system using OpenCV, Pandas, and NumPy for image processing, Pytesseract for OCR, and YOLO v8 for real-time number plate detection with 98% accuracy.",
      highlights: [
        "Developed frontend using React with Socket.io for live frame streaming",
        "Integrated Recharts.js for data visualization",
        "CRUD operations optimized by 50% using MongoDB",
      ],
      tech: ["OpenCV", "React", "Socket.io", "MongoDB", "YOLO v8"],
      github: "#",
      demo: null,
    },
  ]

  const achievements = [
    "Selected as one of the 80 mentees in India for the LinkedIn CoachIn Program 2025",
    "Ranked top 5 among 100 participants in HackFest (IIT ISM-Dhanbad)",
    "Finalist in Level SuperMind and Code Cubicle Hackathons, outperforming 1000+ competitors",
    "Solved over 350 coding problems on various platforms",
    "Won Mentor's Best Choice Consolation Prize in Innovathon'24 at BIT Sindri",
  ]

  const education = [
    {
      institution: "Birsa Institute of Technology, Sindri",
      degree: "B.Tech in Chemical Engineering",
      duration: "2023 – 2027",
      location: "Dhanbad",
      grade: "CGPA: 8.71",
    },
    {
      institution: "Rotary School Anand Shankar, Chainpur",
      degree: "Intermediate of Science",
      duration: "2020 – 2022",
      location: "",
      grade: "Percentage: 91.2%",
    },
    {
      institution: "MK DAV Public School, Chianki, Medininagar",
      degree: "Higher Secondary",
      duration: "2015 – 2020",
      location: "",
      grade: "Percentage: 93.8%",
    },
  ]

  const leadership = [
    "Technical Member at Hackathon and Coding Club (HnCC), BIT Sindri",
    "Member, Aero and Robotics Club (ARC), Technical wing of Institution's Innovation Cell (IIC)",
    "Student Coordinator, Institution's Innovation Cell (IIC) 7.0, BIT Sindri",
  ]

  const extracurricular = [
    "Zonal Runner-Up in 400m race at DAV National Sports",
    "Finalist in TVS Credit E.P.I.C 6.0 – IT Challenge",
    "Participant in Code Cubicle'24 Hackathon and Hackfest'24 at IIT(ISM) Dhanbad",
  ]

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark" : ""}`}>
      <div className="bg-background text-foreground">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Shivangi Kumari
            </h1>
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!darkMode)} className="rounded-full">
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-20 px-4 text-center bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
          <div className="container mx-auto max-w-4xl">
            <div className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                SK
              </div>
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Shivangi Kumari
              </h1>
              <p className="text-xl text-muted-foreground mb-2">Full-Stack Developer & Chemical Engineering Student</p>
              <p className="text-lg text-muted-foreground mb-8">
                Building innovative solutions with modern web technologies
              </p>

              {/* Contact Info */}
              <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+91-9142411588</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>shivangik.ug.chem23@bitsindri.ac.in</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>Dhanbad, India</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-4">
                <Button variant="outline" size="sm" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Code className="h-4 w-4 mr-2" />
                    LeetCode
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Trophy className="h-4 w-4 mr-2" />
                    Codeforces
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    <Star className="h-4 w-4 mr-2" />
                    CodeChef
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-8 text-center">About Me</h2>
            <Card>
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I'm a passionate full-stack developer and Chemical Engineering student at Birsa Institute of
                  Technology, Sindri. With a strong foundation in modern web technologies and a keen interest in solving
                  complex problems, I've built several impactful projects including AI-powered GitHub repository
                  analyzers and high-performance web applications. I'm currently one of the 80 selected mentees in the
                  prestigious LinkedIn CoachIn Program 2025 and have solved over 350 coding problems across various
                  platforms.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5" />
                    Languages
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skills.languages.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    Frameworks & Libraries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skills.frameworks.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Databases
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skills.databases.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    Developer Tools
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skills.tools.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Operating Systems
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skills.os.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
            <div className="space-y-8">
              {projects.map((project, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {project.date}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            GitHub
                          </a>
                        </Button>
                        {project.demo && (
                          <Button variant="outline" size="sm" asChild>
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <ul className="space-y-2 mb-4">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">Education</h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold">{edu.institution}</h3>
                        <p className="text-muted-foreground">{edu.degree}</p>
                        {edu.location && <p className="text-sm text-muted-foreground">{edu.location}</p>}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">{edu.duration}</p>
                        <p className="font-semibold text-blue-600">{edu.grade}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">Achievements</h2>
            <div className="grid gap-4">
              {achievements.map((achievement, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <p>{achievement}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Experience Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold mb-12 text-center">Leadership & Experience</h2>
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Leadership Roles
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leadership.map((role, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        <p>{role}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Extracurricular Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {extracurricular.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                        <p>{activity}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
            <p className="text-lg text-muted-foreground mb-8">
              I'm always open to discussing new opportunities, collaborations, or just having a chat about technology!
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button asChild>
                <a href="mailto:shivangik.ug.chem23@bitsindri.ac.in">
                  <Mail className="h-4 w-4 mr-2" />
                  Email Me
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href="tel:+919142411588">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Me
                </a>
              </Button>
            </div>

            <div className="flex justify-center gap-6">
              <Button variant="ghost" size="sm" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Code className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Trophy className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <Star className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t bg-muted/30">
          <div className="container mx-auto text-center">
            <p className="text-muted-foreground">© 2025 Shivangi Kumari. Built with Next.js and Tailwind CSS.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
