import { useState, useRef, useEffect } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { 
  ChevronRight, 
  ChevronLeft,
  Save, 
  FileDown, 
  Eye, 
  GitCompare, 
  Send,
  MoreVertical,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileText,
  Shield,
  Database,
  MessageSquare,
  Edit3,
  Plus,
  ChevronDown,
  ChevronUp,
  X,
  Sparkles,
  BarChart3,
  Check,
  Bold,
  Italic,
  List,
  Trash2,
  Link as LinkIcon
} from "lucide-react";
import { Progress } from "../ui/progress";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

const rfpSections = [
  { id: "section-1", number: 1, title: "Executive Summary", status: "reviewed", progress: 100 },
  { id: "section-2", number: 2, title: "Project Background and Objectives", status: "reviewed", progress: 100 },
  { id: "section-3", number: 3, title: "Scope of Work", status: "reviewed", progress: 100 },
  { id: "section-4", number: 4, title: "Technical Requirements", status: "needs-attention", progress: 85 },
  { id: "section-5", number: 5, title: "Compliance and Security Requirements", status: "reviewed", progress: 100 },
  { id: "section-6", number: 6, title: "Deliverables", status: "reviewed", progress: 100 },
  { id: "section-7", number: 7, title: "Project Timeline", status: "reviewed", progress: 100 },
  { id: "section-8", number: 8, title: "Evaluation Criteria", status: "reviewed", progress: 100 },
  { id: "section-9", number: 9, title: "Submission Guidelines", status: "needs-attention", progress: 70 },
  { id: "section-10", number: 10, title: "Terms and Conditions", status: "reviewed", progress: 100 },
];

const sources = [
  { 
    id: 1, 
    name: "Legacy Naval Communications RFP 2021", 
    classification: "RESTRICTED", 
    snippet: "The previous procurement established baseline requirements for secure naval communication systems...",
    reference: "Section 3.2, Page 14",
    confidence: 92
  },
  { 
    id: 2, 
    name: "Defence Procurement Circular 17-B", 
    classification: "OFFICIAL", 
    snippet: "All defence procurement must adhere to established security protocols and vendor qualification criteria...",
    reference: "Clause 4.1",
    confidence: 98
  },
  { 
    id: 3, 
    name: "System Design Manual — Tactical Relay Unit", 
    classification: "RESTRICTED", 
    snippet: "Frequency range specifications and encryption standards for tactical communication equipment...",
    reference: "Chapter 5, Page 78",
    confidence: 88
  },
  { 
    id: 4, 
    name: "Communication Protocol Specifications v4.2", 
    classification: "RESTRICTED", 
    snippet: "Interoperability requirements for naval command and control systems...",
    reference: "Section 2.3",
    confidence: 95
  },
];

const complianceChecks = [
  { id: 1, check: "Terminology normalized", status: "pass" },
  { id: 2, check: "Security clauses present", status: "pass" },
  { id: 3, check: "No external references", status: "pass" },
  { id: 4, check: "Classification preserved", status: "pass" },
  { id: 5, check: "Mandatory procurement language included", status: "pass" },
  { id: 6, check: "Section 9 deadline placeholder requires completion", status: "warning" },
  { id: 7, check: "Section 4 technical requirements may need SME review", status: "warning" },
];

const comments = [
  { id: 1, text: "Add explicit encryption certification requirement", author: "Compliance Officer", status: "open", section: "Technical Requirements" },
  { id: 2, text: "Clarify whether SAT will be vendor-led or jointly executed", author: "Project Lead", status: "open", section: "Scope of Work" },
  { id: 3, text: "Submission deadline placeholder still unresolved", author: "Procurement Officer", status: "open", section: "Submission Guidelines" },
  { id: 4, text: "Timeline section should specify acceptance sign-off authority", author: "Legal Review", status: "open", section: "Project Timeline" },
];

