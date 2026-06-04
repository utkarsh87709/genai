import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Database, CheckCircle, XCircle, Archive, RefreshCw, AlertTriangle
} from "lucide-react";

interface KnowledgePack {
  id: string;
  name: string;
  sourceType: string;
  version: string;
  lastUpdated: string;
  validationStatus: "approved" | "pending" | "rejected";
  documentsCount: number;
  size: string;
}

export default function KnowledgeLifecycleManagement() {
  const knowledgePacks: KnowledgePack[] = [
    {
      id: "1",
      name: "Naval Communications Technical Standards 2026",
      sourceType: "Technical Manual",
      version: "v3.2",
      lastUpdated: "2 days ago",
      validationStatus: "approved",
      documentsCount: 45,
      size: "2.3 GB"
    },
    {
      id: "2",
      name: "Procurement Policy Update Q1 2026",
      sourceType: "Policy Document",
      version: "v1.1",
      lastUpdated: "5 days ago",
      validationStatus: "pending",
      documentsCount: 12,
      size: "450 MB"
    },
    {
      id: "3",
      name: "Legacy RFP Templates Collection",
      sourceType: "Template Pack",
      version: "v2.0",
      lastUpdated: "1 week ago",
      validationStatus: "approved",
      documentsCount: 28,
      size: "1.1 GB"
    },
    {
      id: "4",
      name: "Security Compliance Checklists",
      sourceType: "Compliance",
      version: "v1.5",
      lastUpdated: "3 days ago",
      validationStatus: "pending",
      documentsCount: 8,
      size: "125 MB"
    },
  ];

  const [selectedPack, setSelectedPack] = useState<KnowledgePack>(knowledgePacks[0]);

  const pipelineStatus = [
    { stage: "Upload", status: "complete", time: "2 min" },
    { stage: "Scanning", status: "complete", time: "5 min" },
    { stage: "Classification Check", status: "complete", time: "1 min" },
    { stage: "Indexing", status: "running", time: "In progress" },
    { stage: "Validation", status: "pending", time: "Waiting" },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case "approved": return { bg: "bg-success/10", border: "border-success", text: "text-success" };
      case "pending": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "rejected": return { bg: "bg-destructive/10", border: "border-destructive", text: "text-destructive" };
      default: return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Knowledge Lifecycle Management</h1>
              <p className="text-muted-foreground">Govern and control knowledge ingestion and updates</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-foreground">
              <Database className="w-4 h-4 mr-2" />
              New Knowledge Pack
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left - Knowledge Packs List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Knowledge Packs</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">{knowledgePacks.length} packs managed</p>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-2">
                  {knowledgePacks.map((pack) => {
                    const isSelected = selectedPack.id === pack.id;
                    const statusColors = getStatusColor(pack.validationStatus);
                    
                    return (
                      <div
                        key={pack.id}
                        onClick={() => setSelectedPack(pack)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-primary/10 border-primary"
                            : "bg-muted border-border hover:border-primary"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${statusColors.bg} border ${statusColors.border}`}>
                            <Database className={`w-5 h-5 ${statusColors.text}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-foreground text-sm mb-1 leading-tight">{pack.name}</div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                {pack.sourceType}
                              </Badge>
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                {pack.version}
                              </Badge>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={`${statusColors.bg} ${statusColors.border} ${statusColors.text} text-[10px]`}
                            >
                              {pack.validationStatus}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Center - Ingestion Pipeline Status */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Ingestion Pipeline Status</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Validation workflow</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-3">
                  {pipelineStatus.map((stage, idx) => (
                    <div key={idx}>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          stage.status === "complete"
                            ? "bg-success/10 border-2 border-success"
                            : stage.status === "running"
                            ? "bg-accent/10 border-2 border-accent"
                            : "bg-muted/10 border-2 border-muted"
                        }`}>
                          {stage.status === "complete" ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : stage.status === "running" ? (
                            <RefreshCw className="w-4 h-4 text-accent animate-spin" />
                          ) : (
                            <div className="w-2 h-2 rounded-full bg-muted"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-foreground">{stage.stage}</span>
                            <span className={`text-xs ${
                              stage.status === "complete"
                                ? "text-success"
                                : stage.status === "running"
                                ? "text-accent"
                                : "text-muted-foreground"
                            }`}>
                              {stage.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      {idx < pipelineStatus.length - 1 && (
                        <div className={`ml-4 w-0.5 h-4 ${
                          stage.status === "complete" ? "bg-success" : "bg-secondary"
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Validation Steps</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded bg-muted">
                      <span className="text-xs text-foreground">Classification Check</span>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted">
                      <span className="text-xs text-foreground">Malware Scan</span>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted">
                      <span className="text-xs text-foreground">Content Validation</span>
                      <RefreshCw className="w-4 h-4 text-accent animate-spin" />
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted">
                      <span className="text-xs text-foreground">Admin Approval</span>
                      <div className="w-4 h-4 rounded-full border-2 border-muted"></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right - Pack Details & Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Pack Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Pack Info */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Information</div>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground mb-1">Name</div>
                      <div className="text-sm text-foreground leading-tight">{selectedPack.name}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="text-xs text-muted-foreground mb-1">Source Type</div>
                        <Badge variant="outline" className="border-border text-foreground text-[10px]">
                          {selectedPack.sourceType}
                        </Badge>
                      </div>
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="text-xs text-muted-foreground mb-1">Version</div>
                        <div className="text-sm font-medium text-foreground">{selectedPack.version}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="text-xs text-muted-foreground mb-1">Documents</div>
                        <div className="text-lg font-semibold text-foreground">{selectedPack.documentsCount}</div>
                      </div>
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="text-xs text-muted-foreground mb-1">Size</div>
                        <div className="text-lg font-semibold text-foreground">{selectedPack.size}</div>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted">
                      <div className="text-xs text-muted-foreground mb-1">Last Updated</div>
                      <div className="text-sm text-foreground">{selectedPack.lastUpdated}</div>
                    </div>
                  </div>
                </div>

                {/* Validation Status */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Validation Status</div>
                  <div className={`p-3 rounded-lg border ${
                    selectedPack.validationStatus === "approved"
                      ? "bg-success/10 border-success"
                      : selectedPack.validationStatus === "pending"
                      ? "bg-warning/10 border-warning"
                      : "bg-destructive/10 border-destructive"
                  }`}>
                    <div className="flex items-center gap-2">
                      {selectedPack.validationStatus === "approved" ? (
                        <CheckCircle className="w-4 h-4 text-success" />
                      ) : selectedPack.validationStatus === "pending" ? (
                        <AlertTriangle className="w-4 h-4 text-warning" />
                      ) : (
                        <XCircle className="w-4 h-4 text-destructive" />
                      )}
                      <span className="text-sm font-medium text-foreground capitalize">
                        {selectedPack.validationStatus}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Actions</div>
                  <div className="space-y-2">
                    {selectedPack.validationStatus === "pending" && (
                      <>
                        <Button className="w-full bg-success hover:bg-success/90 text-foreground">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve Ingestion
                        </Button>
                        <Button variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10">
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject Ingestion
                        </Button>
                      </>
                    )}
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Update Knowledge Pack
                    </Button>
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      <Archive className="w-4 h-4 mr-2" />
                      Archive Knowledge
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
