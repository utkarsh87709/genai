import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Clock, User, FileText, Download, Play, Search, Filter,
  Shield, CheckCircle, Edit3, Upload, Eye
} from "lucide-react";

export default function AuditTrailViewer() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [filterUser, setFilterUser] = useState("all");
  const [filterAction, setFilterAction] = useState("all");

  const auditEvents = [
    {
      id: 1,
      timestamp: "2026-03-30 14:35:22",
      user: "Prathith K G (Procurement Officer)",
      action: "Workspace Created",
      details: "Created RFP workspace: Naval Communications Upgrade",
      classification: "RESTRICTED",
      workspace: "Naval Communications Upgrade",
      metadata: {
        department: "Procurement",
        projectType: "Equipment",
        strictCompliance: true
      }
    },
    {
      id: 2,
      timestamp: "2026-03-30 14:37:15",
      user: "Prathith K G (Procurement Officer)",
      action: "Sources Retrieved",
      details: "Selected 6 internal source documents",
      classification: "RESTRICTED",
      workspace: "Naval Communications Upgrade",
      metadata: {
        sources: [
          "Legacy Naval Communications RFP 2021",
          "Defence Procurement Circular 17-B",
          "Communication Protocol Specifications v4.2",
          "System Design Manual — Tactical Relay Unit",
          "Certification Checklist — Signal Integrity",
          "Maritime Systems Procurement 2019"
        ]
      }
    },
    {
      id: 3,
      timestamp: "2026-03-30 14:42:08",
      user: "Prathith K G (Procurement Officer)",
      action: "Generation Executed",
      details: "RFP Section 1-3 generated with citation enforcement",
      classification: "RESTRICTED",
      workspace: "Naval Communications Upgrade",
      metadata: {
        prompt: "Generate introduction and technical requirements sections for naval communications upgrade",
        sourcesUsed: 6,
        citationsCaptured: 24,
        tokensGenerated: 2847
      }
    },
    {
      id: 4,
      timestamp: "2026-03-30 14:45:30",
      user: "System",
      action: "Validation Applied",
      details: "Compliance check executed: 3 issues flagged",
      classification: "RESTRICTED",
      workspace: "Naval Communications Upgrade",
      metadata: {
        policiesChecked: ["Defence Procurement Circular 17-B", "Security Classification Guidelines"],
        issuesFound: 3,
        complianceScore: 92
      }
    },
    {
      id: 5,
      timestamp: "2026-03-30 14:48:12",
      user: "Prathith K G (Procurement Officer)",
      action: "Content Edited",
      details: "Manual edit applied to Section 3, paragraph 2",
      classification: "RESTRICTED",
      workspace: "Naval Communications Upgrade",
      metadata: {
        section: "Technical Requirements",
        changeType: "text modification",
        wordsChanged: 18
      }
    },
    {
      id: 6,
      timestamp: "2026-03-30 14:52:45",
      user: "Prathith K G (Procurement Officer)",
      action: "Export Triggered",
      details: "Document exported as PDF with audit trail",
      classification: "RESTRICTED",
      workspace: "Naval Communications Upgrade",
      metadata: {
        format: "PDF",
        includeAuditLog: true,
        includeCitations: true
      }
    },
    {
      id: 7,
      timestamp: "2026-03-30 13:22:10",
      user: "M. Chen (Engineering Lead)",
      action: "Knowledge Uploaded",
      details: "Uploaded technical specification document",
      classification: "CONFIDENTIAL",
      workspace: "Radar Integration Technical Digest",
      metadata: {
        fileName: "Radar_Tech_Specs_v4.pdf",
        fileSize: "2.4 MB",
        pagesScanned: 87
      }
    },
    {
      id: 8,
      timestamp: "2026-03-30 12:15:33",
      user: "A. Patel (Compliance Officer)",
      action: "Compliance Review",
      details: "Reviewed and approved Safety Case document",
      classification: "INTERNAL",
      workspace: "Safety Case Compliance Review",
      metadata: {
        decision: "Approved",
        comments: "All mandatory clauses present and verified"
      }
    }
  ];

  const filteredEvents = auditEvents.filter(event => {
    if (filterUser !== "all" && !event.user.includes(filterUser)) return false;
    if (filterAction !== "all" && event.action !== filterAction) return false;
    return true;
  });

  const getActionIcon = (action: string) => {
    switch (action) {
      case "Workspace Created": return FileText;
      case "Sources Retrieved": return Download;
      case "Generation Executed": return Play;
      case "Validation Applied": return Shield;
      case "Content Edited": return Edit3;
      case "Export Triggered": return Download;
      case "Knowledge Uploaded": return Upload;
      case "Compliance Review": return CheckCircle;
      default: return Clock;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Audit Trail Viewer</h1>
              <p className="text-muted-foreground">Complete event log with full traceability and replay capabilities</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                <Download className="w-4 h-4 mr-2" />
                Export Audit Log
              </Button>
              <Badge variant="outline" className="border-accent text-accent bg-accent/10 px-4">
                {filteredEvents.length} Events
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left - Filters */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase font-medium">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search events..."
                      className="pl-10 bg-muted border-border text-foreground"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase font-medium">User</label>
                  <Select value={filterUser} onValueChange={setFilterUser}>
                    <SelectTrigger className="bg-muted border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="Prathith K G">Prathith K G</SelectItem>
                      <SelectItem value="M. Chen">M. Chen</SelectItem>
                      <SelectItem value="A. Patel">A. Patel</SelectItem>
                      <SelectItem value="System">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase font-medium">Action Type</label>
                  <Select value={filterAction} onValueChange={setFilterAction}>
                    <SelectTrigger className="bg-muted border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Actions</SelectItem>
                      <SelectItem value="Workspace Created">Workspace Created</SelectItem>
                      <SelectItem value="Generation Executed">Generation Executed</SelectItem>
                      <SelectItem value="Validation Applied">Validation Applied</SelectItem>
                      <SelectItem value="Content Edited">Content Edited</SelectItem>
                      <SelectItem value="Export Triggered">Export Triggered</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase font-medium">Classification</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="bg-muted border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="internal">INTERNAL</SelectItem>
                      <SelectItem value="restricted">RESTRICTED</SelectItem>
                      <SelectItem value="confidential">CONFIDENTIAL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground uppercase font-medium">Time Range</label>
                  <Select defaultValue="today">
                    <SelectTrigger className="bg-muted border-border text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">Last 7 Days</SelectItem>
                      <SelectItem value="month">Last 30 Days</SelectItem>
                      <SelectItem value="all">All Time</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full border-border text-foreground hover:bg-muted"
                  onClick={() => {
                    setFilterUser("all");
                    setFilterAction("all");
                  }}
                >
                  Reset Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Center - Timeline */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Event Timeline</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">Chronological audit log of all system activities</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[700px] pr-4">
                  <div className="space-y-3">
                    {filteredEvents.map((event, idx) => {
                      const Icon = getActionIcon(event.action);
                      const isSelected = selectedEvent?.id === event.id;
                      
                      return (
                        <div key={event.id}>
                          <div
                            onClick={() => setSelectedEvent(event)}
                            className={`p-4 rounded-lg border cursor-pointer transition-all ${
                              isSelected
                                ? "bg-primary/10 border-primary"
                                : "bg-muted border-border hover:border-primary"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                event.user === "System"
                                  ? "bg-accent/10 border border-accent"
                                  : "bg-primary/10 border border-primary"
                              }`}>
                                <Icon className={`w-5 h-5 ${
                                  event.user === "System" ? "text-accent" : "text-primary"
                                }`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-sm font-medium text-foreground">{event.action}</span>
                                  <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                                    {event.classification}
                                  </Badge>
                                </div>
                                <div className="text-sm text-muted-foreground mb-2">{event.details}</div>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {event.timestamp}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <User className="w-3 h-3" />
                                    {event.user}
                                  </span>
                                </div>
                                <div className="text-xs text-muted-foreground mt-1">
                                  <FileText className="w-3 h-3 inline mr-1" />
                                  {event.workspace}
                                </div>
                              </div>
                            </div>
                          </div>
                          {idx < filteredEvents.length - 1 && (
                            <div className="flex justify-center my-2">
                              <div className="w-0.5 h-4 bg-secondary"></div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Right - Details Panel */}
          <div className="space-y-4">
            {selectedEvent ? (
              <>
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground text-base">Event Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground uppercase font-medium">Action</div>
                      <div className="text-sm text-foreground">{selectedEvent.action}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground uppercase font-medium">Timestamp</div>
                      <div className="text-sm text-foreground">{selectedEvent.timestamp}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground uppercase font-medium">User</div>
                      <div className="text-sm text-foreground">{selectedEvent.user}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground uppercase font-medium">Workspace</div>
                      <div className="text-sm text-foreground">{selectedEvent.workspace}</div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs text-muted-foreground uppercase font-medium">Classification</div>
                      <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                        {selectedEvent.classification}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground text-base">Metadata</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="max-h-[300px]">
                      <div className="space-y-2">
                        {Object.entries(selectedEvent.metadata).map(([key, value]) => (
                          <div key={key} className="p-2 rounded bg-muted">
                            <div className="text-xs text-muted-foreground mb-1">{key}:</div>
                            <div className="text-xs text-foreground">
                              {Array.isArray(value) ? (
                                <ul className="list-disc list-inside space-y-1">
                                  {value.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                  ))}
                                </ul>
                              ) : typeof value === "boolean" ? (
                                value ? "Yes" : "No"
                              ) : (
                                value
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground text-base">Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                      <Play className="w-4 h-4 mr-2" />
                      Replay Generation
                    </Button>
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      <Eye className="w-4 h-4 mr-2" />
                      View Output
                    </Button>
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      <Download className="w-4 h-4 mr-2" />
                      Export Event
                    </Button>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center">
                  <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <div className="text-muted-foreground">Select an event to view details</div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