export default function ReviewRFP({ onNext, onPrevious, workspaceData }: Props) {
  const [activeSection, setActiveSection] = useState<string>("section-1");
  const [rightPanelTab, setRightPanelTab] = useState<"sources" | "compliance" | "completeness" | "comments">("sources");
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false);
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [showContextDetails, setShowContextDetails] = useState(false);
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false);
  
  const mainScrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const overallCompletion = Math.round(rfpSections.reduce((acc, s) => acc + s.progress, 0) / rfpSections.length);

  // Scroll to section when clicking outline
  const scrollToSection = (sectionId: string) => {
    const element = sectionRefs.current[sectionId];
    if (element && mainScrollRef.current) {
      const container = mainScrollRef.current;
      const elementTop = element.offsetTop;
      container.scrollTo({
        top: elementTop - 100, // Offset for toolbar
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Track active section while scrolling
  useEffect(() => {
    const container = mainScrollRef.current;
    if (!container) return;

    const handleScroll = () => {
      const sections = Object.entries(sectionRefs.current);
      const containerTop = container.scrollTop;
      const containerHeight = container.clientHeight;

      for (const [id, element] of sections) {
        if (element) {
          const rect = element.getBoundingClientRect();
          const elementTop = element.offsetTop;
          
          if (elementTop <= containerTop + 200 && elementTop + element.offsetHeight > containerTop + 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleEditSection = (sectionId: string) => {
    setEditingSection(editingSection === sectionId ? null : sectionId);
  };

  return (
    <div className="h-[calc(100vh-13rem)] bg-background flex overflow-hidden">
      {/* LEFT PANEL - Document Outline */}
      <div className={`bg-card border-r border-border transition-all duration-300 flex-shrink-0 ${
        leftPanelCollapsed ? "w-[60px]" : "w-[320px]"
      } flex flex-col`}>
        {leftPanelCollapsed ? (
          <div className="flex flex-col items-center py-4 gap-4">
            <button
              onClick={() => setLeftPanelCollapsed(false)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="Expand outline"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center gap-3">
              {rfpSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    setLeftPanelCollapsed(false);
                    scrollToSection(section.id);
                  }}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                    activeSection === section.id
                      ? "bg-primary text-foreground"
                      : section.status === "reviewed"
                      ? "bg-success/20 text-success"
                      : section.status === "needs-attention"
                      ? "bg-warning/20 text-warning"
                      : "bg-secondary text-muted-foreground"
                  }`}
                  title={section.title}
                >
                  <span className="text-xs font-semibold">{section.number}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="p-4 border-b border-border flex-shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">Document Outline</h3>
                <button
                  onClick={() => setLeftPanelCollapsed(true)}
                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  title="Collapse outline"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">Overall Completion</div>
                <div className="flex items-center gap-3">
                  <Progress value={overallCompletion} className="h-2 flex-1" />
                  <span className="text-sm font-semibold text-accent">{overallCompletion}%</span>
                </div>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-3 space-y-1">
                {rfpSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      activeSection === section.id
                        ? "bg-primary/10 border border-primary"
                        : "hover:bg-muted border border-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        section.status === "reviewed"
                          ? "bg-success"
                          : section.status === "needs-attention"
                          ? "bg-warning"
                          : "bg-secondary"
                      }`}>
                        {section.status === "reviewed" ? (
                          <CheckCircle className="w-3 h-3 text-foreground" />
                        ) : section.status === "needs-attention" ? (
                          <AlertTriangle className="w-3 h-3 text-foreground" />
                        ) : (
                          <Clock className="w-3 h-3 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-medium mb-1 ${
                          activeSection === section.id ? "text-foreground" : "text-muted-foreground"
                        }`}>
                          {section.number}. {section.title}
                        </div>
                        <Progress value={section.progress} className="h-1" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="p-4 border-t border-border mt-4">
                <button
                  onClick={() => setShowContextDetails(!showContextDetails)}
                  className="w-full flex items-center justify-between p-3 rounded-lg bg-muted hover:bg-muted/70 transition-colors"
                >
                  <span className="text-sm font-medium text-foreground">Context Summary</span>
                  {showContextDetails ? (
                    <ChevronUp className="w-4 h-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>

                {showContextDetails && (
                  <div className="mt-3 space-y-3">
                    <div className="p-3 rounded-lg bg-muted border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Workspace</div>
                      <div className="text-xs text-foreground">Naval Communications Upgrade — RFP Draft</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Department</div>
                      <div className="text-xs text-foreground">Naval Communications Division</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Project Type</div>
                      <div className="text-xs text-foreground">Equipment Procurement</div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted border border-border">
                      <div className="text-xs text-muted-foreground mb-1">Classification</div>
                      <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                        RESTRICTED
                      </Badge>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-border">
                <Button
                  variant="outline"
                  className="w-full border-border text-foreground hover:bg-muted"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Section
                </Button>
              </div>
            </ScrollArea>
          </>
        )}
      </div>

      {/* CENTER PANEL - Main Document Editor */}
      <div className="flex-1 flex flex-col bg-background min-w-0">
        {/* Document Toolbar - Fixed */}
        <div className="bg-card border-b border-border px-6 py-3 flex-shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                <FileDown className="w-4 h-4 mr-2" />
                DOCX
              </Button>
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                <FileDown className="w-4 h-4 mr-2" />
                PDF
              </Button>
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <span className="text-xs text-muted-foreground ml-2">
                Auto-saved • 10 min ago
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                <Send className="w-4 h-4 mr-2" />
                Submit
              </Button>
              <Button 
                onClick={() => onNext({})}
                size="sm" 
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              >
                <GitCompare className="w-4 h-4 mr-2" />
                Continue to Compare
              </Button>
            </div>
          </div>
        </div>

        {/* Document Content - Scrollable */}
        <div ref={mainScrollRef} className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-8 py-8">
            {/* Document Header */}
            <div className="mb-8 pb-6 border-b border-border">
              <h1 className="text-3xl font-semibold text-foreground mb-2">
                REQUEST FOR PROPOSAL (RFP)
              </h1>
              <h2 className="text-xl text-muted-foreground mb-4">
                Procurement of Naval Communication Equipment
              </h2>
              <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                <Badge variant="outline" className="border-primary text-primary bg-primary/10">
                  Draft v0.9
                </Badge>
                <span>Generated from internal sources</span>
                <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                  RESTRICTED
                </Badge>
              </div>
            </div>

            {/* Section 1 */}
            <div 
              ref={(el) => { sectionRefs.current["section-1"] = el; }}
              className={`mb-8 p-6 rounded-lg transition-all ${
                activeSection === "section-1" ? "bg-primary/5 ring-2 ring-[#5b8cc7]" : ""
              } ${editingSection === "section-1" ? "ring-2 ring-[#2dd4bf]" : ""}`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">1. Executive Summary</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Reviewed
                  </Badge>
                  <button 
                    onClick={() => toggleEditSection("section-1")}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    title="Edit section"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {editingSection === "section-1" ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 p-2 bg-muted rounded-lg border border-border mb-3">
                    <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                      <Bold className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                      <Italic className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                      <List className="w-4 h-4" />
                    </button>
                    <div className="w-px h-6 bg-secondary mx-1"></div>
                    <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                      <Sparkles className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                      <LinkIcon className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="ml-auto flex items-center gap-2">
                      <span className="text-xs text-accent">Editing...</span>
                      <Button size="sm" className="h-7 bg-accent hover:bg-accent/90 text-accent-foreground">
                        Save
                      </Button>
                    </div>
                  </div>
                  <textarea
                    className="w-full min-h-[150px] p-4 rounded-lg bg-muted border border-accent text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]"
                    defaultValue="The Naval Communications Division invites proposals from qualified vendors for the procurement, installation, and integration of advanced naval communication systems. The objective is to modernize existing communication infrastructure to enhance operational efficiency, security, and interoperability across naval units.

This RFP outlines the technical, operational, and compliance requirements that vendors must meet to be considered for this project."
                  />
                </div>
              ) : (
                <div>
                  <p className="text-foreground leading-relaxed mb-4">
                    The Naval Communications Division invites proposals from qualified vendors for the procurement, installation, and integration of advanced naval communication systems. The objective is to modernize existing communication infrastructure to enhance operational efficiency, security, and interoperability across naval units.
                  </p>
                  <p className="text-foreground leading-relaxed">
                    This RFP outlines the technical, operational, and compliance requirements that vendors must meet to be considered for this project. <sup className="text-accent cursor-pointer">[1]</sup> <sup className="text-accent cursor-pointer">[2]</sup>
                  </p>
                </div>
              )}
              
              {activeSection === "section-1" && editingSection !== "section-1" && (
                <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 flex-wrap">
                  <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                    <Sparkles className="w-3 h-3 mr-2" />
                    Rewrite
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                    Expand
                  </Button>
                  <Button variant="outline" size="sm" className="border-border text-foreground hover:bg-muted">
                    Add Citation
                  </Button>
                </div>
              )}
            </div>

            {/* Section 2 */}
            <div 
              ref={(el) => { sectionRefs.current["section-2"] = el; }}
              className={`mb-8 p-6 rounded-lg transition-all ${
                activeSection === "section-2" ? "bg-primary/5 ring-2 ring-[#5b8cc7]" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">2. Project Background and Objectives</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Reviewed
                  </Badge>
                  <button 
                    onClick={() => toggleEditSection("section-2")}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-foreground leading-relaxed mb-4">
                The current naval communication systems are based on legacy technologies that limit bandwidth, security, and interoperability. <sup className="text-accent cursor-pointer">[1]</sup> With evolving operational requirements and increased emphasis on secure communications, there is a need to upgrade these systems.
              </p>
              <p className="text-foreground leading-relaxed mb-2"><strong>Objectives:</strong></p>
              <ul className="list-disc list-inside space-y-2 text-foreground pl-4">
                <li>Enhance secure communication capabilities across naval fleets</li>
                <li>Ensure interoperability with existing defence systems <sup className="text-accent cursor-pointer">[4]</sup></li>
                <li>Improve reliability and redundancy in communication networks</li>
                <li>Comply with latest defence communication and encryption standards <sup className="text-accent cursor-pointer">[2]</sup></li>
              </ul>
            </div>

            {/* Section 3 */}
            <div 
              ref={(el) => { sectionRefs.current["section-3"] = el; }}
              className={`mb-8 p-6 rounded-lg transition-all ${
                activeSection === "section-3" ? "bg-primary/5 ring-2 ring-[#5b8cc7]" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">3. Scope of Work</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Reviewed
                  </Badge>
                  <button 
                    onClick={() => toggleEditSection("section-3")}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-foreground leading-relaxed mb-4">
                The vendor shall provide a comprehensive solution covering:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">3.1 Equipment Supply</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Secure radio communication systems</li>
                    <li>Satellite communication terminals (if applicable)</li>
                    <li>Encryption and cryptographic modules <sup className="text-accent cursor-pointer">[3]</sup></li>
                    <li>Network management systems</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">3.2 Installation & Integration</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Installation onboard naval vessels and shore stations</li>
                    <li>Integration with existing command and control systems <sup className="text-accent cursor-pointer">[4]</sup></li>
                    <li>Configuration of communication protocols</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">3.3 Testing & Validation</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Factory Acceptance Testing (FAT)</li>
                    <li>Site Acceptance Testing (SAT)</li>
                    <li>Performance validation under operational conditions</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">3.4 Training</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Training programs for operators and technical staff</li>
                    <li>Provision of training materials and documentation</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">3.5 Support & Maintenance</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>On-site and remote technical support</li>
                    <li>Annual maintenance contracts</li>
                    <li>Spare parts and lifecycle support</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 4 */}
            <div 
              ref={(el) => { sectionRefs.current["section-4"] = el; }}
              className={`mb-8 p-6 rounded-lg transition-all ${
                activeSection === "section-4" ? "bg-primary/5 ring-2 ring-[#5b8cc7]" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">4. Technical Requirements</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-[10px]">
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Needs Attention
                  </Badge>
                  <button 
                    onClick={() => toggleEditSection("section-4")}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">4.1 Communication Capabilities</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Frequency range: 30 MHz to 2 GHz (or as specified) <sup className="text-accent cursor-pointer">[3]</sup></li>
                    <li>High data throughput with low latency</li>
                    <li>Multi-channel communication support</li>
                  </ul>
                </div>
                
                <div className="p-4 rounded-lg bg-warning/10 border border-warning">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-warning">
                      Comment: Add explicit encryption certification requirement
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">4.2 Security Requirements</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>End-to-end encryption (AES-256 or equivalent) <sup className="text-accent cursor-pointer">[2]</sup></li>
                    <li>Compliance with defence-grade cryptographic standards</li>
                    <li>Secure key management mechanisms</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">4.3 Environmental Requirements</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Operation under extreme maritime conditions</li>
                    <li>Resistance to vibration, humidity, and temperature variations</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-2">4.4 Interoperability</h4>
                  <ul className="list-disc list-inside space-y-1 text-foreground pl-4">
                    <li>Compatibility with existing naval communication systems <sup className="text-accent cursor-pointer">[4]</sup></li>
                    <li>Support for standard military communication protocols</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <div 
              ref={(el) => { sectionRefs.current["section-5"] = el; }}
              className={`mb-8 p-6 rounded-lg transition-all ${
                activeSection === "section-5" ? "bg-primary/5 ring-2 ring-[#5b8cc7]" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-foreground">5. Compliance and Security Requirements</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-success text-success bg-success/10 text-[10px]">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Reviewed
                  </Badge>
                  <button 
                    onClick={() => toggleEditSection("section-5")}
                    className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <ul className="list-disc list-inside space-y-2 text-foreground pl-4">
                <li>All equipment must comply with applicable defence standards and certifications <sup className="text-accent cursor-pointer">[2]</sup></li>
                <li>Vendors must ensure no external data dependencies</li>
                <li>Systems must operate within air-gapped environments</li>
                <li>Full traceability of components and software must be provided</li>
                <li>Compliance with cybersecurity guidelines and audit requirements is mandatory</li>
              </ul>
            </div>

            {/* Remaining sections 6-10 (abbreviated for length) */}
            {[
              { id: "section-6", number: 6, title: "Deliverables" },
              { id: "section-7", number: 7, title: "Project Timeline" },
              { id: "section-8", number: 8, title: "Evaluation Criteria" },
              { id: "section-9", number: 9, title: "Submission Guidelines" },
              { id: "section-10", number: 10, title: "Terms and Conditions" },
            ].map((section) => (
              <div 
                key={section.id}
                ref={(el) => { sectionRefs.current[section.id] = el; }}
                className={`mb-8 p-6 rounded-lg transition-all ${
                  activeSection === section.id ? "bg-primary/5 ring-2 ring-[#5b8cc7]" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground">{section.number}. {section.title}</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-[10px] ${
                      section.id === "section-9" 
                        ? "border-warning text-warning bg-warning/10"
                        : "border-success text-success bg-success/10"
                    }`}>
                      {section.id === "section-9" ? (
                        <><AlertTriangle className="w-3 h-3 mr-1" />Needs Attention</>
                      ) : (
                        <><CheckCircle className="w-3 h-3 mr-1" />Reviewed</>
                      )}
                    </Badge>
                    <button 
                      onClick={() => toggleEditSection(section.id)}
                      className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-foreground leading-relaxed">
                  Content for {section.title} section would appear here with full RFP details, bullet points, and subsections as appropriate.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL - Review / Evidence */}
      <div className={`bg-card border-l border-border transition-all duration-300 flex-shrink-0 ${
        rightPanelCollapsed ? "w-[60px]" : "w-[360px]"
      } flex flex-col`}>
        {rightPanelCollapsed ? (
          <div className="flex flex-col items-center py-4 gap-4">
            <button
              onClick={() => setRightPanelCollapsed(false)}
              className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="Expand review panel"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center gap-3">
              <button 
                onClick={() => {
                  setRightPanelCollapsed(false);
                  setRightPanelTab("sources");
                }}
                className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                title="Sources"
              >
                <Database className="w-5 h-5" />
              </button>
              <button 
                onClick={() => {
                  setRightPanelCollapsed(false);
                  setRightPanelTab("compliance");
                }}
                className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                title="Compliance"
              >
                <Shield className="w-5 h-5" />
              </button>
              <button 
                onClick={() => {
                  setRightPanelCollapsed(false);
                  setRightPanelTab("completeness");
                }}
                className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                title="Quality"
              >
                <BarChart3 className="w-5 h-5" />
              </button>
              <button 
                onClick={() => {
                  setRightPanelCollapsed(false);
                  setRightPanelTab("comments");
                }}
                className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
                title="Comments"
              >
                <MessageSquare className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="border-b border-border px-4 py-3 flex-shrink-0">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-foreground">Review Panel</h3>
                <button
                  onClick={() => setRightPanelCollapsed(true)}
                  className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  title="Collapse review panel"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setRightPanelTab("sources")}
                  className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    rightPanelTab === "sources"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Database className="w-4 h-4 mx-auto mb-1" />
                  Sources
                </button>
                <button
                  onClick={() => setRightPanelTab("compliance")}
                  className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    rightPanelTab === "compliance"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Shield className="w-4 h-4 mx-auto mb-1" />
                  Compliance
                </button>
                <button
                  onClick={() => setRightPanelTab("completeness")}
                  className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    rightPanelTab === "completeness"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <BarChart3 className="w-4 h-4 mx-auto mb-1" />
                  Quality
                </button>
                <button
                  onClick={() => setRightPanelTab("comments")}
                  className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    rightPanelTab === "comments"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <MessageSquare className="w-4 h-4 mx-auto mb-1" />
                  Comments
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-4">
                {rightPanelTab === "sources" && (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-foreground mb-1">Cited Sources</h3>
                      <p className="text-xs text-muted-foreground">Internal documents referenced</p>
                    </div>
                    {sources.map((source) => (
                      <Card key={source.id} className="bg-muted border-border">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                              <span className="text-xs font-medium text-foreground">[{source.id}]</span>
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
                          <h4 className="text-sm font-medium text-foreground mb-2">{source.name}</h4>
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{source.snippet}</p>
                          <div className="flex items-center justify-between text-xs mb-3">
                            <span className="text-muted-foreground">{source.reference}</span>
                            <div className="flex items-center gap-1">
                              <div className="w-12 h-1.5 bg-secondary rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-accent" 
                                  style={{ width: `${source.confidence}%` }}
                                ></div>
                              </div>
                              <span className="text-accent font-medium">{source.confidence}%</span>
                            </div>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-full border-border text-foreground hover:bg-secondary text-xs h-7"
                          >
                            Open Source
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {rightPanelTab === "compliance" && (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-foreground mb-1">Compliance Checks</h3>
                      <p className="text-xs text-muted-foreground">Automated validation</p>
                    </div>
                    {complianceChecks.map((check) => (
                      <div
                        key={check.id}
                        className={`p-3 rounded-lg border ${
                          check.status === "pass"
                            ? "bg-success/5 border-success"
                            : "bg-warning/5 border-warning"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {check.status === "pass" ? (
                            <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                          )}
                          <span className={`text-xs ${
                            check.status === "pass" ? "text-success" : "text-warning"
                          }`}>
                            {check.check}
                          </span>
                        </div>
                      </div>
                    ))}
                    <div className="pt-4 border-t border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">Overall Compliance</span>
                        <span className="text-sm font-semibold text-success">71%</span>
                      </div>
                      <Progress value={71} className="h-2" />
                    </div>
                  </div>
                )}

                {rightPanelTab === "completeness" && (
                  <div className="space-y-4">
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-foreground mb-1">Quality Metrics</h3>
                      <p className="text-xs text-muted-foreground">Document quality analysis</p>
                    </div>
                    <Card className="bg-muted border-border">
                      <CardContent className="p-4 space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-muted-foreground">Content Quality</span>
                            <span className="text-xs font-semibold text-accent">92%</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-muted-foreground">Citation Coverage</span>
                            <span className="text-xs font-semibold text-accent">88%</span>
                          </div>
                          <Progress value={88} className="h-2" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-muted-foreground">Policy Alignment</span>
                            <span className="text-xs font-semibold text-success">95%</span>
                          </div>
                          <Progress value={95} className="h-2" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-muted-foreground">Section Completeness</span>
                            <span className="text-xs font-semibold text-accent">90%</span>
                          </div>
                          <Progress value={90} className="h-2" />
                        </div>
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-muted-foreground">Review Status</span>
                            <span className="text-xs font-semibold text-success">{overallCompletion}%</span>
                          </div>
                          <Progress value={overallCompletion} className="h-2" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {rightPanelTab === "comments" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-sm font-semibold text-foreground mb-1">Review Comments</h3>
                        <p className="text-xs text-muted-foreground">{comments.filter(c => c.status === "open").length} open items</p>
                      </div>
                      <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted h-7">
                        <Plus className="w-3 h-3 mr-1" />
                        Add
                      </Button>
                    </div>
                    {comments.map((comment) => (
                      <Card key={comment.id} className="bg-muted border-border">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-[10px]">
                              {comment.section}
                            </Badge>
                            <button className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground">
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-xs text-foreground mb-2">{comment.text}</p>
                          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                            <span>{comment.author}</span>
                            <Badge 
                              variant="outline" 
                              className="border-warning text-warning bg-warning/10 text-[10px]"
                            >
                              Open
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1 border-border text-foreground hover:bg-secondary text-xs h-7"
                            >
                              <Check className="w-3 h-3 mr-1" />
                              Resolve
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="flex-1 border-border text-foreground hover:bg-secondary text-xs h-7"
                            >
                              Reply
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
