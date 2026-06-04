import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Badge } from "../ui/badge";
import { CheckCircle, Shield, FileText, ChevronRight } from "lucide-react";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

export default function CreateWorkspace({ onNext, workspaceData }: Props) {
  const [workspaceName, setWorkspaceName] = useState(workspaceData.workspaceName || "");
  const [department, setDepartment] = useState(workspaceData.department || "");
  const [projectType, setProjectType] = useState(workspaceData.projectType || "");
  const [classification, setClassification] = useState(workspaceData.classification || "");
  const [objective, setObjective] = useState(workspaceData.objective || "");
  const [strictCompliance, setStrictCompliance] = useState(workspaceData.strictCompliance ?? true);
  const [citationOnly, setCitationOnly] = useState(workspaceData.citationOnly ?? true);
  const [includeLegacy, setIncludeLegacy] = useState(workspaceData.includeLegacy ?? true);
  const [includePolicy, setIncludePolicy] = useState(workspaceData.includePolicy ?? true);

  const handleCreate = () => {
    onNext({
      workspaceName,
      department,
      projectType,
      classification,
      objective,
      strictCompliance,
      citationOnly,
      includeLegacy,
      includePolicy,
    });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Define Procurement Context</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Initialize your procurement workspace with project details and security parameters
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Workspace Name */}
              <div className="space-y-2">
                <Label htmlFor="workspace-name" className="text-foreground">
                  Workspace Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="workspace-name"
                  placeholder="e.g., Naval Communications Upgrade — RFP Draft"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              {/* Department and Project Type */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department" className="text-foreground">
                    Department <span className="text-destructive">*</span>
                  </Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger id="department" className="bg-muted border-border text-foreground">
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="procurement">Procurement</SelectItem>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="joint">Joint Operations</SelectItem>
                      <SelectItem value="it">IT & Communications</SelectItem>
                      <SelectItem value="security">Security & Compliance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="project-type" className="text-foreground">
                    Project Type <span className="text-destructive">*</span>
                  </Label>
                  <Select value={projectType} onValueChange={setProjectType}>
                    <SelectTrigger id="project-type" className="bg-muted border-border text-foreground">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equipment">Equipment</SelectItem>
                      <SelectItem value="software">Software</SelectItem>
                      <SelectItem value="infrastructure">Infrastructure</SelectItem>
                      <SelectItem value="mixed">Mixed (Hardware + Software)</SelectItem>
                      <SelectItem value="services">Professional Services</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Classification */}
              <div className="space-y-2">
                <Label htmlFor="classification" className="text-foreground">
                  Security Classification <span className="text-destructive">*</span>
                </Label>
                <Select value={classification} onValueChange={setClassification}>
                  <SelectTrigger id="classification" className="bg-muted border-border text-foreground">
                    <SelectValue placeholder="Select classification level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internal">INTERNAL</SelectItem>
                    <SelectItem value="restricted">RESTRICTED</SelectItem>
                    <SelectItem value="confidential">CONFIDENTIAL</SelectItem>
                    <SelectItem value="secret">SECRET</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Objective */}
              <div className="space-y-2">
                <Label htmlFor="objective" className="text-foreground">
                  Procurement Objective <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="objective"
                  placeholder="e.g., Upgrade communication systems across naval units with secure relay capability"
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="bg-muted border-border text-foreground placeholder:text-muted-foreground min-h-[100px]"
                />
                <p className="text-xs text-muted-foreground">
                  Provide a clear, concise description of what you're procuring and why
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Generation Options */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Generation Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground mb-1">
                    Enable Strict Compliance Mode
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Enforces all mandatory policy requirements and clauses
                  </p>
                </div>
                <Switch checked={strictCompliance} onCheckedChange={setStrictCompliance} />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground mb-1">
                    Citation-Only Generation
                  </div>
                  <p className="text-xs text-muted-foreground">
                    All content must be grounded in selected internal sources
                  </p>
                </div>
                <Switch checked={citationOnly} onCheckedChange={setCitationOnly} />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground mb-1">Include Legacy RFPs</div>
                  <p className="text-xs text-muted-foreground">Use previous RFPs as structural templates</p>
                </div>
                <Switch checked={includeLegacy} onCheckedChange={setIncludeLegacy} />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                <div className="flex-1">
                  <div className="text-sm font-medium text-foreground mb-1">
                    Include Policy Circulars
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Reference current procurement policies and guidelines
                  </p>
                </div>
                <Switch checked={includePolicy} onCheckedChange={setIncludePolicy} />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <Button
              onClick={handleCreate}
              disabled={!workspaceName || !department || !projectType || !classification || !objective}
              className="bg-primary hover:bg-primary/90 text-foreground"
            >
              Create Workspace & Continue
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Right Info Panel */}
        <div className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">What This Workspace Enables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm mb-1">
                    AI-Assisted RFP Drafting
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Generate comprehensive RFP documents using internal knowledge base and legacy templates
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-success/10 border border-success flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-success" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm mb-1">
                    Policy-Compliant Generation
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Automatic compliance validation against current procurement policies and regulations
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm mb-1">
                    Source-Grounded Outputs
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Every statement traced back to internal documents with full citation transparency
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-warning/10 border border-warning flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-warning" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm mb-1">
                    Audit-Ready Documentation
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Complete traceability log and compliance report for approval workflows
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Security Notice</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Badge variant="outline" className="w-full justify-center border-accent text-accent bg-accent/10">
                Air-Gapped Environment
              </Badge>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All generation happens within the secure perimeter. No external APIs or cloud services are used.
                Your data remains completely isolated.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
