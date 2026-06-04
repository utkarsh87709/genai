import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  FileText, Shield, AlertCircle, CheckCircle, ArrowRight, 
  Eye, ExternalLink, TrendingUp, AlertTriangle, Info
} from "lucide-react";

export default function TraceabilityInspector() {
  const [selectedParagraph, setSelectedParagraph] = useState(0);

  const documentContent = [
    {
      id: 0,
      text: "This Request for Proposal (RFP) seeks qualified vendors to provide a comprehensive naval communications upgrade system that meets all current security protocols and operational requirements.",
      sources: [
        {
          name: "Legacy Naval Communications RFP 2021",
          page: 3,
          snippet: "qualified vendors to provide comprehensive communications system...",
          confidence: 98,
          classification: "INTERNAL"
        },
        {
          name: "Defence Procurement Circular 17-B",
          page: 12,
          snippet: "must meet all current security protocols and operational requirements",
          confidence: 95,
          classification: "INTERNAL"
        }
      ],
      confidence: "high",
      flags: []
    },
    {
      id: 1,
      text: "The proposed system must support encrypted voice, data, and video transmission across multiple naval units with minimum latency of 50ms and 99.9% uptime guarantee.",
      sources: [
        {
          name: "Communication Protocol Specifications v4.2",
          page: 24,
          snippet: "encrypted voice, data, and video transmission with latency requirements",
          confidence: 96,
          classification: "CONFIDENTIAL"
        },
        {
          name: "System Design Manual — Tactical Relay Unit",
          page: 15,
          snippet: "99.9% uptime guarantee for mission-critical systems",
          confidence: 94,
          classification: "RESTRICTED"
        }
      ],
      confidence: "high",
      flags: []
    },
    {
      id: 2,
      text: "All equipment must be certified for maritime environments and comply with relevant electromagnetic compatibility standards.",
      sources: [
        {
          name: "Certification Checklist — Signal Integrity",
          page: 8,
          snippet: "maritime environment certification requirements",
          confidence: 92,
          classification: "INTERNAL"
        }
      ],
      confidence: "medium",
      flags: [
        { type: "info", message: "Specific EMC standard number not cited" }
      ]
    }
  ];

  const selected = documentContent[selectedParagraph];

  const evidenceChain = [
    { step: "User Prompt", icon: FileText, status: "complete" },
    { step: "Source Retrieval", icon: Shield, status: "complete" },
    { step: "Policy Validation", icon: CheckCircle, status: "complete" },
    { step: "Content Generation", icon: TrendingUp, status: "complete" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Traceability Inspector</h1>
              <p className="text-muted-foreground">Deep evidence view for generated content verification</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                <ExternalLink className="w-4 h-4 mr-2" />
                Export Evidence Report
              </Button>
              <Badge variant="outline" className="border-accent text-accent bg-accent/10 px-4">
                100% Traceable
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left - Generated Document */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center justify-between">
                  <span>Generated Document Section</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    Section 1: Introduction
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-4">
                    {documentContent.map((para, idx) => (
                      <div
                        key={para.id}
                        onClick={() => setSelectedParagraph(idx)}
                        className={`p-4 rounded-lg border cursor-pointer transition-all ${
                          selectedParagraph === idx
                            ? "bg-primary/10 border-primary"
                            : "bg-muted border-border hover:border-primary"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-1">
                            {para.confidence === "high" ? (
                              <CheckCircle className="w-5 h-5 text-success" />
                            ) : para.confidence === "medium" ? (
                              <Info className="w-5 h-5 text-warning" />
                            ) : (
                              <AlertTriangle className="w-5 h-5 text-destructive" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-foreground leading-relaxed mb-2">{para.text}</p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <FileText className="w-3 h-3" />
                                {para.sources.length} sources
                              </span>
                              <Badge 
                                variant="outline" 
                                className={`text-[10px] ${
                                  para.confidence === "high"
                                    ? "border-success text-success bg-success/10"
                                    : "border-warning text-warning bg-warning/10"
                                }`}
                              >
                                {para.confidence} confidence
                              </Badge>
                              {para.flags.length > 0 && (
                                <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                                  {para.flags.length} flag{para.flags.length > 1 ? "s" : ""}
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Right - Traceability Inspector */}
          <div className="space-y-4">
            {/* Evidence Chain */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Evidence Chain</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {evidenceChain.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx}>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                          <div className="w-8 h-8 rounded-full bg-success/10 border border-success flex items-center justify-center">
                            <Icon className="w-4 h-4 text-success" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-foreground">{item.step}</div>
                          </div>
                          <CheckCircle className="w-4 h-4 text-success" />
                        </div>
                        {idx < evidenceChain.length - 1 && (
                          <div className="flex justify-center my-1">
                            <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Source References */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Source References</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">
                  {selected.sources.length} source{selected.sources.length > 1 ? "s" : ""} used for selected paragraph
                </p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="max-h-[300px]">
                  <div className="space-y-3">
                    {selected.sources.map((source, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-muted border border-border">
                        <div className="flex items-start gap-3 mb-2">
                          <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground mb-1">{source.name}</div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                Page {source.page}
                              </Badge>
                              <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                                {source.classification}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground italic bg-card p-2 rounded border border-border">
                              "{source.snippet}"
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <div className="text-xs text-muted-foreground">Confidence</div>
                            <div className="flex items-center gap-1">
                              <div className="w-16 h-1.5 bg-background rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-success"
                                  style={{ width: `${source.confidence}%` }}
                                ></div>
                              </div>
                              <span className="text-xs font-semibold text-success">{source.confidence}%</span>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost" className="text-primary hover:text-foreground h-7 px-2">
                            <Eye className="w-3 h-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Confidence Indicators */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Confidence Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Source Grounding</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    High
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Source Diversity</span>
                  <span className="text-sm text-foreground">{selected.sources.length} documents</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Coverage Completeness</span>
                  <span className="text-sm text-foreground">100%</span>
                </div>
              </CardContent>
            </Card>

            {/* Flags */}
            {selected.flags.length > 0 && (
              <Card className="bg-card border-warning">
                <CardHeader>
                  <CardTitle className="text-foreground text-base flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-warning" />
                    Flags & Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {selected.flags.map((flag, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning">
                      <Info className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-sm text-foreground">{flag.message}</div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
