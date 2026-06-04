import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import {
  FileText, Folder, Plus, Filter, Send, Paperclip,
  Shield, CheckCircle, ChevronRight, ChevronLeft,
  User, PanelLeftClose, PanelLeftOpen, MessageSquarePlus
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";

export default function AIWorkspace() {
  const { workspaceId } = useParams();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState("");
  const [activeMode, setActiveMode] = useState("generate");
  const [leftPanelVisible, setLeftPanelVisible] = useState(true);
  const [rightPanelVisible, setRightPanelVisible] = useState(true);

  const sources = [
    {
      category: "Technical Manuals",
      files: [
        { name: "System Design Manual — Tactical Relay Unit", type: "PDF", classification: "RESTRICTED", citations: 12, status: "indexed" },
        { name: "Communication Protocol Specifications v4.2", type: "PDF", classification: "CONFIDENTIAL", citations: 8, status: "indexed" },
        { name: "Hardware Integration Guide v3.1", type: "PDF", classification: "RESTRICTED", citations: 5, status: "indexed" },
        { name: "Software Architecture Document", type: "PDF", classification: "CONFIDENTIAL", citations: 9, status: "indexed" },
      ]
    },
    {
      category: "Legacy RFPs",
      files: [
        { name: "Legacy Naval Communications RFP 2021", type: "DOCX", classification: "INTERNAL", citations: 24, status: "indexed" },
        { name: "Maritime Systems Procurement 2019", type: "PDF", classification: "RESTRICTED", citations: 15, status: "indexed" },
        { name: "Tactical Radio Systems RFP 2020", type: "DOCX", classification: "INTERNAL", citations: 18, status: "indexed" },
        { name: "Defense Communications Upgrade 2022", type: "PDF", classification: "RESTRICTED", citations: 12, status: "indexed" },
      ]
    },
    {
      category: "Policy Circulars",
      files: [
        { name: "Defence Procurement Circular 17-B", type: "PDF", classification: "INTERNAL", citations: 18, status: "indexed" },
        { name: "Security Classification Guidelines 2026", type: "PDF", classification: "RESTRICTED", citations: 6, status: "indexed" },
        { name: "Compliance Standards 2025", type: "PDF", classification: "INTERNAL", citations: 11, status: "indexed" },
        { name: "Acquisition Policy Framework", type: "PDF", classification: "INTERNAL", citations: 8, status: "indexed" },
      ]
    },
    {
      category: "Training Materials",
      files: [
        { name: "System Operation Manual", type: "PDF", classification: "INTERNAL", citations: 7, status: "indexed" },
        { name: "Maintenance Procedures Guide", type: "PDF", classification: "RESTRICTED", citations: 4, status: "indexed" },
        { name: "Technical Training Curriculum", type: "PDF", classification: "INTERNAL", citations: 6, status: "indexed" },
      ]
    },
    {
      category: "Test Reports",
      files: [
        { name: "Field Testing Results Q1 2026", type: "PDF", classification: "CONFIDENTIAL", citations: 3, status: "indexed" },
        { name: "Performance Benchmark Analysis", type: "PDF", classification: "RESTRICTED", citations: 5, status: "indexed" },
        { name: "Stress Testing Documentation", type: "PDF", classification: "CONFIDENTIAL", citations: 4, status: "indexed" },
      ]
    },
  ];

  const conversationHistory = [
    {
      role: "user",
      content: "Generate an initial RFP draft for the naval communications upgrade using the selected legacy RFPs, technical manuals, and policy circulars."
    },
    {
      role: "assistant",
      content: {
        summary: "I've generated a comprehensive RFP draft for the naval communications upgrade based on your internal sources. The draft follows the standard procurement format and incorporates key requirements from legacy RFPs and current policy guidelines.",
        sections: [
          "1. Executive Summary",
          "2. Project Background and Objectives",
          "3. Technical Requirements",
          "4. Scope of Work",
          "5. Compliance and Security Requirements",
          "6. Evaluation Criteria",
          "7. Submission Guidelines"
        ],
        assumptions: [
          "Based on Defence Procurement Circular 17-B guidelines",
          "Using classification level: RESTRICTED",
          "Timeline aligned with 2021 procurement standards"
        ],
        complianceNotes: [
          "All mandatory security clauses included",
          "Terminology normalized per current policy",
          "Source validation: 100% internal documents"
        ]
      },
      citations: 8,
      confidence: "High"
    },
    {
      role: "user",
      content: "Can you expand the technical requirements section to include detailed specifications for frequency range, encryption standards, and environmental operating conditions?"
    },
    {
      role: "assistant",
      content: {
        summary: "I've expanded the technical requirements section with detailed specifications. The information is sourced from the System Design Manual and Communication Protocol Specifications, ensuring alignment with current defence standards.",
        sections: [
          "3.1. Frequency Range Specifications",
          "3.2. Encryption and Security Standards",
          "3.3. Environmental Operating Conditions",
          "3.4. Power Requirements",
          "3.5. Physical Specifications",
          "3.6. Interface Requirements"
        ],
        assumptions: [
          "Frequency range based on MIL-STD-461 compliance",
          "Encryption must meet NSA Suite B requirements",
          "Environmental specs per MIL-STD-810G"
        ],
        complianceNotes: [
          "All specifications validated against current standards",
          "Cross-referenced with legacy successful RFPs",
          "Compliance with maritime operational requirements"
        ]
      },
      citations: 12,
      confidence: "High"
    },
    {
      role: "user",
      content: "Add a risk management section that addresses potential technical challenges and mitigation strategies."
    },
    {
      role: "assistant",
      content: {
        summary: "I've added a comprehensive risk management section addressing technical, operational, and security risks. The mitigation strategies are based on lessons learned from previous procurement projects documented in our legacy RFPs.",
        sections: [
          "8.1. Technical Risk Assessment",
          "8.2. Integration Challenges",
          "8.3. Security Vulnerabilities",
          "8.4. Timeline Risks",
          "8.5. Mitigation Strategies",
          "8.6. Contingency Planning"
        ],
        assumptions: [
          "Risk assessment follows Defence Risk Management Framework",
          "Mitigation strategies align with project timeline",
          "Contingency plans include alternative vendors"
        ],
        complianceNotes: [
          "Risk framework validated by procurement policy",
          "All risks categorized by severity and likelihood",
          "Mitigation budgets aligned with project scope"
        ]
      },
      citations: 6,
      confidence: "High"
    }
  ];

  const evidenceSources = [
    {
      title: "Legacy Naval Communications RFP 2021",
      snippet: "The procurement shall follow a phased approach with clearly defined milestones for system integration, testing, and deployment...",
      page: "p. 15",
      classification: "INTERNAL",
      confidence: 95
    },
    {
      title: "Defence Procurement Circular 17-B",
      snippet: "All RFPs must include explicit security classification markers and access control requirements as per Section 4.2.1...",
      page: "p. 8",
      classification: "INTERNAL",
      confidence: 92
    },
    {
      title: "System Design Manual — Tactical Relay Unit",
      snippet: "Technical specifications must address frequency range, power output, encryption standards, and environmental operating conditions...",
      page: "p. 42",
      classification: "RESTRICTED",
      confidence: 89
    },
    {
      title: "Communication Protocol Specifications v4.2",
      snippet: "All tactical communication systems shall operate within the 2.4-6.0 GHz frequency band with adaptive frequency hopping...",
      page: "p. 23",
      classification: "CONFIDENTIAL",
      confidence: 94
    },
    {
      title: "Maritime Systems Procurement 2019",
      snippet: "Environmental testing must validate operation under temperature extremes (-40°C to +70°C) and salt spray conditions...",
      page: "p. 31",
      classification: "RESTRICTED",
      confidence: 88
    },
    {
      title: "Security Classification Guidelines 2026",
      snippet: "All classified documents must be handled according to protocol 14.2 with mandatory access logging and audit trails...",
      page: "p. 12",
      classification: "RESTRICTED",
      confidence: 91
    },
    {
      title: "Field Testing Results Q1 2026",
      snippet: "System performance exceeded baseline requirements with 99.7% uptime during 30-day field trials in adverse conditions...",
      page: "p. 8",
      classification: "CONFIDENTIAL",
      confidence: 96
    },
    {
      title: "Compliance Standards 2025",
      snippet: "Risk mitigation strategies must be documented for all high-severity technical and operational risks identified during planning...",
      page: "p. 18",
      classification: "INTERNAL",
      confidence: 87
    },
    {
      title: "Hardware Integration Guide v3.1",
      snippet: "All hardware components must interface via standardized protocols defined in NATO STANAG 4586 for tactical data links...",
      page: "p. 56",
      classification: "RESTRICTED",
      confidence: 90
    },
    {
      title: "Software Architecture Document",
      snippet: "Modular software architecture enables incremental upgrades and maintains backward compatibility with legacy systems...",
      page: "p. 34",
      classification: "CONFIDENTIAL",
      confidence: 93
    },
    {
      title: "Acquisition Policy Framework",
      snippet: "All procurement activities must adhere to competitive bidding requirements unless sole-source justification is documented...",
      page: "p. 22",
      classification: "INTERNAL",
      confidence: 86
    },
    {
      title: "Performance Benchmark Analysis",
      snippet: "Benchmark testing demonstrates 40% improvement in throughput compared to legacy systems under comparable load conditions...",
      page: "p. 14",
      classification: "RESTRICTED",
      confidence: 92
    },
  ];

  return (
    <div className="h-[calc(100vh-4rem)] bg-background p-6 flex gap-6 overflow-hidden">
      {/* LEFT PANEL - Source Library - COLLAPSIBLE */}
      {leftPanelVisible ? (
        <aside className="w-80 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border overflow-hidden">
          {/* Fixed Header */}
          <div className="flex-shrink-0 p-4 border-b border-border bg-card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-foreground">Source Library</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLeftPanelVisible(false)}
                className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <PanelLeftClose className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-2">
              <div>
                <div className="text-xs text-foreground mb-1.5">Naval Communications RFP</div>
                <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                  RESTRICTED
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Workspace for generating procurement documentation
              </p>
            </div>
          </div>

          {/* Fixed Actions */}
          <div className="flex-shrink-0 p-4 border-b border-border space-y-2 bg-card">
            <Button size="sm" className="w-full justify-start bg-primary hover:bg-primary/90 text-foreground h-9">
              <Plus className="w-4 h-4 mr-2" />
              Add Sources
            </Button>
            <Button size="sm" variant="outline" className="w-full justify-start border-border text-foreground hover:bg-muted h-9">
              <Filter className="w-4 h-4 mr-2" />
              Filter Sources
            </Button>
          </div>

          {/* Scrollable Source List */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-4">
                {sources.map((category, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Folder className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{category.category}</span>
                      <span className="text-xs text-muted-foreground">({category.files.length})</span>
                    </div>
                    <div className="space-y-2">
                      {category.files.map((file, fileIdx) => (
                        <div
                          key={fileIdx}
                          className="p-3 rounded-md bg-muted border border-border hover:border-primary cursor-pointer transition-colors"
                        >
                          <div className="flex items-start gap-2">
                            <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-medium text-foreground leading-snug mb-2">
                                {file.name}
                              </div>
                              <div className="flex items-center gap-1.5 flex-wrap mb-2">
                                <Badge variant="outline" className="border-border text-muted-foreground text-[10px] px-1.5 py-0">
                                  {file.type}
                                </Badge>
                                <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px] px-1.5 py-0">
                                  {file.classification}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] text-muted-foreground">{file.citations} citations</span>
                                <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px] px-1.5 py-0">
                                  {file.status}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Fixed Footer */}
          <div className="flex-shrink-0 p-4 border-t border-border bg-card">
            <div className="text-xs text-muted-foreground text-center">
              <span className="font-medium text-foreground">35 sources</span> available
            </div>
          </div>
        </aside>
      ) : (
        <div className="w-12 bg-card border border-border rounded-lg flex flex-col items-center py-4 flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLeftPanelVisible(true)}
            className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <PanelLeftOpen className="w-4 h-4" />
          </Button>
          <div className="mt-6 -rotate-90 whitespace-nowrap text-[10px] text-muted-foreground uppercase tracking-wide">
            Sources
          </div>
        </div>
      )}

      {/* CENTER PANEL - Main Chat Workspace */}
      <div className="flex-1 flex flex-col min-w-[600px] bg-card rounded-lg border border-border overflow-hidden">
        {/* Fixed Top Controls Bar */}
        <div className="flex-shrink-0 p-4 border-b border-border bg-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-foreground font-medium">Naval Communications RFP</span>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
                <CheckCircle className="w-3 h-3 mr-1.5" />
                Grounded to internal documents
              </Badge>
              <Button 
                onClick={() => navigate('/sla-breach-notice')}
                size="sm" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground h-8 text-xs font-medium"
              >
                <MessageSquarePlus className="w-4 h-4 mr-1.5" />
                New Chat
              </Button>
            </div>
          </div>

          <Tabs value={activeMode} onValueChange={setActiveMode}>
            <TabsList className="bg-muted border-border w-full justify-start">
              <TabsTrigger value="ask" className="data-[state=active]:bg-primary data-[state=active]:text-foreground text-xs">
                Ask
              </TabsTrigger>
              <TabsTrigger value="summarize" className="data-[state=active]:bg-primary data-[state=active]:text-foreground text-xs">
                Summarize
              </TabsTrigger>
              <TabsTrigger value="compare" className="data-[state=active]:bg-primary data-[state=active]:text-foreground text-xs">
                Compare
              </TabsTrigger>
              <TabsTrigger value="generate" className="data-[state=active]:bg-primary data-[state=active]:text-foreground text-xs">
                Generate
              </TabsTrigger>
              <TabsTrigger value="extract" className="data-[state=active]:bg-primary data-[state=active]:text-foreground text-xs">
                Extract
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Scrollable Conversation Area */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-6">
              <div className="max-w-3xl mx-auto space-y-6">
                {conversationHistory.map((message, idx) => (
                  <div key={idx}>
                    {message.role === "user" ? (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-medium text-foreground mb-2">You</div>
                          <div className="text-sm text-foreground bg-card border border-border rounded-md p-4 leading-relaxed">
                            {message.content}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-md bg-gradient-to-br from-accent to-[#10b981] flex items-center justify-center flex-shrink-0">
                          <Shield className="w-4 h-4 text-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-medium text-foreground">GenAI Assistant</span>
                            <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              {message.confidence} Confidence
                            </Badge>
                            <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px]">
                              {message.citations} Citations
                            </Badge>
                          </div>
                          <div className="bg-card border border-border rounded-md p-4 space-y-4">
                            <div className="text-sm text-foreground leading-relaxed">
                              {message.content.summary}
                            </div>

                            <div className="space-y-3">
                              <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Recommended Sections</div>
                              <div className="grid grid-cols-2 gap-2">
                                {message.content.sections.map((section, sIdx) => (
                                  <div key={sIdx} className="text-xs text-foreground bg-muted border border-border rounded-md px-3 py-2">
                                    {section}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Key Assumptions</div>
                              <div className="space-y-2">
                                {message.content.assumptions.map((assumption, aIdx) => (
                                  <div key={aIdx} className="flex items-start gap-2 text-xs text-foreground">
                                    <div className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0"></div>
                                    <span className="leading-relaxed">{assumption}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Compliance Status</div>
                              <div className="space-y-2">
                                {message.content.complianceNotes.map((note, nIdx) => (
                                  <div key={nIdx} className="flex items-start gap-2 text-xs text-success">
                                    <CheckCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                                    <span className="leading-relaxed">{note}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="flex gap-2 pt-3 border-t border-border">
                              <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8 text-xs">
                                Insert into Draft
                              </Button>
                              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                                Expand Sources
                              </Button>
                              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                                Flag for Review
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* Fixed Prompt Composer at Bottom */}
        <div className="flex-shrink-0 border-t border-border bg-card">
          <div className="p-4">
            <div className="max-w-3xl mx-auto space-y-3">
              {/* Settings Row */}
              <div className="flex items-center gap-3 text-xs flex-wrap">
                <Select defaultValue="rfp">
                  <SelectTrigger className="w-40 h-8 bg-muted border-border text-foreground text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rfp">RFP Template</SelectItem>
                    <SelectItem value="srd">SRD Template</SelectItem>
                    <SelectItem value="sdd">SDD Template</SelectItem>
                    <SelectItem value="icd">ICD Template</SelectItem>
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-1.5">
                  <Switch id="strict" defaultChecked />
                  <Label htmlFor="strict" className="text-xs text-muted-foreground">Strict Citation</Label>
                </div>

                <div className="flex items-center gap-1.5">
                  <Switch id="compliance" defaultChecked />
                  <Label htmlFor="compliance" className="text-xs text-muted-foreground">Compliance-Aware</Label>
                </div>

                <div className="flex items-center gap-1.5">
                  <Switch id="approved" defaultChecked />
                  <Label htmlFor="approved" className="text-xs text-muted-foreground">Approved Sources</Label>
                </div>
              </div>

              {/* Prompt Input */}
              <div className="relative">
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe what you'd like to generate or ask about your internal documents..."
                  className="min-h-[100px] bg-muted border-border text-foreground placeholder:text-muted-foreground pr-24 resize-none text-sm"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-card">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground h-8 text-xs font-medium">
                    <Send className="w-4 h-4 mr-1.5" />
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Evidence & Compliance - MINIMIZABLE */}
      {rightPanelVisible ? (
        <aside className="w-80 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border overflow-hidden">
          {/* Fixed Header */}
          <div className="flex-shrink-0 p-4 border-b border-border bg-card flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Shield className="w-4 h-4 text-success" />
              Evidence & Compliance
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setRightPanelVisible(false)}
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Scrollable Evidence Content */}
          <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
              <div className="p-4 space-y-6">
                {/* Sources Cited */}
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Sources Cited in Response</div>
                  <div className="space-y-3">
                    {evidenceSources.map((source, idx) => (
                      <div key={idx} className="bg-muted border border-border hover:border-primary transition-colors cursor-pointer rounded-md p-3 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-foreground leading-snug mb-1.5">
                              {source.title}
                            </div>
                            <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                              {source.classification}
                            </Badge>
                          </div>
                          <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px] flex-shrink-0">
                            {source.confidence}%
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground leading-relaxed italic">
                          "{source.snippet}"
                        </div>
                        <div className="text-[10px] text-muted-foreground">{source.page}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Compliance Checks */}
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Compliance Checks</div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">All sources classified correctly</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">Citations properly formatted</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">No external data referenced</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">Security protocols validated</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">Risk management documented</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-foreground leading-relaxed">Technical specifications verified</span>
                    </div>
                  </div>
                </div>

                {/* Source Distribution */}
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Source Distribution</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Technical Manuals</span>
                      <span className="text-foreground font-medium">4 sources</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Legacy RFPs</span>
                      <span className="text-foreground font-medium">3 sources</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Policy Circulars</span>
                      <span className="text-foreground font-medium">2 sources</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Test Reports</span>
                      <span className="text-foreground font-medium">1 source</span>
                    </div>
                  </div>
                </div>

                {/* Additional Analysis */}
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Quality Metrics</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Average Confidence</span>
                      <span className="text-success font-medium">91.5%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Total Citations</span>
                      <span className="text-foreground font-medium">26</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Classification Level</span>
                      <span className="text-warning font-medium">RESTRICTED</span>
                    </div>
                  </div>
                </div>
              </div>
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
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <div className="mt-6 -rotate-90 whitespace-nowrap text-[10px] text-muted-foreground uppercase tracking-wide">
            Evidence
          </div>
        </div>
      )}
    </div>
  );
}