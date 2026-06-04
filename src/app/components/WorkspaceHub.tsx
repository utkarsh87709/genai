import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { 
  Plus, Search, FileText, Clock, Users, CheckCircle, 
  AlertTriangle, FolderOpen, Shield, Database, Activity
} from "lucide-react";

interface Workspace {
  id: string;
  name: string;
  type: string;
  classification: string;
  lastActivity: string;
  sources: number;
  documents: number;
  status: "active" | "review" | "completed";
  department: string;
  team: number;
}

export default function WorkspaceHub() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterDept, setFilterDept] = useState("all");
  const [filterClass, setFilterClass] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const workspaces: Workspace[] = [
    {
      id: "1",
      name: "Naval Communication SRD",
      type: "Engineering",
      classification: "CONFIDENTIAL",
      lastActivity: "2 hours ago",
      sources: 12,
      documents: 3,
      status: "active",
      department: "Engineering",
      team: 5
    },
    {
      id: "2",
      name: "Secure Relay RFP Draft",
      type: "Procurement",
      classification: "RESTRICTED",
      lastActivity: "1 day ago",
      sources: 8,
      documents: 2,
      status: "review",
      department: "Procurement",
      team: 3
    },
    {
      id: "3",
      name: "Compliance Audit — Signal Integrity",
      type: "Compliance",
      classification: "INTERNAL",
      lastActivity: "2 days ago",
      sources: 15,
      documents: 5,
      status: "active",
      department: "Certification",
      team: 4
    },
    {
      id: "4",
      name: "Radar Integration Technical Documentation",
      type: "Engineering",
      classification: "RESTRICTED",
      lastActivity: "3 days ago",
      sources: 18,
      documents: 4,
      status: "active",
      department: "Engineering",
      team: 6
    },
    {
      id: "5",
      name: "Procurement Modernization Initiative",
      type: "Procurement",
      classification: "INTERNAL",
      lastActivity: "5 days ago",
      sources: 6,
      documents: 8,
      status: "completed",
      department: "Procurement",
      team: 4
    },
    {
      id: "6",
      name: "Security Policy Review Q1 2026",
      type: "Security",
      classification: "CONFIDENTIAL",
      lastActivity: "1 week ago",
      sources: 22,
      documents: 6,
      status: "review",
      department: "IT Security",
      team: 3
    },
  ];

  const filteredWorkspaces = workspaces.filter(ws => {
    if (filterDept !== "all" && ws.department !== filterDept) return false;
    if (filterClass !== "all" && ws.classification !== filterClass) return false;
    if (filterStatus !== "all" && ws.status !== filterStatus) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    switch(status) {
      case "active": return { bg: "bg-success/10", border: "border-success", text: "text-success" };
      case "review": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "completed": return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
      default: return { bg: "bg-primary/10", border: "border-primary", text: "text-primary" };
    }
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case "Engineering": return Database;
      case "Procurement": return FileText;
      case "Compliance": return Shield;
      case "Security": return Shield;
      default: return FolderOpen;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Workspace Hub</h1>
              <p className="text-muted-foreground">Organize and manage knowledge across departments</p>
            </div>
            <Link to="/workspace/create">
              <Button className="bg-primary hover:bg-primary/90 text-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Create Workspace
              </Button>
            </Link>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search workspaces..."
                className="pl-10 bg-muted border-border text-foreground"
              />
            </div>
            <Select value={filterDept} onValueChange={setFilterDept}>
              <SelectTrigger className="bg-muted border-border text-foreground">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="Engineering">Engineering</SelectItem>
                <SelectItem value="Procurement">Procurement</SelectItem>
                <SelectItem value="Certification">Certification</SelectItem>
                <SelectItem value="IT Security">IT Security</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterClass} onValueChange={setFilterClass}>
              <SelectTrigger className="bg-muted border-border text-foreground">
                <SelectValue placeholder="Classification" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classifications</SelectItem>
                <SelectItem value="INTERNAL">INTERNAL</SelectItem>
                <SelectItem value="RESTRICTED">RESTRICTED</SelectItem>
                <SelectItem value="CONFIDENTIAL">CONFIDENTIAL</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="bg-muted border-border text-foreground">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="review">Under Review</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Workspace Grid */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-muted-foreground">
            Showing {filteredWorkspaces.length} of {workspaces.length} workspaces
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={viewMode === "grid" ? "default" : "outline"}
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-primary text-foreground" : "border-border text-muted-foreground"}
            >
              Grid
            </Button>
            <Button
              size="sm"
              variant={viewMode === "list" ? "default" : "outline"}
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-primary text-foreground" : "border-border text-muted-foreground"}
            >
              List
            </Button>
          </div>
        </div>

        <div className={viewMode === "grid" ? "grid md:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-4"}>
          {filteredWorkspaces.map((workspace) => {
            const TypeIcon = getTypeIcon(workspace.type);
            const statusColors = getStatusColor(workspace.status);
            
            return (
              <Link key={workspace.id} to={`/dashboard/workspace/${workspace.id}`}>
                <Card className="bg-card border-border hover:border-primary transition-all cursor-pointer h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${statusColors.bg} border ${statusColors.border}`}>
                        <TypeIcon className={`w-6 h-6 ${statusColors.text}`} />
                      </div>
                      <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                        {workspace.classification}
                      </Badge>
                    </div>
                    <CardTitle className="text-foreground text-base leading-tight mb-2">
                      {workspace.name}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                        {workspace.type}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={`${statusColors.bg} ${statusColors.border} ${statusColors.text} text-[10px]`}
                      >
                        {workspace.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-2 rounded bg-muted">
                          <div className="flex items-center gap-2 mb-1">
                            <Database className="w-3 h-3 text-primary" />
                            <span className="text-[10px] text-muted-foreground">Sources</span>
                          </div>
                          <div className="text-lg font-semibold text-foreground">{workspace.sources}</div>
                        </div>
                        <div className="p-2 rounded bg-muted">
                          <div className="flex items-center gap-2 mb-1">
                            <FileText className="w-3 h-3 text-accent" />
                            <span className="text-[10px] text-muted-foreground">Documents</span>
                          </div>
                          <div className="text-lg font-semibold text-foreground">{workspace.documents}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {workspace.lastActivity}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Users className="w-3 h-3" />
                          {workspace.team} members
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {filteredWorkspaces.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="p-12 text-center">
              <FolderOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <div className="text-foreground text-lg mb-2">No workspaces found</div>
              <div className="text-muted-foreground mb-6">Try adjusting your filters or create a new workspace</div>
              <Link to="/workspace/create">
                <Button className="bg-primary hover:bg-primary/90 text-foreground">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Workspace
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
