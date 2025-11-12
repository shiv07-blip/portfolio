import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  title: string;
  description: string;
  impact: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  detailsUrl: string;
}

export function ProjectCard({
  title,
  description,
  impact,
  stack,
  githubUrl,
  liveUrl,
  detailsUrl,
}: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full border-border bg-card hover:border-primary/50 transition-all group">
      <CardHeader>
        <Link to={detailsUrl}>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <div className="mb-4">
          <p className="text-sm font-medium text-success">Impact:</p>
          <p className="text-sm text-muted-foreground mt-1">{impact}</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="flex gap-2">
        <Button variant="outline" size="sm" asChild className="flex-1">
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4 mr-2" />
            See the code
          </a>
        </Button>
        {liveUrl && (
          <Button variant="default" size="sm" asChild className="flex-1">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Try the demo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
