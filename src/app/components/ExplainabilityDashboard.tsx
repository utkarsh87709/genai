import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  TrendingUp, Database, CheckCircle, FileText, ChevronRight, Lightbulb
} from "lucide-react";

export default function ExplainabilityDashboard() {
  const documentOutputs = [
    {
      name: "Naval Communication SRD v1.2",
      type: "SRD",
      confidence: 94,
      sourceDiversity: 88,
      groundingStrength: 92,
      timestamp: "2 hours ago"
    },
    {
      name: "Procurement RFP Draft v0.9",
      type: "RFP",
      confidence: 87,
      sourceDiversity: 72,
      groundingStrength: 85,
      timestamp: "5 hours ago"
    },
    {
      name: "Compliance Validation Report",
      type: "Report",
      confidence: 96,
      sourceDiversity: 95,
      groundingStrength: 98,
      timestamp: "1 day ago"
    },
  ];

  const reasoningSteps = [
    { step: 1, action: "Analyzed 12 source documents", confidence: 98 },
    { step: 2, action: "Extracted 47 relevant requirements", confidence: 95 },
    { step: 3, action: "Synthesized technical specifications", confidence: 92 },
    { step: 4, action: "Applied compliance constraints", confidence: 94 },
    { step: 5, action: "Generated structured SRD sections", confidence: 93 },
  ];

  const sourceContribution = [
    { source: "Tactical Communication Manual v3.2", contribution: 35, citations: 24 },
    { source: "Relay Unit Interface Specification", contribution: 28, citations: 18 },
    { source: "Control Node Design Document", contribution: 22, citations: 14 },
    { source: "Legacy Naval SRD 2021", contribution: 15, citations: 9 },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 75) return "text-accent";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return "bg-success";
    if (score >= 75) return "bg-accent";
    if (score >= 60) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-warning" />
                Explainability Dashboard
              </h1>
              <p className="text-muted-foreground">Deep insights into AI confidence, reasoning, and source attribution</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Document Outputs with Scores */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Recent Document Outputs
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Confidence and quality metrics</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {documentOutputs.map((doc, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-muted border border-border hover:border-primary transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="font-medium text-foreground mb-2">{doc.name}</div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                          {doc.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{doc.timestamp}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground mb-2">Confidence Score</div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-2xl font-semibold ${getScoreColor(doc.confidence)}`}>
                          {doc.confidence}%
                        </span>
                      </div>
                      <div className="h-2 bg-background rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreBg(doc.confidence)}`}
                          style={{ width: `${doc.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-muted-foreground mb-2">Source Diversity</div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-2xl font-semibold ${getScoreColor(doc.sourceDiversity)}`}>
                          {doc.sourceDiversity}%
                        </span>
                      </div>
                      <div className="h-2 bg-background rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreBg(doc.sourceDiversity)}`}
                          style={{ width: `${doc.sourceDiversity}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs text-muted-foreground mb-2">Grounding Strength</div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-2xl font-semibold ${getScoreColor(doc.groundingStrength)}`}>
                          {doc.groundingStrength}%
                        </span>
                      </div>
                      <div className="h-2 bg-background rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getScoreBg(doc.groundingStrength)}`}
                          style={{ width: `${doc.groundingStrength}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Reasoning Steps */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                Reasoning Steps
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">AI decision-making process for latest output</p>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-3">
                <div className="space-y-3">
                  {reasoningSteps.map((step, idx) => (
                    <div key={idx} className="relative">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-primary">{step.step}</span>
                        </div>
                        <div className="flex-1 p-3 rounded-lg bg-muted border border-border">
                          <div className="text-sm text-foreground mb-2">{step.action}</div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${getScoreBg(step.confidence)}`}
                                style={{ width: `${step.confidence}%` }}
                              ></div>
                            </div>
                            <span className={`text-xs font-semibold ${getScoreColor(step.confidence)}`}>
                              {step.confidence}%
                            </span>
                          </div>
                        </div>
                      </div>
                      {idx < reasoningSteps.length - 1 && (
                        <div className="ml-4 w-0.5 h-3 bg-secondary"></div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Source Contribution */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Database className="w-5 h-5 text-success" />
                Source Contribution
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">How sources contributed to the output</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sourceContribution.map((source, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-muted border border-border">
                    <div className="flex items-start gap-3 mb-3">
                      <Database className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-foreground mb-1">{source.source}</div>
                        <div className="text-xs text-muted-foreground">{source.citations} citations</div>
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">Contribution</span>
                        <span className="text-xs font-semibold text-foreground">{source.contribution}%</span>
                      </div>
                      <div className="h-2 bg-background rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${source.contribution}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Total Citations</span>
                    <span className="font-semibold text-foreground">
                      {sourceContribution.reduce((acc, s) => acc + s.citations, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Score Interpretation Guide */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              Score Interpretation Guide
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="font-medium text-foreground mb-3">Confidence Score</div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-success"></div>
                    <span className="text-muted-foreground">90-100%: High confidence, well-grounded</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent"></div>
                    <span className="text-muted-foreground">75-89%: Good confidence, may need review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-warning"></div>
                    <span className="text-muted-foreground">60-74%: Moderate, requires verification</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <span className="text-muted-foreground">&lt;60%: Low, needs human intervention</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-medium text-foreground mb-3">Source Diversity</div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Measures how many different sources contributed to the output.</p>
                  <p>Higher diversity indicates broader knowledge coverage and reduced bias.</p>
                  <p>Low diversity may indicate over-reliance on single sources.</p>
                </div>
              </div>

              <div>
                <div className="font-medium text-foreground mb-3">Grounding Strength</div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Measures how directly content is derived from source material.</p>
                  <p>High grounding means strong traceability to original documents.</p>
                  <p>Essential for compliance and auditability.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
