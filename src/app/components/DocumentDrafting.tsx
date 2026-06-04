import { useState } from "react";
import { useParams } from "react-router";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import {
  FileText, Save, Download, Lock, Eye, GitCompare,
  ChevronRight, CheckCircle, AlertCircle, ExternalLink,
  RotateCw, Plus, MessageSquare, Shield, FileCheck, Clock,
  ChevronLeft, Sparkles, AlertTriangle, PanelLeftClose, PanelLeftOpen
} from "lucide-react";

interface Section {
  id: string;
  title: string;
  status: "completed" | "in-progress" | "draft" | "needs-review" | "missing";
  progress: number;
  subsections?: { id: string; title: string }[];
}

interface Citation {
  text: string;
  source: string;
  page: string;
  classification: string;
}

interface Comment {
  author: string;
  time: string;
  text: string;
  status: "open" | "resolved" | "needs-revision";
}

export default function DocumentDrafting() {
  const { draftId } = useParams();
  const [selectedSection, setSelectedSection] = useState("executive-summary");
  const [rightPanelVisible, setRightPanelVisible] = useState(true);
  const [activeTab, setActiveTab] = useState("sources");
  const [leftPanelState, setLeftPanelState] = useState<"expanded" | "collapsed" | "hidden">("expanded");

  const sections: Section[] = [
    { 
      id: "executive-summary", 
      title: "Executive Summary", 
      status: "completed", 
      progress: 100 
    },
    { 
      id: "background", 
      title: "1. Project Background", 
      status: "completed", 
      progress: 100 
    },
    { 
      id: "objectives", 
      title: "2. Project Objectives", 
      status: "completed", 
      progress: 100 
    },
    { 
      id: "technical-requirements", 
      title: "3. Technical Requirements", 
      status: "in-progress", 
      progress: 75,
      subsections: [
        { id: "frequency", title: "3.1 Frequency and Power Specifications" },
        { id: "encryption", title: "3.2 Encryption and Security" },
        { id: "environmental", title: "3.3 Environmental Conditions" },
      ]
    },
    { 
      id: "scope", 
      title: "4. Scope of Work", 
      status: "in-progress", 
      progress: 60 
    },
    { 
      id: "compliance", 
      title: "5. Compliance Requirements", 
      status: "needs-review", 
      progress: 85 
    },
    { 
      id: "evaluation", 
      title: "6. Evaluation Criteria", 
      status: "draft", 
      progress: 40 
    },
    { 
      id: "submission", 
      title: "7. Submission Guidelines", 
      status: "missing", 
      progress: 0 
    },
  ];

  const citations: Citation[] = [
    {
      text: "The procurement shall follow a phased approach with clearly defined milestones for system integration, testing, and deployment...",
      source: "Legacy Naval Communications RFP 2021",
      page: "p. 15",
      classification: "INTERNAL"
    },
    {
      text: "All technical specifications must address frequency range, power output, encryption standards, and environmental operating conditions...",
      source: "System Design Manual — Tactical Relay Unit",
      page: "p. 42",
      classification: "RESTRICTED"
    },
    {
      text: "Radio units must operate across the full tactical frequency spectrum with programmable power output capabilities...",
      source: "Communication Protocol Specifications v4.2",
      page: "p. 23",
      classification: "CONFIDENTIAL"
    },
  ];

  const comments: Comment[] = [
    { 
      author: "M. Johnson", 
      time: "2 hours ago", 
      text: "Please verify the timeline aligns with current procurement policies. Section 3.2 needs additional detail on key management protocols.", 
      status: "open" 
    },
    { 
      author: "K. Chen", 
      time: "Yesterday", 
      text: "Technical specs look good. Frequency ranges are compliant with MIL-STD-461. Approved for this section.", 
      status: "resolved" 
    },
    { 
      author: "R. Patel", 
      time: "2 days ago", 
      text: "Encryption section requires policy review. Need to confirm NSA Suite B compliance.", 
      status: "needs-revision" 
    },
  ];

  const getStatusIcon = (status: Section["status"]) => {
    switch (status) {
      case "completed": return <CheckCircle className="w-4 h-4 text-success" />;
      case "in-progress": return <div className="w-4 h-4 rounded-full border-2 border-accent border-t-transparent animate-spin" />;
      case "needs-review": return <AlertTriangle className="w-4 h-4 text-warning" />;
      case "draft": return <FileText className="w-4 h-4 text-muted-foreground" />;
      case "missing": return <Plus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: Section["status"]) => {
    switch (status) {
      case "completed": return { bg: "bg-success/10", border: "border-success", text: "text-success" };
      case "in-progress": return { bg: "bg-accent/10", border: "border-accent", text: "text-accent" };
      case "needs-review": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "draft": return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
      case "missing": return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
    }
  };

  const getCommentStatusColor = (status: Comment["status"]) => {
    switch (status) {
      case "open": return { bg: "bg-accent/10", border: "border-accent", text: "text-accent" };
      case "resolved": return { bg: "bg-success/10", border: "border-success", text: "text-success" };
      case "needs-revision": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
    }
  };

  const overallProgress = Math.round(sections.reduce((acc, s) => acc + s.progress, 0) / sections.length);

  return (
    <div className="h-[calc(100vh-4rem)] bg-background p-6 flex gap-6 overflow-hidden">
      {/* LEFT PANEL - Document Outline - 3 STATES */}
      {leftPanelState === "expanded" && (
        <aside className="w-80 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border overflow-hidden transition-all duration-300">
          {/* Fixed Header */}
          <div className="flex-shrink-0 p-4 border-b border-border bg-card">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <h2 className="text-sm font-semibold text-foreground">Document Outline</h2>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLeftPanelState("collapsed")}
                    className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted"
                    title="Collapse outline"
                  >
                    <PanelLeftClose className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLeftPanelState("hidden")}
                    className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-muted"
                    title="Hide outline (Focus Mode)"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="text-foreground font-medium">{overallProgress}%</span>
                </div>
                <Progress value={overallProgress} className="h-2" />
                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>{sections.filter(s => s.status === "completed").length} / {sections.length} sections complete</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scrollable Outline */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-3 space-y-1">
                {sections.map((section) => (
                  <div key={section.id}>
                    <button
                      onClick={() => setSelectedSection(section.id)}
                      className={`w-full text-left p-3 rounded-md transition-all ${
                        selectedSection === section.id
                          ? "bg-primary/10 border border-primary"
                          : "hover:bg-muted border border-transparent"
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5 flex-shrink-0">
                          {getStatusIcon(section.status)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-foreground mb-1.5 leading-tight font-medium">
                            {section.title}
                          </div>
                          {section.progress > 0 && (
                            <div className="h-1 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary" 
                                style={{ width: `${section.progress}%` }}
                              ></div>
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                    {section.subsections && selectedSection === section.id && (
                      <div className="ml-6 mt-1 space-y-1">
                        {section.subsections.map((sub) => (
                          <button
                            key={sub.id}
                            className="w-full text-left px-3 py-1.5 rounded-md hover:bg-muted text-[10px] text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {sub.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Fixed Footer */}
          <div className="flex-shrink-0 p-3 border-t border-border bg-card">
            <Button size="sm" variant="outline" className="w-full border-border text-foreground hover:bg-muted h-9">
              <Plus className="w-4 h-4 mr-2" />
              Add Section
            </Button>
          </div>
        </aside>
      )}

      {leftPanelState === "collapsed" && (
        <aside className="w-16 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border overflow-hidden transition-all duration-300">
          {/* Collapsed Header */}
          <div className="flex-shrink-0 p-3 border-b border-border bg-card flex flex-col items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLeftPanelState("expanded")}
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
              title="Expand outline"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </Button>
            <div className="text-[10px] text-muted-foreground -rotate-0 writing-mode-vertical text-center">
              <FileText className="w-4 h-4 mx-auto" />
            </div>
          </div>

          {/* Section Indicators */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="py-3 px-2 space-y-2">
                {sections.map((section) => {
                  const colors = getStatusColor(section.status);
                  return (
                    <button
                      key={section.id}
                      onClick={() => {
                        setSelectedSection(section.id);
                        setLeftPanelState("expanded");
                      }}
                      className={`w-full p-2 rounded-md transition-all group relative ${
                        selectedSection === section.id
                          ? "bg-primary/20 border border-primary"
                          : "hover:bg-muted border border-transparent"
                      }`}
                      title={section.title}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${colors.bg} ${colors.border} border`}></div>
                        {section.progress > 0 && (
                          <div className="w-1 h-8 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`w-full ${colors.bg}`}
                              style={{ height: `${section.progress}%` }}
                            ></div>
                          </div>
                        )}
                      </div>
                      
                      {/* Tooltip on hover */}
                      <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-2 bg-muted border border-border rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                        <div className="text-xs text-foreground font-medium">{section.title}</div>
                        <div className="text-[10px] text-muted-foreground mt-0.5">{section.progress}% complete</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </ScrollArea>
          </div>

          {/* Collapsed Footer */}
          <div className="flex-shrink-0 p-2 border-t border-border bg-card">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLeftPanelState("hidden")}
              className="w-full h-8 text-muted-foreground hover:text-foreground hover:bg-muted"
              title="Hide outline (Focus Mode)"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </div>
        </aside>
      )}

      {leftPanelState === "hidden" && (
        <div className="fixed left-[280px] top-24 z-50">
          <Button
            onClick={() => setLeftPanelState("expanded")}
            className="bg-card border border-border hover:bg-muted text-foreground h-10 rounded-r-lg rounded-l-none shadow-lg"
            title="Show outline"
          >
            <PanelLeftOpen className="w-4 h-4 mr-2" />
            <span className="text-xs">Outline</span>
          </Button>
        </div>
      )}

      {/* CENTER PANEL - Document Editor (Primary Focus) */}
      <div className="flex-1 flex flex-col min-w-[700px] bg-card rounded-lg border border-border overflow-hidden">
        {/* Fixed Document Header & Toolbar */}
        <div className="flex-shrink-0 bg-card">
          {/* Document Info */}
          <div className="p-4 border-b border-border">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-semibold text-foreground mb-2">
                  System Requirements Document — Naval Communications Upgrade
                </h1>
                <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    Draft v0.9
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Last edited 10 minutes ago
                  </span>
                  <span>•</span>
                  <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                    <Shield className="w-3 h-3 mr-1" />
                    RESTRICTED
                  </Badge>
                </div>
              </div>
              <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs flex-shrink-0">
                <CheckCircle className="w-3 h-3 mr-1.5" />
                Auto-save Active
              </Badge>
            </div>

            {/* Action Toolbar */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8 text-xs">
                  <Save className="w-3.5 h-3.5 mr-1.5" />
                  Save Draft
                </Button>
                <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Export DOCX
                </Button>
                <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                  <Download className="w-3.5 h-3.5 mr-1.5" />
                  Export PDF
                </Button>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                  <Eye className="w-3.5 h-3.5 mr-1.5" />
                  Preview
                </Button>
                <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                  <GitCompare className="w-3.5 h-3.5 mr-1.5" />
                  Compare
                </Button>
                <Button size="sm" className="bg-success hover:bg-success/90 text-foreground h-8 text-xs">
                  <FileCheck className="w-3.5 h-3.5 mr-1.5" />
                  Submit for Review
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Document Content */}
        <div className="flex-1 overflow-hidden bg-background">
          <ScrollArea className="h-full">
            <div className="p-8">
              <div className="max-w-4xl mx-auto">
                {/* Document Title Page */}
                <div className="text-center space-y-4 pb-8 mb-8 border-b border-border">
                  <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                    <Shield className="w-3 h-3 mr-1" />
                    RESTRICTED
                  </Badge>
                  <h1 className="text-3xl font-semibold text-foreground">
                    System Requirements Document
                  </h1>
                  <h2 className="text-xl text-muted-foreground">
                    Naval Communications Upgrade Project
                  </h2>
                  <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground pt-4">
                    <div>
                      <div className="text-xs mb-1">Document Version</div>
                      <div className="text-foreground font-medium">0.9</div>
                    </div>
                    <div>
                      <div className="text-xs mb-1">Date</div>
                      <div className="text-foreground font-medium">March 30, 2026</div>
                    </div>
                    <div>
                      <div className="text-xs mb-1">Classification</div>
                      <div className="text-warning font-medium">RESTRICTED</div>
                    </div>
                  </div>
                </div>

                {/* Executive Summary Section */}
                <div className="space-y-6 mb-12">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-foreground">Executive Summary</h3>
                    <Badge variant="outline" className="border-success text-success bg-success/10 text-xs">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Complete
                    </Badge>
                  </div>

                  <div className="space-y-4 text-sm text-foreground leading-relaxed">
                    <p>
                      This System Requirements Document (SRD) defines the functional and technical requirements 
                      for the Naval Communications Upgrade Project. The project aims to modernize the existing 
                      tactical communications infrastructure with enhanced encryption, broader frequency coverage, 
                      and improved interoperability across joint operational environments.
                      <sup className="text-accent cursor-pointer hover:text-accent/80 ml-1 text-xs">[1]</sup>
                    </p>

                    <p>
                      The procurement shall follow a phased approach with clearly defined milestones for system 
                      integration, testing, and deployment. All components must meet stringent security 
                      classification requirements and undergo comprehensive certification processes before 
                      operational deployment.
                      <sup className="text-accent cursor-pointer hover:text-accent/80 ml-1 text-xs">[2]</sup>
                    </p>

                    <p>
                      Key deliverables include secure radio units, network management systems, cryptographic 
                      modules, and comprehensive training programs for operational personnel. The system must 
                      maintain backward compatibility with legacy platforms while providing migration pathways 
                      to next-generation capabilities. Environmental testing must validate operation under 
                      temperature extremes and maritime conditions per MIL-STD-810G specifications.
                    </p>

                    <p>
                      This document establishes baseline requirements for vendor proposals, defines acceptance 
                      criteria for deliverables, and outlines the evaluation framework for technical compliance. 
                      All requirements are aligned with current defence procurement policies and security 
                      classification guidelines.
                    </p>
                  </div>

                  {/* Section Actions */}
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <RotateCw className="w-3.5 h-3.5 mr-1.5" />
                      Rewrite Formal
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      Expand from Source
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <CheckCircle className="w-3.5 h-3.5 mr-1.5" />
                      Add Compliance Refs
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <GitCompare className="w-3.5 h-3.5 mr-1.5" />
                      Compare Version
                    </Button>
                  </div>
                </div>

                {/* Technical Requirements Section (In Progress) */}
                <div className="space-y-6 mb-12">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-foreground">3. Technical Requirements</h3>
                    <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
                      In Progress
                    </Badge>
                  </div>

                  <div className="space-y-6 text-sm text-foreground leading-relaxed">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3">3.1 Frequency and Power Specifications</h4>
                      <p>
                        All radio units must operate across the full tactical frequency spectrum (30 MHz - 2 GHz) 
                        with programmable power output ranging from 1W to 50W. Technical specifications must address 
                        frequency range, power output, encryption standards, and environmental operating conditions 
                        as defined in the System Design Manual. Units shall support adaptive frequency hopping with 
                        a minimum of 100 channels per band.
                        <sup className="text-accent cursor-pointer hover:text-accent/80 ml-1 text-xs">[3]</sup>
                      </p>
                      <p className="mt-3">
                        Power management systems must optimize battery life while maintaining signal strength across 
                        operational ranges. Minimum operational range: 50km line-of-sight, 15km non-line-of-sight in 
                        urban environments. All power specifications must comply with energy efficiency standards.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3">3.2 Encryption and Security</h4>
                      <div className="bg-accent/5 border-l-2 border-accent pl-4 py-3 mb-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-accent" />
                          <span className="text-xs font-medium text-accent">AI-Generated Draft</span>
                        </div>
                        <p className="text-foreground">
                          Encryption modules shall implement AES-256 in GCM mode with hardware-based key management. 
                          All cryptographic operations must be FIPS 140-3 Level 3 certified. Key exchange protocols 
                          shall support both pre-shared key (PSK) and public key infrastructure (PKI) methodologies.
                        </p>
                      </div>
                      <p>
                        Security requirements must address physical tamper resistance, secure boot mechanisms, and 
                        cryptographic boundary protections. All units must support remote key zeroization and include 
                        secure audit logging of all cryptographic events. Regular security audits required quarterly 
                        per Section 4.2.1 of Defence Procurement Circular 17-B.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3">3.3 Environmental Operating Conditions</h4>
                      <p>
                        Units must operate reliably across extreme environmental conditions: temperature range 
                        -40°C to +70°C, humidity 0-95% non-condensing, salt spray resistance per MIL-STD-810G. 
                        Shock and vibration resistance must meet naval vessel specifications for mounting in 
                        tactical compartments.
                      </p>
                    </div>
                  </div>

                  {/* Section Actions */}
                  <div className="flex gap-2 pt-4 border-t border-border">
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <RotateCw className="w-3.5 h-3.5 mr-1.5" />
                      Regenerate Section
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <Plus className="w-3.5 h-3.5 mr-1.5" />
                      Add Subsection
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <Shield className="w-3.5 h-3.5 mr-1.5" />
                      Validate Compliance
                    </Button>
                  </div>
                </div>

                {/* Compliance Requirements Section (Needs Review) */}
                <div className="space-y-6 mb-12">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-foreground">5. Compliance Requirements</h3>
                    <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-xs">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      Needs Review
                    </Badge>
                  </div>

                  <div className="bg-warning/5 border border-warning rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-warning mb-1">Policy Review Required</div>
                        <div className="text-xs text-foreground">
                          Section 3.2 encryption requirements need verification against updated NSA Suite B 
                          compliance standards. M. Johnson has requested clarification on key management protocols.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm text-foreground leading-relaxed">
                    <p>
                      All deliverables must comply with applicable defence standards including MIL-STD-461 
                      (electromagnetic compatibility), MIL-STD-810G (environmental testing), and FIPS 140-3 
                      (cryptographic modules). Vendors must provide certification documentation for all 
                      mandatory compliance requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* RIGHT PANEL - Review & Inspector */}
      {rightPanelVisible ? (
        <aside className="w-96 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border overflow-hidden">
          {/* Fixed Header with Tabs */}
          <div className="flex-shrink-0 bg-card">
            <div className="p-4 flex items-center justify-between border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">Review Inspector</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setRightPanelVisible(false)}
                className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <PanelLeftClose className="w-4 h-4" />
              </Button>
            </div>

            {/* Tab Navigation */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setActiveTab("sources")}
                className={`flex-1 py-2.5 text-xs font-medium transition-colors border-b-2 ${
                  activeTab === "sources"
                    ? "border-primary text-foreground bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Sources
              </button>
              <button
                onClick={() => setActiveTab("compliance")}
                className={`flex-1 py-2.5 text-xs font-medium transition-colors border-b-2 ${
                  activeTab === "compliance"
                    ? "border-primary text-foreground bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Compliance
              </button>
              <button
                onClick={() => setActiveTab("comments")}
                className={`flex-1 py-2.5 text-xs font-medium transition-colors border-b-2 ${
                  activeTab === "comments"
                    ? "border-primary text-foreground bg-primary/5"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Comments ({comments.length})
              </button>
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              {/* Sources Tab */}
              {activeTab === "sources" && (
                <div className="p-4 space-y-3">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    Referenced Sources
                  </div>
                  {citations.map((citation, idx) => (
                    <div key={idx} className="bg-muted border border-border rounded-md p-3 space-y-2 hover:border-primary transition-colors cursor-pointer">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-foreground mb-1.5 leading-snug">
                            {citation.source}
                          </div>
                          <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                            {citation.classification}
                          </Badge>
                        </div>
                        <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px] flex-shrink-0">
                          [{idx + 1}]
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground leading-relaxed italic">
                        "{citation.text}"
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-border">
                        <span className="text-[10px] text-muted-foreground">{citation.page}</span>
                        <Button size="sm" variant="ghost" className="h-6 text-[10px] text-primary hover:text-primary/80 hover:bg-primary/10">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Open Source
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Compliance Tab */}
              {activeTab === "compliance" && (
                <div className="p-4 space-y-4">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    Section Completeness
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 rounded-md bg-success/10 border border-success">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span className="text-xs text-foreground">Terminology Normalized</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-md bg-success/10 border border-success">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span className="text-xs text-foreground">Mandatory Clauses Present</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-md bg-warning/10 border border-warning">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-warning" />
                        <span className="text-xs text-foreground">Section 3.2 Policy Review</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-md bg-success/10 border border-success">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-success" />
                        <span className="text-xs text-foreground">Citation Coverage Complete</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                      Content Quality Score
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Overall Quality</span>
                        <span className="text-success font-medium">87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>
                  </div>
                </div>
              )}

              {/* Comments Tab */}
              {activeTab === "comments" && (
                <div className="p-4 space-y-3">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                    Review Comments ({comments.length})
                  </div>
                  {comments.map((comment, idx) => {
                    const statusColors = getCommentStatusColor(comment.status);
                    return (
                      <div key={idx} className="bg-muted border border-border rounded-md p-3 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-foreground mb-0.5">{comment.author}</div>
                            <div className="text-[10px] text-muted-foreground">{comment.time}</div>
                          </div>
                          <Badge variant="outline" className={`${statusColors.bg} ${statusColors.border} ${statusColors.text} text-[10px] flex-shrink-0 capitalize`}>
                            {comment.status.replace("-", " ")}
                          </Badge>
                        </div>
                        <div className="text-xs text-foreground leading-relaxed">
                          {comment.text}
                        </div>
                        {comment.status === "open" && (
                          <div className="flex gap-2 pt-2 border-t border-border">
                            <Button size="sm" variant="outline" className="flex-1 border-border text-foreground hover:bg-muted h-7 text-xs">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Resolve
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1 border-border text-foreground hover:bg-muted h-7 text-xs">
                              <MessageSquare className="w-3 h-3 mr-1" />
                              Reply
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </div>
        </aside>
      ) : (
        <div className="w-12 bg-card border border-border rounded-lg flex flex-col items-center py-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setRightPanelVisible(true)}
            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </Button>
          <div className="mt-6 -rotate-90 whitespace-nowrap text-[10px] text-muted-foreground uppercase tracking-wide">
            Inspector
          </div>
        </div>
      )}
    </div>
  );
}