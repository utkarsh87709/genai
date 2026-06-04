import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { 
  FileText, ChevronRight, CheckCircle, Shield, Settings,
  Layers, Network, GitBranch, X
} from "lucide-react";

export default function EngineeringWorkflow() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [workspaceData, setWorkspaceData] = useState({
    name: "",
    systemType: "",
    domain: "",
    classification: "",
    description: "",
    requirementTraceability: true,
    interfaceMapping: true,
    complianceValidation: true
  });

  const steps = [
    { number: 1, name: "Define System Context", icon: Settings },
    { number: 2, name: "Ingest Sources", icon: FileText },
    { number: 3, name: "System Architecture", icon: Network },
    { number: 4, name: "Extract Requirements", icon: Layers },
    { number: 5, name: "Generate Documents", icon: GitBranch }
  ];

  const documentTypes = [
    { 
      name: "System Requirements Document (SRD)", 
      abbr: "SRD",
      description: "Formal specification of system requirements",
      sections: 7
    },
    { 
      name: "System Design Document (SDD)", 
      abbr: "SDD",
      description: "Detailed architecture and design specifications",
      sections: 8
    },
    { 
      name: "Interface Control Document (ICD)", 
      abbr: "ICD",
      description: "Interface definitions and protocols",
      sections: 5
    }
  ];

  const handleNext = () => {
    if (currentStep === 1 && workspaceData.name && workspaceData.systemType && workspaceData.domain) {
      setCurrentStep(2);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Engineering Document Generation</h1>
              <p className="text-muted-foreground">Create structured technical documentation with AI-powered assistance</p>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => navigate("/dashboard")}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5 mr-2" />
              Exit
            </Button>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;
              
              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className={`flex items-center gap-3 flex-1 ${isActive ? 'opacity-100' : isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-success/10 border-2 border-success' 
                        : isActive 
                        ? 'bg-primary/10 border-2 border-primary'
                        : 'bg-muted border-2 border-border'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle className="w-5 h-5 text-success" />
                      ) : (
                        <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                      )}
                    </div>
                    <div>
                      <div className={`text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                        Step {step.number}
                      </div>
                      <div className={`text-xs ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                        {step.name}
                      </div>
                    </div>
                  </div>
                  {idx < steps.length - 1 && (
                    <ChevronRight className={`w-5 h-5 mx-4 ${isCompleted ? 'text-success' : 'text-muted-foreground'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        {currentStep === 1 && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left - Form */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Step 1 of 5 — Define System Context</CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">
                    Provide essential information about your engineering system
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-foreground">Workspace Name</Label>
                    <Input 
                      placeholder="e.g., Naval Tactical Communication System — SRD"
                      value={workspaceData.name}
                      onChange={(e) => setWorkspaceData({...workspaceData, name: e.target.value})}
                      className="bg-muted border-border text-foreground"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-foreground">System Type</Label>
                      <Select value={workspaceData.systemType} onValueChange={(value) => setWorkspaceData({...workspaceData, systemType: value})}>
                        <SelectTrigger className="bg-muted border-border text-foreground">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="embedded">Embedded</SelectItem>
                          <SelectItem value="networked">Networked</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-foreground">Domain</Label>
                      <Select value={workspaceData.domain} onValueChange={(value) => setWorkspaceData({...workspaceData, domain: value})}>
                        <SelectTrigger className="bg-muted border-border text-foreground">
                          <SelectValue placeholder="Select domain" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="communications">Communications</SelectItem>
                          <SelectItem value="radar">Radar</SelectItem>
                          <SelectItem value="control">Control Systems</SelectItem>
                          <SelectItem value="software">Software</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-foreground">Classification Level</Label>
                    <Select value={workspaceData.classification} onValueChange={(value) => setWorkspaceData({...workspaceData, classification: value})}>
                      <SelectTrigger className="bg-muted border-border text-foreground">
                        <SelectValue placeholder="Select classification" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="internal">INTERNAL</SelectItem>
                        <SelectItem value="restricted">RESTRICTED</SelectItem>
                        <SelectItem value="confidential">CONFIDENTIAL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-foreground">Project Description</Label>
                    <Textarea 
                      placeholder="e.g., Design of secure multi-node communication relay system"
                      value={workspaceData.description}
                      onChange={(e) => setWorkspaceData({...workspaceData, description: e.target.value})}
                      className="bg-muted border-border text-foreground min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border">
                    <div className="text-sm font-medium text-foreground mb-3">Workspace Options</div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <div>
                        <div className="text-sm text-foreground">Enable Requirement Traceability</div>
                        <div className="text-xs text-muted-foreground mt-1">Track requirements through design and validation</div>
                      </div>
                      <Switch 
                        checked={workspaceData.requirementTraceability}
                        onCheckedChange={(checked) => setWorkspaceData({...workspaceData, requirementTraceability: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <div>
                        <div className="text-sm text-foreground">Enable Interface Mapping</div>
                        <div className="text-xs text-muted-foreground mt-1">Map component interfaces and protocols</div>
                      </div>
                      <Switch 
                        checked={workspaceData.interfaceMapping}
                        onCheckedChange={(checked) => setWorkspaceData({...workspaceData, interfaceMapping: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <div>
                        <div className="text-sm text-foreground">Enable Compliance Validation</div>
                        <div className="text-xs text-muted-foreground mt-1">Automatic policy and standard checks</div>
                      </div>
                      <Switch 
                        checked={workspaceData.complianceValidation}
                        onCheckedChange={(checked) => setWorkspaceData({...workspaceData, complianceValidation: checked})}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-between">
                <Button 
                  variant="outline" 
                  onClick={() => navigate("/dashboard")}
                  className="border-border text-muted-foreground hover:text-foreground"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleNext}
                  disabled={!workspaceData.name || !workspaceData.systemType || !workspaceData.domain}
                  className="bg-primary hover:bg-primary/90 text-foreground"
                >
                  Continue to Source Ingestion
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Right - Preview */}
            <div className="space-y-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-base">Document Types</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">
                    Documents that will be generated
                  </p>
                </CardHeader>
                <CardContent className="space-y-3">
                  {documentTypes.map((doc, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-muted border border-border">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-foreground">{doc.abbr}</span>
                            <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                              {doc.sections} sections
                            </Badge>
                          </div>
                          <div className="text-xs text-muted-foreground mb-2">{doc.name}</div>
                          <div className="text-[10px] text-muted-foreground">{doc.description}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-base flex items-center gap-2">
                    <Shield className="w-4 h-4 text-success" />
                    Security Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3 h-3 text-success" />
                    Air-gapped environment
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3 h-3 text-success" />
                    Source citation enforcement
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3 h-3 text-success" />
                    Full audit trail
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="w-3 h-3 text-success" />
                    Requirement traceability
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
