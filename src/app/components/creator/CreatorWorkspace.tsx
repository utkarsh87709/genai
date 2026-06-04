import { useState } from "react";
import { useNavigate } from "react-router";
import {
  CheckCircle, X, MessageSquare, Lock, FolderOpen, Shield, Database, ChevronDown
} from "lucide-react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Checkbox } from "../ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "../ui/accordion";

type FormData = {
  name: string;
  type: string;
  classification: string;
  description: string;
  enableCitations: boolean;
  notifyTeam: boolean;
};

type Source = {
  id: string;
  name: string;
  classification: "INTERNAL" | "RESTRICTED" | "CONFIDENTIAL";
  category: string;
};

export default function CreatorWorkspace() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    type: "Policy Review",
    classification: "INTERNAL",
    description: "",
    enableCitations: true,
    notifyTeam: false
  });
  const [selectedSources, setSelectedSources] = useState<Source[]>([]);

  const availableSources = {
    "Policy Documents": [
      { id: "p1", name: "Defence Procurement Circular 17-B", classification: "INTERNAL" as const },
      { id: "p2", name: "Security Classification Guidelines 2026", classification: "RESTRICTED" as const },
      { id: "p3", name: "Compliance Standards 2025", classification: "INTERNAL" as const },
      { id: "p4", name: "Acquisition Policy Framework", classification: "INTERNAL" as const },
      { id: "p5", name: "Information Security Policy 2026", classification: "RESTRICTED" as const },
      { id: "p6", name: "Procurement Best Practices Guide", classification: "INTERNAL" as const }
    ],
    "Technical Manuals": [
      { id: "t1", name: "System Design Manual — Tactical Relay Unit", classification: "RESTRICTED" as const },
      { id: "t2", name: "Communication Protocol Specifications v4.2", classification: "CONFIDENTIAL" as const },
      { id: "t3", name: "Hardware Integration Guide v3.1", classification: "RESTRICTED" as const },
      { id: "t4", name: "Software Architecture Document", classification: "CONFIDENTIAL" as const },
      { id: "t5", name: "Maintenance Procedures Manual", classification: "RESTRICTED" as const }
    ],
    "RFPs & Contracts": [
      { id: "r1", name: "Legacy Naval Communications RFP 2021", classification: "INTERNAL" as const },
      { id: "r2", name: "Maritime Systems Procurement 2019", classification: "RESTRICTED" as const },
      { id: "r3", name: "Tactical Radio Systems RFP 2020", classification: "INTERNAL" as const },
      { id: "r4", name: "Defense Communications Upgrade 2022", classification: "RESTRICTED" as const }
    ],
    "Training Materials": [
      { id: "m1", name: "System Operation Manual", classification: "INTERNAL" as const },
      { id: "m2", name: "Technical Training Curriculum", classification: "INTERNAL" as const },
      { id: "m3", name: "User Administration Guide", classification: "RESTRICTED" as const }
    ]
  };

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case "RESTRICTED": return { badge: "border-warning text-warning bg-warning/10", dot: "bg-warning" };
      case "CONFIDENTIAL": return { badge: "border-destructive text-destructive bg-destructive/10", dot: "bg-destructive" };
      case "INTERNAL": return { badge: "border-success text-success bg-success/10", dot: "bg-success" };
      default: return { badge: "border-muted-foreground text-muted-foreground bg-muted", dot: "bg-muted-foreground" };
    }
  };

  const toggleSource = (source: Source, category: string) => {
    const sourceWithCategory = { ...source, category };
    if (selectedSources.find(s => s.id === source.id)) {
      setSelectedSources(selectedSources.filter(s => s.id !== source.id));
    } else {
      setSelectedSources([...selectedSources, sourceWithCategory]);
    }
  };

  const removeSource = (id: string) => {
    setSelectedSources(selectedSources.filter(s => s.id !== id));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((currentStep + 1) as 1 | 2 | 3);
    } else {
      // Create workspace and navigate to chat
      navigate("/creator/chat/new");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as 1 | 2 | 3);
    }
  };

  return (
    <div className="min-h-full bg-background py-8 px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* STEP INDICATOR */}
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((step, idx) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                    currentStep >= step
                      ? "bg-primary text-white"
                      : "border-2 border-border text-muted-foreground"
                  }`}
                >
                  {step}
                </div>
                <span className="text-xs mt-2 text-muted-foreground">
                  {step === 1 && "Define Project"}
                  {step === 2 && "Add Sources"}
                  {step === 3 && "Start Working"}
                </span>
              </div>
              {idx < 2 && (
                <div className="flex-1 h-0.5 mx-2 mb-6">
                  <div className={`h-full ${currentStep > step ? "bg-primary" : "bg-border"}`}></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* STEP 1 - DEFINE PROJECT */}
        {currentStep === 1 && (
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Step 1 of 3 — Define Your Project</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Give your workspace a name and describe what you're working on.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {/* Left Form - 2 columns */}
                <div className="col-span-2 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Project Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Procurement Policy Review 2026"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type">Project Type</Label>
                    <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                      <SelectTrigger id="type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Policy Review">Policy Review</SelectItem>
                        <SelectItem value="Document Analysis">Document Analysis</SelectItem>
                        <SelectItem value="RFP Reference">RFP Reference</SelectItem>
                        <SelectItem value="SLA Investigation">SLA Investigation</SelectItem>
                        <SelectItem value="General Research">General Research</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="classification">Classification Level</Label>
                    <Select value={formData.classification} onValueChange={(value) => setFormData({ ...formData, classification: value })}>
                      <SelectTrigger id="classification">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="INTERNAL">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getClassificationColor("INTERNAL").dot}`}></div>
                            INTERNAL
                          </div>
                        </SelectItem>
                        <SelectItem value="RESTRICTED">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getClassificationColor("RESTRICTED").dot}`}></div>
                            RESTRICTED
                          </div>
                        </SelectItem>
                        <SelectItem value="CONFIDENTIAL">
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getClassificationColor("CONFIDENTIAL").dot}`}></div>
                            CONFIDENTIAL
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe what you're trying to achieve in this workspace. The AI will use this context to ground its responses."
                      rows={4}
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="citations"
                        checked={formData.enableCitations}
                        onCheckedChange={(checked) => setFormData({ ...formData, enableCitations: !!checked })}
                      />
                      <Label htmlFor="citations" className="text-sm font-normal cursor-pointer">
                        Enable source citation in responses
                      </Label>
                    </div>

                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="audit"
                        checked={true}
                        disabled
                        className="opacity-50"
                      />
                      <Label htmlFor="audit" className="text-sm font-normal text-muted-foreground flex items-center gap-1">
                        Enable audit logging
                        <Lock className="w-3 h-3" title="Required for Creator role" />
                      </Label>
                    </div>

                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="notify"
                        checked={formData.notifyTeam}
                        onCheckedChange={(checked) => setFormData({ ...formData, notifyTeam: !!checked })}
                      />
                      <Label htmlFor="notify" className="text-sm font-normal cursor-pointer">
                        Notify team on document generation
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Right Info Panel - 1 column */}
                <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-foreground">What you can do in this workspace</h3>
                    <div className="space-y-1.5">
                      {[
                        "Ask questions from internal knowledge base",
                        "Upload and analyse documents",
                        "Generate draft summaries and excerpts",
                        "Compare document versions",
                        "Export findings as text"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 text-success flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 space-y-2">
                    <h3 className="text-sm font-medium text-muted-foreground">What requires Admin access</h3>
                    <div className="space-y-1.5">
                      {[
                        "Full RFP generation workflow",
                        "Compliance validation engine",
                        "Audit trail management"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <X className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-muted-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* STEP 2 - ADD SOURCES */}
        {currentStep === 2 && (
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Step 2 of 3 — Select Knowledge Sources</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Choose which documents the AI can reference when answering your questions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Left - Available Sources */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-foreground">Available Sources</h3>
                  <Accordion type="single" collapsible className="space-y-2">
                    {Object.entries(availableSources).map(([category, sources]) => (
                      <AccordionItem key={category} value={category} className="border border-border rounded-lg">
                        <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-2">
                            <FolderOpen className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{category}</span>
                            <Badge variant="outline" className="ml-2 text-xs">{sources.length}</Badge>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-3">
                          <div className="space-y-2">
                            {sources.map((source) => (
                              <div key={source.id} className="flex items-start gap-2 group">
                                <Checkbox
                                  checked={selectedSources.some(s => s.id === source.id)}
                                  onCheckedChange={() => toggleSource(source, category)}
                                  className="mt-0.5"
                                />
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs text-foreground truncate group-hover:text-primary cursor-pointer">
                                    {source.name}
                                  </p>
                                  <Badge
                                    variant="outline"
                                    className={`${getClassificationColor(source.classification).badge} text-[10px] mt-1`}
                                  >
                                    {source.classification}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>

                {/* Right - Selected Sources */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-foreground">
                    Selected Sources ({selectedSources.length})
                  </h3>
                  {selectedSources.length === 0 ? (
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <Database className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">
                        No sources selected yet. Choose from the left.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="border border-border rounded-lg p-4 space-y-2 max-h-[400px] overflow-y-auto">
                        {selectedSources.map((source) => (
                          <div key={source.id} className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2">
                            <span className="text-xs text-foreground flex-1 truncate">{source.name}</span>
                            <Badge
                              variant="outline"
                              className={`${getClassificationColor(source.classification).badge} text-[10px]`}
                            >
                              {source.classification}
                            </Badge>
                            <button
                              onClick={() => removeSource(source.id)}
                              className="text-muted-foreground hover:text-foreground"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        AI will only use these sources to answer your questions.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* STEP 3 - START WORKING */}
        {currentStep === 3 && (
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Step 3 of 3 — Your Workspace is Ready</h2>
              </div>

              <div className="flex flex-col items-center text-center space-y-6 py-8">
                <CheckCircle className="w-16 h-16 text-success" />

                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {formData.name || "New Workspace"}
                  </h3>
                  <Badge
                    variant="outline"
                    className={`${getClassificationColor(formData.classification).badge}`}
                  >
                    {formData.classification}
                  </Badge>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{selectedSources.length} sources selected</span>
                  <span>·</span>
                  <span>Audit logging enabled</span>
                  <span>·</span>
                  <span>Creator access</span>
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <Button
                    onClick={() => navigate("/creator/chat/new")}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Open Chat Workspace
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate("/creator")}
                  >
                    Go to Home
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* NAVIGATION BUTTONS */}
        <div className="flex items-center justify-between pt-4">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1}
          >
            ← Back
          </Button>
          <Button
            onClick={handleNext}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            disabled={currentStep === 1 && !formData.name}
          >
            {currentStep === 3 ? "Create Workspace" : "Continue →"}
          </Button>
        </div>
      </div>
    </div>
  );
}
