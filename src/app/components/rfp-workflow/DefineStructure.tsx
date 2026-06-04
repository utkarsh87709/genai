import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { ChevronRight, ChevronLeft, FileText, CheckCircle, Settings, Sparkles } from "lucide-react";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

export default function DefineStructure({ onNext, onPrevious, workspaceData }: Props) {
  const [scopeDescription, setScopeDescription] = useState(workspaceData.scopeDescription || "");
  const [deliverables, setDeliverables] = useState(workspaceData.deliverables || "");
  const [autoExtract, setAutoExtract] = useState(workspaceData.autoExtract ?? true);
  const [detailLevel, setDetailLevel] = useState(workspaceData.detailLevel || "detailed");
  const [tone, setTone] = useState(workspaceData.tone || "highly-formal");

  const rfpOutline = [
    { section: "1. Executive Summary", status: "ready" },
    { section: "2. Introduction & Background", status: "ready" },
    { section: "3. Scope of Work", status: "ready" },
    { section: "4. Technical Requirements", status: autoExtract ? "auto-extract" : "ready" },
    { section: "5. Compliance & Security Requirements", status: "ready" },
    { section: "6. Evaluation Criteria", status: "ready" },
    { section: "7. Submission Guidelines", status: "ready" },
    { section: "8. Terms & Conditions", status: "ready" },
  ];

  const handleGenerate = () => {
    onNext({
      scopeDescription,
      deliverables,
      autoExtract,
      detailLevel,
      tone,
    });
  };

  return (
    <div className="min-h-[calc(100vh-13rem)] bg-background">
      <ScrollArea className="h-[calc(100vh-13rem)]">
        <div className="p-6 max-w-7xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Configure RFP Generation</h2>
            <p className="text-muted-foreground">Define structure, requirements, and parameters before AI drafting begins</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Configuration Forms */}
            <div className="lg:col-span-2 space-y-6">
              {/* Scope Definition */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">1</span>
                    </div>
                    Scope Definition
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="scope" className="text-foreground">Description of Procurement Scope</Label>
                    <Textarea
                      id="scope"
                      placeholder="Describe the full scope of the procurement, including deliverables, timeline, and key milestones..."
                      value={scopeDescription}
                      onChange={(e) => setScopeDescription(e.target.value)}
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground min-h-[120px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deliverables" className="text-foreground">Expected Deliverables</Label>
                    <Textarea
                      id="deliverables"
                      placeholder="List the key deliverables expected from this procurement..."
                      value={deliverables}
                      onChange={(e) => setDeliverables(e.target.value)}
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground min-h-[100px]"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Technical Requirements */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">2</span>
                    </div>
                    Technical Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted border border-border">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground mb-1 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-accent" />
                        Auto-Extract from Technical Manuals
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Automatically pull technical specifications from selected source documents
                      </p>
                    </div>
                    <Switch checked={autoExtract} onCheckedChange={setAutoExtract} />
                  </div>
                  {autoExtract && (
                    <div className="bg-accent/5 border border-accent rounded-lg p-3">
                      <Badge variant="outline" className="border-accent text-accent bg-accent/10 mb-2">
                        <CheckCircle className="w-3 h-3 mr-1.5" />
                        AI-Powered Extraction
                      </Badge>
                      <p className="text-xs text-foreground">
                        Will extract from: System Design Manual, Communication Protocol Specs, Hardware Integration Guide
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Compliance Requirements */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">3</span>
                    </div>
                    Compliance Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">Auto-detected policies from selected sources:</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <span className="text-sm text-foreground">Defence Procurement Circular 17-B</span>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <span className="text-sm text-foreground">Security Classification Guidelines 2026</span>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <span className="text-sm text-foreground">Compliance Standards 2025</span>
                      <CheckCircle className="w-4 h-4 text-success" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Evaluation Criteria */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">4</span>
                    </div>
                    Evaluation Criteria
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label className="text-foreground text-xs">Technical Score</Label>
                      <Input
                        type="number"
                        defaultValue="40"
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground text-xs">Financial Score</Label>
                      <Input
                        type="number"
                        defaultValue="35"
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground text-xs">Compliance Score</Label>
                      <Input
                        type="number"
                        defaultValue="25"
                        className="bg-muted border-border text-foreground"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Output Configuration */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">5</span>
                    </div>
                    Output Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="detail" className="text-foreground">Level of Detail</Label>
                      <Select value={detailLevel} onValueChange={setDetailLevel}>
                        <SelectTrigger id="detail" className="bg-muted border-border text-foreground">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="high">High (Comprehensive)</SelectItem>
                          <SelectItem value="medium">Medium (Balanced)</SelectItem>
                          <SelectItem value="detailed">Detailed (Extensive)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="tone" className="text-foreground">Document Tone</Label>
                      <Select value={tone} onValueChange={setTone}>
                        <SelectTrigger id="tone" className="bg-muted border-border text-foreground">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="formal">Formal</SelectItem>
                          <SelectItem value="highly-formal">Highly Formal</SelectItem>
                          <SelectItem value="regulatory">Regulatory</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="bg-primary/5 border border-primary rounded-lg p-3">
                    <p className="text-xs text-foreground">
                      <strong>Template:</strong> Standard RFP Template (Defence Procurement)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - RFP Outline Preview */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">RFP Outline Preview</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">Sections that will be generated</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {rfpOutline.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border hover:border-primary transition-colors"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                            <span className="text-xs text-foreground truncate">{item.section}</span>
                          </div>
                          {item.status === "auto-extract" ? (
                            <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px] flex-shrink-0">
                              Auto
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px] flex-shrink-0">
                              Ready
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-border space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Sources Selected</span>
                        <span className="text-foreground font-medium">
                          {workspaceData.selectedSources?.length || 23}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Classification</span>
                        <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                          RESTRICTED
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Est. Generation Time</span>
                        <span className="text-foreground font-medium">1–2 min</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex items-center justify-between pt-6 pb-6 sticky bottom-0 bg-background border-t border-border">
            <Button
              variant="outline"
              onClick={onPrevious}
              className="border-border text-foreground hover:bg-muted"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous Step
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={!scopeDescription || !deliverables}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate RFP
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
