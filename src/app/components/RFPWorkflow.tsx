import { useState } from "react";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import CreateWorkspace from "./rfp-workflow/CreateWorkspace";
import SourceSelection from "./rfp-workflow/SourceSelection";
import DefineStructure from "./rfp-workflow/DefineStructure";
import AIGeneration from "./rfp-workflow/AIGeneration";
import ReviewRFP from "./rfp-workflow/ReviewRFP";
import DeltaAnalysis from "./rfp-workflow/DeltaAnalysis";
import Finalization from "./rfp-workflow/Finalization";

const steps = [
  { id: 1, name: "Define Context", component: CreateWorkspace },
  { id: 2, name: "Select Sources", component: SourceSelection },
  { id: 3, name: "Configure RFP", component: DefineStructure },
  { id: 4, name: "Generate", component: AIGeneration },
  { id: 5, name: "Review & Edit", component: ReviewRFP },
  { id: 6, name: "Compare", component: DeltaAnalysis },
  { id: 7, name: "Finalize", component: Finalization },
];

export default function RFPWorkflow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [workspaceData, setWorkspaceData] = useState<any>({});

  const CurrentStepComponent = steps[currentStep - 1].component;
  const progressPercentage = ((currentStep - 1) / (steps.length - 1)) * 100;

  const handleNext = (data?: any) => {
    if (data) {
      setWorkspaceData({ ...workspaceData, ...data });
    }
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGoToStep = (stepId: number) => {
    setCurrentStep(stepId);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Progress Bar */}
      <div className="bg-card border-b border-border py-4 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-semibold text-foreground">RFP Generation Workflow</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Step {currentStep} of {steps.length} — {steps[currentStep - 1].name}
              </p>
            </div>
            <Badge variant="outline" className="border-accent text-accent bg-accent/10">
              Air-Gapped Secure Generation
            </Badge>
          </div>

          {/* Step Indicators */}
          <div className="flex items-center gap-2">
            {steps.map((step, idx) => (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  onClick={() => currentStep > step.id && handleGoToStep(step.id)}
                  disabled={currentStep < step.id}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors flex-1 ${
                    currentStep === step.id
                      ? "bg-primary/10 border border-primary"
                      : currentStep > step.id
                      ? "bg-success/10 border border-success cursor-pointer hover:bg-success/20"
                      : "bg-muted border border-border cursor-not-allowed opacity-50"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                      currentStep === step.id
                        ? "bg-primary text-foreground"
                        : currentStep > step.id
                        ? "bg-success text-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.id ? "✓" : step.id}
                  </div>
                  <span
                    className={`text-xs font-medium truncate ${
                      currentStep === step.id
                        ? "text-foreground"
                        : currentStep > step.id
                        ? "text-success"
                        : "text-muted-foreground"
                    }`}
                  >
                    {step.name}
                  </span>
                </button>
                {idx < steps.length - 1 && (
                  <div className="w-8 h-0.5 bg-secondary mx-1 flex-shrink-0"></div>
                )}
              </div>
            ))}
          </div>

          {/* Overall Progress */}
          <div className="mt-4">
            <Progress value={progressPercentage} className="h-1.5" />
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="flex-1">
        <CurrentStepComponent
          onNext={handleNext}
          onPrevious={handlePrevious}
          workspaceData={workspaceData}
        />
      </div>
    </div>
  );
}
