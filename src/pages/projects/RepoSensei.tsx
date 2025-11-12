import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function RepoSensei() {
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

        <h1 className="mb-4">Repo Sensei - GitHub Repository Analyzer</h1>
        
        <div className="flex flex-wrap gap-3 mb-8">
          <Badge variant="default">React.js</Badge>
          <Badge variant="default">Tailwind CSS</Badge>
          <Badge variant="default">Chart.js</Badge>
          <Badge variant="default">Express.js</Badge>
          <Badge variant="default">GitHub API</Badge>
          <Badge variant="default">NLP</Badge>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <Button asChild>
            <a href="https://github.com/repo-sensei" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 mr-2" />
              See the code
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="https://reposensei-93e6.vercel.app/" target="_blank" rel="noopener noreferrer">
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
                Development teams often struggle with understanding large codebases when joining new projects or conducting code reviews. Manually analyzing commit patterns, contributor activity, and file-level changes is time-consuming and error-prone.
              </p>
              <p>
                <strong className="text-foreground">The Problem:</strong> Manual repository audits require significant effort, lack real-time insights, and don't provide contextual understanding of code changes.
              </p>
              <p>
                <strong className="text-foreground">Constraints:</strong> GitHub API rate limits, need for real-time data processing, complex data visualization requirements, and integration with AI for contextual explanations.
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
                The application follows a <strong className="text-foreground">full-stack architecture</strong> with clear separation of concerns:
              </p>
              
              <div className="bg-muted p-4 rounded-lg">
                <p className="font-mono text-sm text-foreground">
                  Frontend (React + Tailwind) → Backend (Express) → GitHub API → Data Processing → Chart.js Visualization
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-foreground font-medium mb-2">Frontend Layer:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>React.js for component-based UI</li>
                    <li>Tailwind CSS for consistent styling</li>
                    <li>Chart.js for interactive data visualizations</li>
                    <li>Real-time updates via WebSocket connections</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-foreground font-medium mb-2">Backend Layer:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Express.js server for API routing</li>
                    <li>GitHub API integration with rate limit handling</li>
                    <li>Data aggregation and transformation pipeline</li>
                    <li>Caching layer for frequently accessed repositories</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-foreground font-medium mb-2">AI Pairing Mode:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Real-time conversation listening</li>
                    <li>Contextual code explanation using NLP</li>
                    <li>GitHub data correlation for intelligent insights</li>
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
                <h4 className="text-foreground font-medium mb-2">1. GitHub API Batching & Caching</h4>
                <p>
                  Implemented intelligent request batching to avoid rate limits and added a caching layer for repository data. This reduced API calls by 60% and improved response times.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">2. Chart.js for Visualizations</h4>
                <p>
                  Chose Chart.js over heavier alternatives (D3.js) for its simplicity and performance. Created custom chart configurations for commit trends, contributor activity, and file-level metrics.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">3. AI Integration</h4>
                <p>
                  Integrated natural language processing to provide contextual code explanations. The AI Pairing Mode listens to developer conversations and suggests relevant code insights from the repository.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">4. Express Backend</h4>
                <p>
                  Selected Express.js for its lightweight nature and middleware ecosystem. Built RESTful APIs with proper error handling and validation.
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
                  <p className="text-3xl font-bold text-success mb-1">~70%</p>
                  <p className="text-sm text-muted-foreground">Manual effort reduction</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">60%</p>
                  <p className="text-sm text-muted-foreground">Fewer API calls via caching</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">Real-time</p>
                  <p className="text-sm text-muted-foreground">AI-powered code insights</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">Interactive</p>
                  <p className="text-sm text-muted-foreground">Dashboard visualizations</p>
                </div>
              </div>

              <p className="text-muted-foreground mt-4">
                The application significantly improved developer productivity by automating repository analysis and providing contextual insights through AI integration.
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
                  <h4 className="text-foreground font-medium mb-2">Frontend</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• React.js</li>
                    <li>• Tailwind CSS</li>
                    <li>• Chart.js</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Backend</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Express.js</li>
                    <li>• Node.js</li>
                    <li>• GitHub REST API</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">AI & NLP</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Natural Language Processing</li>
                    <li>• Real-time conversation analysis</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Deployment</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Vercel (Frontend)</li>
                    <li>• GitHub API integration</li>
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
                <li>Add support for GitLab and Bitbucket repositories</li>
                <li>Implement team collaboration features for shared repository analysis</li>
                <li>Enhance AI Pairing Mode with more advanced code understanding</li>
                <li>Add exportable reports for repository audits</li>
                <li>Implement real-time notifications for repository events</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
