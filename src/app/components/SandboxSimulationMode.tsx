import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Shield, PlayCircle, Database, FileText, CheckCircle, 
  AlertTriangle, Beaker
} from "lucide-react";

export default function SandboxSimulationMode() {
  const syntheticDatasets = [
    { name: "Sample Naval Communication Specs", documents: 12, size: "145 MB", type: "Technical" },
    { name: "Generic RFP Templates", documents: 8, size: "89 MB", type: "Procurement" },
    { name: "Test Compliance Checklists", documents: 5, size: "42 MB", type: "Compliance" },
  ];

  const testScenarios = [
    { name: "Generate Basic SRD", status: "ready", complexity: "Low" },
    { name: "Multi-Source Document Synthesis", status: "ready", complexity: "Medium" },
    { name: "Complex RFP with Compliance Validation", status: "ready", complexity: "High" },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Simulation Mode Banner */}
      <div className="bg-gradient-to-r from-accent/20 to-primary/20 border-2 border-accent p-4 rounded-lg mb-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center">
                <Beaker className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="text-lg font-semibold text-foreground flex items-center gap-2">
                  Simulation Mode Active
                  <Badge variant="outline" className="border-accent text-accent bg-accent/10">
                    SANDBOX
                  </Badge>
                </div>
                <div className="text-sm text-muted-foreground">No production data impacted • Safe testing environment</div>
              </div>
            </div>
            <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
              Exit Sandbox
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Safety Notice */}
        <Card className="bg-card border-accent">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 text-accent flex-shrink-0" />
              <div>
                <div className="font-medium text-foreground mb-1">Protected Testing Environment</div>
                <div className="text-sm text-muted-foreground">
                  This sandbox environment uses synthetic data and isolated processing. All actions are logged for training purposes 
                  but will not affect production systems, real documents, or organizational knowledge bases.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Synthetic Datasets */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                Synthetic Datasets Available
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Pre-loaded test data for experimentation</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {syntheticDatasets.map((dataset, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary flex items-center justify-center flex-shrink-0">
                      <Database className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground text-sm mb-2">{dataset.name}</div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                          {dataset.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{dataset.documents} documents</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{dataset.size}</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted">
                      Load
                    </Button>
                  </div>
                </div>
              ))}
              
              <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                <Database className="w-4 h-4 mr-2" />
                Upload Custom Test Data
              </Button>
            </CardContent>
          </Card>

          {/* Test Scenarios */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-accent" />
                Pre-Configured Test Scenarios
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Ready-to-run simulation workflows</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {testScenarios.map((scenario, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      scenario.complexity === "Low"
                        ? "bg-success/10 border border-success"
                        : scenario.complexity === "Medium"
                        ? "bg-warning/10 border border-warning"
                        : "bg-destructive/10 border border-destructive"
                    }`}>
                      <FileText className={`w-5 h-5 ${
                        scenario.complexity === "Low"
                          ? "text-success"
                          : scenario.complexity === "Medium"
                          ? "text-warning"
                          : "text-destructive"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground text-sm mb-2">{scenario.name}</div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            scenario.complexity === "Low"
                              ? "border-success text-success bg-success/10"
                              : scenario.complexity === "Medium"
                              ? "border-warning text-warning bg-warning/10"
                              : "border-destructive text-destructive bg-destructive/10"
                          }`}
                        >
                          {scenario.complexity} Complexity
                        </Badge>
                        <Badge variant="outline" className="border-success text-success bg-success/10 text-xs">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          {scenario.status}
                        </Badge>
                      </div>
                    </div>
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                      <PlayCircle className="w-4 h-4 mr-1" />
                      Run
                    </Button>
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                Create Custom Scenario
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sandbox Features */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-success/10 border border-success flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-success" />
              </div>
              <div className="font-medium text-foreground mb-2">Isolated Environment</div>
              <div className="text-sm text-muted-foreground">
                Completely isolated from production systems. No risk to real data or organizational knowledge.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-primary" />
              </div>
              <div className="font-medium text-foreground mb-2">Synthetic Data</div>
              <div className="text-sm text-muted-foreground">
                Realistic but synthetic datasets that mirror production data structures without sensitivity.
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="w-12 h-12 rounded-lg bg-accent/10 border border-accent flex items-center justify-center mb-4">
                <PlayCircle className="w-6 h-6 text-accent" />
              </div>
              <div className="font-medium text-foreground mb-2">Unlimited Testing</div>
              <div className="text-sm text-muted-foreground">
                Test any workflow, prompt, or configuration without quota limits or production impact.
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sandbox Limitations Notice */}
        <Card className="bg-card border-warning">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />
              <div>
                <div className="font-medium text-foreground mb-1">Sandbox Limitations</div>
                <div className="text-sm text-muted-foreground">
                  Results generated in sandbox mode cannot be exported to production systems. 
                  To generate official documents, exit sandbox mode and use production workflows.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}