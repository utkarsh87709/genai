import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Shield, Lock, FileText, AlertTriangle, Database,
  CheckCircle, Settings, Info
} from "lucide-react";

export default function PolicyConfiguration() {
  const [rules, setRules] = useState([
    { 
      id: 1, 
      name: "Citation Enforcement", 
      enabled: true, 
      category: "output",
      description: "Block generation without valid source citations",
      impact: "All outputs must reference internal documents"
    },
    { 
      id: 2, 
      name: "Approved Sources Only", 
      enabled: true, 
      category: "data",
      description: "Restrict generation to approved knowledge base only",
      impact: "External sources and user uploads blocked"
    },
    { 
      id: 3, 
      name: "Latest Policy Versions", 
      enabled: true, 
      category: "policy",
      description: "Enforce use of current policy document versions",
      impact: "System alerts on outdated policy references"
    },
    { 
      id: 4, 
      name: "Classification Validation", 
      enabled: true, 
      category: "access",
      description: "Verify user clearance before document access",
      impact: "Users limited to their clearance level"
    },
    { 
      id: 5, 
      name: "Mandatory Compliance Check", 
      enabled: true, 
      category: "policy",
      description: "Auto-run compliance validation on all outputs",
      impact: "Documents flagged if non-compliant"
    },
    { 
      id: 6, 
      name: "Audit Trail Logging", 
      enabled: true, 
      category: "audit",
      description: "Log all user actions and system events",
      impact: "Complete activity history maintained"
    },
    { 
      id: 7, 
      name: "Restrict Sensitive Terms", 
      enabled: true, 
      category: "model",
      description: "Block generation containing restricted terminology",
      impact: "Output filtered for prohibited terms"
    },
    { 
      id: 8, 
      name: "Dual Approval for Export", 
      enabled: false, 
      category: "access",
      description: "Require secondary approval for document export",
      impact: "Two-person rule for document export"
    },
  ]);

  const toggleRule = (id: number) => {
    setRules(rules.map(rule => 
      rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
    ));
  };

  const categoryIcons = {
    data: Database,
    access: Lock,
    policy: Shield,
    output: FileText,
    model: Settings,
    audit: CheckCircle
  };

  const categoryColors = {
    data: "text-primary",
    access: "text-warning",
    policy: "text-success",
    output: "text-accent",
    model: "text-muted-foreground",
    audit: "text-success"
  };

  const categories = [
    { id: "data", name: "Data Access Control", count: rules.filter(r => r.category === "data").length },
    { id: "access", name: "Classification & Access", count: rules.filter(r => r.category === "access").length },
    { id: "policy", name: "Policy Compliance", count: rules.filter(r => r.category === "policy").length },
    { id: "output", name: "Output Restrictions", count: rules.filter(r => r.category === "output").length },
    { id: "model", name: "Model Behavior", count: rules.filter(r => r.category === "model").length },
    { id: "audit", name: "Audit & Logging", count: rules.filter(r => r.category === "audit").length },
  ];

  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredRules = selectedCategory === "all" 
    ? rules 
    : rules.filter(r => r.category === selectedCategory);

  const enabledCount = rules.filter(r => r.enabled).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Policy & Guardrail Configuration</h1>
              <p className="text-muted-foreground">Define system-wide rules and behavioral constraints (Administrator Access)</p>
            </div>
            <div className="flex gap-3">
              <Badge variant="outline" className="border-success text-success bg-success/10 px-4">
                {enabledCount} / {rules.length} Rules Active
              </Badge>
              <Badge variant="outline" className="border-warning text-warning bg-warning/10 px-4">
                Admin Mode
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left - Policy Categories */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Policy Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    selectedCategory === "all"
                      ? "bg-primary/10 border border-primary"
                      : "bg-muted hover:bg-muted border border-border"
                  }`}
                >
                  <span className="text-sm text-foreground">All Rules</span>
                  <Badge variant="outline" className="border-border text-muted-foreground">
                    {rules.length}
                  </Badge>
                </button>
                {categories.map((cat) => {
                  const Icon = categoryIcons[cat.id as keyof typeof categoryIcons];
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        selectedCategory === cat.id
                          ? "bg-primary/10 border border-primary"
                          : "bg-muted hover:bg-muted border border-border"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${categoryColors[cat.id as keyof typeof categoryColors]}`} />
                      <span className="text-sm text-foreground flex-1 text-left">{cat.name}</span>
                      <Badge variant="outline" className="border-border text-muted-foreground">
                        {cat.count}
                      </Badge>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Active Rules</span>
                  <span className="text-sm text-success font-semibold">{enabledCount}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Inactive Rules</span>
                  <span className="text-sm text-muted-foreground font-semibold">{rules.length - enabledCount}</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Last Modified</span>
                  <span className="text-sm text-foreground">Today</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Rule Configuration */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">
                  {selectedCategory === "all" 
                    ? "All System Rules" 
                    : categories.find(c => c.id === selectedCategory)?.name}
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-1">
                  Configure guardrails and policy enforcement rules
                </p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[650px] pr-4">
                  <div className="space-y-4">
                    {filteredRules.map((rule) => {
                      const Icon = categoryIcons[rule.category as keyof typeof categoryIcons];
                      return (
                        <div
                          key={rule.id}
                          className={`p-4 rounded-lg border ${
                            rule.enabled
                              ? "bg-success/5 border-success"
                              : "bg-muted border-border"
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              rule.enabled
                                ? "bg-success/10 border border-success"
                                : "bg-secondary border border-border"
                            }`}>
                              <Icon className={`w-5 h-5 ${
                                rule.enabled ? "text-success" : "text-muted-foreground"
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-2">
                                <div className="font-medium text-foreground">{rule.name}</div>
                                <Switch 
                                  checked={rule.enabled} 
                                  onCheckedChange={() => toggleRule(rule.id)} 
                                />
                              </div>
                              <div className="text-sm text-muted-foreground mb-3">{rule.description}</div>
                              <div className="bg-card p-3 rounded border border-border">
                                <div className="flex items-start gap-2">
                                  <Info className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                  <div>
                                    <div className="text-xs text-muted-foreground mb-1">Impact:</div>
                                    <div className="text-xs text-foreground">{rule.impact}</div>
                                  </div>
                                </div>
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
          </div>

          {/* Right - Impact Preview */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Impact Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-2 mb-2">
                    <Shield className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-foreground font-medium">Active Protections</div>
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    With current configuration, the system enforces citation-only generation, 
                    blocks external sources, and validates all outputs against policy requirements.
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-foreground font-medium">User Impact</div>
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    Users can only generate from approved internal sources. All outputs will 
                    be validated before export. Dual approval for export is currently disabled.
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-foreground font-medium">Compliance Status</div>
                  </div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    Current configuration meets all defence-grade requirements for air-gapped 
                    AI systems with full auditability and traceability.
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Simulation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-xs text-muted-foreground mb-2">Example User Action:</div>
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="text-xs text-foreground mb-3">
                    "User generates RFP from 5 internal sources"
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-success flex-shrink-0 mt-0.5" />
                      <div className="text-[10px] text-muted-foreground">Citation enforcement applied</div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-success flex-shrink-0 mt-0.5" />
                      <div className="text-[10px] text-muted-foreground">Source validation passed</div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-success flex-shrink-0 mt-0.5" />
                      <div className="text-[10px] text-muted-foreground">Compliance check executed</div>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-3 h-3 text-success flex-shrink-0 mt-0.5" />
                      <div className="text-[10px] text-muted-foreground">Audit log entry created</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full bg-success hover:bg-success/90 text-foreground">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Save Configuration
                </Button>
                <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                  Reset to Defaults
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
