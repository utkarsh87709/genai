import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Activity, TrendingUp, Database, Cpu, HardDrive, Zap,
  CheckCircle, AlertTriangle
} from "lucide-react";

export default function SystemHealthPerformance() {
  const metrics = {
    responseTime: "1.2s",
    queryLatency: "850ms",
    modelLoad: 68,
    storageUsage: 45,
    systemUptime: "99.98%",
    errorRate: "0.02%"
  };

  const performanceTrends = [
    { hour: "00:00", queries: 45, latency: 800 },
    { hour: "04:00", queries: 32, latency: 750 },
    { hour: "08:00", queries: 145, latency: 900 },
    { hour: "12:00", queries: 198, latency: 1100 },
    { hour: "16:00", queries: 167, latency: 950 },
    { hour: "20:00", queries: 89, latency: 820 },
  ];

  const systemComponents = [
    { name: "LLM Service", status: "healthy", uptime: "99.99%", load: 68 },
    { name: "Knowledge Base", status: "healthy", uptime: "100%", load: 45 },
    { name: "Authentication Service", status: "healthy", uptime: "100%", load: 12 },
    { name: "Ingestion Pipeline", status: "warning", uptime: "98.5%", load: 78 },
  ];

  const alerts = [
    { severity: "warning", message: "Ingestion pipeline experiencing high load", time: "15 min ago" },
    { severity: "info", message: "Routine system backup completed", time: "2 hours ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">System Health & Performance</h1>
              <p className="text-muted-foreground">Real-time monitoring and performance analytics</p>
            </div>
            <Badge variant="outline" className="border-success text-success bg-success/10 px-4 py-2">
              <CheckCircle className="w-4 h-4 mr-2" />
              All Systems Healthy
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Top Metrics Row */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Avg Response Time</div>
                  <div className="text-xl font-semibold text-foreground">{metrics.responseTime}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent flex items-center justify-center">
                  <Activity className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Query Latency</div>
                  <div className="text-xl font-semibold text-foreground">{metrics.queryLatency}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/10 border border-success flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">System Uptime</div>
                  <div className="text-xl font-semibold text-success">{metrics.systemUptime}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/10 border border-success flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Error Rate</div>
                  <div className="text-xl font-semibold text-success">{metrics.errorRate}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Performance Chart */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Performance Trends (24 Hours)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Query Volume Chart */}
                  <div>
                    <div className="text-xs text-muted-foreground mb-3">Query Volume</div>
                    <div className="flex items-end gap-2 h-32">
                      {performanceTrends.map((data, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full bg-muted rounded-t relative" style={{ height: `${(data.queries / 200) * 100}%` }}>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary to-accent rounded-t"></div>
                          </div>
                          <div className="text-[10px] text-muted-foreground">{data.hour}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>0</span>
                      <span>100</span>
                      <span>200 queries</span>
                    </div>
                  </div>

                  {/* Latency Chart */}
                  <div>
                    <div className="text-xs text-muted-foreground mb-3">Average Latency</div>
                    <div className="flex items-end gap-2 h-24">
                      {performanceTrends.map((data, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full bg-muted rounded-t relative" style={{ height: `${(data.latency / 1200) * 100}%` }}>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#f59e0b] to-[#10b981] rounded-t"></div>
                          </div>
                          <div className="text-[10px] text-muted-foreground">{data.hour}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>0ms</span>
                      <span>600ms</span>
                      <span>1200ms</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resource Usage */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Cpu className="w-5 h-5 text-accent" />
                Resource Usage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Model Load</span>
                  <span className="text-sm font-semibold text-foreground">{metrics.modelLoad}%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${metrics.modelLoad}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Storage Usage</span>
                  <span className="text-sm font-semibold text-foreground">{metrics.storageUsage}%</span>
                </div>
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#10b981] to-accent"
                    style={{ width: `${metrics.storageUsage}%` }}
                  ></div>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-2 rounded bg-muted">
                    <Cpu className="w-4 h-4 text-primary" />
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground">CPU Usage</div>
                      <div className="text-sm font-semibold text-foreground">42%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-muted">
                    <Database className="w-4 h-4 text-accent" />
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground">Memory</div>
                      <div className="text-sm font-semibold text-foreground">68%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded bg-muted">
                    <HardDrive className="w-4 h-4 text-success" />
                    <div className="flex-1">
                      <div className="text-xs text-muted-foreground">Disk I/O</div>
                      <div className="text-sm font-semibold text-foreground">28%</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Components Status */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <Activity className="w-5 h-5 text-success" />
              System Components
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {systemComponents.map((component, idx) => (
                <div key={idx} className={`p-4 rounded-lg border ${
                  component.status === "healthy"
                    ? "bg-success/5 border-success"
                    : "bg-warning/5 border-warning"
                }`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-sm font-medium text-foreground">{component.name}</span>
                    {component.status === "healthy" ? (
                      <CheckCircle className="w-4 h-4 text-success" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-warning" />
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Uptime</span>
                      <span className={component.status === "healthy" ? "text-success" : "text-warning"}>
                        {component.uptime}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Load</span>
                        <span className="text-foreground">{component.load}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            component.status === "healthy" ? "bg-success" : "bg-warning"
                          }`}
                          style={{ width: `${component.load}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Recent Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {alerts.map((alert, idx) => (
                <div 
                  key={idx}
                  className={`p-3 rounded-lg border ${
                    alert.severity === "warning"
                      ? "bg-warning/10 border-warning"
                      : "bg-accent/10 border-accent"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {alert.severity === "warning" ? (
                      <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                    ) : (
                      <Activity className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <div className="text-sm text-foreground mb-1">{alert.message}</div>
                      <div className="text-xs text-muted-foreground">{alert.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
