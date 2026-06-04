import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { 
  FileText, Search, CheckCircle, Plus, ChevronRight, Book,
  ClipboardList, TestTube, GitBranch, Shield, TrendingUp
} from "lucide-react";

interface Source {
  id: string;
  name: string;
  type: "manual" | "spec" | "test" | "legacy" | "design";
  component: string;
  version: string;
  classification: string;
  relevance: number;
  selected: boolean;
  group: "requirements" | "design" | "interface" | "validation";
}

export default function TechnicalSourceIngestion() {
  const [sources, setSources] = useState<Source[]>([
    {
      id: "1",
      name: "Tactical Communication System Manual v3.2",
      type: "manual",
      component: "Communication Module",
      version: "3.2",
      classification: "RESTRICTED",
      relevance: 98,
      selected: false,
      group: "requirements"
    },
    {
      id: "2",
      name: "Relay Unit Interface Specification",
      type: "spec",
      component: "Relay Unit",
      version: "2.1",
      classification: "CONFIDENTIAL",
      relevance: 96,
      selected: false,
      group: "interface"
    },
    {
      id: "3",
      name: "Control Node Design Document",
      type: "design",
      component: "Control Node",
      version: "4.0",
      classification: "RESTRICTED",
      relevance: 94,
      selected: false,
      group: "design"
    },
    {
      id: "4",
      name: "Legacy Naval Communications SRD 2021",
      type: "legacy",
      component: "System-wide",
      version: "1.0",
      classification: "INTERNAL",
      relevance: 92,
      selected: false,
      group: "requirements"
    },
    {
      id: "5",
      name: "Signal Integrity Test Report",
      type: "test",
      component: "Communication Module",
      version: "1.3",
      classification: "RESTRICTED",
      relevance: 89,
      selected: false,
      group: "validation"
    },
    {
      id: "6",
      name: "Encryption Protocol Specification v2.4",
      type: "spec",
      component: "Security Module",
      version: "2.4",
      classification: "CONFIDENTIAL",
      relevance: 91,
      selected: false,
      group: "interface"
    },
    {
      id: "7",
      name: "System Architecture Design Reference",
      type: "design",
      component: "System-wide",
      version: "3.1",
      classification: "RESTRICTED",
      relevance: 95,
      selected: false,
      group: "design"
    },
    {
      id: "8",
      name: "Compliance Validation Procedures",
      type: "test",
      component: "System-wide",
      version: "2.0",
      classification: "INTERNAL",
      relevance: 87,
      selected: false,
      group: "validation"
    },
  ]);

  const [selectedSource, setSelectedSource] = useState<Source | null>(null);

  const toggleSource = (id: string) => {
    setSources(sources.map(s => s.id === id ? {...s, selected: !s.selected} : s));
  };

  const selectedSources = sources.filter(s => s.selected);
  const groupedSelected = {
    requirements: selectedSources.filter(s => s.group === "requirements"),
    design: selectedSources.filter(s => s.group === "design"),
    interface: selectedSources.filter(s => s.group === "interface"),
    validation: selectedSources.filter(s => s.group === "validation"),
  };

  const typeIcons = {
    manual: Book,
    spec: ClipboardList,
    test: TestTube,
    legacy: FileText,
    design: GitBranch
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case "manual": return "text-primary";
      case "spec": return "text-accent";
      case "test": return "text-success";
      case "legacy": return "text-muted-foreground";
      case "design": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  const groupInfo = [
    { key: "requirements", name: "Requirements Sources", icon: ClipboardList, color: "text-primary" },
    { key: "design", name: "Design References", icon: GitBranch, color: "text-warning" },
    { key: "interface", name: "Interface Documents", icon: FileText, color: "text-accent" },
    { key: "validation", name: "Validation Artifacts", icon: TestTube, color: "text-success" },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Technical Source Ingestion</h2>
          <p className="text-sm text-muted-foreground mt-1">Select source documents for requirement extraction</p>
        </div>
        <Badge variant="outline" className="border-primary text-primary bg-primary/10 px-4">
          {selectedSources.length} Selected
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Left - Available Sources */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Available Sources</CardTitle>
            <div className="mt-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search sources..."
                  className="pl-10 bg-muted border-border text-foreground"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-3">
              <div className="space-y-2">
                {sources.map((source) => {
                  const TypeIcon = typeIcons[source.type];
                  return (
                    <div
                      key={source.id}
                      onClick={() => {
                        setSelectedSource(source);
                      }}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedSource?.id === source.id
                          ? "bg-primary/10 border-primary"
                          : "bg-muted border-border hover:border-primary"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          <TypeIcon className={`w-4 h-4 ${getTypeColor(source.type)}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground mb-1">{source.name}</div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                              {source.type}
                            </Badge>
                            <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                              {source.classification}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-3 h-3 text-success" />
                              <span className="text-xs text-success">{source.relevance}% relevant</span>
                            </div>
                            <Button
                              size="sm"
                              variant={source.selected ? "default" : "outline"}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSource(source.id);
                              }}
                              className={source.selected 
                                ? "bg-success hover:bg-success/90 text-foreground h-7 px-2 text-xs"
                                : "border-border text-foreground hover:bg-muted h-7 px-2 text-xs"
                              }
                            >
                              {source.selected ? (
                                <>
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Added
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3 mr-1" />
                                  Add
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Center - Selected Sources Grouped */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Selected Sources</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Organized by document type</p>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-3">
              {selectedSources.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <FileText className="w-12 h-12 text-muted-foreground mb-4" />
                  <div className="text-sm text-muted-foreground">No sources selected</div>
                  <div className="text-xs text-muted-foreground mt-1">Add sources from the left panel</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {groupInfo.map((group) => {
                    const GroupIcon = group.icon;
                    const groupSources = groupedSelected[group.key as keyof typeof groupedSelected];
                    if (groupSources.length === 0) return null;

                    return (
                      <div key={group.key}>
                        <div className="flex items-center gap-2 mb-3">
                          <GroupIcon className={`w-4 h-4 ${group.color}`} />
                          <span className="text-sm font-medium text-foreground">{group.name}</span>
                          <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                            {groupSources.length}
                          </Badge>
                        </div>
                        <div className="space-y-2 mb-4">
                          {groupSources.map((source) => (
                            <div key={source.id} className="p-2 rounded-lg bg-muted border border-border">
                              <div className="text-xs font-medium text-foreground mb-1">{source.name}</div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                  v{source.version}
                                </Badge>
                                <span className="text-[10px] text-muted-foreground">{source.component}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right - Source Details */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Source Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedSource ? (
              <div className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-1">Document Name</div>
                    <div className="text-sm text-foreground">{selectedSource.name}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-1">Type</div>
                    <Badge variant="outline" className="border-border text-foreground">
                      {selectedSource.type}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-1">System Component</div>
                    <div className="text-sm text-foreground">{selectedSource.component}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-1">Version</div>
                    <div className="text-sm text-foreground">{selectedSource.version}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-1">Classification</div>
                    <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                      {selectedSource.classification}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Relevance Score</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-success"
                          style={{ width: `${selectedSource.relevance}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-success">{selectedSource.relevance}%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-1">Document Group</div>
                    <Badge variant="outline" className="border-primary text-primary bg-primary/10">
                      {selectedSource.group}
                    </Badge>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <Button
                    onClick={() => toggleSource(selectedSource.id)}
                    className={selectedSource.selected 
                      ? "w-full bg-destructive hover:bg-destructive/90 text-foreground"
                      : "w-full bg-success hover:bg-success/90 text-foreground"
                    }
                  >
                    {selectedSource.selected ? "Remove from Selection" : "Add to Selection"}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <FileText className="w-12 h-12 text-muted-foreground mb-4" />
                <div className="text-sm text-muted-foreground">Select a source to view details</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground">
          Back
        </Button>
        <Button 
          disabled={selectedSources.length === 0}
          className="bg-primary hover:bg-primary/90 text-foreground"
        >
          Continue to System Architecture
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
