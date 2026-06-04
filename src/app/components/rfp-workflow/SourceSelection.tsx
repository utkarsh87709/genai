import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { 
  Search, Filter, FileText, ChevronRight, ChevronLeft, 
  CheckCircle, Database, Shield, Calendar, TrendingUp,
  Plus, X
} from "lucide-react";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

const availableSources = [
  {
    id: 1,
    name: "Legacy Naval Communications RFP 2021",
    type: "Legacy RFP",
    classification: "INTERNAL",
    date: "2021-08-15",
    department: "Procurement",
    usageCount: 24,
    verified: true,
    relevance: 95,
    category: "legacy"
  },
  {
    id: 2,
    name: "Maritime Systems Procurement 2019",
    type: "Legacy RFP",
    classification: "RESTRICTED",
    date: "2019-05-20",
    department: "Procurement",
    usageCount: 15,
    verified: true,
    relevance: 82,
    category: "legacy"
  },
  {
    id: 3,
    name: "Defence Procurement Circular 17-B",
    type: "Policy Circular",
    classification: "INTERNAL",
    date: "2026-01-10",
    department: "Compliance",
    usageCount: 142,
    verified: true,
    relevance: 98,
    category: "policy"
  },
  {
    id: 4,
    name: "Security Classification Guidelines 2026",
    type: "Policy Document",
    classification: "RESTRICTED",
    date: "2026-02-01",
    department: "IT Security",
    usageCount: 89,
    verified: true,
    relevance: 76,
    category: "policy"
  },
  {
    id: 5,
    name: "System Design Manual — Tactical Relay Unit",
    type: "Technical Manual",
    classification: "RESTRICTED",
    date: "2024-11-30",
    department: "Engineering",
    usageCount: 56,
    verified: true,
    relevance: 88,
    category: "technical"
  },
  {
    id: 6,
    name: "Communication Protocol Specifications v4.2",
    type: "Technical Manual",
    classification: "CONFIDENTIAL",
    date: "2025-06-12",
    department: "Engineering",
    usageCount: 43,
    verified: true,
    relevance: 91,
    category: "technical"
  },
  {
    id: 7,
    name: "Certification Checklist — Signal Integrity",
    type: "Compliance Checklist",
    classification: "INTERNAL",
    date: "2025-09-25",
    department: "Certification",
    usageCount: 67,
    verified: true,
    relevance: 85,
    category: "compliance"
  },
];

