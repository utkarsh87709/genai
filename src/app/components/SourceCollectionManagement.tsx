import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Plus, FolderOpen, FileText, Tag, Share2, Database
} from "lucide-react";

interface Collection {
  id: string;
  name: string;
  description: string;
  documentsCount: number;
  usedInWorkspaces: number;
  tags: string[];
  classification: string;
}

interface Document {
  id: string;
  name: string;
  type: string;
  classification: string;
  addedDate: string;
}

export default function SourceCollectionManagement() {
  const collections: Collection[] = [
    {
      id: "1",
      name: "Policy Pack — Procurement",
      description: "Comprehensive collection of procurement policies and guidelines",
      documentsCount: 15,
      usedInWorkspaces: 8,
      tags: ["Procurement", "Policy", "Guidelines"],
      classification: "INTERNAL"
    },
    {
      id: "2",
      name: "Technical Manuals — Relay Unit",
      description: "Technical documentation for relay communication systems",
      documentsCount: 12,
      usedInWorkspaces: 5,
      tags: ["Technical", "Relay", "Engineering"],
      classification: "RESTRICTED"
    },
    {
      id: "3",
      name: "Legacy RFPs",
      description: "Historical RFP documents for reference and reuse",
      documentsCount: 24,
      usedInWorkspaces: 12,
      tags: ["RFP", "Legacy", "Templates"],
      classification: "INTERNAL"
    },
    {
      id: "4",
      name: "Compliance Checklists",
      description: "Standard compliance verification checklists",
      documentsCount: 8,
      usedInWorkspaces: 15,
      tags: ["Compliance", "Checklist", "Validation"],
      classification: "INTERNAL"
    },
    {
      id: "5",
      name: "Security Protocols",
      description: "Security standards and protocol specifications",
      documentsCount: 18,
      usedInWorkspaces: 6,
      tags: ["Security", "Protocol", "Standards"],
      classification: "CONFIDENTIAL"
    },
  ];

  const [selectedCollection, setSelectedCollection] = useState<Collection>(collections[0]);

  const documentsInCollection: Document[] = [
    { id: "1", name: "Defence Procurement Circular 17-B", type: "Policy", classification: "INTERNAL", addedDate: "2 weeks ago" },
    { id: "2", name: "Vendor Selection Guidelines v3.1", type: "Guideline", classification: "INTERNAL", addedDate: "3 weeks ago" },
    { id: "3", name: "Contract Templates 2026", type: "Template", classification: "INTERNAL", addedDate: "1 month ago" },
    { id: "4", name: "Evaluation Criteria Standards", type: "Standard", classification: "INTERNAL", addedDate: "1 month ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Source Collection Management</h1>
              <p className="text-muted-foreground">Organize and reuse knowledge across workspaces</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-foreground">
              <Plus className="w-4 h-4 mr-2" />
              Create Collection
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Left - Collections List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Collections</CardTitle>
              <div className="mt-3">
                <Input
                  placeholder="Search collections..."
                  className="bg-muted border-border text-foreground"
                />
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-2">
                  {collections.map((collection) => {
                    const isSelected = selectedCollection.id === collection.id;
                    
                    return (
                      <div
                        key={collection.id}
                        onClick={() => setSelectedCollection(collection)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-primary/10 border-primary"
                            : "bg-muted border-border hover:border-primary"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <FolderOpen className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-foreground text-sm mb-1">{collection.name}</div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                {collection.documentsCount} docs
                              </Badge>
                              <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px]">
                                {collection.usedInWorkspaces} workspaces
                              </Badge>
                            </div>
                            <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                              {collection.classification}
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

          {/* Center - Documents in Collection */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground text-base">
                    {selectedCollection.name}
                  </CardTitle>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8">
                    <Plus className="w-4 h-4 mr-1" />
                    Add Document
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{selectedCollection.description}</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-3">
                  <div className="space-y-2">
                    {documentsInCollection.map((doc) => (
                      <div key={doc.id} className="p-4 rounded-lg bg-muted border border-border hover:border-primary transition-colors">
                        <div className="flex items-start gap-3">
                          <FileText className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-foreground text-sm mb-2">{doc.name}</div>
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                                {doc.type}
                              </Badge>
                              <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                                {doc.classification}
                              </Badge>
                            </div>
                            <div className="text-xs text-muted-foreground">Added {doc.addedDate}</div>
                          </div>
                          <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Right - Metadata & Actions */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Collection Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Name</div>
                  <div className="text-sm text-foreground">{selectedCollection.name}</div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Description</div>
                  <div className="text-sm text-foreground">{selectedCollection.description}</div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Classification</div>
                  <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                    {selectedCollection.classification}
                  </Badge>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Statistics</div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 rounded bg-muted">
                      <span className="text-xs text-muted-foreground">Documents</span>
                      <span className="text-sm font-semibold text-foreground">{selectedCollection.documentsCount}</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted">
                      <span className="text-xs text-muted-foreground">Used in Workspaces</span>
                      <span className="text-sm font-semibold text-accent">{selectedCollection.usedInWorkspaces}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCollection.tags.map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="border-primary text-primary bg-primary/10 text-[10px]">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="text-xs text-muted-foreground uppercase font-medium mb-3">Reuse</div>
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent">
                    <div className="flex items-center gap-2 mb-2">
                      <Share2 className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium text-foreground">Shared Collection</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Used in {selectedCollection.usedInWorkspaces} workspaces across {Math.ceil(selectedCollection.usedInWorkspaces / 2)} departments
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-foreground">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Collection
                  </Button>
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                    <Tag className="w-4 h-4 mr-2" />
                    Edit Tags
                  </Button>
                  <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                    <Database className="w-4 h-4 mr-2" />
                    Export Collection
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
