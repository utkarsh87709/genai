import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { 
  FileText, CheckCircle, Edit3, GitMerge, Link as LinkIcon,
  ChevronRight, Search, TrendingUp, AlertCircle, Eye
} from "lucide-react";

interface Requirement {
  id: string;
  reqId: string;
  description: string;
  source: string;
  sourcePage: number;
  confidence: number;
  status: "pending" | "approved" | "edited";
  linkedComponents: string[];
  category: string;
}

export default function RequirementExtraction() {
  const [requirements, setRequirements] = useState<Requirement[]>([
    {
      id: "1",
      reqId: "REQ-001",
      description: "System shall support encrypted communication using AES-256 standard",
      source: "Tactical Communication System Manual v3.2",
      sourcePage: 24,
      confidence: 98,
      status: "approved",
      linkedComponents: ["Security Module", "Communication Module"],
      category: "Security"
    },
    {
      id: "2",
      reqId: "REQ-002",
      description: "Communication latency shall not exceed 50ms under normal operating conditions",
      source: "Interface Specification v2.1",
      sourcePage: 15,
      confidence: 96,
      status: "approved",
      linkedComponents: ["Relay Unit", "Communication Module"],
      category: "Performance"
    },
    {
      id: "3",
      reqId: "REQ-003",
      description: "System shall maintain 99.9% uptime for mission-critical operations",
      source: "Legacy Naval Communications SRD 2021",
      sourcePage: 8,
      confidence: 94,
      status: "approved",
      linkedComponents: ["Control Node"],
      category: "Reliability"
    },
    {
      id: "4",
      reqId: "REQ-004",
      description: "Control node shall support simultaneous connections to minimum 8 relay units",
      source: "Control Node Design Document v4.0",
      sourcePage: 32,
      confidence: 92,
      status: "pending",
      linkedComponents: ["Control Node"],
      category: "Functional"
    },
    {
      id: "5",
      reqId: "REQ-005",
      description: "Signal integrity must be maintained across temperature range -40°C to +85°C",
      source: "Signal Integrity Test Report",
      sourcePage: 12,
      confidence: 89,
      status: "pending",
      linkedComponents: [],
      category: "Environmental"
    },
  ]);

  const [selectedReq, setSelectedReq] = useState<Requirement | null>(requirements[0]);

  const approveRequirement = (id: string) => {
    setRequirements(requirements.map(r => 
      r.id === id ? { ...r, status: "approved" as const } : r
    ));
  };

  const approvedCount = requirements.filter(r => r.status === "approved").length;
  const pendingCount = requirements.filter(r => r.status === "pending").length;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Requirement Extraction & Structuring</h2>
          <p className="text-sm text-muted-foreground mt-1">Auto-extracted from technical manuals and legacy SRDs</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="border-success text-success bg-success/10 px-4">
            {approvedCount} Approved
          </Badge>
          <Badge variant="outline" className="border-warning text-warning bg-warning/10 px-4">
            {pendingCount} Pending
          </Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Left - Source Documents */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Source Documents</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Documents used for extraction</p>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              <div className="space-y-2">
                {[
                  { name: "Tactical Communication System Manual v3.2", reqs: 12 },
                  { name: "Interface Specification v2.1", reqs: 8 },
                  { name: "Control Node Design Document v4.0", reqs: 15 },
                  { name: "Legacy Naval Communications SRD 2021", reqs: 18 },
                  { name: "Signal Integrity Test Report", reqs: 6 }
                ].map((doc, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-muted border border-border hover:border-primary cursor-pointer">
                    <div className="flex items-start gap-2">
                      <FileText className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground mb-1">{doc.name}</div>
                        <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                          {doc.reqs} requirements
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Center - Requirements List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Extracted Requirements</CardTitle>
            <div className="mt-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search requirements..."
                  className="pl-10 bg-muted border-border text-foreground"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-3">
              <div className="space-y-2">
                {requirements.map((req) => {
                  const isSelected = selectedReq?.id === req.id;
                  
                  return (
                    <div
                      key={req.id}
                      onClick={() => setSelectedReq(req)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-primary/10 border-primary"
                          : "bg-muted border-border hover:border-primary"
                      }`}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <div className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 ${
                          req.status === "approved"
                            ? "bg-success/10 border border-success"
                            : "bg-warning/10 border border-warning"
                        }`}>
                          {req.status === "approved" ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : (
                            <AlertCircle className="w-4 h-4 text-warning" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-[10px]">
                              {req.reqId}
                            </Badge>
                            <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                              {req.category}
                            </Badge>
                          </div>
                          <div className="text-sm text-foreground leading-relaxed mb-2">{req.description}</div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-3 h-3 text-success" />
                            <span className="text-xs text-success">{req.confidence}% confidence</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right - Requirement Details */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Requirement Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedReq ? (
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-muted">
                  <Badge variant="outline" className="border-primary text-primary bg-primary/10 mb-2">
                    {selectedReq.reqId}
                  </Badge>
                  <div className="text-sm text-foreground leading-relaxed">{selectedReq.description}</div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Source Reference</div>
                    <div className="p-3 rounded-lg bg-muted border border-border">
                      <div className="flex items-start gap-2 mb-2">
                        <FileText className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-foreground mb-1">{selectedReq.source}</div>
                          <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                            Page {selectedReq.sourcePage}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="w-full text-primary hover:text-foreground hover:bg-card h-7 text-xs">
                        <Eye className="w-3 h-3 mr-1" />
                        View Source Snippet
                      </Button>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Classification</div>
                    <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                      RESTRICTED
                    </Badge>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Confidence Score</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-success"
                          style={{ width: `${selectedReq.confidence}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-success">{selectedReq.confidence}%</span>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Linked Components</div>
                    {selectedReq.linkedComponents.length > 0 ? (
                      <div className="space-y-1">
                        {selectedReq.linkedComponents.map((comp, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 rounded bg-muted">
                            <LinkIcon className="w-3 h-3 text-primary" />
                            <span className="text-xs text-foreground">{comp}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-3 rounded-lg bg-warning/10 border border-warning">
                        <div className="text-xs text-warning">No components linked</div>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Traceability Chain</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                        <span className="text-xs text-foreground">Source Document</span>
                      </div>
                      <div className="ml-1 w-0.5 h-3 bg-secondary"></div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-success"></div>
                        <span className="text-xs text-foreground">Requirement</span>
                      </div>
                      {selectedReq.linkedComponents.length > 0 && (
                        <>
                          <div className="ml-1 w-0.5 h-3 bg-secondary"></div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-accent"></div>
                            <span className="text-xs text-foreground">Component</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border space-y-2">
                  {selectedReq.status === "pending" && (
                    <Button 
                      onClick={() => approveRequirement(selectedReq.id)}
                      className="w-full bg-success hover:bg-success/90 text-foreground"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve Requirement
                    </Button>
                  )}
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Description
                  </Button>
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                    <LinkIcon className="w-4 h-4 mr-2" />
                    Link to Component
                  </Button>
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                    <GitMerge className="w-4 h-4 mr-2" />
                    Merge with Duplicate
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[500px] text-center">
                <FileText className="w-12 h-12 text-muted-foreground mb-4" />
                <div className="text-sm text-muted-foreground">Select a requirement to view details</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground">
          Back
        </Button>
        <Button 
          disabled={pendingCount > 0}
          className="bg-primary hover:bg-primary/90 text-foreground"
        >
          Continue to SRD Generation
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
