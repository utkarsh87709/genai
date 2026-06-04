import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Plus, ChevronRight, FileText, Network, Database, Radio,
  Cpu, Shield
} from "lucide-react";

interface Component {
  id: string;
  name: string;
  type: string;
  x: number;
  y: number;
  linkedDocs: number;
  requirements: number;
}

interface Connection {
  from: string;
  to: string;
  label: string;
}

export default function SystemArchitecture() {
  const [components, setComponents] = useState<Component[]>([
    { id: "1", name: "Control Node", type: "control", x: 150, y: 100, linkedDocs: 3, requirements: 12 },
    { id: "2", name: "Relay Unit", type: "relay", x: 400, y: 100, linkedDocs: 4, requirements: 18 },
    { id: "3", name: "Communication Module", type: "comm", x: 150, y: 250, linkedDocs: 5, requirements: 24 },
    { id: "4", name: "Security Module", type: "security", x: 400, y: 250, linkedDocs: 2, requirements: 15 },
  ]);

  const [connections] = useState<Connection[]>([
    { from: "1", to: "2", label: "Control Protocol" },
    { from: "1", to: "3", label: "Data Link" },
    { from: "2", to: "4", label: "Encrypted Channel" },
    { from: "3", to: "4", label: "Secure Interface" },
  ]);

  const [selectedComponent, setSelectedComponent] = useState<Component | null>(components[0]);

  const getComponentIcon = (type: string) => {
    switch(type) {
      case "control": return Cpu;
      case "relay": return Radio;
      case "comm": return Network;
      case "security": return Shield;
      default: return Database;
    }
  };

  const getComponentColor = (type: string) => {
    switch(type) {
      case "control": return "#5b8cc7";
      case "relay": return "#2dd4bf";
      case "comm": return "#10b981";
      case "security": return "#f59e0b";
      default: return "#8d94a3";
    }
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">System Definition & Architecture Context</h2>
          <p className="text-sm text-muted-foreground mt-1">Define system components and their relationships</p>
        </div>
        <Badge variant="outline" className="border-primary text-primary bg-primary/10 px-4">
          {components.length} Components
        </Badge>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Left - Component List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground text-base">System Components</CardTitle>
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8">
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              <div className="space-y-2">
                {components.map((component) => {
                  const Icon = getComponentIcon(component.type);
                  const isSelected = selectedComponent?.id === component.id;
                  
                  return (
                    <div
                      key={component.id}
                      onClick={() => setSelectedComponent(component)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-primary/10 border-primary"
                          : "bg-muted border-border hover:border-primary"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ 
                            backgroundColor: `${getComponentColor(component.type)}15`,
                            borderWidth: '1px',
                            borderColor: getComponentColor(component.type)
                          }}
                        >
                          <Icon className="w-5 h-5" style={{ color: getComponentColor(component.type) }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-foreground text-sm mb-1">{component.name}</div>
                          <Badge variant="outline" className="border-border text-muted-foreground text-[10px] mb-2">
                            {component.type}
                          </Badge>
                          <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                            <span>{component.linkedDocs} docs</span>
                            <span>{component.requirements} reqs</span>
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

        {/* Center - System Diagram */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">System Architecture Diagram</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Component topology and interfaces</p>
          </CardHeader>
          <CardContent>
            <div className="relative bg-background rounded-lg border border-border p-6" style={{ height: "500px" }}>
              {/* Grid pattern background */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(#2a3041 1px, transparent 1px),
                    linear-gradient(90deg, #2a3041 1px, transparent 1px)
                  `,
                  backgroundSize: "20px 20px"
                }}
              />

              {/* Connections */}
              <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: "none" }}>
                {connections.map((conn, idx) => {
                  const fromComp = components.find(c => c.id === conn.from);
                  const toComp = components.find(c => c.id === conn.to);
                  if (!fromComp || !toComp) return null;

                  const x1 = fromComp.x + 40;
                  const y1 = fromComp.y + 30;
                  const x2 = toComp.x + 40;
                  const y2 = toComp.y + 30;

                  return (
                    <g key={idx}>
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#5b8cc7"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        opacity="0.5"
                      />
                      <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2}
                        fill="#8d94a3"
                        fontSize="10"
                        textAnchor="middle"
                      >
                        {conn.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Components */}
              {components.map((component) => {
                const Icon = getComponentIcon(component.type);
                const isSelected = selectedComponent?.id === component.id;
                
                return (
                  <div
                    key={component.id}
                    onClick={() => setSelectedComponent(component)}
                    className={`absolute cursor-pointer transition-all ${
                      isSelected ? "ring-2 ring-[#5b8cc7]" : ""
                    }`}
                    style={{
                      left: component.x,
                      top: component.y,
                      width: "80px"
                    }}
                  >
                    <div className="p-2 rounded-lg border bg-card border-border hover:border-primary">
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2"
                        style={{ 
                          backgroundColor: `${getComponentColor(component.type)}15`,
                          borderWidth: '1px',
                          borderColor: getComponentColor(component.type)
                        }}
                      >
                        <Icon className="w-5 h-5" style={{ color: getComponentColor(component.type) }} />
                      </div>
                      <div className="text-[10px] text-center text-foreground font-medium leading-tight">
                        {component.name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 p-3 rounded-lg bg-muted border border-border">
              <div className="text-xs text-muted-foreground mb-2">Legend</div>
              <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-primary/20 border border-primary"></div>
                  <span>Control</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-accent/20 border border-accent"></div>
                  <span>Relay</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-success/20 border border-success"></div>
                  <span>Communication</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-warning/20 border border-warning"></div>
                  <span>Security</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right - Component Details */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Component Details</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedComponent ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  {(() => {
                    const Icon = getComponentIcon(selectedComponent.type);
                    return (
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ 
                          backgroundColor: `${getComponentColor(selectedComponent.type)}15`,
                          borderWidth: '1px',
                          borderColor: getComponentColor(selectedComponent.type)
                        }}
                      >
                        <Icon className="w-6 h-6" style={{ color: getComponentColor(selectedComponent.type) }} />
                      </div>
                    );
                  })()}
                  <div>
                    <div className="font-medium text-foreground">{selectedComponent.name}</div>
                    <Badge variant="outline" className="border-border text-muted-foreground text-[10px] mt-1">
                      {selectedComponent.type}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-muted">
                    <div className="text-xs text-muted-foreground mb-2">Linked Documents</div>
                    <div className="text-2xl font-semibold text-foreground">{selectedComponent.linkedDocs}</div>
                  </div>

                  <div className="p-3 rounded-lg bg-muted">
                    <div className="text-xs text-muted-foreground mb-2">Derived Requirements</div>
                    <div className="text-2xl font-semibold text-foreground">{selectedComponent.requirements}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Connected Interfaces</div>
                  <div className="space-y-2">
                    {connections
                      .filter(c => c.from === selectedComponent.id || c.to === selectedComponent.id)
                      .map((conn, idx) => {
                        const otherCompId = conn.from === selectedComponent.id ? conn.to : conn.from;
                        const otherComp = components.find(c => c.id === otherCompId);
                        return (
                          <div key={idx} className="p-2 rounded-lg bg-muted border border-border">
                            <div className="text-xs text-foreground mb-1">{conn.label}</div>
                            <div className="text-[10px] text-muted-foreground">
                              {conn.from === selectedComponent.id ? "→" : "←"} {otherComp?.name}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Linked Source Documents</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 rounded bg-muted">
                      <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-xs text-foreground">Technical Manual v3.2</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-muted">
                      <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-xs text-foreground">Interface Specification</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 rounded bg-muted">
                      <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-xs text-foreground">Design Reference Doc</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <Network className="w-12 h-12 text-muted-foreground mb-4" />
                <div className="text-sm text-muted-foreground">Select a component to view details</div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground">
          Back
        </Button>
        <Button className="bg-primary hover:bg-primary/90 text-foreground">
          Continue to Requirement Extraction
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
