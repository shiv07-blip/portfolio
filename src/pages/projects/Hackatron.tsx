import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hackatron() {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <Link
          to="/projects"
          className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Projects
        </Link>

        <h1 className="mb-4">Hackatron - Hackathon Website</h1>
        
        <div className="flex flex-wrap gap-3 mb-8">
          <Badge variant="default">Next.js</Badge>
          <Badge variant="default">Framer Motion</Badge>
          <Badge variant="default">GSAP</Badge>
          <Badge variant="default">Tailwind CSS</Badge>
          <Badge variant="default">SSR</Badge>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <Button asChild>
            <a href="https://github.com/hncc-bits/Hackatron25" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 mr-2" />
              See the code
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="https://hackatron.hnccbits.com/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Try the demo
            </a>
          </Button>
        </div>

        <div className="space-y-8">
          {/* Context */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Context</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-3">
              <p>
                The HACKATRON event needed a high-performance landing page that could handle significant traffic during registration periods while providing an engaging user experience through animations and interactive elements.
              </p>
              <p>
                <strong className="text-foreground">The Problem:</strong> Traditional client-side rendered landing pages suffer from slow initial load times, poor SEO, and suboptimal performance on slower networks.
              </p>
              <p>
                <strong className="text-foreground">Constraints:</strong> Need for fast initial paint, smooth animations without compromising performance, and visual consistency across different devices and screen sizes.
              </p>
            </CardContent>
          </Card>

          {/* Approach & Architecture */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Approach & Architecture</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-4">
              <p>
                Built with <strong className="text-foreground">Next.js</strong> to leverage server-side rendering for optimal initial load performance while maintaining rich interactivity.
              </p>
              
              <div className="bg-muted p-4 rounded-lg">
                <p className="font-mono text-sm text-foreground">
                  Next.js SSR → Static HTML → Client Hydration → GSAP/Framer Motion Animations
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-foreground font-medium mb-2">Server-Side Rendering:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>HTML generated on server for instant first paint</li>
                    <li>Critical CSS inlined for faster rendering</li>
                    <li>Optimal SEO with pre-rendered meta tags</li>
                    <li>Reduced time to interactive (TTI)</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-foreground font-medium mb-2">Animation Strategy:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Framer Motion for React component animations</li>
                    <li>GSAP for complex timeline-based animations</li>
                    <li>Hardware-accelerated transforms (translateZ, will-change)</li>
                    <li>Intersection Observer for scroll-triggered animations</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-foreground font-medium mb-2">Styling System:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Tailwind CSS for utility-first approach</li>
                    <li>Custom design tokens for brand consistency</li>
                    <li>Responsive breakpoints for all screen sizes</li>
                    <li>Dark mode support with CSS variables</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Decisions */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Key Technical Decisions</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-3">
              <div>
                <h4 className="text-foreground font-medium mb-2">1. Next.js for SSR</h4>
                <p>
                  Chose Next.js over traditional React SPA to achieve 60% faster load times. Server-side rendering eliminates the blank screen during initial JavaScript loading, providing instant content to users.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">2. Framer Motion + GSAP Combination</h4>
                <p>
                  Used Framer Motion for simple component animations (fade-ins, slides) due to its React-first API. Reserved GSAP for complex scroll-linked animations and precise timeline control where performance is critical.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">3. Tailwind CSS for Consistency</h4>
                <p>
                  Implemented Tailwind CSS to achieve 30% improved visual consistency. The utility-first approach enabled rapid iteration while maintaining a cohesive design system across all components.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">4. Performance Optimization</h4>
                <p>
                  Implemented code splitting, lazy loading for below-the-fold content, and optimized image formats (WebP with PNG fallback). Used Next.js Image component for automatic responsive images.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Results & Metrics */}
          <Card className="border-border bg-card bg-success/5 border-success/20">
            <CardHeader>
              <CardTitle className="text-success">Results & Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">60%</p>
                  <p className="text-sm text-muted-foreground">Faster load times with SSR</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">30%</p>
                  <p className="text-sm text-muted-foreground">Improved visual consistency</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">&lt; 2s</p>
                  <p className="text-sm text-muted-foreground">First Contentful Paint</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">95+</p>
                  <p className="text-sm text-muted-foreground">Lighthouse Performance</p>
                </div>
              </div>

              <p className="text-muted-foreground mt-4">
                The combination of SSR and optimized animations resulted in a fast, engaging landing page that maintained high performance even under heavy traffic during event registration.
              </p>
            </CardContent>
          </Card>

          {/* Stack & Tools */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Stack & Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground">
                <div>
                  <h4 className="text-foreground font-medium mb-2">Framework</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Next.js (SSR)</li>
                    <li>• React</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Styling</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Tailwind CSS</li>
                    <li>• CSS Variables</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Animations</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Framer Motion</li>
                    <li>• GSAP</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Deployment</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Vercel</li>
                    <li>• Automatic CI/CD</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* What I'd Improve Next */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>What I'd Improve Next</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground space-y-2">
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Add event registration system with backend integration</li>
                <li>Implement real-time countdown timer for event milestones</li>
                <li>Add team management dashboard for registered participants</li>
                <li>Integrate email notifications for event updates</li>
                <li>Add schedule and speaker information pages</li>
                <li>Implement analytics to track user engagement and conversion</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
