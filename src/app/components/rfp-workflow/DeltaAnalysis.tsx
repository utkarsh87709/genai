import { useState, useRef } from "react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { Switch } from "../ui/switch";
import { 
  ChevronRight, 
  ChevronLeft,
  FileText,
  Shield,
  TrendingUp,
  Download,
  Check,
  Plus,
  Minus,
  Edit,
  ArrowUpCircle,
  BarChart3
} from "lucide-react";
import { Progress } from "../ui/progress";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

const sections = [
  { id: "section-1", title: "Executive Summary" },
  { id: "section-2", title: "Objectives" },
  { id: "section-3", title: "Scope" },
  { id: "section-4", title: "Technical" },
  { id: "section-5", title: "Compliance" },
  { id: "section-6", title: "Deliverables" },
];

const changeSummary = {
  total: 18,
  additions: 10,
  modifications: 5,
  deletions: 3
};

const complianceImprovements = [
  { text: "Encryption upgraded to AES-256", type: "addition" },
  { text: "Air-gap compliance added", type: "addition" },
  { text: "Full traceability introduced", type: "addition" },
  { text: "Enhanced security requirements", type: "modification" },
  { text: "Expanded integration scope", type: "addition" },
];

export default function DeltaAnalysis({ onNext, onPrevious }: Props) {
  const [highlightDifferences, setHighlightDifferences] = useState(true);
  const [showOnlyChanges, setShowOnlyChanges] = useState(false);
  const [activeTab, setActiveTab] = useState<"summary" | "compliance" | "improvements">("summary");
  const [activeSection, setActiveSection] = useState("section-1");

  const leftScrollRef = useRef<HTMLDivElement>(null);
  const rightScrollRef = useRef<HTMLDivElement>(null);

  const syncScroll = (source: 'left' | 'right', e: React.UIEvent<HTMLDivElement>) => {
    const target = source === 'left' ? rightScrollRef.current : leftScrollRef.current;
    if (target) {
      target.scrollTop = e.currentTarget.scrollTop;
    }
  };

  return (
    <div className="h-[calc(100vh-13rem)] bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-card border-b border-border px-6 py-4 flex-shrink-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Delta Analysis & Comparison</h2>
              <p className="text-sm text-muted-foreground">
                Compare generated RFP with legacy documents to identify additions, deletions, and compliance improvements.
              </p>
            </div>
            <Badge variant="outline" className="border-accent text-accent bg-accent/10">
              <BarChart3 className="w-3 h-3 mr-1.5" />
              {changeSummary.total} Changes
            </Badge>
          </div>

          {/* Controls Row */}
          <div className="flex items-center justify-between gap-4">
            {/* Legacy Document Info */}
            <div className="flex items-center gap-4">
              <Card className="bg-muted border-border">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Legacy Naval Communications RFP 2021</div>
                      <div className="text-xs text-muted-foreground">Equipment Procurement • INTERNAL</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Toggle Controls */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Switch 
                  checked={highlightDifferences} 
                  onCheckedChange={setHighlightDifferences}
                  id="highlight-diff"
                />
                <label htmlFor="highlight-diff" className="text-sm text-foreground cursor-pointer">
                  Highlight Differences
                </label>
              </div>
              <div className="flex items-center gap-2">
                <Switch 
                  checked={showOnlyChanges} 
                  onCheckedChange={setShowOnlyChanges}
                  id="show-changes"
                />
                <label htmlFor="show-changes" className="text-sm text-foreground cursor-pointer">
                  Show Only Changes
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Split Comparison View */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Panel - Generated RFP */}
          <div className="flex-1 flex flex-col border-r border-border bg-background">
            <div className="bg-card border-b border-border px-6 py-3 flex-shrink-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Generated RFP (Current)</h3>
                <Badge variant="outline" className="border-warning text-warning bg-warning/10 text-xs">
                  RESTRICTED
                </Badge>
              </div>
            </div>
            <div 
              ref={leftScrollRef}
              className="flex-1 overflow-y-auto"
              onScroll={(e) => syncScroll('left', e)}
            >
              <div className="p-6 space-y-6 max-w-3xl mx-auto">
                {/* Section 1: Executive Summary */}
                <div id="section-1" className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    1. Executive Summary
                  </h4>
                  <p className="text-foreground leading-relaxed">
                    The Naval Communications Division invites proposals from qualified vendors for the procurement, installation, and integration of 
                    <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded" : ""}>advanced</span> naval communication systems. 
                    The objective is to 
                    <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded" : ""}>modernize existing communication infrastructure to enhance operational efficiency, security, and interoperability</span> across naval units.
                  </p>
                </div>

                {/* Section 2: Objectives */}
                <div id="section-2" className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    2. Project Background and Objectives
                  </h4>
                  <p className="text-sm font-medium text-foreground mb-2">Objectives:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded" : ""}>Enhance secure</span> communication capabilities across naval fleets
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        Ensure interoperability with existing 
                        <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded" : ""}>defence</span> systems
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        Improve reliability and 
                        <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded" : ""}>redundancy</span>
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Comply with defence encryption standards
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Section 3: Scope */}
                <div id="section-3" className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    3. Scope of Work
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      Supply of 
                      <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded" : ""}>secure</span> communication systems
                    </li>
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      Installation onboard vessels
                      <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded ml-1" : ""}>(expanded scope)</span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Integration with command systems
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      FAT & SAT testing
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Training programs
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Maintenance support
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Section 4: Technical */}
                <div id="section-4" className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    4. Technical Requirements
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>
                        Frequency: 
                        <span className={highlightDifferences ? "bg-warning/20 text-warning px-1 rounded mx-1" : ""}>30 MHz – 2 GHz</span>
                        (expanded range)
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-primary/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-accent mt-1">+</span>
                      <span className="text-accent">
                        AES-256 encryption (upgraded from basic encryption)
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Multi-channel communication
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Environmental resilience
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Section 5: Compliance */}
                <div id="section-5" className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    5. Compliance
                  </h4>
                  <ul className="space-y-2">
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-primary/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-accent mt-1">+</span>
                      <span className="text-accent">
                        Defence-grade compliance required (enhanced from standard)
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-primary/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-accent mt-1">+</span>
                      <span className="text-accent">
                        Air-gapped system operation (new requirement)
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-primary/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-accent mt-1">+</span>
                      <span className="text-accent">
                        Full traceability (new requirement)
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Section 6: Deliverables */}
                <div id="section-6" className="space-y-3">
                  <h4 className="text-lg font-semibold text-foreground border-b border-border pb-2">
                    6. Deliverables
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      Equipment supply
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Installation reports
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Test reports
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-foreground">
                      <span className="text-primary mt-1">•</span>
                      Documentation
                      <span className={highlightDifferences ? "bg-success/20 text-success px-1 rounded ml-1" : ""}>(expanded)</span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Training
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-success/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-success mt-1">+</span>
                      <span className="text-success">
                        Support
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Legacy RFP */}
          <div className="flex-1 flex flex-col bg-background">
            <div className="bg-card border-b border-border px-6 py-3 flex-shrink-0">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Legacy RFP (2021)</h3>
                <Badge variant="outline" className="border-muted text-muted-foreground bg-muted/50 text-xs">
                  INTERNAL
                </Badge>
              </div>
            </div>
            <div 
              ref={rightScrollRef}
              className="flex-1 overflow-y-auto"
              onScroll={(e) => syncScroll('right', e)}
            >
              <div className="p-6 space-y-6 max-w-3xl mx-auto">
                {/* Section 1: Executive Summary */}
                <div id="legacy-section-1" className="space-y-3">
                  <h4 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
                    1. Executive Summary
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    The Naval Communications Division invites proposals for procurement of communication equipment to support naval operations.
                  </p>
                  {highlightDifferences && (
                    <div className="bg-destructive/10 border border-destructive rounded-lg p-3 text-xs text-destructive">
                      Missing: "advanced systems", "modernize infrastructure", "enhance operational efficiency, security, and interoperability"
                    </div>
                  )}
                </div>

                {/* Section 2: Objectives */}
                <div id="legacy-section-2" className="space-y-3">
                  <h4 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
                    2. Project Background and Objectives
                  </h4>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Objectives:</p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      Improve communication reliability
                    </li>
                    <li className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      Upgrade selected units
                    </li>
                    {highlightDifferences && (
                      <li className="bg-destructive/10 rounded-lg p-2 -ml-2">
                        <div className="flex items-start gap-2">
                          <Minus className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                          <span className="text-xs text-destructive">
                            Missing: "Ensure interoperability with defence systems", "Comply with encryption standards"
                          </span>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Section 3: Scope */}
                <div id="legacy-section-3" className="space-y-3">
                  <h4 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
                    3. Scope of Work
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      Supply radio units
                    </li>
                    <li className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      Basic installation
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-destructive/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-destructive mt-1">~</span>
                      <span className="text-destructive">
                        Limited integration (removed/replaced)
                      </span>
                    </li>
                    {highlightDifferences && (
                      <li className="bg-destructive/10 rounded-lg p-2 -ml-2">
                        <div className="flex items-start gap-2">
                          <Minus className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                          <span className="text-xs text-destructive">
                            Missing: "Command system integration", "Training programs", "Maintenance support"
                          </span>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Section 4: Technical */}
                <div id="legacy-section-4" className="space-y-3">
                  <h4 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
                    4. Technical Requirements
                  </h4>
                  <ul className="space-y-2">
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-destructive/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-destructive mt-1">~</span>
                      <span className="text-destructive">
                        Frequency: 50 MHz – 1 GHz (outdated range)
                      </span>
                    </li>
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-destructive/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-destructive mt-1">~</span>
                      <span className="text-destructive">
                        Basic encryption (replaced with AES-256)
                      </span>
                    </li>
                    {highlightDifferences && (
                      <li className="bg-destructive/10 rounded-lg p-2 -ml-2">
                        <div className="flex items-start gap-2">
                          <Minus className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                          <span className="text-xs text-destructive">
                            Missing: "Multi-channel communication", "Environmental resilience"
                          </span>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Section 5: Compliance */}
                <div id="legacy-section-5" className="space-y-3">
                  <h4 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
                    5. Compliance
                  </h4>
                  <ul className="space-y-2">
                    <li className={`flex items-start gap-2 ${highlightDifferences ? "bg-destructive/10 rounded-lg p-2 -ml-2" : ""}`}>
                      <span className="text-destructive mt-1">~</span>
                      <span className="text-destructive">
                        Standard procurement compliance (upgraded to defence-grade)
                      </span>
                    </li>
                    {highlightDifferences && (
                      <li className="bg-destructive/10 rounded-lg p-2 -ml-2">
                        <div className="flex items-start gap-2">
                          <Minus className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                          <span className="text-xs text-destructive">
                            Missing: "Air-gapped system operation", "Full traceability"
                          </span>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>

                {/* Section 6: Deliverables */}
                <div id="legacy-section-6" className="space-y-3">
                  <h4 className="text-lg font-semibold text-muted-foreground border-b border-border pb-2">
                    6. Deliverables
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      Equipment
                    </li>
                    <li className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      Basic documentation
                    </li>
                    {highlightDifferences && (
                      <li className="bg-destructive/10 rounded-lg p-2 -ml-2">
                        <div className="flex items-start gap-2">
                          <Minus className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                          <span className="text-xs text-destructive">
                            Missing: "Installation reports", "Test reports", "Training", "Support"
                          </span>
                        </div>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Insights Panel */}
        <div className="w-80 bg-card border-l border-border flex flex-col flex-shrink-0">
          <div className="border-b border-border px-4 py-3 flex-shrink-0">
            <h3 className="text-sm font-semibold text-foreground mb-3">Analysis Insights</h3>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab("summary")}
                className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === "summary"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Summary
              </button>
              <button
                onClick={() => setActiveTab("compliance")}
                className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === "compliance"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Compliance
              </button>
              <button
                onClick={() => setActiveTab("improvements")}
                className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  activeTab === "improvements"
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                Impact
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-4">
              {activeTab === "summary" && (
                <div className="space-y-4">
                  <Card className="bg-muted border-border">
                    <CardContent className="p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Changes Summary</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Total Changes</span>
                          <span className="text-lg font-semibold text-accent">{changeSummary.total}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-success/10">
                          <div className="flex items-center gap-2">
                            <Plus className="w-4 h-4 text-success" />
                            <span className="text-xs text-success">Additions</span>
                          </div>
                          <span className="text-sm font-semibold text-success">{changeSummary.additions}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-warning/10">
                          <div className="flex items-center gap-2">
                            <Edit className="w-4 h-4 text-warning" />
                            <span className="text-xs text-warning">Modifications</span>
                          </div>
                          <span className="text-sm font-semibold text-warning">{changeSummary.modifications}</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-destructive/10">
                          <div className="flex items-center gap-2">
                            <Minus className="w-4 h-4 text-destructive" />
                            <span className="text-xs text-destructive">Deletions</span>
                          </div>
                          <span className="text-sm font-semibold text-destructive">{changeSummary.deletions}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted border-border">
                    <CardContent className="p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Section Impact</h4>
                      <div className="space-y-3">
                        {sections.map((section, idx) => {
                          const impact = [100, 60, 75, 85, 90, 70][idx];
                          return (
                            <div key={section.id}>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">{section.title}</span>
                                <span className="text-xs font-semibold text-accent">{impact}%</span>
                              </div>
                              <Progress value={impact} className="h-1.5" />
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "compliance" && (
                <div className="space-y-4">
                  <Card className="bg-muted border-border">
                    <CardContent className="p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Compliance Improvements</h4>
                      <div className="space-y-3">
                        {complianceImprovements.map((item, idx) => (
                          <div 
                            key={idx}
                            className={`p-3 rounded-lg border ${
                              item.type === "addition" 
                                ? "bg-accent/10 border-accent" 
                                : "bg-warning/10 border-warning"
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              {item.type === "addition" ? (
                                <ArrowUpCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                              ) : (
                                <Edit className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
                              )}
                              <span className={`text-xs ${
                                item.type === "addition" ? "text-accent" : "text-warning"
                              }`}>
                                {item.text}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-muted border-border">
                    <CardContent className="p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Compliance Score</h4>
                      <div className="text-center mb-3">
                        <div className="text-3xl font-bold text-success">92%</div>
                        <div className="text-xs text-muted-foreground">vs. 68% (Legacy)</div>
                      </div>
                      <Progress value={92} className="h-2 mb-2" />
                      <div className="flex items-center justify-between text-xs text-success">
                        <span>+24% improvement</span>
                        <TrendingUp className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {activeTab === "improvements" && (
                <div className="space-y-4">
                  <Card className="bg-muted border-border">
                    <CardContent className="p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Key Improvements</h4>
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-success/10 border border-success">
                          <div className="flex items-center gap-2 mb-1">
                            <Shield className="w-4 h-4 text-success" />
                            <span className="text-xs font-semibold text-success">Security Enhanced</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Upgraded from basic to AES-256 encryption with air-gapped compliance
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-success/10 border border-success">
                          <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="w-4 h-4 text-success" />
                            <span className="text-xs font-semibold text-success">Scope Expanded</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Added training programs, maintenance support, and full system integration
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-success/10 border border-success">
                          <div className="flex items-center gap-2 mb-1">
                            <Check className="w-4 h-4 text-success" />
                            <span className="text-xs font-semibold text-success">Deliverables Improved</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Enhanced documentation, test reports, and comprehensive support structure
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-primary/10 border-primary">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-1">Defence-Grade Ready</h4>
                          <p className="text-xs text-muted-foreground">
                            This RFP now meets defence-grade procurement standards with enhanced security, traceability, and compliance requirements.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="bg-card border-t border-border px-6 py-4 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Button
            onClick={onPrevious}
            variant="outline"
            className="border-border text-foreground hover:bg-muted"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-muted"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button
              variant="outline"
              className="border-accent text-accent hover:bg-accent/10"
            >
              <Check className="w-4 h-4 mr-2" />
              Accept Changes
            </Button>
            <Button
              onClick={() => onNext({})}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
            >
              Continue to Finalization
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}