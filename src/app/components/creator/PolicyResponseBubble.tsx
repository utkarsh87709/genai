import {
  FileText, BookOpen, AlertCircle, CheckCircle,
  ThumbsUp, ThumbsDown, Copy
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface PolicyResponseContent {
  summary: string;
  policySection: {
    sectionNumber: string;
    sectionTitle: string;
    documentRef: string;
    pageRef: string;
  };
  policyContent: { heading: string; text: string }[];
  keyRules: string[];
  complianceNotes: string[];
}

interface PolicyResponseBubbleProps {
  content: PolicyResponseContent;
  confidence?: string;
  sourceDoc?: string;
  citations?: number;
  timestamp: string;
}

export function PolicyResponseBubble({
  content,
  confidence = "High",
  sourceDoc,
  citations = 1,
  timestamp
}: PolicyResponseBubbleProps) {
  return (
    <div className="max-w-[85%]">
      {/* AI header row */}
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
        <span className="text-xs bg-success/10 text-success border border-success/30 px-2 py-0.5 rounded-full">
          {confidence} Confidence
        </span>
        {sourceDoc && (
          <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full ml-1">
            <FileText className="w-3 h-3 inline mr-1" />
            {sourceDoc}
          </span>
        )}
      </div>

      {/* Summary line */}
      <p className="text-sm text-foreground leading-relaxed mb-4">
        {content.summary}
      </p>

      {/* Section reference badge */}
      <div className="flex items-center gap-2 mb-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <BookOpen className="w-4 h-4 text-primary" />
        </div>
        <div>
          <p className="text-xs font-semibold text-primary">
            {content.policySection.sectionNumber} — {content.policySection.sectionTitle}
          </p>
          <p className="text-xs text-muted-foreground">
            {content.policySection.documentRef} · {content.policySection.pageRef}
          </p>
        </div>
      </div>

      {/* Policy content blocks */}
      <div className="space-y-3 mb-4">
        {content.policyContent.map((block, i) => (
          <div key={i} className="border-l-2 border-border pl-3">
            <p className="text-xs font-semibold text-foreground mb-1">
              {block.heading}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {block.text}
            </p>
          </div>
        ))}
      </div>

      {/* Key Rules summary box */}
      <div className="bg-muted/50 rounded-lg p-3 mb-3">
        <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 text-warning" />
          Key Rules at a Glance
        </p>
        <ul className="space-y-1.5">
          {content.keyRules.map((rule, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-foreground">
              <span className="text-primary font-bold mt-0.5 flex-shrink-0">
                {i + 1}.
              </span>
              {rule}
            </li>
          ))}
        </ul>
      </div>

      {/* Compliance notes row */}
      <div className="flex flex-wrap gap-2 mb-3">
        {content.complianceNotes.map((note, i) => (
          <span key={i} className="inline-flex items-center gap-1 text-xs text-success">
            <CheckCircle className="w-3 h-3" />{note}
          </span>
        ))}
      </div>

      {/* Action row */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
          <ThumbsUp className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
          <ThumbsDown className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
          <Copy className="w-3.5 h-3.5" />
        </Button>
        <span className="text-xs text-muted-foreground ml-1">
          {citations} source cited · {content.policySection.documentRef}
        </span>
        <span className="text-xs text-muted-foreground ml-auto">
          {timestamp}
        </span>
      </div>

      <p className="text-xs text-muted-foreground text-right mt-2">
        {timestamp}
      </p>
    </div>
  );
}
