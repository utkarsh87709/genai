import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  FileText, RefreshCw, Maximize2, Shield, ChevronRight,
  CheckCircle, AlertTriangle, Eye, Link as LinkIcon, TrendingUp
} from "lucide-react";

export default function SRDGeneration() {
  const sections = [
    { id: 1, name: "1. Introduction", status: "complete", coverage: 100 },
    { id: 2, name: "2. System Overview", status: "complete", coverage: 100 },
    { id: 3, name: "3. Functional Requirements", status: "complete", coverage: 95 },
    { id: 4, name: "4. Non-functional Requirements", status: "warning", coverage: 88 },
    { id: 5, name: "5. Interface Requirements", status: "complete", coverage: 100 },
    { id: 6, name: "6. Constraints", status: "complete", coverage: 92 },
    { id: 7, name: "7. Assumptions", status: "complete", coverage: 100 },
  ];

  const [selectedSection, setSelectedSection] = useState(sections[0]);

  const sectionContent = {
    1: `This document specifies the system requirements for the Naval Tactical Communication System (NTCS). The system provides secure, reliable communication capabilities for multi-node naval operations.

**1.1 Purpose**
The purpose of this System Requirements Document (SRD) is to define the complete set of requirements for the Naval Tactical Communication System, ensuring all stakeholders have a clear understanding of system capabilities and constraints.

**1.2 Scope**
This SRD covers all aspects of the NTCS including hardware components, software interfaces, communication protocols, security measures, and operational constraints. The system shall integrate with existing naval communication infrastructure while providing enhanced capabilities for modern tactical operations.

**1.3 Document Organization**
This document is organized into seven main sections covering system overview, functional requirements, non-functional requirements, interface specifications, constraints, and assumptions.

[REQ-001] Referenced from: Tactical Communication System Manual v3.2, Page 24`,

    2: `**2.1 System Context**
The Naval Tactical Communication System operates as a distributed network of communication nodes, providing encrypted voice, data, and video transmission across multiple naval units.

**2.2 System Architecture**
The system consists of four primary components:
- Control Node: Central coordination and management [REQ-003]
- Relay Units: Signal amplification and routing [REQ-002]
- Communication Modules: Data transmission and reception
- Security Module: Encryption and authentication [REQ-001]

**2.3 Operating Environment**
The system shall operate in maritime environments with temperature ranges from -40°C to +85°C [REQ-005], maintaining signal integrity under adverse conditions.`,

    3: `**3.1 Communication Requirements**
[REQ-001] The system shall support encrypted communication using AES-256 standard.
Referenced from: Tactical Communication System Manual v3.2, Page 24

[REQ-002] Communication latency shall not exceed 50ms under normal operating conditions.
Referenced from: Interface Specification v2.1, Page 15

[REQ-004] Control node shall support simultaneous connections to minimum 8 relay units.
Referenced from: Control Node Design Document v4.0, Page 32

**3.2 Data Management Requirements**
The system shall provide reliable data storage and retrieval capabilities with automatic redundancy and backup mechanisms.

**3.3 User Interface Requirements**
Operator interfaces shall provide real-time system status monitoring, configuration management, and diagnostic capabilities.`
  };

  const traceabilityData = [
    { reqId: "REQ-001", source: "Tactical Comm Manual v3.2", component: "Security Module", status: "mapped" },
    { reqId: "REQ-002", source: "Interface Spec v2.1", component: "Relay Unit", status: "mapped" },
    { reqId: "REQ-003", source: "Legacy Naval SRD 2021", component: "Control Node", status: "mapped" },
    { reqId: "REQ-004", source: "Control Node Design v4.0", component: "Control Node", status: "mapped" },
    { reqId: "REQ-005", source: "Signal Integrity Test", component: "Not mapped", status: "missing" },
  ];

  const coverageStats = {
    totalRequirements: 24,
    mappedRequirements: 23,
    missingMappings: 1,
    overallCoverage: 96
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">SRD Generation Workspace</h2>
          <p className="text-sm text-muted-foreground mt-1">System Requirements Document — Naval Tactical Communication System</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="border-success text-success bg-success/10 px-4">
            {coverageStats.overallCoverage}% Coverage
          </Badge>
          <Badge variant="outline" className="border-warning text-warning bg-warning/10 px-4">
            RESTRICTED
          </Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        {/* Left - Section Navigator */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">SRD Sections</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Navigate document structure</p>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="space-y-2">
                {sections.map((section) => {
                  const isSelected = selectedSection.id === section.id;
                  
                  return (
                    <div
                      key={section.id}
                      onClick={() => setSelectedSection(section)}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        isSelected
                          ? "bg-primary/10 border-primary"
                          : "bg-muted border-border hover:border-primary"
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-2">
                        {section.status === "complete" ? (
                          <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground mb-1">{section.name}</div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${section.status === "complete" ? "bg-success" : "bg-warning"}`}
                                style={{ width: `${section.coverage}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-muted-foreground">{section.coverage}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="mt-4 pt-4 border-t border-border">
              <Button className="w-full bg-primary hover:bg-primary/90 text-foreground mb-2">
                <FileText className="w-4 h-4 mr-2" />
                Export Full SRD
              </Button>
              <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                <Shield className="w-4 h-4 mr-2" />
                Run Validation
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Center - SRD Document Content */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground text-base">{selectedSection.name}</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground h-8">
                    <RefreshCw className="w-4 h-4 mr-1" />
                    Regenerate
                  </Button>
                  <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground h-8">
                    <Maximize2 className="w-4 h-4 mr-1" />
                    Expand
                  </Button>
                  <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground h-8">
                    <Eye className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px] pr-4">
                <div className="prose prose-invert max-w-none">
                  <div className="text-foreground leading-relaxed space-y-4">
                    {(sectionContent[selectedSection.id as keyof typeof sectionContent] || "Section content not available").split('\n\n').map((para, idx) => {
                      // Check if paragraph contains a requirement ID
                      const hasReqId = para.includes('[REQ-');
                      
                      return (
                        <div key={idx}>
                          {para.startsWith('**') ? (
                            <h3 className="text-lg font-semibold text-foreground mb-3">
                              {para.replace(/\*\*/g, '')}
                            </h3>
                          ) : (
                            <p className={`text-sm ${hasReqId ? 'bg-primary/5 p-3 rounded-lg border border-primary/20' : ''}`}>
                              {para}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-3">
            <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground">
              Save Draft
            </Button>
            <Button className="bg-success hover:bg-success/90 text-foreground">
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve Section
            </Button>
          </div>
        </div>

        {/* Right - Traceability Panel */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground text-base">Requirement Traceability</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Source → Requirement → Component</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Coverage Summary */}
              <div className="p-3 rounded-lg bg-muted space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Total Requirements</span>
                  <span className="text-sm font-semibold text-foreground">{coverageStats.totalRequirements}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Mapped to Components</span>
                  <span className="text-sm font-semibold text-success">{coverageStats.mappedRequirements}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Missing Mappings</span>
                  <span className="text-sm font-semibold text-warning">{coverageStats.missingMappings}</span>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-success" />
                    <span className="text-xs text-muted-foreground">Overall Coverage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-success"
                        style={{ width: `${coverageStats.overallCoverage}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-success">{coverageStats.overallCoverage}%</span>
                  </div>
                </div>
              </div>

              {/* Traceability List */}
              <div>
                <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Requirement Mapping</div>
                <ScrollArea className="h-[440px]">
                  <div className="space-y-2 pr-3">
                    {traceabilityData.map((item, idx) => (
                      <div 
                        key={idx}
                        className={`p-3 rounded-lg border ${
                          item.status === "mapped"
                            ? "bg-muted border-border"
                            : "bg-warning/10 border-warning"
                        }`}
                      >
                        <div className="flex items-start gap-2 mb-2">
                          {item.status === "mapped" ? (
                            <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0">
                            <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-[10px] mb-2">
                              {item.reqId}
                            </Badge>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-muted flex-shrink-0"></div>
                                <span className="text-[10px] text-muted-foreground">{item.source}</span>
                              </div>
                              <div className="ml-1 w-0.5 h-2 bg-secondary"></div>
                              <div className="flex items-center gap-2">
                                <LinkIcon className="w-3 h-3 text-primary flex-shrink-0" />
                                <span className={`text-[10px] ${item.status === "mapped" ? "text-success" : "text-warning"}`}>
                                  {item.component}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              {/* Alert for missing requirements */}
              {coverageStats.missingMappings > 0 && (
                <div className="p-3 rounded-lg bg-warning/10 border border-warning">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-warning mb-1">Missing Requirements</div>
                      <div className="text-[10px] text-muted-foreground">
                        {coverageStats.missingMappings} requirement(s) not mapped to design components
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground">
          Back
        </Button>
        <Button className="bg-primary hover:bg-primary/90 text-foreground">
          Continue to Validation
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
