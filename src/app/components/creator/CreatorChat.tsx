import { useState } from "react";
import {
  Send, Paperclip, Database, Eye, Shield, CheckCircle, ThumbsUp, ThumbsDown,
  Copy, Bookmark, Download, MoreHorizontal, ChevronDown, X, Search, Upload
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { Progress } from "../ui/progress";
import { Checkbox } from "../ui/checkbox";

type Message = {
  role: "user" | "assistant";
  content: string | {
    summary: string;
    sections?: string[];
    assumptions?: string[];
    complianceNotes?: string[];
  };
  citations?: number;
  confidence?: string;
  timestamp?: string;
};

export default function CreatorChat() {
  const [messages] = useState<Message[]>([
    {
      role: "user",
      content: "Generate an initial RFP draft for the naval communications upgrade using the selected legacy RFPs, technical manuals, and policy circulars.",
      timestamp: "10:23 AM"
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
      confidence: "High",
      timestamp: "10:24 AM"
    },
    {
      role: "user",
      content: "Can you expand the technical requirements section to include detailed specifications for frequency range, encryption standards, and environmental operating conditions?",
      timestamp: "10:26 AM"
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
      confidence: "High",
      timestamp: "10:27 AM"
    },
    {
      role: "user",
      content: "Add a risk management section that addresses potential technical challenges and mitigation strategies.",
      timestamp: "10:30 AM"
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
      confidence: "High",
      timestamp: "10:31 AM"
    }
  ]);

  const [isTyping] = useState(false);
  const [leftPanelVisible, setLeftPanelVisible] = useState(true);
  const [rightPanelVisible, setRightPanelVisible] = useState(true);
  const [inputText, setInputText] = useState("");
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [showAssumptions, setShowAssumptions] = useState<number | null>(null);
  const [showAttachMenu, setShowAttachMenu] = useState(false);

  const sources = [
    {
      category: "Technical Manuals",
      files: [
        { name: "System Design Manual — Tactical Relay Unit", classification: "RESTRICTED", selected: true },
        { name: "Communication Protocol Specifications v4.2", classification: "CONFIDENTIAL", selected: true },
        { name: "Hardware Integration Guide v3.1", classification: "RESTRICTED", selected: false },
        { name: "Software Architecture Document", classification: "CONFIDENTIAL", selected: false }
      ]
    },
    {
      category: "Legacy RFPs",
      files: [
        { name: "Legacy Naval Communications RFP 2021", classification: "INTERNAL", selected: true },
        { name: "Maritime Systems Procurement 2019", classification: "RESTRICTED", selected: true },
        { name: "Tactical Radio Systems RFP 2020", classification: "INTERNAL", selected: false },
        { name: "Defense Communications Upgrade 2022", classification: "RESTRICTED", selected: false }
      ]
    },
    {
      category: "Policy Circulars",
      files: [
        { name: "Defence Procurement Circular 17-B", classification: "INTERNAL", selected: true },
        { name: "Security Classification Guidelines 2026", classification: "RESTRICTED", selected: true },
        { name: "Compliance Standards 2025", classification: "INTERNAL", selected: false },
        { name: "Acquisition Policy Framework", classification: "INTERNAL", selected: false }
      ]
    },
    {
      category: "Training Materials",
      files: [
        { name: "System Operation Manual", classification: "INTERNAL", selected: true },
        { name: "Maintenance Procedures Guide", classification: "RESTRICTED", selected: true },
        { name: "Technical Training Curriculum", classification: "INTERNAL", selected: false }
      ]
    },
    {
      category: "Test Reports",
      files: [
        { name: "Field Testing Results Q1 2026", classification: "CONFIDENTIAL", selected: false },
        { name: "Performance Benchmark Analysis", classification: "RESTRICTED", selected: false },
        { name: "Stress Testing Documentation", classification: "CONFIDENTIAL", selected: false }
      ]
    }
  ];

  const evidenceSources = [
    {
      title: "Legacy Naval Communications RFP 2021",
      section: "Section 3: Technical Requirements",
      snippet: "The procurement shall follow a phased approach with clearly defined milestones for system integration, testing, and deployment...",
      classification: "INTERNAL",
      confidence: 95
    },
    {
      title: "Defence Procurement Circular 17-B",
      section: "Section 4.2.1: Security Requirements",
      snippet: "All RFPs must include explicit security classification markers and access control requirements as per Section 4.2.1...",
      classification: "INTERNAL",
      confidence: 92
    },
    {
      title: "System Design Manual — Tactical Relay Unit",
      section: "Chapter 5: Specifications",
      snippet: "Technical specifications must address frequency range, power output, encryption standards, and environmental operating conditions...",
      classification: "RESTRICTED",
      confidence: 89
    },
    {
      title: "Communication Protocol Specifications v4.2",
      section: "Section 2.3: Frequency Standards",
      snippet: "All tactical communication systems shall operate within the 2.4-6.0 GHz frequency band with adaptive frequency hopping...",
      classification: "CONFIDENTIAL",
      confidence: 94
    }
  ];

  const selectedCount = sources.reduce((acc, cat) =>
    acc + cat.files.filter(f => f.selected).length, 0
  );

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "RESTRICTED": return "border-destructive text-destructive bg-destructive/10";
      case "CONFIDENTIAL": return "border-warning text-warning bg-warning/10";
      case "INTERNAL": return "border-muted-foreground text-muted-foreground bg-muted";
      default: return "border-muted-foreground text-muted-foreground bg-muted";
    }
  };

  return (
    <div className="h-[calc(100vh-56px)] flex bg-background overflow-hidden">
      {/* LEFT CONTEXT PANEL */}
      {leftPanelVisible ? (
        <div className="w-[280px] bg-card border-r border-border flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Context Sources</h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setLeftPanelVisible(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search sources..."
                className="pl-9 h-8 text-xs"
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {sources.map((category, idx) => (
                <div key={idx} className="space-y-2">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {category.category}
                  </h4>
                  {category.files.map((file, fileIdx) => (
                    <div key={fileIdx} className="flex items-start gap-2 group">
                      <Checkbox
                        checked={file.selected}
                        className="mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-foreground truncate group-hover:text-primary cursor-pointer">
                          {file.name}
                        </p>
                        <Badge
                          variant="outline"
                          className={`${getClassificationColor(file.classification)} text-[10px] mt-1`}
                        >
                          {file.classification}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-border flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{selectedCount} sources selected</span>
            <Button variant="ghost" size="sm" className="h-7 text-xs">
              Clear all
            </Button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setLeftPanelVisible(true)}
          className="w-8 bg-card border-r border-border flex items-center justify-center hover:bg-muted transition-colors group"
        >
          <Database className="w-4 h-4 text-muted-foreground group-hover:text-foreground rotate-90" />
        </button>
      )}

      {/* CENTER CHAT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="h-14 border-b border-border px-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Workspace</span>
            <ChevronDown className="w-3 h-3 rotate-[-90deg]" />
            <span className="text-foreground font-medium">Naval Communications RFP</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Download className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Copy className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1">
          <div className="max-w-4xl mx-auto px-6 py-6 space-y-6">
            {messages.map((message, idx) => (
              <div key={idx}>
                {message.role === "user" ? (
                  <div className="flex justify-end">
                    <div className="max-w-[70%] space-y-1">
                      <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3">
                        <p className="text-sm">{message.content as string}</p>
                      </div>
                      <p className="text-xs text-muted-foreground text-right">{message.timestamp}</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* AI Indicator */}
                    <div className="flex items-center gap-2">
                      <Shield className="w-3 h-3 text-accent" />
                      <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                      <Badge variant="outline" className="bg-success/10 text-success border-success text-xs">
                        {message.confidence} Confidence
                      </Badge>
                    </div>

                    {/* Content */}
                    <div className="space-y-3">
                      {typeof message.content === "object" && (
                        <>
                          <p className="text-sm text-foreground leading-relaxed">
                            {message.content.summary}
                          </p>

                          {message.content.sections && (
                            <div className="bg-muted rounded-lg p-3 space-y-1">
                              {message.content.sections.map((section, sIdx) => (
                                <p key={sIdx} className="text-sm text-foreground">{section}</p>
                              ))}
                            </div>
                          )}

                          {message.content.assumptions && (
                            <div>
                              <button
                                onClick={() => setShowAssumptions(showAssumptions === idx ? null : idx)}
                                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
                              >
                                <ChevronDown className={`w-3 h-3 transition-transform ${showAssumptions === idx ? "rotate-180" : ""}`} />
                                Assumptions ({message.content.assumptions.length})
                              </button>
                              {showAssumptions === idx && (
                                <div className="mt-2 space-y-1 pl-5">
                                  {message.content.assumptions.map((assumption, aIdx) => (
                                    <p key={aIdx} className="text-xs text-muted-foreground">• {assumption}</p>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {message.content.complianceNotes && (
                            <div className="flex flex-wrap gap-2">
                              {message.content.complianceNotes.map((note, nIdx) => (
                                <Badge key={nIdx} variant="outline" className="bg-success/10 text-success border-success text-xs">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  {note}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* Action Row */}
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <ThumbsUp className="w-3 h-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <ThumbsDown className="w-3 h-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Copy className="w-3 h-3" />
                      </Button>
                      <button
                        onClick={() => setRightPanelVisible(true)}
                        className="text-xs hover:text-foreground transition-colors"
                      >
                        {message.citations} sources cited
                      </button>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <Bookmark className="w-3 h-3" />
                      </Button>
                      <span className="text-xs ml-auto">{message.timestamp}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-3 h-3 text-accent" />
                  <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                </div>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-75"></div>
                  <div className="w-2 h-2 rounded-full bg-muted-foreground animate-pulse delay-150"></div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Bottom Input Bar */}
        <div className="border-t border-border bg-card">
          <div className="max-w-4xl mx-auto px-6 py-3 space-y-2">
            {/* Attached File Pill */}
            {attachedFile && (
              <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2 w-fit">
                <Paperclip className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-foreground">{attachedFile}</span>
                <button
                  onClick={() => setAttachedFile(null)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Input Row */}
            <div className="flex items-end gap-3">
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setShowAttachMenu(!showAttachMenu)}
                >
                  <Paperclip className="w-4 h-4" />
                </Button>
                {showAttachMenu && (
                  <div className="absolute bottom-full left-0 mb-2 bg-card border border-border rounded-lg shadow-lg py-1 min-w-[200px] z-10">
                    <button
                      onClick={() => {
                        setAttachedFile("naval_rfp_draft.pdf");
                        setShowAttachMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-muted flex items-center gap-2"
                    >
                      <Upload className="w-3 h-3" />
                      Upload new file
                    </button>
                    <button
                      onClick={() => {
                        setLeftPanelVisible(true);
                        setShowAttachMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-muted flex items-center gap-2"
                    >
                      <Database className="w-3 h-3" />
                      Select from knowledge base
                    </button>
                  </div>
                )}
              </div>

              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask a follow-up question, request edits, or add a new query…"
                className="flex-1 min-h-[52px] max-h-[200px] resize-none bg-transparent border-0 focus-visible:ring-0 text-sm"
              />

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs text-muted-foreground">
                  {inputText.length} / 2000
                </span>
                <Button
                  disabled={!inputText.trim()}
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-8"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Helper Text */}
            <p className="text-xs text-muted-foreground">
              Shift+Enter for new line · Sources: {selectedCount} selected · Audit logging active
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SOURCES PANEL */}
      {rightPanelVisible ? (
        <div className="w-[300px] bg-card border-l border-border flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Evidence & Sources</h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setRightPanelVisible(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {/* Cited Sources */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                  Cited in This Response
                </h4>
                {evidenceSources.map((source, idx) => (
                  <Card key={idx} className="p-3 space-y-2">
                    <p className="text-xs font-medium text-foreground">{source.title}</p>
                    <p className="text-xs text-muted-foreground">{source.section}</p>
                    <p className="text-xs text-muted-foreground italic line-clamp-2">
                      "{source.snippet}"
                    </p>
                    <div className="space-y-2">
                      <Progress value={source.confidence} className="h-1" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{source.confidence}% confidence</span>
                        <Badge
                          variant="outline"
                          className={`${getClassificationColor(source.classification)} text-[10px]`}
                        >
                          {source.classification}
                        </Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Compliance Status */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                  Compliance Status
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span className="text-xs text-foreground">All sources internal</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span className="text-xs text-foreground">Classification respected</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span className="text-xs text-foreground">Audit log active</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      ) : (
        <button
          onClick={() => setRightPanelVisible(true)}
          className="w-8 bg-card border-l border-border flex items-center justify-center hover:bg-muted transition-colors group"
        >
          <Eye className="w-4 h-4 text-muted-foreground group-hover:text-foreground rotate-90" />
        </button>
      )}
    </div>
  );
}
