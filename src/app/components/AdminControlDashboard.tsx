import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  Shield, Database, Activity, CheckCircle, AlertTriangle,
  Cpu, TrendingUp, Users, FileText, Eye, Settings, Bell
} from "lucide-react";
import { Link } from "react-router";

export default function AdminControlDashboard() {
  const systemStatus = {
    airGapped: "Active",
    externalConnectivity: "Disabled",
    securityStatus: "Secure",
    lastSystemCheck: "2 minutes ago"
  };

  const modelStatus = {
    llm: { version: "GPT-4-Turbo-Defense-v2.1", status: "Active", updated: "7 days ago" },
    vision: { version: "Vision-Naval-v1.3", status: "Active", updated: "14 days ago" },
    stt: { version: "Whisper-Secure-v2.0", status: "Standby", updated: "21 days ago" }
  };

  const knowledgeBase = {
    totalDocuments: 1247,
    ingestionQueue: 3,
    failedIngestion: 0
  };

  const policyEnforcement = {
    citationEnforcement: true,
    classificationEnforcement: true,
    restrictedAccessViolations: 0
  };

  const usageMetrics = {
    queriesPerDay: 1842,
    documentsGenerated: 127,
    activeUsers: 302
  };

  const alerts = [
    { type: "warning", message: "Model update available for deployment", severity: "medium" },
    { type: "info", message: "3 documents pending ingestion approval", severity: "low" },
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* System Overview */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge variant="outline" className="border-success text-success bg-success/10 px-4 py-2">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  All Systems Operational
                </Badge>
              </div>
              <p className="text-muted-foreground">Air-Gapped GenAI Platform Control Center</p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/admin/alerts">
                <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                  <Bell className="w-4 h-4 mr-2" />
                  Alerts ({alerts.length})
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* System Status Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Shield className="w-5 h-5 text-success" />
                System Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm text-muted-foreground">Air-Gapped</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    {systemStatus.airGapped}
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm text-muted-foreground">External Connectivity</span>
                  <Badge variant="outline" className="border-destructive text-destructive bg-destructive/10">
                    {systemStatus.externalConnectivity}
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm text-muted-foreground">Security Status</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    {systemStatus.securityStatus}
                  </Badge>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Last System Check</span>
                    <span className="text-xs text-success">{systemStatus.lastSystemCheck}</span>
                  </div>
                </div>
              </div>
              <Link to="/admin/system-config">
                <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  <Settings className="w-4 h-4 mr-2" />
                  System Configuration
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Model Status Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary" />
                Model Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-foreground">Active LLM</span>
                    <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                      {modelStatus.llm.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{modelStatus.llm.version}</div>
                  <div className="text-[10px] text-muted-foreground">Updated {modelStatus.llm.updated}</div>
                </div>

                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-foreground">Vision Model</span>
                    <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                      {modelStatus.vision.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{modelStatus.vision.version}</div>
                  <div className="text-[10px] text-muted-foreground">Updated {modelStatus.vision.updated}</div>
                </div>

                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-foreground">Speech-to-Text</span>
                    <Badge variant="outline" className="border-muted text-muted-foreground bg-muted/50 text-[10px]">
                      {modelStatus.stt.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground mb-1">{modelStatus.stt.version}</div>
                  <div className="text-[10px] text-muted-foreground">Updated {modelStatus.stt.updated}</div>
                </div>
              </div>
              <Link to="/admin/model-management">
                <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  <Cpu className="w-4 h-4 mr-2" />
                  Manage Models
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Knowledge Base Status Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Database className="w-5 h-5 text-accent" />
                Knowledge Base Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="text-2xl font-semibold text-foreground mb-1">{knowledgeBase.totalDocuments}</div>
                  <div className="text-xs text-muted-foreground">Total Documents</div>
                </div>
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="text-2xl font-semibold text-warning mb-1">{knowledgeBase.ingestionQueue}</div>
                  <div className="text-xs text-muted-foreground">In Queue</div>
                </div>
                <div className="p-3 rounded-lg bg-muted border border-border col-span-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Failed Ingestion</span>
                    <span className="text-lg font-semibold text-success">{knowledgeBase.failedIngestion}</span>
                  </div>
                </div>
              </div>
              <Link to="/admin/knowledge-lifecycle">
                <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  <Database className="w-4 h-4 mr-2" />
                  Manage Knowledge
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Policy Enforcement Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Shield className="w-5 h-5 text-warning" />
                Policy Enforcement Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm text-muted-foreground">Citation Enforcement</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <span className="text-sm text-muted-foreground">Classification Enforcement</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    Active
                  </Badge>
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-success/10 border border-success">
                    <span className="text-sm text-foreground">Access Violations</span>
                    <span className="text-xl font-semibold text-success">{policyEnforcement.restrictedAccessViolations}</span>
                  </div>
                </div>
              </div>
              <Link to="/admin/security-policy">
                <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  <Shield className="w-4 h-4 mr-2" />
                  Policy Management
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Usage Metrics Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-success" />
                Usage Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-accent" />
                    <span className="text-xs text-muted-foreground">Queries Per Day</span>
                  </div>
                  <div className="text-2xl font-semibold text-foreground">{usageMetrics.queriesPerDay}</div>
                </div>

                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">Documents Generated</span>
                  </div>
                  <div className="text-2xl font-semibold text-foreground">{usageMetrics.documentsGenerated}</div>
                </div>

                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-success" />
                    <span className="text-xs text-muted-foreground">Active Users</span>
                  </div>
                  <div className="text-2xl font-semibold text-foreground">{usageMetrics.activeUsers}</div>
                </div>
              </div>
              <Link to="/admin/analytics">
                <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  <Eye className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Alerts Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Bell className="w-5 h-5 text-warning" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {alerts.map((alert, idx) => (
                  <div 
                    key={idx}
                    className={`p-3 rounded-lg border ${
                      alert.type === "warning"
                        ? "bg-warning/10 border-warning"
                        : "bg-accent/10 border-accent"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {alert.type === "warning" ? (
                        <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                      ) : (
                        <Activity className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm ${alert.type === "warning" ? "text-foreground" : "text-foreground"}`}>
                          {alert.message}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">Severity: {alert.severity}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/admin/alerts">
                <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                  <Bell className="w-4 h-4 mr-2" />
                  View All Alerts
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Quick Access Actions */}
        <div className="mt-6 grid md:grid-cols-4 gap-4">
          <Link to="/admin/model-management">
            <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">Model Management</div>
                    <div className="text-xs text-muted-foreground">Deploy & control models</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/user-access">
            <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-success/10 border border-success flex items-center justify-center">
                    <Users className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">User Management</div>
                    <div className="text-xs text-muted-foreground">Roles & permissions</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/system-health">
            <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent flex items-center justify-center">
                    <Activity className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">System Health</div>
                    <div className="text-xs text-muted-foreground">Performance monitoring</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/admin/deployment">
            <Card className="bg-card border-border hover:border-primary transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-warning/10 border border-warning flex items-center justify-center">
                    <Shield className="w-5 h-5 text-warning" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">Deployment Control</div>
                    <div className="text-xs text-muted-foreground">Air-gapped updates</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}