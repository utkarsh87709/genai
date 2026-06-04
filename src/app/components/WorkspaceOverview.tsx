import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  FileText, Database, Users, Activity, Shield, CheckCircle,
  Clock, TrendingUp, Plus, Settings, Eye, Download
} from "lucide-react";

export default function WorkspaceOverview() {
  const workspaceInfo = {
    name: "Naval Communication SRD",
    type: "Engineering",
    classification: "CONFIDENTIAL",
    status: "active",
    created: "March 15, 2026",
    lastModified: "2 hours ago"
  };

  const stats = {
    sourcesUsed: 12,
    outputsGenerated: 3,
    complianceStatus: 96,
    teamMembers: 5
  };

  const sources = [
    { name: "Tactical Communication System Manual v3.2", type: "Manual", classification: "RESTRICTED", used: 8 },
    { name: "Relay Unit Interface Specification", type: "Spec", classification: "CONFIDENTIAL", used: 6 },
    { name: "Control Node Design Document", type: "Design", classification: "RESTRICTED", used: 5 },
    { name: "Legacy Naval Communications SRD 2021", type: "Legacy", classification: "INTERNAL", used: 4 },
  ];

  const documents = [
    { name: "System Requirements Document v0.9", type: "SRD", status: "In Progress", date: "Today", progress: 85 },
    { name: "Interface Control Document v0.5", type: "ICD", status: "Draft", date: "Yesterday", progress: 60 },
    { name: "Architecture Overview v1.0", type: "Document", status: "Complete", date: "2 days ago", progress: 100 },
  ];

  const aiSessions = [
    { id: 1, type: "Requirement Extraction", status: "Running", time: "5 min ago", progress: 75 },
    { id: 2, type: "SRD Section Generation", status: "Complete", time: "1 hour ago", progress: 100 },
    { id: 3, type: "Compliance Validation", status: "Queued", time: "Pending", progress: 0 },
  ];

  const teamActivity = [
    { user: "Prathith K G", action: "Updated SRD Section 3", time: "2 hours ago" },
    { user: "M. Chen", action: "Added technical source document", time: "5 hours ago" },
    { user: "A. Patel", action: "Reviewed compliance section", time: "1 day ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-foreground">{workspaceInfo.name}</h1>
                <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                  {workspaceInfo.classification}
                </Badge>
                <Badge variant="outline" className="border-success text-success bg-success/10">
                  {workspaceInfo.status}
                </Badge>
              </div>
              <p className="text-muted-foreground">{workspaceInfo.type} • Created {workspaceInfo.created}</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Content
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left - Navigation */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Workspace</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {[
                  { label: "Overview", icon: Activity },
                  { label: "Sources", icon: Database },
                  { label: "Documents", icon: FileText },
                  { label: "Team", icon: Users },
                  { label: "Compliance", icon: Shield },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        idx === 0
                          ? "bg-primary/10 border border-primary text-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm">{item.label}</span>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Sources Used</span>
                  <span className="text-sm font-semibold text-foreground">{stats.sourcesUsed}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Outputs Generated</span>
                  <span className="text-sm font-semibold text-foreground">{stats.outputsGenerated}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Team Members</span>
                  <span className="text-sm font-semibold text-foreground">{stats.teamMembers}</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="text-xs text-muted-foreground mb-2">Compliance Status</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-success"
                        style={{ width: `${stats.complianceStatus}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-success">{stats.complianceStatus}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Content */}
          <div className="lg:col-span-2 space-y-4">
            <Tabs defaultValue="sources" className="space-y-4">
              <TabsList className="bg-card border border-border">
                <TabsTrigger value="sources">Sources</TabsTrigger>
                <TabsTrigger value="documents">Generated Documents</TabsTrigger>
                <TabsTrigger value="sessions">AI Sessions</TabsTrigger>
              </TabsList>

              <TabsContent value="sources" className="space-y-4">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-foreground text-base">Source Documents</CardTitle>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8">
                        <Plus className="w-4 h-4 mr-1" />
                        Add Source
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {sources.map((source, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-muted border border-border hover:border-primary transition-colors">
                          <div className="flex items-start gap-3">
                            <Database className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-foreground text-sm mb-2">{source.name}</div>
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                  {source.type}
                                </Badge>
                                <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                                  {source.classification}
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground">Used in {source.used} generations</div>
                            </div>
                            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-4">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground text-base">Generated Documents</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {documents.map((doc, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-muted border border-border hover:border-primary transition-colors">
                          <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-2">
                                <div className="font-medium text-foreground text-sm">{doc.name}</div>
                                <Badge 
                                  variant="outline" 
                                  className={`text-[10px] ${
                                    doc.status === "Complete"
                                      ? "border-success text-success bg-success/10"
                                      : "border-warning text-warning bg-warning/10"
                                  }`}
                                >
                                  {doc.status}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                  {doc.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{doc.date}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full ${doc.progress === 100 ? "bg-success" : "bg-primary"}`}
                                    style={{ width: `${doc.progress}%` }}
                                  />
                                </div>
                                <span className="text-xs text-muted-foreground">{doc.progress}%</span>
                              </div>
                            </div>
                            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="sessions" className="space-y-4">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground text-base">Active AI Sessions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {aiSessions.map((session) => (
                        <div key={session.id} className="p-3 rounded-lg bg-muted border border-border">
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded flex items-center justify-center flex-shrink-0 ${
                              session.status === "Running"
                                ? "bg-accent/10 border border-accent"
                                : session.status === "Complete"
                                ? "bg-success/10 border border-success"
                                : "bg-muted/50 border border-muted"
                            }`}>
                              <Activity className={`w-4 h-4 ${
                                session.status === "Running"
                                  ? "text-accent"
                                  : session.status === "Complete"
                                  ? "text-success"
                                  : "text-muted-foreground"
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-2">
                                <div className="font-medium text-foreground text-sm">{session.type}</div>
                                <Badge 
                                  variant="outline" 
                                  className={`text-[10px] ${
                                    session.status === "Running"
                                      ? "border-accent text-accent bg-accent/10"
                                      : session.status === "Complete"
                                      ? "border-success text-success bg-success/10"
                                      : "border-muted text-muted-foreground bg-muted/50"
                                  }`}
                                >
                                  {session.status}
                                </Badge>
                              </div>
                              <div className="text-xs text-muted-foreground mb-2">{session.time}</div>
                              {session.progress > 0 && (
                                <div className="flex items-center gap-2">
                                  <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full ${session.progress === 100 ? "bg-success" : "bg-accent"}`}
                                      style={{ width: `${session.progress}%` }}
                                    />
                                  </div>
                                  <span className="text-xs text-muted-foreground">{session.progress}%</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right - Team & Activity */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Team Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["Prathith K G", "M. Chen", "A. Patel", "R. Johnson", "S. Williams"].map((name, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary flex items-center justify-center">
                        <span className="text-xs font-medium text-primary">{name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm text-foreground">{name}</div>
                        <div className="text-xs text-muted-foreground">
                          {idx === 0 ? "Lead Engineer" : idx === 1 ? "Engineer" : idx === 2 ? "Compliance" : "Engineer"}
                        </div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-success"></div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {teamActivity.map((activity, idx) => (
                      <div key={idx} className="pb-3 border-b border-border last:border-0">
                        <div className="text-sm text-foreground mb-1">{activity.action}</div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{activity.user}</span>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