export default function SourceSelection({ onNext, onPrevious, workspaceData }: Props) {
  const [selectedSources, setSelectedSources] = useState<any[]>(workspaceData.selectedSources || []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedForPreview, setSelectedForPreview] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const toggleSource = (source: any) => {
    if (selectedSources.find(s => s.id === source.id)) {
      setSelectedSources(selectedSources.filter(s => s.id !== source.id));
    } else {
      setSelectedSources([...selectedSources, source]);
    }
  };

  const filteredSources = availableSources.filter(source => {
    const matchesSearch = source.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === "all" || source.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedSelected = {
    policy: selectedSources.filter(s => s.category === "policy"),
    technical: selectedSources.filter(s => s.category === "technical"),
    legacy: selectedSources.filter(s => s.category === "legacy"),
    compliance: selectedSources.filter(s => s.category === "compliance"),
  };

  const handleContinue = () => {
    onNext({ selectedSources });
  };

  return (
    <div className="h-[calc(100vh-13rem)] flex">
      {/* Left Panel - Available Sources */}
      <div className="w-96 bg-card border-r border-border flex flex-col">
        <div className="p-4 border-b border-border space-y-4">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Available Knowledge Base</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-muted border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["all", "legacy", "policy", "technical", "compliance"].map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat
                    ? "bg-primary hover:bg-primary/90 text-foreground"
                    : "border-border text-foreground hover:bg-muted"
                }
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-2">
            {filteredSources.map((source) => {
              const isSelected = selectedSources.find(s => s.id === source.id);
              return (
                <button
                  key={source.id}
                  onClick={() => {
                    toggleSource(source);
                    setSelectedForPreview(source);
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    isSelected
                      ? "bg-primary/10 border-primary"
                      : "bg-muted border-border hover:border-primary"
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground leading-snug mb-1">
                        {source.name}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="border-border text-muted-foreground text-[10px] px-1.5 py-0">
                          {source.type}
                        </Badge>
                        <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px] px-1.5 py-0">
                          {source.classification}
                        </Badge>
                        {source.verified && (
                          <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px] px-1.5 py-0">
                            <CheckCircle className="w-2.5 h-2.5 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>{source.date}</span>
                    <span>{source.usageCount} uses</span>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Center Panel - Selected Sources */}
      <div className="flex-1 bg-background flex flex-col">
        <div className="p-6 border-b border-border bg-card">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-foreground">Selected Sources for RFP Generation</h3>
            <Badge variant="outline" className="border-accent text-accent bg-accent/10">
              {selectedSources.length} sources selected
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            All outputs will be grounded only in selected sources
          </p>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6 max-w-4xl mx-auto">
            {/* Policy Sources */}
            {groupedSelected.policy.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-base flex items-center gap-2">
                    <Shield className="w-5 h-5 text-success" />
                    Policy Sources ({groupedSelected.policy.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {groupedSelected.policy.map((source) => (
                    <div key={source.id} className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm font-medium text-foreground">{source.name}</div>
                          <div className="text-xs text-muted-foreground">{source.type} • {source.date}</div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleSource(source)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Technical Sources */}
            {groupedSelected.technical.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-base flex items-center gap-2">
                    <Database className="w-5 h-5 text-accent" />
                    Technical Sources ({groupedSelected.technical.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {groupedSelected.technical.map((source) => (
                    <div key={source.id} className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm font-medium text-foreground">{source.name}</div>
                          <div className="text-xs text-muted-foreground">{source.type} • {source.date}</div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleSource(source)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Legacy RFPs */}
            {groupedSelected.legacy.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-base flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Reference RFPs ({groupedSelected.legacy.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {groupedSelected.legacy.map((source) => (
                    <div key={source.id} className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm font-medium text-foreground">{source.name}</div>
                          <div className="text-xs text-muted-foreground">{source.type} • {source.date}</div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleSource(source)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Compliance Sources */}
            {groupedSelected.compliance.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground text-base flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-success" />
                    Compliance Sources ({groupedSelected.compliance.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {groupedSelected.compliance.map((source) => (
                    <div key={source.id} className="flex items-center justify-between p-3 rounded-lg bg-muted border border-border">
                      <div className="flex items-center gap-3 flex-1">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-sm font-medium text-foreground">{source.name}</div>
                          <div className="text-xs text-muted-foreground">{source.type} • {source.date}</div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => toggleSource(source)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {selectedSources.length === 0 && (
              <div className="text-center py-12">
                <Plus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No sources selected yet</p>
                <p className="text-sm text-muted-foreground mt-1">Select documents from the left panel to continue</p>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-4 border-t border-border bg-card flex items-center justify-between">
          <Button
            variant="outline"
            onClick={onPrevious}
            className="border-border text-foreground hover:bg-muted"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <Button
            onClick={handleContinue}
            disabled={selectedSources.length === 0}
            className="bg-primary hover:bg-primary/90 text-foreground"
          >
            Continue to Configuration
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Right Panel - Source Details */}
      <div className="w-96 bg-card border-l border-border">
        {selectedForPreview ? (
          <div className="p-4 space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Source Details</h3>
              <p className="text-sm text-foreground mb-3">{selectedForPreview.name}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <Badge variant="outline" className="border-border text-muted-foreground">
                    {selectedForPreview.type}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Classification</span>
                  <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                    {selectedForPreview.classification}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Department</span>
                  <span className="text-foreground">{selectedForPreview.department}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="text-foreground">{selectedForPreview.date}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Usage Count</span>
                  <span className="text-foreground">{selectedForPreview.usageCount}</span>
                </div>
              </div>
            </div>

            <Card className="bg-muted border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-sm">Relevance Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="h-2 bg-background rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-success" 
                        style={{ width: `${selectedForPreview.relevance}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="text-lg font-semibold text-success">{selectedForPreview.relevance}%</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  High relevance for current procurement task
                </p>
              </CardContent>
            </Card>

            <Card className="bg-muted border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-sm">Key Sections</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-xs text-foreground p-2 rounded bg-card">
                  • Technical specifications overview
                </div>
                <div className="text-xs text-foreground p-2 rounded bg-card">
                  • Evaluation criteria framework
                </div>
                <div className="text-xs text-foreground p-2 rounded bg-card">
                  • Compliance requirements section
                </div>
                <div className="text-xs text-foreground p-2 rounded bg-card">
                  • Submission guidelines
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="p-4 flex items-center justify-center h-full">
            <div className="text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-sm">Select a document to view details</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
