import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import {
  FileText, Search, Filter, GitCompare, AlertTriangle, CheckCircle,
  XCircle, ArrowRight, Download, Plus, Minus, RefreshCw, Shield,
  ChevronRight, Eye, Lock, FileCheck, AlertCircle, Zap, TrendingUp
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface Document {
  id: string;
  name: string;
  type: string;
  classification: string;
  version: string;
  date: string;
  size: string;
  sections: number;
}

interface ComparisonDifference {
  type: "addition" | "deletion" | "modification";
  section: string;
  description: string;
  severity: "high" | "medium" | "low";
}

interface TerminologyIssue {
  term: string;
  occurrences: number;
  suggestedReplacement: string;
  documents: string[];
}

export default function CompareDocuments() {
  const [selectedDocs, setSelectedDocs] = useState<Document[]>([]);
  const [comparisonMode, setComparisonMode] = useState<"selection" | "comparison">("selection");
  const [searchQuery, setSearchQuery] = useState("");

  const availableDocuments: Document[] = [
    {
      id: "1",
      name: "Naval Communications RFP 2026",
      type: "RFP",
      classification: "RESTRICTED",
      version: "v3.2",
      date: "2026-03-15",
      size: "2.4 MB",
      sections: 12
    },
    {
      id: "2",
      name: "Naval Communications RFP 2021",
      type: "RFP",
      classification: "INTERNAL",
      version: "v2.1",
      date: "2021-08-10",
      size: "1.8 MB",
      sections: 10
    },
    {
      id: "3",
      name: "System Requirements Document — Tactical Relay",
      type: "SRD",
      classification: "CONFIDENTIAL",
      version: "v1.5",
      date: "2026-02-20",
      size: "3.1 MB",
      sections: 15
    },
    {
      id: "4",
      name: "Defence Procurement Policy 17-B",
      type: "Policy",
      classification: "INTERNAL",
      version: "v4.0",
      date: "2025-11-01",
      size: "890 KB",
      sections: 8
    },
    {
      id: "5",
      name: "Maritime Systems Procurement 2019",
      type: "RFP",
      classification: "RESTRICTED",
      version: "v1.0",
      date: "2019-06-15",
      size: "1.5 MB",
      sections: 11
    },
    {
      id: "6",
      name: "System Design Document — Communication Module",
      type: "SDD",
      classification: "CONFIDENTIAL",
      version: "v2.3",
      date: "2026-01-12",
      size: "4.2 MB",
      sections: 18
    },
  ];

  const differences: ComparisonDifference[] = [
    {
      type: "deletion",
      section: "Section 3.4 — Security Protocols",
      description: "Missing mandatory encryption standards clause from Document B",
      severity: "high"
    },
    {
      type: "addition",
      section: "Section 5.2 — Testing Requirements",
      description: "Document A includes additional compliance testing procedures",
      severity: "medium"
    },
    {
      type: "modification",
      section: "Section 2.1 — Technical Specifications",
      description: "Frequency range specifications differ: 2.4-5.8 GHz vs 2.4-6.0 GHz",
      severity: "high"
    },
    {
      type: "deletion",
      section: "Section 7.3 — Certification Requirements",
      description: "Document B missing ISO 27001 certification requirement",
      severity: "high"
    },
    {
      type: "modification",
      section: "Section 4.5 — Timeline",
      description: "Project duration differs: 18 months vs 24 months",
      severity: "medium"
    },
    {
      type: "addition",
      section: "Section 6.1 — Risk Management",
      description: "Document A includes additional risk mitigation strategies",
      severity: "low"
    },
  ];

  const terminologyIssues: TerminologyIssue[] = [
    {
      term: "communication unit",
      occurrences: 15,
      suggestedReplacement: "relay module",
      documents: ["Doc A", "Doc B"]
    },
    {
      term: "radio device",
      occurrences: 8,
      suggestedReplacement: "tactical radio system",
      documents: ["Doc A"]
    },
    {
      term: "testing phase",
      occurrences: 12,
      suggestedReplacement: "validation cycle",
      documents: ["Doc B"]
    },
  ];

  const toggleDocSelection = (doc: Document) => {
    if (selectedDocs.find(d => d.id === doc.id)) {
      setSelectedDocs(selectedDocs.filter(d => d.id !== doc.id));
    } else {
      if (selectedDocs.length < 3) {
        setSelectedDocs([...selectedDocs, doc]);
      }
    }
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "CONFIDENTIAL": return { bg: "bg-destructive/10", border: "border-destructive", text: "text-destructive" };
      case "RESTRICTED": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "INTERNAL": return { bg: "bg-accent/10", border: "border-accent", text: "text-accent" };
      default: return { bg: "bg-muted-foreground/10", border: "border-muted-foreground", text: "text-muted-foreground" };
    }
  };

  const getDifferenceIcon = (type: string) => {
    switch (type) {
      case "addition": return <Plus className="w-4 h-4 text-success" />;
      case "deletion": return <Minus className="w-4 h-4 text-destructive" />;
      case "modification": return <RefreshCw className="w-4 h-4 text-warning" />;
      default: return <AlertCircle className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return { bg: "bg-destructive/10", border: "border-destructive", text: "text-destructive" };
      case "medium": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "low": return { bg: "bg-accent/10", border: "border-accent", text: "text-accent" };
      default: return { bg: "bg-muted-foreground/10", border: "border-muted-foreground", text: "text-muted-foreground" };
    }
  };

  if (comparisonMode === "selection") {
    return (
      <div className="h-[calc(100vh-4rem)] bg-background p-6">
        <div className="max-w-7xl mx-auto h-full flex flex-col space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Document Comparison & Delta Analysis</h1>
              <p className="text-sm text-muted-foreground">
                Select 2-3 documents to perform comprehensive comparison, delta analysis, and compliance validation
              </p>
            </div>
            <Badge variant="outline" className="border-accent text-accent bg-accent/10">
              <GitCompare className="w-3 h-3 mr-1.5" />
              Compare Mode
            </Badge>
          </div>

          {/* Search & Filters */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search documents by name, type, or classification..."
                className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-48 bg-card border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="rfp">RFP</SelectItem>
                <SelectItem value="srd">SRD</SelectItem>
                <SelectItem value="sdd">SDD</SelectItem>
                <SelectItem value="policy">Policy</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="border-border text-foreground hover:bg-muted">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
            {/* Available Documents */}
            <Card className="bg-card border-border flex flex-col">
              <CardHeader className="border-b border-border">
                <CardTitle className="text-foreground text-base flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Available Documents
                  <Badge variant="outline" className="border-border text-muted-foreground text-xs ml-auto">
                    {availableDocuments.length} documents
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 p-0 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="p-4 space-y-2">
                    {availableDocuments.map((doc) => {
                      const isSelected = selectedDocs.find(d => d.id === doc.id);
                      const classColors = getClassificationColor(doc.classification);
                      
                      return (
                        <div
                          key={doc.id}
                          onClick={() => toggleDocSelection(doc)}
                          className={`p-4 rounded-lg border cursor-pointer transition-all ${
                            isSelected
                              ? "bg-primary/10 border-primary shadow-sm"
                              : "bg-muted border-border hover:border-primary"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-foreground mb-1.5 flex items-center gap-2">
                                {doc.name}
                                {isSelected && (
                                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                                )}
                              </div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                  {doc.type}
                                </Badge>
                                <Badge variant="outline" className={`${classColors.bg} ${classColors.border} ${classColors.text} text-[10px]`}>
                                  <Lock className="w-3 h-3 mr-1" />
                                  {doc.classification}
                                </Badge>
                                <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                  {doc.version}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3 text-[10px] text-muted-foreground">
                            <div>
                              <span className="block mb-0.5">Date</span>
                              <span className="text-foreground">{doc.date}</span>
                            </div>
                            <div>
                              <span className="block mb-0.5">Size</span>
                              <span className="text-foreground">{doc.size}</span>
                            </div>
                            <div>
                              <span className="block mb-0.5">Sections</span>
                              <span className="text-foreground">{doc.sections}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Selected Documents */}
            <Card className="bg-card border-border flex flex-col">
              <CardHeader className="border-b border-border">
                <CardTitle className="text-foreground text-base flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-success" />
                  Selected for Comparison
                  <Badge variant="outline" className="border-border text-muted-foreground text-xs ml-auto">
                    {selectedDocs.length} / 3 selected
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-6">
                {selectedDocs.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <div className="w-16 h-16 rounded-full bg-muted border-2 border-border border-dashed flex items-center justify-center mx-auto">
                        <GitCompare className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Select 2-3 documents from the left panel to begin comparison
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <ScrollArea className="flex-1 -mx-6 px-6">
                      <div className="space-y-3">
                        {selectedDocs.map((doc, idx) => {
                          const classColors = getClassificationColor(doc.classification);
                          
                          return (
                            <div
                              key={doc.id}
                              className="p-4 rounded-lg bg-muted border border-border"
                            >
                              <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                  <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-xs flex-shrink-0">
                                    Doc {String.fromCharCode(65 + idx)}
                                  </Badge>
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium text-foreground mb-1.5">
                                      {doc.name}
                                    </div>
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                        {doc.type}
                                      </Badge>
                                      <Badge variant="outline" className={`${classColors.bg} ${classColors.border} ${classColors.text} text-[10px]`}>
                                        {doc.classification}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => toggleDocSelection(doc)}
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>

                    {/* Actions */}
                    <div className="space-y-3 pt-4 border-t border-border mt-4">
                      <Button
                        disabled={selectedDocs.length < 2}
                        onClick={() => setComparisonMode("comparison")}
                        className="w-full bg-primary hover:bg-primary/90 text-foreground"
                      >
                        <GitCompare className="w-4 h-4 mr-2" />
                        Compare {selectedDocs.length} Documents
                      </Button>
                      {selectedDocs.length < 2 && (
                        <div className="text-xs text-muted-foreground text-center">
                          Select at least 2 documents to enable comparison
                        </div>
                      )}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Comparison View
  return (
    <div className="h-[calc(100vh-4rem)] bg-background p-6 flex gap-6">
      {/* Left: Comparison View */}
      <div className="flex-1 flex flex-col min-w-0 space-y-6">
        {/* Header Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setComparisonMode("selection")}
              className="border-border text-foreground hover:bg-muted"
            >
              <ArrowRight className="w-4 h-4 mr-2 rotate-180" />
              Back to Selection
            </Button>
            <div className="h-8 w-px bg-secondary" />
            <Badge variant="outline" className="border-accent text-accent bg-accent/10">
              <GitCompare className="w-3 h-3 mr-1.5" />
              {selectedDocs.length} Documents
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted">
              <Eye className="w-4 h-4 mr-2" />
              Sync Scroll
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Split Comparison View */}
        <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
          {selectedDocs.slice(0, 2).map((doc, idx) => (
            <Card key={doc.id} className="bg-card border-border flex flex-col overflow-hidden">
              <CardHeader className="border-b border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-xs">
                      Document {String.fromCharCode(65 + idx)}
                    </Badge>
                    <span className="text-sm font-medium text-foreground">{doc.name}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-0 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="p-6 space-y-6">
                    {/* Section 1 */}
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        1. Executive Summary
                      </div>
                      <div className="text-sm text-foreground leading-relaxed space-y-2">
                        <p>
                          This procurement aims to modernize the naval communications infrastructure through the acquisition of advanced tactical relay systems. The project encompasses system design, integration, testing, and deployment across multiple platforms.
                        </p>
                        {idx === 0 && (
                          <p className="bg-success/10 border-l-2 border-success pl-3 py-1">
                            <span className="text-success font-medium">+ Addition:</span> The system must comply with ISO 27001 security standards and support encrypted communications.
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Section 2 */}
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        2. Technical Specifications
                      </div>
                      <div className="text-sm text-foreground leading-relaxed space-y-2">
                        <p>
                          <span className={idx === 0 ? "bg-warning/10" : "bg-warning/10"}>
                            Frequency Range: {idx === 0 ? "2.4-6.0 GHz" : "2.4-5.8 GHz"}
                          </span>
                        </p>
                        <p>Power Output: Maximum 50W transmission power</p>
                        <p>Operating Range: 50km line-of-sight, 15km non-line-of-sight</p>
                        <p>Environmental: MIL-STD-810G compliant</p>
                      </div>
                    </div>

                    {/* Section 3 */}
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        3. Security Requirements
                      </div>
                      <div className="text-sm text-foreground leading-relaxed space-y-2">
                        <p>All systems must implement AES-256 encryption for data transmission.</p>
                        {idx === 1 && (
                          <p className="bg-destructive/10 border-l-2 border-destructive pl-3 py-1">
                            <span className="text-destructive font-medium">- Deletion:</span> Missing mandatory encryption standards clause
                          </p>
                        )}
                        <p>Secure boot mechanisms must be implemented.</p>
                        <p>Regular security audits required quarterly.</p>
                      </div>
                    </div>

                    {/* Section 4 */}
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        4. Project Timeline
                      </div>
                      <div className="text-sm text-foreground leading-relaxed space-y-2">
                        <p>
                          <span className={idx === 0 ? "bg-warning/10" : "bg-warning/10"}>
                            Total Duration: {idx === 0 ? "24 months" : "18 months"}
                          </span>
                        </p>
                        <p>Phase 1 - Design & Planning: 4 months</p>
                        <p>Phase 2 - Development & Testing: {idx === 0 ? "12" : "8"} months</p>
                        <p>Phase 3 - Deployment & Training: {idx === 0 ? "8" : "6"} months</p>
                      </div>
                    </div>

                    {/* Section 5 */}
                    <div className="space-y-3">
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                        5. Testing & Validation
                      </div>
                      <div className="text-sm text-foreground leading-relaxed space-y-2">
                        <p>Comprehensive testing protocols must be followed throughout development.</p>
                        {idx === 0 && (
                          <p className="bg-success/10 border-l-2 border-success pl-3 py-1">
                            <span className="text-success font-medium">+ Addition:</span> Additional compliance testing procedures including field trials and stress testing under combat conditions.
                          </p>
                        )}
                        <p>Unit testing, integration testing, and system testing required.</p>
                        <p>Independent validation and verification by third-party auditors.</p>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Right Panel: Analysis & Insights */}
      <aside className="w-96 flex flex-col space-y-6 flex-shrink-0">
        {/* Summary Stats */}
        <Card className="bg-card border-border">
          <CardHeader className="border-b border-border pb-3">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              Comparison Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <div className="text-2xl font-semibold text-success mb-1">2</div>
                <div className="text-[10px] text-muted-foreground uppercase">Additions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-destructive mb-1">2</div>
                <div className="text-[10px] text-muted-foreground uppercase">Deletions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-semibold text-warning mb-1">2</div>
                <div className="text-[10px] text-muted-foreground uppercase">Changes</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Analysis Tabs */}
        <Card className="bg-card border-border flex flex-col flex-1 min-h-0">
          <Tabs defaultValue="differences" className="flex flex-col h-full">
            <CardHeader className="border-b border-border p-0">
              <TabsList className="bg-transparent border-0 w-full justify-start h-auto p-0">
                <TabsTrigger 
                  value="differences" 
                  className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-foreground rounded-none border-b-2 border-transparent data-[state=active]:border-primary text-xs py-3"
                >
                  Differences
                </TabsTrigger>
                <TabsTrigger 
                  value="compliance" 
                  className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-foreground rounded-none border-b-2 border-transparent data-[state=active]:border-primary text-xs py-3"
                >
                  Compliance
                </TabsTrigger>
                <TabsTrigger 
                  value="terminology" 
                  className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-foreground rounded-none border-b-2 border-transparent data-[state=active]:border-primary text-xs py-3"
                >
                  Terminology
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <TabsContent value="differences" className="flex-1 m-0 p-0 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-3">
                  {differences.map((diff, idx) => {
                    const severityColors = getSeverityColor(diff.severity);
                    
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-lg bg-muted border border-border space-y-2"
                      >
                        <div className="flex items-start gap-2">
                          <div className="flex-shrink-0 mt-0.5">
                            {getDifferenceIcon(diff.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-foreground mb-1">
                              {diff.section}
                            </div>
                            <div className="text-xs text-muted-foreground leading-relaxed mb-2">
                              {diff.description}
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className={`${severityColors.bg} ${severityColors.border} ${severityColors.text} text-[10px]`}>
                                {diff.severity} severity
                              </Badge>
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px] capitalize">
                                {diff.type}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="compliance" className="flex-1 m-0 p-0 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  {/* Compliance Overview */}
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Policy Alignment Status
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span className="text-xs text-foreground">Security Standards</span>
                        </div>
                        <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                          Compliant
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-warning/10 border border-warning">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-warning" />
                          <span className="text-xs text-foreground">Testing Requirements</span>
                        </div>
                        <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                          Partial
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-destructive/10 border border-destructive">
                        <div className="flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-destructive" />
                          <span className="text-xs text-foreground">ISO 27001 Certification</span>
                        </div>
                        <Badge variant="outline" className="border-destructive text-destructive bg-destructive/10 text-[10px]">
                          Missing
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Critical Issues */}
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Critical Issues
                    </div>
                    <div className="space-y-2">
                      <div className="p-3 rounded-lg bg-muted border border-destructive">
                        <div className="flex items-start gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-foreground mb-1">
                              Missing Mandatory Encryption Standards
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Document B lacks required encryption protocols per Policy 17-B
                            </div>
                          </div>
                        </div>
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-foreground h-7 text-xs mt-2">
                          <Zap className="w-3 h-3 mr-1.5" />
                          Insert Missing Clause
                        </Button>
                      </div>

                      <div className="p-3 rounded-lg bg-muted border border-destructive">
                        <div className="flex items-start gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-foreground mb-1">
                              Missing Certification Requirements
                            </div>
                            <div className="text-xs text-muted-foreground">
                              ISO 27001 certification not specified in Document B
                            </div>
                          </div>
                        </div>
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-foreground h-7 text-xs mt-2">
                          <Zap className="w-3 h-3 mr-1.5" />
                          Add Requirement
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Compliance Score */}
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Overall Compliance Score
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Document A</span>
                        <span className="text-success font-medium">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                      <div className="flex items-center justify-between text-xs mt-3">
                        <span className="text-muted-foreground">Document B</span>
                        <span className="text-warning font-medium">68%</span>
                      </div>
                      <Progress value={68} className="h-2" />
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="terminology" className="flex-1 m-0 p-0 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-4">
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Terminology Inconsistencies
                  </div>
                  {terminologyIssues.map((issue, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-muted border border-border space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-foreground mb-1">
                            "{issue.term}"
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                              {issue.occurrences} occurrences
                            </Badge>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Found in: {issue.documents.join(", ")}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-border">
                        <ArrowRight className="w-4 h-4 text-accent" />
                        <div className="flex-1">
                          <div className="text-[10px] text-muted-foreground mb-1">Suggested Replacement</div>
                          <div className="text-xs text-success font-medium">"{issue.suggestedReplacement}"</div>
                        </div>
                      </div>
                      <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-foreground h-7 text-xs">
                        Apply Normalization
                      </Button>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-border">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-xs">
                      <Shield className="w-4 h-4 mr-2" />
                      Apply All Normalizations
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </Card>
      </aside>
    </div>
  );
}
