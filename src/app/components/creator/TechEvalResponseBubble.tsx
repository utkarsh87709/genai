import {
  Trophy, CheckCircle, AlertCircle, ThumbsUp, ThumbsDown,
  Copy, Download
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface TechEvalResponseContent {
  summary: string;
  evaluationMode: string;
  docsAnalysed: number;
  winner: {
    name: string;
    score: number;
    justification: string;
    highlights: string[];
  };
  complianceRisks: Array<{
    vendor: string;
    issue: string;
    severity: "warning" | "critical";
  }>;
}

interface TechEvalResponseBubbleProps {
  content: TechEvalResponseContent;
  confidence?: string;
  timestamp: string;
}

export function TechEvalResponseBubble({
  content,
  confidence = "High",
  timestamp
}: TechEvalResponseBubbleProps) {
  return (
    <div className="max-w-full">
      {/* BLOCK 1: AI HEADER */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
        <span className="text-xs bg-success/10 text-success border border-success/30 px-2 py-0.5 rounded-full">
          {confidence} Confidence
        </span>
        <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full">
          {content.docsAnalysed} documents analysed
        </span>
        <span className="text-xs bg-warning/10 text-warning border border-warning/20 px-2 py-0.5 rounded-full">
          {content.evaluationMode}
        </span>
      </div>

      {/* BLOCK 2: SUMMARY PARAGRAPH */}
      <p className="text-sm text-foreground leading-relaxed mb-4">
        {content.summary}
      </p>

      {/* BLOCK 3: EVALUATION PARAMETERS BOX */}
      <div className="bg-muted/40 border border-border rounded-lg p-3 mb-4">
        <p className="text-xs font-semibold text-foreground mb-2">
          Evaluation Parameters & Weightage
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
          {[
            ["A. Pre-Qualification Compliance", "15 marks"],
            ["B. Technical Qualification & Enlistment", "20 marks"],
            ["C. Similar Work Experience (7 yrs)", "20 marks"],
            ["D. Proposed Technical Solution", "20 marks"],
            ["E. Compliance to BOQ Specifications", "15 marks"],
            ["F. Financial Proposal (L1 basis)", "10 marks"],
          ].map(([label, marks], i) => (
            <div key={i} className="flex justify-between items-center text-xs py-0.5">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-medium text-foreground">{marks}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-border mt-2 pt-2 flex justify-between">
          <span className="text-xs font-semibold text-foreground">Total</span>
          <span className="text-xs font-semibold text-primary">100 marks</span>
        </div>
      </div>

      {/* BLOCK 4: THE MASTER SCORECARD TABLE */}
      <div className="mb-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-xs border-collapse min-w-[900px]">
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th className="px-3 py-2.5 text-left font-semibold border-r border-primary-foreground/20 w-[200px] sticky left-0 bg-primary z-10">
                Evaluation Criteria
              </th>
              <th className="px-3 py-2.5 text-center font-semibold border-r border-primary-foreground/20 w-[36px]">
                Max
              </th>
              <th className="px-3 py-2.5 text-center font-semibold border-r border-primary-foreground/20">
                V1: Netcom Systems
              </th>
              <th className="px-3 py-2.5 text-center font-semibold border-r border-primary-foreground/20">
                V2: Kiran Telecom
              </th>
              <th className="px-3 py-2.5 text-center font-semibold border-r border-primary-foreground/20 bg-success text-success-foreground">
                ⭐ V3: ShieldNet
              </th>
              <th className="px-3 py-2.5 text-center font-semibold border-r border-primary-foreground/20">
                V4: Bharat Wireless
              </th>
              <th className="px-3 py-2.5 text-center font-semibold">
                V5: SecureLink
              </th>
            </tr>
          </thead>

          <tbody>
            {/* Section A: Pre-Qualification Compliance */}
            <tr className="bg-muted/60">
              <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                A. Pre-Qualification Compliance
              </td>
            </tr>
            {[
              ["EMD Submitted (₹10,680)", "3", "✓ 3", "✓ 2", "✓ 3", "✓ 2", "✓ 2"],
              ["Annexure-I Undertaking", "3", "✓ 3", "✓ 3", "✓ 3", "✓ 3", "✓ 3"],
              ["Annexure-II Bid Security Decl.", "3", "✓ 3", "✓ 3", "✓ 3", "✗ 2", "✓ 3"],
              ["Not Blacklisted Declaration", "3", "✓ 3", "✓ 3", "✓ 3", "✓ 3", "✓ 3"],
              ["Digital Signature Certificate", "3", "✓ 2", "✓ 2", "✓ 3", "✓ 2", "✓ 2"],
              ["Sub-Total A", "15", "14", "13", "15", "12", "13"],
            ].map(([criteria, max, v1, v2, v3, v4, v5], i) => {
              const isSubtotal = criteria.includes("Sub-Total");
              return (
                <tr key={i} className={isSubtotal ? "bg-primary/5 font-semibold border-t border-border" : "border-b border-border hover:bg-muted/30"}>
                  <td className={`px-3 py-2 text-foreground sticky left-0 bg-white border-r border-border ${isSubtotal ? "font-semibold" : ""}`}>
                    {criteria}
                  </td>
                  <td className="px-3 py-2 text-center text-muted-foreground border-r border-border font-medium">{max}</td>
                  {[v1, v2, v3, v4, v5].map((val, vi) => (
                    <td key={vi} className={`px-3 py-2 text-center border-r border-border ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""} ${val.includes("✗") ? "text-destructive" : ""} ${isSubtotal ? "font-bold" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Section B: Technical Qualification */}
            <tr className="bg-muted/60">
              <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                B. Technical Qualification & Enlistment
              </td>
            </tr>
            {[
              ["DCW&E Enlistment (Composite/BIM)", "10", "BIM ✓ 8", "None ✗ 5", "Both ✓ 10", "None ✗ 4", "Comp ✓ 8"],
              ["Enlistment Validity", "5", "✓ 5", "N/A 4", "✓ 5", "N/A 4", "✓ 5"],
              ["Quality Certifications", "5", "— 4", "— 6", "ISO ✓ 5", "— 6", "— 3"],
              ["Sub-Total B", "20", "17", "15", "20", "14", "16"],
            ].map(([criteria, max, v1, v2, v3, v4, v5], i) => {
              const isSubtotal = criteria.includes("Sub-Total");
              return (
                <tr key={i} className={isSubtotal ? "bg-primary/5 font-semibold border-t border-border" : "border-b border-border hover:bg-muted/30"}>
                  <td className={`px-3 py-2 text-foreground sticky left-0 bg-white border-r border-border ${isSubtotal ? "font-semibold" : ""}`}>
                    {criteria}
                  </td>
                  <td className="px-3 py-2 text-center text-muted-foreground border-r border-border font-medium">{max}</td>
                  {[v1, v2, v3, v4, v5].map((val, vi) => (
                    <td key={vi} className={`px-3 py-2 text-center border-r border-border ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""} ${val.includes("✗") ? "text-destructive" : ""} ${isSubtotal ? "font-bold" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Section C: Similar Work Experience */}
            <tr className="bg-muted/60">
              <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                C. Similar Work Experience (Last 7 Years)
              </td>
            </tr>
            {[
              ["No. of Similar Works Completed", "8", "3 ✓ 7", "2 ✗ 5", "5 ✓ 8", "3 ✓ 6", "4 ✓ 7"],
              ["Work Orders + Completion Certs", "7", "✓ 7", "Partial 5", "✓ 7", "1 invalid 6", "✓ 7"],
              ["Relevance to Signal Booster Work", "5", "✓ 4", "✓ 4", "✓ 5", "✓ 4", "✓ 3"],
              ["Sub-Total C", "20", "18", "14", "20", "16", "17"],
            ].map(([criteria, max, v1, v2, v3, v4, v5], i) => {
              const isSubtotal = criteria.includes("Sub-Total");
              return (
                <tr key={i} className={isSubtotal ? "bg-primary/5 font-semibold border-t border-border" : "border-b border-border hover:bg-muted/30"}>
                  <td className={`px-3 py-2 text-foreground sticky left-0 bg-white border-r border-border ${isSubtotal ? "font-semibold" : ""}`}>
                    {criteria}
                  </td>
                  <td className="px-3 py-2 text-center text-muted-foreground border-r border-border font-medium">{max}</td>
                  {[v1, v2, v3, v4, v5].map((val, vi) => (
                    <td key={vi} className={`px-3 py-2 text-center border-r border-border ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""} ${val.includes("✗") ? "text-destructive" : ""} ${isSubtotal ? "font-bold" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Section D: Proposed Technical Solution */}
            <tr className="bg-muted/60">
              <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                D. Proposed Technical Solution
              </td>
            </tr>
            {[
              ["Exact Model Match (SSG-706/SSG-400/SSGAN)", "8", "✓ 8", "Alt brand 5", "✓ 8", "Alt brand 5", "✓ 7"],
              ["Site Survey Report Submitted", "4", "✓ 3", "✗ 0", "✓ 4", "✗ 0", "✓ 2"],
              ["Installation Methodology", "5", "✓ 4", "Basic 4", "✓ 5", "Basic 4", "✓ 4"],
              ["Post-Installation Test Plan", "3", "— 2", "— 6", "✓ 2", "— 5", "✗ 3"],
              ["Sub-Total D", "20", "17", "15", "19", "14", "16"],
            ].map(([criteria, max, v1, v2, v3, v4, v5], i) => {
              const isSubtotal = criteria.includes("Sub-Total");
              return (
                <tr key={i} className={isSubtotal ? "bg-primary/5 font-semibold border-t border-border" : "border-b border-border hover:bg-muted/30"}>
                  <td className={`px-3 py-2 text-foreground sticky left-0 bg-white border-r border-border ${isSubtotal ? "font-semibold" : ""}`}>
                    {criteria}
                  </td>
                  <td className="px-3 py-2 text-center text-muted-foreground border-r border-border font-medium">{max}</td>
                  {[v1, v2, v3, v4, v5].map((val, vi) => (
                    <td key={vi} className={`px-3 py-2 text-center border-r border-border ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""} ${val.includes("✗") ? "text-destructive" : ""} ${isSubtotal ? "font-bold" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Section E: BOQ Compliance */}
            <tr className="bg-muted/60">
              <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                E. Compliance to BOQ Specifications
              </td>
            </tr>
            {[
              ["All 4 BOQ Line Items Priced", "6", "✓ 6", "Item 3 clubbed ✗ 4", "✓ 6", "✓ 5", "✓ 6"],
              ["GST Explicitly Included", "5", "✓ 4", "✓ 4", "✓ 5", "✗ GST extra 3", "✓ 5"],
              ["No Conditional Clauses", "4", "✓ 4", "Conditional ✗ 4", "✓ 4", "Partial 5", "✓ 3"],
              ["Sub-Total E", "15", "14", "12", "15", "13", "14"],
            ].map(([criteria, max, v1, v2, v3, v4, v5], i) => {
              const isSubtotal = criteria.includes("Sub-Total");
              return (
                <tr key={i} className={isSubtotal ? "bg-primary/5 font-semibold border-t border-border" : "border-b border-border hover:bg-muted/30"}>
                  <td className={`px-3 py-2 text-foreground sticky left-0 bg-white border-r border-border ${isSubtotal ? "font-semibold" : ""}`}>
                    {criteria}
                  </td>
                  <td className="px-3 py-2 text-center text-muted-foreground border-r border-border font-medium">{max}</td>
                  {[v1, v2, v3, v4, v5].map((val, vi) => (
                    <td key={vi} className={`px-3 py-2 text-center border-r border-border ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""} ${val.includes("✗") ? "text-destructive" : ""} ${isSubtotal ? "font-bold" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Section F: Financial Proposal */}
            <tr className="bg-muted/60">
              <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                F. Financial Proposal
              </td>
            </tr>
            {[
              ["Quoted Amount (₹)", "—", "5,12,400", "4,88,200 (L1)", "5,21,800 (L3)", "4,96,500 (L2)", "5,08,900 (L4)"],
              ["L1 Score (Lowest = 10 pts)", "10", "8", "10", "7", "9", "8"],
              ["Sub-Total F", "10", "8", "10", "7", "9", "8"],
            ].map(([criteria, max, v1, v2, v3, v4, v5], i) => {
              const isSubtotal = criteria.includes("Sub-Total");
              return (
                <tr key={i} className={isSubtotal ? "bg-primary/5 font-semibold border-t border-border" : "border-b border-border hover:bg-muted/30"}>
                  <td className={`px-3 py-2 text-foreground sticky left-0 bg-white border-r border-border ${isSubtotal ? "font-semibold" : ""}`}>
                    {criteria}
                  </td>
                  <td className="px-3 py-2 text-center text-muted-foreground border-r border-border font-medium">{max}</td>
                  {[v1, v2, v3, v4, v5].map((val, vi) => (
                    <td key={vi} className={`px-3 py-2 text-center border-r border-border ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""} ${val.includes("✗") ? "text-destructive" : ""} ${isSubtotal ? "font-bold" : ""}`}>
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* GRAND TOTAL ROW */}
            <tr className="bg-foreground text-background font-bold border-t-2 border-foreground">
              <td className="px-3 py-3 sticky left-0 bg-foreground text-background text-sm">
                GRAND TOTAL
              </td>
              <td className="px-3 py-3 text-center text-background">100</td>
              {[
                { score: "88", rank: "2nd" },
                { score: "79", rank: "4th" },
                { score: "96", rank: "1st ⭐", winner: true },
                { score: "78", rank: "5th" },
                { score: "84", rank: "3rd" },
              ].map((v, i) => (
                <td key={i} className={`px-3 py-3 text-center text-lg ${v.winner ? "bg-success text-white" : "text-background"}`}>
                  <div className="font-bold">{v.score}</div>
                  <div className="text-xs font-normal opacity-80">{v.rank}</div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* BLOCK 5: WINNER RECOMMENDATION CARD */}
      <div className="border border-success bg-success/5 rounded-xl p-4 mb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
            <Trophy className="w-5 h-5 text-success" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-foreground">
                Recommended for Award: {content.winner.name}
              </p>
              <span className="text-xs bg-success text-white px-2 py-0.5 rounded-full font-medium">
                {content.winner.score} / 100
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {content.winner.justification}
            </p>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              {content.winner.highlights.map((highlight, i) => (
                <span key={i} className="text-xs text-muted-foreground flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-success" />
                  {highlight}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BLOCK 6: COMPLIANCE RISKS */}
      {content.complianceRisks && content.complianceRisks.length > 0 && (
        <div className="bg-warning/5 border border-warning/30 rounded-lg p-3 mb-4">
          <p className="text-xs font-semibold text-warning flex items-center gap-1.5 mb-2">
            <AlertCircle className="w-3.5 h-3.5" />
            Compliance Risks Flagged
          </p>
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            {content.complianceRisks.map((risk, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className={`${risk.severity === "critical" ? "text-destructive" : "text-warning"} font-bold mt-0.5`}>
                  ●
                </span>
                <span>
                  <strong>{risk.vendor}:</strong> {risk.issue}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* BLOCK 7: ACTION ROW */}
      <div className="flex items-center gap-2 pt-3 border-t border-border flex-wrap">
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground gap-1">
          <ThumbsUp className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground gap-1">
          <ThumbsDown className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground gap-1">
          <Copy className="w-3.5 h-3.5" /> Copy
        </Button>
        <Button variant="outline" size="sm" className="h-7 text-xs gap-1 ml-1">
          <Download className="w-3.5 h-3.5" /> Export Scorecard
        </Button>
        <span className="text-xs text-muted-foreground ml-auto">
          {content.docsAnalysed} documents · 5 vendors evaluated · {timestamp}
        </span>
      </div>

      <p className="text-xs text-muted-foreground text-right mt-2">
        {timestamp}
      </p>
    </div>
  );
}
