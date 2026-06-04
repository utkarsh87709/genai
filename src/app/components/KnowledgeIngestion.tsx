import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import {
  Upload, FileText, Image, Video, FolderOpen, CheckCircle,
  Clock, AlertCircle, ChevronRight, Database, FileCheck
} from "lucide-react";

export default function KnowledgeIngestion() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [processingStep, setProcessingStep] = useState(2); // 0-indexed

  const processingSteps = [
    { name: "OCR", status: "completed", icon: CheckCircle, color: "text-success" },
    { name: "Speech-to-Text", status: "completed", icon: CheckCircle, color: "text-success" },
    { name: "Language Detection", status: "processing", icon: Clock, color: "text-accent" },
    { name: "Chunking", status: "pending", icon: AlertCircle, color: "text-muted-foreground" },
    { name: "Metadata Extraction", status: "pending", icon: AlertCircle, color: "text-muted-foreground" },
    { name: "Embedding", status: "pending", icon: AlertCircle, color: "text-muted-foreground" },
    { name: "Indexing", status: "pending", icon: AlertCircle, color: "text-muted-foreground" },
  ];

  const recentUploads = [
    { name: "System Integration Manual v5.pdf", type: "PDF", size: "12.4 MB", status: "indexed", classification: "RESTRICTED" },
    { name: "Procurement Guidelines 2026.docx", type: "DOCX", size: "3.2 MB", status: "indexed", classification: "INTERNAL" },
    { name: "Training Session Recording.mp4", type: "MP4", size: "245 MB", status: "transcribing", classification: "INTERNAL" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Knowledge Ingestion</h1>
          <p className="text-muted-foreground mt-1">Secure multi-modal content onboarding and processing</p>
        </div>
        <Badge variant="outline" className="border-accent text-accent bg-accent/10">
          <Database className="w-3 h-3 mr-1.5" />
          Air-Gapped Processing
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upload Zone */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Upload className="w-5 h-5 text-primary" />
                Upload Content
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Drag & Drop Area */}
              <div className="border-2 border-dashed border-border rounded-lg p-12 hover:border-primary transition-colors cursor-pointer bg-muted/50">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-foreground font-medium mb-1">Drop files here or click to browse</p>
                    <p className="text-sm text-muted-foreground">
                      Support for PDF, DOCX, images, audio, and video files
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      Documents
                    </div>
                    <div className="flex items-center gap-1">
                      <Image className="w-4 h-4" />
                      Images
                    </div>
                    <div className="flex items-center gap-1">
                      <Video className="w-4 h-4" />
                      Videos
                    </div>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-foreground">
                    Select Files
                  </Button>
                </div>
              </div>

              {/* Alternative Sources */}
              <div className="grid grid-cols-3 gap-3">
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  <FolderOpen className="w-4 h-4 mr-2" />
                  Secure Repository
                </Button>
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  <Image className="w-4 h-4 mr-2" />
                  Scanned Images
                </Button>
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  <Database className="w-4 h-4 mr-2" />
                  Offline Archives
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Processing Pipeline */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                Processing Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {processingSteps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div key={idx} className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg ${
                        step.status === 'completed' ? 'bg-success/10 border-success' :
                        step.status === 'processing' ? 'bg-accent/10 border-accent' :
                        'bg-muted border-border'
                      } border flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${step.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-foreground">{step.name}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              step.status === 'completed' ? 'border-success text-success bg-success/10' :
                              step.status === 'processing' ? 'border-accent text-accent bg-accent/10' :
                              'border-border text-muted-foreground'
                            }`}
                          >
                            {step.status}
                          </Badge>
                        </div>
                        {step.status === 'processing' && (
                          <Progress value={65} className="h-1.5" />
                        )}
                      </div>
                      {idx < processingSteps.length - 1 && (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Metadata Tagging */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-warning" />
                Metadata & Classification
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="docTitle" className="text-foreground">Document Title</Label>
                  <Input
                    id="docTitle"
                    placeholder="Enter document title"
                    className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="docType" className="text-foreground">Document Type</Label>
                  <Select>
                    <SelectTrigger id="docType" className="bg-muted border-border text-foreground">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manual">Technical Manual</SelectItem>
                      <SelectItem value="rfp">RFP</SelectItem>
                      <SelectItem value="policy">Policy Document</SelectItem>
                      <SelectItem value="srd">SRD</SelectItem>
                      <SelectItem value="training">Training Material</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sourceUnit" className="text-foreground">Source Unit/Department</Label>
                  <Input
                    id="sourceUnit"
                    placeholder="e.g., Engineering"
                    className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author" className="text-foreground">Author</Label>
                  <Input
                    id="author"
                    placeholder="Document author"
                    className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="project" className="text-foreground">Project</Label>
                  <Input
                    id="project"
                    placeholder="Associated project"
                    className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="classification" className="text-foreground">Classification Level</Label>
                  <Select>
                    <SelectTrigger id="classification" className="bg-muted border-border text-foreground">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="internal">INTERNAL</SelectItem>
                      <SelectItem value="restricted">RESTRICTED</SelectItem>
                      <SelectItem value="confidential">CONFIDENTIAL</SelectItem>
                      <SelectItem value="secret">SECRET</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description" className="text-foreground">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the document content..."
                  className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  rows={3}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button className="flex-1 bg-primary hover:bg-primary/90 text-foreground">
                  Save to Knowledge Base
                </Button>
                <Button variant="outline" className="flex-1 border-border text-foreground hover:bg-muted">
                  Queue for Review
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar - Preview & Recent */}
        <div className="space-y-6">
          {/* Source Validation */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Source Validation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Scan Quality</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-20 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-success w-[92%]"></div>
                  </div>
                  <span className="text-sm text-success">92%</span>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Completeness</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-20 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-success w-full"></div>
                  </div>
                  <span className="text-sm text-success">100%</span>
                </div>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Duplicate Check</span>
                <Badge variant="outline" className="border-success text-success bg-success/10 text-xs">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Unique
                </Badge>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-muted-foreground">Policy Relevance</span>
                <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
                  High
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Recent Uploads */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Recent Uploads</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentUploads.map((upload, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-2 mb-2">
                    <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-foreground truncate mb-1">
                        {upload.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-border text-muted-foreground text-[10px] px-1.5 py-0">
                          {upload.type}
                        </Badge>
                        <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px] px-1.5 py-0">
                          {upload.classification}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>{upload.size}</span>
                    <Badge 
                      variant="outline" 
                      className={`text-[10px] px-1.5 py-0 ${
                        upload.status === 'indexed' 
                          ? 'border-success text-success bg-success/10'
                          : 'border-accent text-accent bg-accent/10'
                      }`}
                    >
                      {upload.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Today's Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Files Processed</span>
                <span className="text-lg font-semibold text-foreground">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total Size</span>
                <span className="text-lg font-semibold text-foreground">1.2 GB</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Avg. Time</span>
                <span className="text-lg font-semibold text-foreground">3.2 min</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
