import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function ANPR() {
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

        <h1 className="mb-4">Automatic Number Plate Recognition (ANPR)</h1>
        
        <div className="flex flex-wrap gap-3 mb-8">
          <Badge variant="default">OpenCV</Badge>
          <Badge variant="default">YOLOv8</Badge>
          <Badge variant="default">Pytesseract</Badge>
          <Badge variant="default">React</Badge>
          <Badge variant="default">Socket.IO</Badge>
          <Badge variant="default">MongoDB</Badge>
          <Badge variant="default">Recharts</Badge>
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <Button asChild>
            <a href="https://github.com/arsrivastawa/KAVACH" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4 mr-2" />
              See the code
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
                Manual vehicle identification in parking systems, toll booths, and security checkpoints is slow, error-prone, and resource-intensive. Traditional barcode or RFID systems require physical tags and maintenance.
              </p>
              <p>
                <strong className="text-foreground">The Problem:</strong> Need for a contact-free, real-time vehicle identification system that works in various lighting conditions and can process video streams with high accuracy.
              </p>
              <p>
                <strong className="text-foreground">Constraints:</strong> Real-time processing requirements, varying image quality, different plate formats, need for high accuracy (98%+), and efficient database operations for historical data.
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
                The system combines <strong className="text-foreground">computer vision</strong>, <strong className="text-foreground">deep learning</strong>, and <strong className="text-foreground">real-time streaming</strong> in a multi-stage pipeline:
              </p>
              
              <div className="bg-muted p-4 rounded-lg">
                <p className="font-mono text-sm text-foreground">
                  Video Input → YOLOv8 Detection → OpenCV Processing → Pytesseract OCR → MongoDB Storage → React/Socket.IO Display
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-foreground font-medium mb-2">Detection Pipeline:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li><strong className="text-foreground">Stage 1:</strong> YOLOv8 detects license plates in video frames</li>
                    <li><strong className="text-foreground">Stage 2:</strong> OpenCV preprocesses detected regions (grayscale, threshold, denoising)</li>
                    <li><strong className="text-foreground">Stage 3:</strong> Pytesseract performs OCR to extract text</li>
                    <li><strong className="text-foreground">Stage 4:</strong> Validation and formatting of recognized plate numbers</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-foreground font-medium mb-2">Backend Processing:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Python backend for computer vision pipeline</li>
                    <li>MongoDB for storing detection records</li>
                    <li>CRUD operations optimized by 50%</li>
                    <li>Historical data analytics and reporting</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-foreground font-medium mb-2">Frontend Dashboard:</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>React for responsive UI</li>
                    <li>Socket.IO for real-time frame streaming</li>
                    <li>Recharts.js for data visualization</li>
                    <li>Live detection display with confidence scores</li>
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
                <h4 className="text-foreground font-medium mb-2">1. YOLOv8 for Real-time Detection</h4>
                <p>
                  Chose YOLOv8 over traditional cascade classifiers for its superior accuracy (98%) and real-time performance. YOLOv8's single-pass architecture enables processing of 30+ FPS on standard hardware.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">2. OpenCV Preprocessing Pipeline</h4>
                <p>
                  Implemented a multi-stage preprocessing pipeline using OpenCV: grayscale conversion, bilateral filtering for noise reduction, adaptive thresholding, and morphological operations. This improved OCR accuracy by 25%.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">3. Socket.IO for Live Streaming</h4>
                <p>
                  Used Socket.IO for bidirectional real-time communication between backend and frontend. Enables live frame streaming with detected plates, allowing operators to monitor the system in real-time.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">4. MongoDB CRUD Optimization</h4>
                <p>
                  Optimized database operations by 50% through indexing on timestamp and plate number fields, batching write operations, and implementing connection pooling. Added aggregation pipelines for analytics.
                </p>
              </div>

              <div>
                <h4 className="text-foreground font-medium mb-2">5. Recharts for Visualization</h4>
                <p>
                  Selected Recharts.js for its React integration and responsive charts. Visualized detection statistics, confidence scores over time, and most frequent vehicles.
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
                  <p className="text-3xl font-bold text-success mb-1">~98%</p>
                  <p className="text-sm text-muted-foreground">Detection accuracy</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">50%</p>
                  <p className="text-sm text-muted-foreground">CRUD optimization</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">Real-time</p>
                  <p className="text-sm text-muted-foreground">30+ FPS processing</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-3xl font-bold text-success mb-1">Live</p>
                  <p className="text-sm text-muted-foreground">Socket.IO streaming</p>
                </div>
              </div>

              <p className="text-muted-foreground mt-4">
                The system achieved production-level accuracy with real-time processing capabilities, making it suitable for deployment in parking systems, toll booths, and security checkpoints.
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
                  <h4 className="text-foreground font-medium mb-2">Computer Vision</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• OpenCV</li>
                    <li>• YOLOv8</li>
                    <li>• Pytesseract (OCR)</li>
                    <li>• NumPy, Pandas</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Frontend</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• React</li>
                    <li>• Socket.IO Client</li>
                    <li>• Recharts.js</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Backend</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Python</li>
                    <li>• Socket.IO Server</li>
                    <li>• MongoDB</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-foreground font-medium mb-2">Tools</h4>
                  <ul className="space-y-1 ml-4">
                    <li>• Video stream processing</li>
                    <li>• Real-time analytics</li>
                    <li>• Database indexing</li>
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
                <li>Add multi-angle detection for improved accuracy in various camera positions</li>
                <li>Implement vehicle make/model recognition alongside plate detection</li>
                <li>Add support for international plate formats beyond current region</li>
                <li>Integrate with parking management systems for automated billing</li>
                <li>Implement edge deployment for reduced latency in remote locations</li>
                <li>Add alert system for blacklisted or unauthorized vehicles</li>
                <li>Enhance night-time detection with IR camera support</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
