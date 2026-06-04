import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { CheckCircle, Clock, Database, Shield, FileText, Sparkles, TrendingUp, Lock } from "lucide-react";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

const generationSteps = [
  { id: 1, name: "Analyzing Sources", description: "Processing internal documents and extracting context", duration: 2000 },
  { id: 2, name: "Extracting Requirements", description: "Identifying technical specifications and constraints", duration: 2500 },
  { id: 3, name: "Aligning Policies", description: "Validating compliance with procurement guidelines", duration: 1800 },
  { id: 4, name: "Generating Sections", description: "Drafting RFP content from validated sources", duration: 3000 },
  { id: 5, name: "Validating Compliance", description: "Final compliance and quality assurance checks", duration: 1500 },
];

export default function AIGeneration({ onNext, workspaceData }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Simulate generation process
    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < generationSteps.length) {
        setCurrentStep(stepIndex + 1);
        setProgress(((stepIndex + 1) / generationSteps.length) * 100);
        stepIndex++;
      } else {
        clearInterval(interval);
        // Auto-advance to next step after completion
        setTimeout(() => onNext({ generated: true }), 1000);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [onNext]);

  const isGenerating = currentStep < generationSteps.length;
  const isComplete = currentStep === generationSteps.length;
  const currentStepName = currentStep > 0 ? generationSteps[currentStep - 1]?.name : "Initializing";

  return (
    <div className="min-h-[calc(100vh-13rem)] bg-background">
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* PROGRESS SECTION - Full Width, Inline, No Floating */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        isComplete 
                          ? "bg-gradient-to-br from-[#10b981] to-[#059669]" 
                          : "bg-gradient-to-br from-accent to-[#14b8a6]"
                      }`}>
                        {isComplete ? (
                          <CheckCircle className="w-6 h-6 text-foreground" />
                        ) : (
                          <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        )}
                      </div>
                      {isGenerating && (
                        <div className="absolute -right-1 -top-1">
                          <div className="w-3 h-3 rounded-full bg-accent animate-ping"></div>
                          <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-accent"></div>
                        </div>
                      )}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">
                        {isComplete ? "Generation Complete" : "Generation in Progress"}
                      </h2>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {isComplete 
                          ? "RFP successfully generated from internal sources"
                          : `Step ${currentStep} of ${generationSteps.length} — ${currentStepName}`
                        }
                      </p>
                    </div>
                  </div>
                </div>
                <Badge variant="outline" className={`${
                  isComplete 
                    ? "border-success text-success bg-success/10" 
                    : "border-accent text-accent bg-accent/10"
                } flex-shrink-0`}>
                  <Shield className="w-3 h-3 mr-1.5" />
                  {isComplete ? "Secure Generation Complete" : "Grounded Generation"}
                </Badge>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Overall Progress</span>
                  <span className="text-accent font-semibold">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-3" />
              </div>

              {/* Status Info */}
              <div className="flex items-center gap-6 pt-2 text-xs text-muted-foreground border-t border-border">
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  <span>Processing {workspaceData.selectedSources?.length || 23} internal documents</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>Applying Defence Procurement Policy Pack</span>
                </div>
                {isGenerating && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Est. {Math.ceil((generationSteps.length - currentStep) * 2)} seconds remaining</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* PROCESSING PIPELINE - Main Content */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Processing Pipeline</h3>
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-xs text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-md hover:bg-primary/10"
              >
                {showDetails ? "Hide Details" : "Show Details"}
              </button>
            </div>
            
            <div className="space-y-3">
              {generationSteps.map((step, idx) => {
                const isStepComplete = currentStep > idx;
                const isStepActive = currentStep === idx + 1;
                const isStepPending = currentStep <= idx;

                return (
                  <div
                    key={step.id}
                    className={`relative flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                      isStepComplete
                        ? "bg-success/10 border border-success"
                        : isStepActive
                        ? "bg-accent/10 border border-accent"
                        : "bg-muted border border-border"
                    }`}
                  >
                    {/* Step Icon */}
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                        isStepComplete
                          ? "bg-success"
                          : isStepActive
                          ? "bg-accent"
                          : "bg-secondary"
                      }`}
                    >
                      {isStepComplete ? (
                        <CheckCircle className="w-5 h-5 text-foreground" />
                      ) : isStepActive ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Clock className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-semibold text-sm ${
                          isStepComplete || isStepActive ? "text-foreground" : "text-muted-foreground"
                        }`}>
                          {step.name}
                        </h4>
                      </div>
                      
                      {showDetails && (
                        <p className={`text-xs mt-1 ${
                          isStepComplete || isStepActive ? "text-muted-foreground" : "text-muted-foreground/50"
                        }`}>
                          {step.description}
                        </p>
                      )}
                    </div>

                    {/* Status Badge */}
                    <div className="flex-shrink-0">
                      {isStepActive && (
                        <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px]">
                          Processing...
                        </Badge>
                      )}
                      {isStepComplete && (
                        <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Complete
                        </Badge>
                      )}
                      {isStepPending && !isStepActive && (
                        <Badge variant="outline" className="border-border text-muted-foreground bg-transparent text-[10px]">
                          Pending
                        </Badge>
                      )}
                    </div>

                    {/* Active Indicator */}
                    {isStepActive && (
                      <div className="absolute -right-1 -top-1 w-2.5 h-2.5">
                        <div className="absolute w-2.5 h-2.5 rounded-full bg-accent animate-ping"></div>
                        <div className="absolute w-2.5 h-2.5 rounded-full bg-accent"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* INFORMATION GRID - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Sources Being Used */}
          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Sources Used</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                  <span className="text-sm text-muted-foreground">Internal Documents</span>
                  <span className="text-foreground font-semibold">
                    {workspaceData.selectedSources?.length || 23}
                  </span>
                </div>
                {currentStep >= 2 && (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                    <span className="text-sm text-muted-foreground">Citations Added</span>
                    <span className="text-accent font-semibold">
                      {Math.min(currentStep * 8, 42)}
                    </span>
                  </div>
                )}
                {currentStep >= 2 && (
                  <div className="bg-success/10 border border-success rounded-lg p-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-xs text-success">All sources verified</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Policy Compliance */}
          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-success" />
                </div>
                <h3 className="font-semibold text-foreground">Compliance</h3>
              </div>
              <div className="space-y-3">
                <div className="text-xs text-foreground p-3 rounded-lg bg-muted border border-border">
                  Defence Procurement Circular 17-B
                </div>
                {currentStep >= 3 && (
                  <>
                    <div className="flex items-center gap-2 text-sm p-2 rounded-lg bg-success/10">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-success">Policy Aligned</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm p-2 rounded-lg bg-success/10">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-success">Mandatory Clauses</span>
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Output Configuration */}
          <Card className="bg-card border-border">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground">Output</h3>
              </div>
              <div className="space-y-3">
                <div className="text-xs text-foreground p-3 rounded-lg bg-muted border border-border">
                  Standard RFP Template
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                  <span className="text-xs text-muted-foreground">Classification</span>
                  <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                    RESTRICTED
                  </Badge>
                </div>
                {currentStep >= 4 && (
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                    <span className="text-xs text-muted-foreground">Sections Generated</span>
                    <span className="text-accent font-semibold text-sm">8/8</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SECURITY NOTICE */}
        {isGenerating && (
          <Card className="bg-accent/5 border-accent">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-foreground mb-1.5">Secure Air-Gapped Generation</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Generation is restricted to selected internal sources only. No external data is being accessed. 
                    All content is being validated against your organization's compliance policies in real-time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* COMPLETION MESSAGE */}
        {isComplete && (
          <Card className="bg-success/5 border-success">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-foreground mb-2">Ready for Review & Editing</h4>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Your RFP has been successfully generated with 8 complete sections, 42 citations from internal sources, 
                    and full compliance validation. You can now review, edit, and refine the content in the next step.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <div className="flex items-center gap-2 text-success">
                      <CheckCircle className="w-4 h-4" />
                      <span>All quality checks passed</span>
                    </div>
                    <div className="flex items-center gap-2 text-success">
                      <CheckCircle className="w-4 h-4" />
                      <span>Compliance validated</span>
                    </div>
                    <div className="flex items-center gap-2 text-success">
                      <CheckCircle className="w-4 h-4" />
                      <span>Ready for deployment</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
