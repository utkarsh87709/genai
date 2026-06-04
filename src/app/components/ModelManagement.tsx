import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Cpu, RefreshCw, Upload, RotateCcw, CheckCircle, TrendingUp
} from "lucide-react";

interface Model {
  id: string;
  name: string;
  type: "LLM" | "Vision" | "STT";
  version: string;
  status: "active" | "standby" | "deprecated";
  lastUpdated: string;
  performance: {
    avgLatency: string;
    throughput: string;
    accuracy: string;
  };
  capabilities: string[];
  validationStatus: "validated" | "pending" | "failed";
}

export default function ModelManagement() {
  const models: Model[] = [
    {
      id: "1",
      name: "GPT-4-Turbo-Defense",
      type: "LLM",
      version: "v2.1",
      status: "active",
      lastUpdated: "7 days ago",
      performance: {
        avgLatency: "1.2s",
        throughput: "450 tokens/sec",
        accuracy: "98.5%"
      },
      capabilities: ["Document Generation", "Question Answering", "Summarization", "Analysis"],
      validationStatus: "validated"
    },
    {
      id: "2",
      name: "GPT-4-Turbo-Defense",
      type: "LLM",
      version: "v2.0",
      status: "standby",
      lastUpdated: "45 days ago",
      performance: {
        avgLatency: "1.4s",
        throughput: "420 tokens/sec",
        accuracy: "97.8%"
      },
      capabilities: ["Document Generation", "Question Answering", "Summarization"],
      validationStatus: "validated"
    },
    {
      id: "3",
      name: "Vision-Naval",
      type: "Vision",
      version: "v1.3",
      status: "active",
      lastUpdated: "14 days ago",
      performance: {
        avgLatency: "0.8s",
        throughput: "120 images/min",
        accuracy: "96.2%"
      },
      capabilities: ["Diagram Analysis", "Technical Drawing Recognition", "OCR"],
      validationStatus: "validated"
    },
    {
      id: "4",
      name: "Whisper-Secure",
      type: "STT",
      version: "v2.0",
      status: "standby",
      lastUpdated: "21 days ago",
      performance: {
        avgLatency: "0.5s",
        throughput: "60 min audio/min",
        accuracy: "95.8%"
      },
      capabilities: ["Speech Recognition", "Technical Terminology", "Multi-Speaker"],
      validationStatus: "validated"
    },
  ];

  const [selectedModel, setSelectedModel] = useState<Model>(models[0]);

  const getStatusColor = (status: string) => {
    switch(status) {
      case "active": return { bg: "bg-success/10", border: "border-success", text: "text-success" };
      case "standby": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "deprecated": return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
      default: return { bg: "bg-primary/10", border: "border-primary", text: "text-primary" };
    }
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case "LLM": return "text-primary";
      case "Vision": return "text-accent";
      case "STT": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Model Management</h1>
              <p className="text-muted-foreground">Deploy, monitor, and control AI models</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-foreground">
              <Upload className="w-4 h-4 mr-2" />
              Deploy New Model
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left - Model List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Available Models</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">{models.length} models deployed</p>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-2">
                  {models.map((model) => {
                    const isSelected = selectedModel.id === model.id;
                    const statusColors = getStatusColor(model.status);
                    
                    return (
                      <div
                        key={model.id}
                        onClick={() => setSelectedModel(model)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-primary/10 border-primary"
                            : "bg-muted border-border hover:border-primary"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${statusColors.bg} border ${statusColors.border}`}>
                            <Cpu className={`w-5 h-5 ${statusColors.text}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-foreground text-sm mb-1">{model.name}</div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className={`border-border ${getTypeColor(model.type)} text-[10px]`}>
                                {model.type}
                              </Badge>
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                {model.version}
                              </Badge>
                            </div>
                            <Badge 
                              variant="outline" 
                              className={`${statusColors.bg} ${statusColors.border} ${statusColors.text} text-[10px]`}
                            >
                              {model.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Center - Model Details */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground text-base">Model Details</CardTitle>
                {selectedModel.status === "active" && (
                  <Badge variant="outline" className="border-success text-success bg-success/10">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px] pr-3">
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Basic Information</div>
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="text-xs text-muted-foreground mb-1">Model Name</div>
                        <div className="text-sm font-medium text-foreground">{selectedModel.name}</div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-muted">
                          <div className="text-xs text-muted-foreground mb-1">Type</div>
                          <Badge variant="outline" className={`border-border ${getTypeColor(selectedModel.type)}`}>
                            {selectedModel.type}
                          </Badge>
                        </div>
                        <div className="p-3 rounded-lg bg-muted">
                          <div className="text-xs text-muted-foreground mb-1">Version</div>
                          <div className="text-sm font-medium text-foreground">{selectedModel.version}</div>
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-muted">
                        <div className="text-xs text-muted-foreground mb-1">Last Updated</div>
                        <div className="text-sm text-foreground">{selectedModel.lastUpdated}</div>
                      </div>
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Performance Metrics</div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                        <span className="text-xs text-muted-foreground">Average Latency</span>
                        <span className="text-sm font-semibold text-success">{selectedModel.performance.avgLatency}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                        <span className="text-xs text-muted-foreground">Throughput</span>
                        <span className="text-sm font-semibold text-accent">{selectedModel.performance.throughput}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                        <span className="text-xs text-muted-foreground">Accuracy</span>
                        <span className="text-sm font-semibold text-primary">{selectedModel.performance.accuracy}</span>
                      </div>
                    </div>
                  </div>

                  {/* Capabilities */}
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Supported Capabilities</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedModel.capabilities.map((cap, idx) => (
                        <Badge key={idx} variant="outline" className="border-primary text-primary bg-primary/10 text-[10px]">
                          {cap}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Validation Status */}
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Validation Status</div>
                    <div className={`p-3 rounded-lg border ${
                      selectedModel.validationStatus === "validated"
                        ? "bg-success/10 border-success"
                        : "bg-warning/10 border-warning"
                    }`}>
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`w-4 h-4 ${
                          selectedModel.validationStatus === "validated" ? "text-success" : "text-warning"
                        }`} />
                        <span className={`text-sm font-medium ${
                          selectedModel.validationStatus === "validated" ? "text-foreground" : "text-foreground"
                        }`}>
                          {selectedModel.validationStatus === "validated" ? "Model Validated" : "Validation Pending"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Right - Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Model Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Status Control */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Status Control</div>
                  <div className="space-y-2">
                    {selectedModel.status === "standby" && (
                      <Button className="w-full bg-success hover:bg-success/90 text-foreground">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Activate Model
                      </Button>
                    )}
                    {selectedModel.status === "active" && (
                      <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Set to Standby
                      </Button>
                    )}
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Rollback Version
                    </Button>
                  </div>
                </div>

                {/* Performance Stats */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Real-Time Stats</div>
                  <div className="p-4 rounded-lg bg-muted border border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-sm font-medium text-foreground">Model Load</span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">CPU Usage</span>
                          <span className="text-xs text-foreground">42%</span>
                        </div>
                        <div className="h-2 bg-background rounded-full overflow-hidden">
                          <div className="h-full bg-primary w-[42%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Memory Usage</span>
                          <span className="text-xs text-foreground">68%</span>
                        </div>
                        <div className="h-2 bg-background rounded-full overflow-hidden">
                          <div className="h-full bg-accent w-[68%]"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">GPU Utilization</span>
                          <span className="text-xs text-foreground">85%</span>
                        </div>
                        <div className="h-2 bg-background rounded-full overflow-hidden">
                          <div className="h-full bg-success w-[85%]"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Version History */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Version History</div>
                  <div className="space-y-2">
                    <div className="p-2 rounded-lg bg-muted border border-primary">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-foreground">v2.1</span>
                        <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                          Current
                        </Badge>
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">7 days ago</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted border border-border">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-foreground">v2.0</span>
                        <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                          Standby
                        </Badge>
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">45 days ago</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted border border-border">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">v1.9</span>
                        <Badge variant="outline" className="border-muted text-muted-foreground bg-muted/50 text-[10px]">
                          Deprecated
                        </Badge>
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">92 days ago</div>
                    </div>
                  </div>
                </div>

                {/* Deployment Info */}
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Deployment Info</div>
                  <div className="p-3 rounded-lg bg-muted border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Deployed By</span>
                      <span className="text-foreground">Admin User</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Deployment Date</span>
                      <span className="text-foreground">March 23, 2026</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Deployment ID</span>
                      <span className="text-foreground font-mono">DPL-2026-0323</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
