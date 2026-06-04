import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Progress } from "./ui/progress";
import { 
  CheckCircle, AlertTriangle, XCircle, Shield, FileText, 
  RefreshCw, Eye, Wand2, CheckSquare
} from "lucide-react";

export default function ComplianceValidation() {
  const complianceScore = 92;

  const complianceMetrics = [
    { name: "Policy Alignment", score: 95, status: "pass" },
    { name: "Clause Completeness", score: 88, status: "warning" },
    { name: "Terminology Consistency", score: 90, status: "pass" },
    { name: "Citation Coverage", score: 96, status: "pass" }
  ];

  const sectionValidation = [
    { section: "1. Executive Summary", status: "compliant", issues: [] },
    { section: "2. Scope of Work", status: "compliant", issues: [] },
    { 
      section: "3. Technical Requirements", 
      status: "warning", 
      issues: ["Missing mandatory clause from Policy 17-B"] 
    },
    { section: "4. Compliance & Security", status: "compliant", issues: [] },
    { 
      section: "5. Evaluation Criteria", 
      status: "warning", 
      issues: ["Terminology mismatch with approved glossary"] 
    },
    { section: "6. Submission Guidelines", status: "compliant", issues: [] },
    { section: "7. Terms & Conditions", status: "compliant", issues: [] }
  ];

  const detectedIssues = [
    {
      severity: "high",
      type: "Missing Mandatory Clause",
      description: "Defence Procurement Circular 17-B requires explicit conflict of interest declaration clause",
      location: "Section 3: Technical Requirements",
      policy: "Defence Procurement Circular 17-B",
      recommendation: "Insert pre-approved clause template from policy document",
      autoFixAvailable: true
    },
    {
      severity: "medium",
      type: "Terminology Mismatch",
      description: "Use of deprecated term 'vendor' instead of approved term 'supplier'",
      location: "Section 5: Evaluation Criteria",
      policy: "Approved Terminology Glossary v3.2",
      recommendation: "Replace all instances of 'vendor' with 'supplier'",
      autoFixAvailable: true
    },
    {
      severity: "low",
      type: "Incomplete Evaluation Criteria",
      description: "Financial evaluation weightage not explicitly stated",
      location: "Section 5: Evaluation Criteria",
      policy: "Procurement Best Practices",
      recommendation: "Add explicit percentage breakdown for evaluation criteria",
      autoFixAvailable: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Compliance Validation Dashboard</h1>
              <p className="text-muted-foreground">Document compliance status and policy alignment verification</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                <Eye className="w-4 h-4 mr-2" />
                View Full Report
              </Button>
              <Button className="bg-success hover:bg-success/90 text-foreground">
                <CheckSquare className="w-4 h-4 mr-2" />
                Mark as Reviewed
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left - Document Sections */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Section Validation</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">Click section to view details</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-2">
                    {sectionValidation.map((item, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                          item.status === "compliant"
                            ? "bg-success/10 border-success hover:bg-success/20"
                            : "bg-warning/10 border-warning hover:bg-warning/20"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {item.status === "compliant" ? (
                            <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground mb-1">{item.section}</div>
                            {item.issues.length > 0 ? (
                              <div className="text-xs text-warning">{item.issues.length} issue(s) found</div>
                            ) : (
                              <div className="text-xs text-success">Compliant</div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Center - Compliance Summary */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Overall Compliance Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="relative inline-flex items-center justify-center">
                    <svg className="w-32 h-32">
                      <circle
                        className="text-muted-foreground"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                        r="56"
                        cx="64"
                        cy="64"
                      />
                      <circle
                        className="text-success"
                        strokeWidth="8"
                        strokeDasharray={2 * Math.PI * 56}
                        strokeDashoffset={2 * Math.PI * 56 * (1 - complianceScore / 100)}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="56"
                        cx="64"
                        cy="64"
                        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                      />
                    </svg>
                    <div className="absolute">
                      <div className="text-4xl font-semibold text-success">{complianceScore}%</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Badge variant="outline" className="border-success text-success bg-success/10">
                      <Shield className="w-3 h-3 mr-1.5" />
                      Good Compliance
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  {complianceMetrics.map((metric, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{metric.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-foreground font-medium">{metric.score}%</span>
                          {metric.status === "pass" ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-warning" />
                          )}
                        </div>
                      </div>
                      <Progress value={metric.score} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                  <Wand2 className="w-4 h-4 mr-2" />
                  Auto-Fix All Issues
                </Button>
                <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate Flagged Sections
                </Button>
                <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                  <FileText className="w-4 h-4 mr-2" />
                  Export Compliance Report
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Validation Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Sections Reviewed</span>
                  <span className="text-sm text-foreground">7/7</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Policies Checked</span>
                  <span className="text-sm text-foreground">5</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Issues Found</span>
                  <span className="text-sm text-warning">3</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-muted">
                  <span className="text-sm text-muted-foreground">Auto-Fixable</span>
                  <span className="text-sm text-success">2</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right - Issues & Recommendations */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Detected Issues & Recommendations</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">{detectedIssues.length} issue(s) require attention</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[680px]">
                  <div className="space-y-4">
                    {detectedIssues.map((issue, idx) => (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border ${
                          issue.severity === "high"
                            ? "bg-destructive/10 border-destructive"
                            : issue.severity === "medium"
                            ? "bg-warning/10 border-warning"
                            : "bg-muted/50 border-muted"
                        }`}
                      >
                        <div className="flex items-start gap-2 mb-3">
                          {issue.severity === "high" ? (
                            <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                          ) : issue.severity === "medium" ? (
                            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge 
                                variant="outline" 
                                className={`text-[10px] ${
                                  issue.severity === "high"
                                    ? "border-destructive text-destructive bg-destructive/10"
                                    : issue.severity === "medium"
                                    ? "border-warning text-warning bg-warning/10"
                                    : "border-muted text-muted-foreground bg-muted/50"
                                }`}
                              >
                                {issue.severity.toUpperCase()}
                              </Badge>
                              {issue.autoFixAvailable && (
                                <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px]">
                                  Auto-Fix Available
                                </Badge>
                              )}
                            </div>
                            <div className="font-medium text-foreground text-sm mb-2">{issue.type}</div>
                            <div className="text-xs text-muted-foreground mb-2">{issue.description}</div>
                            <div className="flex flex-col gap-1 text-xs mb-3">
                              <div className="flex items-start gap-2">
                                <span className="text-muted-foreground min-w-[60px]">Location:</span>
                                <span className="text-foreground">{issue.location}</span>
                              </div>
                              <div className="flex items-start gap-2">
                                <span className="text-muted-foreground min-w-[60px]">Policy:</span>
                                <span className="text-foreground">{issue.policy}</span>
                              </div>
                            </div>
                            <div className="bg-card p-3 rounded border border-border mb-3">
                              <div className="text-xs text-muted-foreground mb-1">Recommendation:</div>
                              <div className="text-xs text-foreground">{issue.recommendation}</div>
                            </div>
                            <div className="flex gap-2">
                              {issue.autoFixAvailable && (
                                <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground h-8 text-xs">
                                  <Wand2 className="w-3 h-3 mr-1.5" />
                                  Apply Fix
                                </Button>
                              )}
                              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                                <Eye className="w-3 h-3 mr-1.5" />
                                View Section
                              </Button>
                            </div>
                          </div>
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
