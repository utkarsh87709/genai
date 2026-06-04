import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Send,
  Shield,
  CheckCircle,
  FileText,
  Search,
  Download,
  Edit3,
  Save,
  Mail,
  User,
  ChevronDown,
  ChevronUp,
  X
} from "lucide-react";

export default function SLABreachNoticeChat() {
  const [prompt, setPrompt] = useState("");
  const [selectedDocs, setSelectedDocs] = useState([1, 2]); // Pre-selected docs
  const [expandedDoc, setExpandedDoc] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const knowledgeDocuments = [
    {
      id: 1,
      name: "Legacy Naval Communications RFP 2021",
      type: "RFP",
      status: "Awarded",
      vendor: "M/s MarineTech Systems Ltd.",
      classification: "INTERNAL",
      selected: true
    },
    {
      id: 2,
      name: "SLA Agreement — Naval Communications Project",
      type: "SLA Contract",
      status: "Active",
      description: "Includes uptime, response time clauses",
      classification: "RESTRICTED",
      selected: true
    },
    {
      id: 3,
      name: "Defence Procurement Circular 17-B",
      type: "Policy Document",
      status: "Active",
      classification: "INTERNAL",
      selected: false
    },
    {
      id: 4,
      name: "System Design Manual — Tactical Relay Unit",
      type: "Technical Reference",
      status: "Active",
      classification: "RESTRICTED",
      selected: false
    }
  ];

  const evidenceSources = [
    {
      id: 1,
      title: "Legacy Naval Communications RFP 2021",
      section: "SLA Clause",
      snippet: "The vendor is obligated to adhere to the Service Level Agreement (SLA) defined within the contract...",
      confidence: 94,
      classification: "INTERNAL"
    },
    {
      id: 2,
      title: "SLA Agreement — Naval Communications Project",
      section: "Clause 4.2 (Uptime Requirement)",
      snippet: "The vendor shall ensure uninterrupted service availability of minimum 99.5% uptime...",
      confidence: 97,
      classification: "RESTRICTED"
    },
    {
      id: 3,
      title: "SLA Agreement — Naval Communications Project",
      section: "Clause 5.1 (Penalty Terms)",
      snippet: "Any deviation from agreed SLA parameters shall result in financial penalties as per agreed terms...",
      confidence: 97,
      classification: "RESTRICTED"
    },
    {
      id: 4,
      title: "Defence Procurement Circular 17-B",
      section: "Compliance enforcement reference",
      snippet: "All procurement activities must enforce SLA compliance with documented breach procedures...",
      confidence: 89,
      classification: "INTERNAL"
    }
  ];

  const toggleDocSelection = (docId: number) => {
    if (selectedDocs.includes(docId)) {
      setSelectedDocs(selectedDocs.filter(id => id !== docId));
    } else {
      setSelectedDocs([...selectedDocs, docId]);
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)] bg-background p-6 flex gap-6 overflow-hidden">
      {/* LEFT PANEL - Knowledge Base Selector */}
      <div className="w-80 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border">
        <div className="p-4 border-b border-border flex-shrink-0">
          <h3 className="text-sm font-semibold text-foreground mb-3">Select Reference Documents</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 bg-muted border border-border rounded-lg text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#5b8cc7]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {knowledgeDocuments.map((doc) => (
            <div
              key={doc.id}
              className={`p-3 rounded-lg border transition-all cursor-pointer ${
                selectedDocs.includes(doc.id)
                  ? "bg-primary/10 border-primary"
                  : "bg-muted border-border hover:border-primary/50"
              }`}
              onClick={() => toggleDocSelection(doc.id)}
            >
              <div className="flex items-start gap-2 mb-2">
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  selectedDocs.includes(doc.id)
                    ? "border-primary bg-primary"
                    : "border-border"
                }`}>
                  {selectedDocs.includes(doc.id) && (
                    <CheckCircle className="w-3 h-3 text-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-foreground leading-snug mb-1">
                    {doc.name}
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge variant="outline" className="border-border text-muted-foreground text-[10px] px-1.5 py-0">
                      {doc.type}
                    </Badge>
                    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${
                      doc.classification === "RESTRICTED"
                        ? "border-warning text-warning bg-warning/10"
                        : "border-muted text-muted-foreground bg-muted/50"
                    }`}>
                      {doc.classification}
                    </Badge>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedDoc(expandedDoc === doc.id ? null : doc.id);
                  }}
                  className="p-1 rounded hover:bg-secondary text-muted-foreground"
                >
                  {expandedDoc === doc.id ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              </div>
              
              {expandedDoc === doc.id && (
                <div className="mt-2 pt-2 border-t border-border space-y-1 text-[10px] text-muted-foreground">
                  {doc.status && <div>Status: <span className="text-foreground">{doc.status}</span></div>}
                  {doc.vendor && <div>Vendor: <span className="text-foreground">{doc.vendor}</span></div>}
                  {doc.description && <div className="text-foreground mt-1">{doc.description}</div>}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="text-xs text-center text-muted-foreground">
            <span className="font-medium text-accent">{selectedDocs.length} documents</span> selected
          </div>
        </div>
      </div>

      {/* CENTER PANEL - Chat + Generated Document */}
      <div className="flex-1 flex flex-col min-w-0 bg-card rounded-lg border border-border">
        {/* Header */}
        <div className="p-4 border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">AI Assistant — New Chat</h2>
            <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
              <CheckCircle className="w-3 h-3 mr-1.5" />
              Grounded to internal documents
            </Badge>
          </div>
        </div>

        {/* Chat History + Generated Document */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* User Message */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-foreground mb-2">You</div>
                <div className="text-sm text-foreground bg-muted border border-border rounded-lg p-4 leading-relaxed">
                  Generate an SLA breach penalty notice for the awarded vendor based on the selected RFP and SLA agreement. The vendor has failed to meet uptime and response time commitments. Apply a 5% deduction on the total payable amount.
                </div>
              </div>
            </div>

            {/* AI Response */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-md bg-gradient-to-br from-accent to-[#10b981] flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-foreground">GenAI Assistant</span>
                  <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                    High Confidence
                  </Badge>
                  <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-[10px]">
                    6 Citations
                  </Badge>
                </div>

                <div className="bg-muted border border-border rounded-lg p-4 space-y-4">
                  <p className="text-sm text-foreground leading-relaxed">
                    I have generated an SLA breach penalty notice based on the selected RFP and SLA agreement. The document includes contractual references, breach justification, and financial penalty calculation.
                  </p>

                  {/* Generated Document */}
                  <div className="bg-background border border-border rounded-lg p-6 space-y-6">
                    {/* Document Header */}
                    <div className="border-b border-border pb-4">
                      <h3 className="text-xl font-semibold text-foreground mb-3">SLA BREACH PENALTY NOTICE</h3>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-muted-foreground">Project:</span>
                          <div className="text-foreground font-medium">Naval Communications Upgrade Project</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Reference:</span>
                          <div className="text-foreground font-medium">Contract awarded under Legacy Naval Communications RFP 2021</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Vendor:</span>
                          <div className="text-foreground font-medium">M/s MarineTech Systems Ltd.</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Date Issued:</span>
                          <div className="text-foreground font-medium">April 1, 2026</div>
                        </div>
                      </div>
                    </div>

                    {/* Section 1 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground flex items-center gap-2">
                        1. Background
                        <sup className="text-accent cursor-pointer text-[10px]">[1]</sup>
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        This notice is issued in reference to the contract awarded to M/s MarineTech Systems Ltd. under the Naval Communications Upgrade Project. The vendor is obligated to adhere to the Service Level Agreement (SLA) defined within the contract, including uptime guarantees and response timelines.
                      </p>
                    </div>

                    {/* Section 2 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground">2. Nature of Breach</h4>
                      <p className="text-sm text-foreground leading-relaxed mb-2">
                        It has been observed that the vendor has failed to comply with the agreed SLA parameters:
                      </p>
                      <ul className="space-y-1.5 text-sm text-foreground pl-4">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>
                            Failure to maintain minimum uptime of 99.5%
                            <sup className="text-accent cursor-pointer text-[10px] ml-1">[2]</sup>
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Delayed response times exceeding defined thresholds</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Repeated service disruptions impacting operational readiness</span>
                        </li>
                      </ul>
                      <p className="text-sm text-foreground leading-relaxed mt-2">
                        These deviations constitute a breach of contractual SLA obligations.
                      </p>
                    </div>

                    {/* Section 3 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground flex items-center gap-2">
                        3. Contractual Reference
                        <sup className="text-accent cursor-pointer text-[10px]">[2]</sup>
                        <sup className="text-accent cursor-pointer text-[10px]">[3]</sup>
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed mb-2">
                        As per Clause 4.2 and Clause 5.1 of the SLA Agreement:
                      </p>
                      <div className="bg-card border-l-2 border-primary p-3 rounded">
                        <p className="text-sm text-foreground italic leading-relaxed">
                          "The vendor shall ensure uninterrupted service availability and adhere to defined response timelines. Any deviation shall result in financial penalties as per agreed terms."
                        </p>
                      </div>
                    </div>

                    {/* Section 4 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground flex items-center gap-2">
                        4. Penalty Imposed
                        <sup className="text-accent cursor-pointer text-[10px]">[3]</sup>
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed mb-2">
                        In accordance with the SLA terms:
                      </p>
                      <ul className="space-y-1.5 text-sm text-foreground pl-4">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span className="font-medium text-warning">A penalty of 5% of the total payable contract value is hereby imposed</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>The deduction shall be applied in the upcoming payment cycle</span>
                        </li>
                      </ul>
                    </div>

                    {/* Section 5 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground">5. Corrective Actions Required</h4>
                      <p className="text-sm text-foreground leading-relaxed mb-2">
                        The vendor is required to:
                      </p>
                      <ul className="space-y-1.5 text-sm text-foreground pl-4">
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Immediately restore SLA compliance</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Submit a root cause analysis report</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>Implement corrective and preventive measures</span>
                        </li>
                      </ul>
                    </div>

                    {/* Section 6 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground flex items-center gap-2">
                        6. Notice
                        <sup className="text-accent cursor-pointer text-[10px]">[4]</sup>
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        Failure to comply with SLA obligations may result in further penalties or contract termination as per procurement guidelines.
                      </p>
                    </div>

                    {/* Section 7 */}
                    <div className="space-y-2">
                      <h4 className="text-base font-semibold text-foreground">7. Issuing Authority</h4>
                      <div className="text-sm text-foreground leading-relaxed">
                        <div className="font-medium">Naval Communications Division</div>
                        <div>Defence Procurement Authority</div>
                      </div>
                    </div>
                  </div>

                  {/* Document Actions */}
                  <div className="flex items-center gap-2 pt-3 border-t border-border flex-wrap">
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8 text-xs">
                      <Edit3 className="w-3 h-3 mr-1.5" />
                      Edit Document
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <Download className="w-3 h-3 mr-1.5" />
                      Export DOCX
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <Download className="w-3 h-3 mr-1.5" />
                      Export PDF
                    </Button>
                    <Button size="sm" variant="outline" className="border-accent text-accent hover:bg-accent/10 h-8 text-xs">
                      <Mail className="w-3 h-3 mr-1.5" />
                      Send to Vendor
                    </Button>
                    <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-8 text-xs">
                      <Save className="w-3 h-3 mr-1.5" />
                      Save to Drafts
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Input Bar */}
        <div className="border-t border-border p-4 flex-shrink-0">
          <div className="max-w-4xl mx-auto space-y-3">
            {/* Controls */}
            <div className="flex items-center gap-3 text-xs flex-wrap">
              <Select defaultValue="sla-notice">
                <SelectTrigger className="w-40 h-8 bg-muted border-border text-foreground text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sla-notice">SLA Notice</SelectItem>
                  <SelectItem value="rfp">RFP Template</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="memo">Official Memo</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex items-center gap-1.5">
                <Switch id="strict" defaultChecked />
                <Label htmlFor="strict" className="text-xs text-muted-foreground">Strict Citation</Label>
              </div>

              <div className="flex items-center gap-1.5">
                <Switch id="compliance" defaultChecked />
                <Label htmlFor="compliance" className="text-xs text-muted-foreground">Compliance-Aware</Label>
              </div>

              <div className="flex items-center gap-1.5">
                <Switch id="approved" defaultChecked />
                <Label htmlFor="approved" className="text-xs text-muted-foreground">Approved Sources</Label>
              </div>
            </div>

            {/* Input */}
            <div className="relative">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask AI to generate or modify document..."
                className="min-h-[80px] bg-muted border-border text-foreground placeholder:text-muted-foreground pr-24 resize-none text-sm"
              />
              <div className="absolute bottom-3 right-3">
                <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground h-8 text-xs font-medium">
                  <Send className="w-4 h-4 mr-1.5" />
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Evidence / Citations */}
      <div className="w-80 flex flex-col flex-shrink-0 bg-card rounded-lg border border-border">
        <div className="p-4 border-b border-border flex-shrink-0">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Shield className="w-4 h-4 text-success" />
            Grounded Evidence
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {evidenceSources.map((source) => (
            <Card key={source.id} className="bg-muted border-border">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-xs font-medium text-accent">[{source.id}]</span>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-[10px] ${
                      source.classification === "RESTRICTED"
                        ? "border-warning text-warning bg-warning/10"
                        : "border-muted text-muted-foreground bg-muted/50"
                    }`}
                  >
                    {source.classification}
                  </Badge>
                </div>
                
                <h4 className="text-sm font-medium text-foreground mb-2 leading-snug">
                  {source.title}
                </h4>
                
                <div className="text-xs text-muted-foreground mb-2">
                  {source.section}
                </div>
                
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2 leading-relaxed">
                  {source.snippet}
                </p>
                
                <div className="flex items-center justify-between text-xs mb-3">
                  <div className="flex items-center gap-2 flex-1">
                    <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent" 
                        style={{ width: `${source.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-accent font-medium whitespace-nowrap">{source.confidence}%</span>
                  </div>
                </div>
                
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full border-border text-foreground hover:bg-secondary text-xs h-7"
                >
                  Open Source
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="p-4 border-t border-border flex-shrink-0">
          <div className="text-xs text-center">
            <span className="font-medium text-accent">{evidenceSources.length} sources</span>
            <span className="text-muted-foreground"> cited</span>
          </div>
        </div>
      </div>
    </div>
  );
}
