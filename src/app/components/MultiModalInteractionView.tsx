import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Image, FileText, Table, Eye, Download, ZoomIn, Layers
} from "lucide-react";

export default function MultiModalInteractionView() {
  const [selectedTab, setSelectedTab] = useState("images");

  const images = [
    { 
      id: "1", 
      name: "System Architecture Diagram", 
      type: "Technical Drawing",
      extractedText: ["Control Node", "Relay Unit", "Interface Module", "Data Bus"],
      labels: 8,
      regions: 12
    },
    { 
      id: "2", 
      name: "Network Topology", 
      type: "Diagram",
      extractedText: ["Primary Server", "Backup Server", "Client Nodes"],
      labels: 6,
      regions: 8
    },
  ];

  const tables = [
    {
      id: "1",
      name: "Technical Specifications Matrix",
      source: "Naval Communication Manual v3.2",
      rows: 24,
      columns: 6,
      extracted: true
    },
    {
      id: "2",
      name: "Requirements Traceability Table",
      source: "SRD Draft v0.9",
      rows: 47,
      columns: 5,
      extracted: true
    },
  ];

  const diagrams = [
    {
      id: "1",
      name: "Signal Flow Diagram",
      type: "Process Flow",
      components: 8,
      connections: 15,
      interpretation: "Available"
    },
    {
      id: "2",
      name: "Component Layout",
      type: "Engineering Drawing",
      components: 12,
      connections: 20,
      interpretation: "Available"
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-3">
                <Layers className="w-8 h-8 text-accent" />
                Multi-Modal Interaction View
              </h1>
              <p className="text-muted-foreground">Advanced interaction with images, diagrams, and structured data</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-foreground">
              <Download className="w-4 h-4 mr-2" />
              Export All Data
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="bg-card border border-border mb-6">
            <TabsTrigger value="images">
              <Image className="w-4 h-4 mr-2" />
              Images & Diagrams
            </TabsTrigger>
            <TabsTrigger value="tables">
              <Table className="w-4 h-4 mr-2" />
              Tables
            </TabsTrigger>
            <TabsTrigger value="diagrams">
              <Layers className="w-4 h-4 mr-2" />
              Diagram Analysis
            </TabsTrigger>
          </TabsList>

          {/* Images Tab */}
          <TabsContent value="images" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Image List */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Image className="w-5 h-5 text-accent" />
                    Extracted Images
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[600px] pr-3">
                    <div className="space-y-3">
                      {images.map((image) => (
                        <div key={image.id} className="p-4 rounded-lg bg-muted border border-border hover:border-primary transition-colors cursor-pointer">
                          {/* Placeholder for image */}
                          <div className="w-full h-48 bg-background rounded-lg mb-3 flex items-center justify-center border border-border">
                            <Image className="w-12 h-12 text-muted-foreground" />
                          </div>
                          
                          <div className="font-medium text-foreground mb-2">{image.name}</div>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                              {image.type}
                            </Badge>
                            <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
                              {image.labels} labels
                            </Badge>
                            <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-xs">
                              {image.regions} regions
                            </Badge>
                          </div>
                          
                          <div className="space-y-2">
                            <div className="text-xs text-muted-foreground uppercase font-medium">Extracted Text</div>
                            <div className="flex flex-wrap gap-2">
                              {image.extractedText.map((text, idx) => (
                                <Badge key={idx} variant="outline" className="border-border text-foreground text-xs">
                                  {text}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2 mt-3">
                            <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-foreground">
                              <Eye className="w-4 h-4 mr-1" />
                              Analyze
                            </Button>
                            <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-card">
                              <ZoomIn className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Image Analysis Panel */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Analysis Results</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">AI-powered image interpretation</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Highlighted Image View */}
                    <div>
                      <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Image Preview</div>
                      <div className="w-full h-64 bg-background rounded-lg flex items-center justify-center border border-border">
                        <Image className="w-16 h-16 text-muted-foreground" />
                      </div>
                    </div>

                    {/* Detected Regions */}
                    <div>
                      <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Detected Regions</div>
                      <div className="space-y-2">
                        {["Control Node", "Relay Unit", "Interface Module"].map((region, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 rounded bg-muted border border-border">
                            <span className="text-sm text-foreground">{region}</span>
                            <Badge variant="outline" className="border-success text-success bg-success/10 text-xs">
                              Detected
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Extracted Labels */}
                    <div>
                      <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Extracted Labels</div>
                      <div className="p-3 rounded-lg bg-muted border border-border">
                        <div className="space-y-2 text-sm text-foreground">
                          <div>• Power Input: 24V DC</div>
                          <div>• Data Rate: 1 Gbps</div>
                          <div>• Operating Temp: -40°C to 85°C</div>
                          <div>• Interface: RS-485</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Tables Tab */}
          <TabsContent value="tables">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Table className="w-5 h-5 text-primary" />
                  Extracted Tables
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tables.map((table) => (
                    <div key={table.id} className="p-4 rounded-lg bg-muted border border-border">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="font-medium text-foreground mb-2">{table.name}</div>
                          <div className="text-xs text-muted-foreground">Source: {table.source}</div>
                        </div>
                        <Badge variant="outline" className="border-success text-success bg-success/10">
                          Extracted
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="p-2 rounded bg-background border border-border">
                          <div className="text-xs text-muted-foreground mb-1">Rows</div>
                          <div className="text-lg font-semibold text-foreground">{table.rows}</div>
                        </div>
                        <div className="p-2 rounded bg-background border border-border">
                          <div className="text-xs text-muted-foreground mb-1">Columns</div>
                          <div className="text-lg font-semibold text-foreground">{table.columns}</div>
                        </div>
                        <div className="p-2 rounded bg-background border border-border">
                          <div className="text-xs text-muted-foreground mb-1">Cells</div>
                          <div className="text-lg font-semibold text-foreground">{table.rows * table.columns}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground">
                          <Eye className="w-4 h-4 mr-1" />
                          View Table
                        </Button>
                        <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-card">
                          <Download className="w-4 h-4 mr-1" />
                          Export CSV
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Diagrams Tab */}
          <TabsContent value="diagrams">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Layers className="w-5 h-5 text-accent" />
                  Diagram Interpretation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {diagrams.map((diagram) => (
                    <div key={diagram.id} className="p-4 rounded-lg bg-muted border border-border">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="font-medium text-foreground mb-2">{diagram.name}</div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                              {diagram.type}
                            </Badge>
                            <Badge variant="outline" className="border-success text-success bg-success/10 text-xs">
                              {diagram.interpretation}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="p-3 rounded bg-background border border-border">
                          <div className="text-xs text-muted-foreground mb-1">Components</div>
                          <div className="text-xl font-semibold text-foreground">{diagram.components}</div>
                        </div>
                        <div className="p-3 rounded bg-background border border-border">
                          <div className="text-xs text-muted-foreground mb-1">Connections</div>
                          <div className="text-xl font-semibold text-foreground">{diagram.connections}</div>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-accent/10 border border-accent mb-4">
                        <div className="text-xs text-muted-foreground uppercase font-medium mb-2">AI Interpretation</div>
                        <div className="text-sm text-foreground">
                          This diagram shows a signal flow architecture with {diagram.components} main components 
                          connected through {diagram.connections} data paths. Key nodes include control logic, 
                          processing units, and interface modules.
                        </div>
                      </div>

                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground">
                        <Eye className="w-4 h-4 mr-1" />
                        View Full Analysis
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
