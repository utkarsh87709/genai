import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  FileText, Upload, MessageSquare, GitCompare, Database,
  Shield, CheckCircle, XCircle, Activity, Users,
  AlertCircle, Clock, TrendingUp, FolderOpen, Eye, Settings,
  GraduationCap, Layers, Image
} from "lucide-react";

export default function Dashboard() {
  const quickActions = [
    { icon: MessageSquare, label: "Ask from Internal Corpus", path: "/dashboard/workspace/ask-ai", color: "text-accent" },
    { icon: FileText, label: "Generate New RFP", path: "/rfp-workflow", color: "text-primary" },
    { icon: FileText, label: "Generate SRD/SDD", path: "/engineering-workflow", color: "text-primary" },
    { icon: GitCompare, label: "Compare Policy Documents", path: "/dashboard/workspace/compare", color: "text-success" },
    { icon: Upload, label: "Upload Source Material", path: "/dashboard/ingestion", color: "text-warning" },
    { icon: FolderOpen, label: "Open Recent Notebook", path: "/dashboard/workspace/recent", color: "text-muted-foreground" },
  ];

  const complianceActions = [
    { icon: Eye, label: "Traceability Inspector", path: "/dashboard/traceability", color: "text-accent" },
    { icon: Shield, label: "Compliance Validation", path: "/dashboard/compliance", color: "text-success" },
    { icon: Activity, label: "Audit Trail Viewer", path: "/dashboard/audit", color: "text-primary" },
    { icon: Settings, label: "Policy Configuration", path: "/dashboard/policy-config", color: "text-warning" },
  ];

  const workspaceActions = [
    { icon: FolderOpen, label: "Workspace Hub", path: "/workspace-hub", color: "text-primary" },
    { icon: Database, label: "Source Collections", path: "/collections", color: "text-accent" },
    { icon: Users, label: "Team Collaboration", path: "/team-collaboration", color: "text-success" },
    { icon: Activity, label: "Activity Feed", path: "/dashboard/activity", color: "text-warning" },
  ];

  const adminActions = [
    { icon: Shield, label: "Admin Dashboard", path: "/admin", color: "text-success" },
    { icon: Database, label: "Model Management", path: "/admin/model-management", color: "text-primary" },
    { icon: Database, label: "Knowledge Lifecycle", path: "/admin/knowledge-lifecycle", color: "text-accent" },
    { icon: Activity, label: "System Health", path: "/admin/system-health", color: "text-warning" },
  ];

  const trainingOperationsActions = [
    { icon: GraduationCap, label: "Training Hub", path: "/training", color: "text-primary" },
    { icon: Shield, label: "Sandbox Mode", path: "/training/sandbox", color: "text-accent" },
    { icon: Layers, label: "Batch Generation", path: "/batch-generation", color: "text-success" },
    { icon: TrendingUp, label: "Explainability", path: "/explainability", color: "text-warning" },
    { icon: Image, label: "Multi-Modal View", path: "/multi-modal", color: "text-muted-foreground" },
  ];

  const recentWorkspaces = [
    { name: "Procurement Modernization", classification: "RESTRICTED", lastUpdated: "2 hours ago", status: "active" },
    { name: "Naval Communication Subsystem SRD", classification: "CONFIDENTIAL", lastUpdated: "1 day ago", status: "active" },
    { name: "Safety Case Compliance Review", classification: "INTERNAL", lastUpdated: "2 days ago", status: "completed" },
    { name: "Legacy RFP Normalization", classification: "INTERNAL", lastUpdated: "3 days ago", status: "active" },
    { name: "Radar Integration Technical Digest", classification: "RESTRICTED", lastUpdated: "5 days ago", status: "draft" },
  ];

  const recentOutputs = [
    { name: "RFP Draft v0.9", type: "RFP", status: "review", date: "Today", classification: "RESTRICTED" },
    { name: "SRD Initial Structure", type: "SRD", status: "draft", date: "Yesterday", classification: "CONFIDENTIAL" },
    { name: "Compliance Delta Summary", type: "Report", status: "completed", date: "2 days ago", classification: "INTERNAL" },
    { name: "Training Note Synthesis", type: "Document", status: "completed", date: "3 days ago", classification: "INTERNAL" },
  ];

  const alerts = [
    { type: "warning", message: "Missing source mapping in one draft", action: "Review" },
    { type: "info", message: "2 outputs awaiting compliance review", action: "Review" },
    { type: "pending", message: "1 knowledge pack ingestion pending validation", action: "Validate" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Hero */}
      <div className="bg-gradient-to-r from-card to-muted border border-border rounded-lg p-8">
        <div className="flex items-start justify-between">
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-semibold text-foreground">Welcome Back, Prathith K G</h1>
              <Badge variant="outline" className="border-success text-success bg-success/10">
                <CheckCircle className="w-3 h-3 mr-1.5" />
                All Systems Operational
              </Badge>
            </div>
            <p className="text-muted-foreground text-lg">What would you like to do today?</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Last Login</div>
            <div className="text-foreground font-medium">March 30, 2026 - 08:45</div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} to={action.path}>
                <Button
                  variant="outline"
                  className="w-full h-auto flex-col gap-3 py-4 border-border hover:border-primary hover:bg-card text-foreground"
                >
                  <Icon className={`w-6 h-6 ${action.color}`} />
                  <span className="text-xs text-center leading-tight">{action.label}</span>
                </Button>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Compliance & Governance Section */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5 text-success" />
            Compliance & Governance
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Full traceability, auditability, and policy enforcement
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {complianceActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.path}>
                  <Button
                    variant="outline"
                    className="w-full h-auto flex-col gap-3 py-4 border-border hover:border-primary hover:bg-muted text-foreground"
                  >
                    <Icon className={`w-6 h-6 ${action.color}`} />
                    <span className="text-xs text-center leading-tight">{action.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Workspace Management Section */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-primary" />
            Workspace Management
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Multi-workspace intelligence and knowledge organization
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {workspaceActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.path}>
                  <Button
                    variant="outline"
                    className="w-full h-auto flex-col gap-3 py-4 border-border hover:border-primary hover:bg-muted text-foreground"
                  >
                    <Icon className={`w-6 h-6 ${action.color}`} />
                    <span className="text-xs text-center leading-tight">{action.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Admin Management Section */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <Shield className="w-5 h-5 text-success" />
            Admin Management
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            System administration and model management
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {adminActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.path}>
                  <Button
                    variant="outline"
                    className="w-full h-auto flex-col gap-3 py-4 border-border hover:border-primary hover:bg-muted text-foreground"
                  >
                    <Icon className={`w-6 h-6 ${action.color}`} />
                    <span className="text-xs text-center leading-tight">{action.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Training Operations Section */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            Training Operations
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Advanced training and model explainability
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {trainingOperationsActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link key={index} to={action.path}>
                  <Button
                    variant="outline"
                    className="w-full h-auto flex-col gap-3 py-4 border-border hover:border-primary hover:bg-muted text-foreground"
                  >
                    <Icon className={`w-6 h-6 ${action.color}`} />
                    <span className="text-xs text-center leading-tight">{action.label}</span>
                  </Button>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Main Dashboard Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Knowledge Base Status */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Knowledge Base
              </CardTitle>
              <Badge variant="outline" className="border-success text-success bg-success/10">
                Active
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted rounded-lg p-3 border border-border">
                <div className="text-2xl font-semibold text-foreground">1,247</div>
                <div className="text-xs text-muted-foreground mt-1">Total Documents</div>
              </div>
              <div className="bg-muted rounded-lg p-3 border border-border">
                <div className="text-2xl font-semibold text-foreground">342</div>
                <div className="text-xs text-muted-foreground mt-1">Scanned Files</div>
              </div>
              <div className="bg-muted rounded-lg p-3 border border-border">
                <div className="text-2xl font-semibold text-foreground">89</div>
                <div className="text-xs text-muted-foreground mt-1">Video Transcripts</div>
              </div>
              <div className="bg-muted rounded-lg p-3 border border-border">
                <div className="text-2xl font-semibold text-foreground">15</div>
                <div className="text-xs text-muted-foreground mt-1">Knowledge Packs</div>
              </div>
            </div>
            <div className="pt-2 border-t border-border">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Last Ingestion</span>
                <span className="text-foreground">2 hours ago</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security & Trust Panel */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Shield className="w-5 h-5 text-success" />
              Security & Trust
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Internal Sources Only</span>
              <Badge variant="outline" className="border-success text-success bg-success/10">
                <CheckCircle className="w-3 h-3 mr-1" />
                Active
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">External Access</span>
              <Badge variant="outline" className="border-destructive text-destructive bg-destructive/10">
                <XCircle className="w-3 h-3 mr-1" />
                Blocked
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Citation Enforcement</span>
              <Badge variant="outline" className="border-success text-success bg-success/10">
                <CheckCircle className="w-3 h-3 mr-1" />
                Enabled
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Audit Logging</span>
              <Badge variant="outline" className="border-success text-success bg-success/10">
                <Activity className="w-3 h-3 mr-1" />
                Active
              </Badge>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Policy Guardrails</span>
              <Badge variant="outline" className="border-success text-success bg-success/10">
                <CheckCircle className="w-3 h-3 mr-1" />
                Enforced
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Organization Usage */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              Organization Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Engineering</span>
                  <span className="text-sm text-foreground">127 users</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[85%]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Procurement</span>
                  <span className="text-sm text-foreground">89 users</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-[65%]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Certification</span>
                  <span className="text-sm text-foreground">54 users</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-success w-[40%]"></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">IT Security</span>
                  <span className="text-sm text-foreground">32 users</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-warning w-[25%]"></div>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Active Users</span>
              <span className="text-lg font-semibold text-foreground">302</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Workspaces */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Recent Workspaces</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary hover:text-foreground hover:bg-muted">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentWorkspaces.map((workspace, index) => (
              <Link key={index} to={`/workspace/${workspace.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary hover:bg-muted transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-foreground truncate">{workspace.name}</span>
                      <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-xs">
                        {workspace.classification}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {workspace.lastUpdated}
                      </span>
                      <span className="flex items-center gap-1">
                        <Activity className="w-3 h-3" />
                        {workspace.status}
                      </span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <FolderOpen className="w-5 h-5 text-muted-foreground" />
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Recent Generated Outputs */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Recent Generated Outputs</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary hover:text-foreground hover:bg-muted">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentOutputs.map((output, index) => (
              <Link key={index} to={`/drafts/${output.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary hover:bg-muted transition-colors">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground truncate">{output.name}</span>
                        <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                          {output.type}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">{output.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        output.status === 'completed' 
                          ? 'border-success text-success bg-success/10'
                          : output.status === 'review'
                          ? 'border-warning text-warning bg-warning/10'
                          : 'border-muted text-muted-foreground bg-muted/50'
                      }`}
                    >
                      {output.status}
                    </Badge>
                  </div>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Alerts & Pending Actions */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-warning" />
            Alerts & Pending Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {alerts.map((alert, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
              <div className="flex items-center gap-3">
                {alert.type === 'warning' && <AlertCircle className="w-5 h-5 text-warning" />}
                {alert.type === 'info' && <Activity className="w-5 h-5 text-accent" />}
                {alert.type === 'pending' && <Clock className="w-5 h-5 text-primary" />}
                <span className="text-sm text-foreground">{alert.message}</span>
              </div>
              <Button size="sm" variant="outline" className="border-border text-primary hover:bg-card">
                {alert.action}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}