import { useState } from "react";
import {
  Mic, Users, Activity, FileText, MessageSquare, Calendar,
  ClipboardList, CheckCircle, AlertCircle, ChevronDown,
  ThumbsUp, ThumbsDown, Copy, Download
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface MoMResponseContent {
  transcriptionStats: {
    duration: string;
    speakers: number;
    wordCount: number;
    accuracy: string;
    language: string;
  };
  mom: {
    header: {
      title: string;
      subject: string;
      meetingNo: string;
      date: string;
      time: string;
      venue: string;
      chairperson: string;
      preparedBy: string;
      distributionList: string[];
    };
    attendees: Array<{
      sNo: number;
      name: string;
      designation: string;
      organisation: string;
      role: string;
      contact: string;
    }>;
    agenda: string[];
    discussions: Array<{
      agendaNo: number;
      title: string;
      discussion: string;
      decisions: string[];
    }>;
    inspectionFindings: Array<{
      sNo: number;
      category: string;
      location: string;
      finding: string;
      severity: string;
      estimatedCost: string;
      actionBy: string;
      deadline: string;
    }>;
    actionItems: Array<{
      sNo: number;
      action: string;
      responsibility: string;
      targetDate: string;
      priority: string;
      remarks: string;
    }>;
    nextMeeting: {
      scheduledDate: string;
      time: string;
      venue: string;
      agenda: string;
    };
    summaryStats: {
      totalDeficiencies: number;
      critical: number;
      moderate: number;
      minor: number;
      totalEstimatedCost: string;
      actionItemsRaised: number;
      criticalActions: number;
    };
  };
}

interface MoMResponseBubbleProps {
  content: MoMResponseContent;
  confidence?: string;
  timestamp: string;
}

export function MoMResponseBubble({
  content,
  confidence = "High",
  timestamp
}: MoMResponseBubbleProps) {
  const [expandedDiscussions, setExpandedDiscussions] = useState<number[]>([0]);

  const toggleDiscussion = (index: number) => {
    setExpandedDiscussions(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const { transcriptionStats, mom } = content;

  return (
    <div className="max-w-full">
      {/* BLOCK 1: AI HEADER */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
        <span className="text-xs bg-success/10 text-success border border-success/30 px-2 py-0.5 rounded-full">
          {confidence} Confidence
        </span>
        <span className="text-xs bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded-full">
          {transcriptionStats.duration} Audio Processed
        </span>
        <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full">
          {transcriptionStats.accuracy} Accuracy
        </span>
        <span className="text-xs bg-warning/10 text-warning border border-warning/20 px-2 py-0.5 rounded-full">
          {transcriptionStats.speakers} Speakers Identified
        </span>
      </div>

      {/* BLOCK 2: TRANSCRIPTION STATS STRIP */}
      <div className="flex items-center gap-4 bg-muted/40 border border-border rounded-lg px-4 py-2.5 mb-4 flex-wrap">
        {[
          { icon: Mic, label: "Duration", value: transcriptionStats.duration },
          { icon: Users, label: "Speakers", value: `${transcriptionStats.speakers} identified` },
          { icon: FileText, label: "Words", value: `${transcriptionStats.wordCount.toLocaleString()} words` },
          { icon: Activity, label: "Accuracy", value: transcriptionStats.accuracy },
        ].map((stat, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <stat.icon className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-muted-foreground">{stat.label}:</span>
            <span className="font-medium text-foreground">{stat.value}</span>
            {i < 3 && <div className="w-px h-4 bg-border ml-2" />}
          </div>
        ))}
      </div>

      {/* BLOCK 3: MOM HEADER CARD */}
      <div className="border-2 border-foreground/20 rounded-lg overflow-hidden mb-4">
        <div className="bg-foreground/5 border-b border-foreground/20 px-4 py-3 text-center">
          <p className="text-sm font-bold text-foreground uppercase tracking-widest">
            MINUTES OF MEETING
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {mom.header.subject}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-0 text-xs">
          {[
            ["Meeting No.", mom.header.meetingNo],
            ["Date", mom.header.date],
            ["Time", mom.header.time],
            ["Venue", mom.header.venue],
            ["Chairperson", mom.header.chairperson],
            ["Prepared By", mom.header.preparedBy],
          ].map(([label, value], i) => (
            <div key={i} className={`flex gap-0 border-b border-r border-foreground/10 ${i % 2 === 0 ? "" : "border-r-0"}`}>
              <span className="bg-muted/50 px-3 py-2 font-semibold text-muted-foreground w-[130px] flex-shrink-0 border-r border-foreground/10">
                {label}
              </span>
              <span className="px-3 py-2 text-foreground">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* BLOCK 4: ATTENDEES TABLE */}
      <div className="mb-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-xs min-w-[640px]">
          <thead>
            <tr className="bg-primary/10">
              <th className="px-3 py-2 text-left font-semibold">S.No</th>
              <th className="px-3 py-2 text-left font-semibold">Name</th>
              <th className="px-3 py-2 text-left font-semibold">Designation</th>
              <th className="px-3 py-2 text-left font-semibold">Organisation</th>
              <th className="px-3 py-2 text-left font-semibold">Role</th>
            </tr>
          </thead>
          <tbody>
            {mom.attendees.map((a, i) => (
              <tr key={i} className={`border-t border-border ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}>
                <td className="px-3 py-2 text-muted-foreground">{a.sNo}</td>
                <td className="px-3 py-2 font-medium text-foreground">{a.name}</td>
                <td className="px-3 py-2 text-muted-foreground">{a.designation}</td>
                <td className="px-3 py-2 text-muted-foreground">{a.organisation}</td>
                <td className="px-3 py-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    a.role === "Chairperson" ? "bg-primary/10 text-primary" :
                    a.role.includes("Recorder") ? "bg-accent/10 text-accent" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {a.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BLOCK 5: SUMMARY STATS BAR */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Total Deficiencies", value: String(mom.summaryStats.totalDeficiencies), color: "text-foreground", bg: "bg-muted/40" },
          { label: "Critical", value: String(mom.summaryStats.critical), color: "text-destructive", bg: "bg-destructive/5" },
          { label: "Moderate", value: String(mom.summaryStats.moderate), color: "text-warning", bg: "bg-warning/5" },
          { label: "Minor", value: String(mom.summaryStats.minor), color: "text-success", bg: "bg-success/5" },
          { label: "Action Items", value: String(mom.summaryStats.actionItemsRaised), color: "text-primary", bg: "bg-primary/5" },
          { label: "Est. Cost", value: mom.summaryStats.totalEstimatedCost, color: "text-foreground", bg: "bg-muted/40" },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} border border-border rounded-lg px-3 py-2.5 text-center`}>
            <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* BLOCK 6: AGENDA & DISCUSSIONS */}
      <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
        <MessageSquare className="w-3.5 h-3.5 text-primary" />
        Agenda & Discussion Summary
      </p>

      {mom.discussions.map((item, i) => (
        <div key={i} className="border border-border rounded-lg mb-2 overflow-hidden">
          <button
            onClick={() => toggleDiscussion(i)}
            className="w-full flex items-start gap-3 px-3 py-2.5 bg-muted/20 hover:bg-muted/40 transition-colors text-left"
          >
            <span className="text-xs font-mono font-bold text-primary flex-shrink-0 mt-0.5">
              {i + 1}.
            </span>
            <span className="text-xs font-semibold text-foreground flex-1">
              {item.title}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5 transition-transform ${expandedDiscussions.includes(i) ? "rotate-180" : ""}`} />
          </button>

          {expandedDiscussions.includes(i) && (
            <div className="px-3 py-3 border-t border-border">
              <p className="text-xs text-muted-foreground leading-relaxed mb-3 whitespace-pre-line">
                {item.discussion}
              </p>

              <div className="bg-success/5 border border-success/20 rounded-lg p-2.5">
                <p className="text-xs font-semibold text-success mb-1.5 flex items-center gap-1.5">
                  <CheckCircle className="w-3 h-3" />
                  Decisions / Directions
                </p>
                <ul className="space-y-1">
                  {item.decisions.map((d, di) => (
                    <li key={di} className="flex items-start gap-2 text-xs text-foreground">
                      <span className="text-success font-bold flex-shrink-0 mt-0.5">{di + 1}.</span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* BLOCK 7: INSPECTION FINDINGS TABLE */}
      <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2 flex items-center gap-2 mt-4">
        <AlertCircle className="w-3.5 h-3.5 text-warning" />
        Inspection Findings Summary
      </p>

      <div className="mb-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-xs min-w-[900px]">
          <thead>
            <tr className="bg-primary/10">
              <th className="px-3 py-2 text-left font-semibold w-[40px]">S.No</th>
              <th className="px-3 py-2 text-left font-semibold">Category</th>
              <th className="px-3 py-2 text-left font-semibold">Location</th>
              <th className="px-3 py-2 text-left font-semibold">Finding</th>
              <th className="px-3 py-2 text-center font-semibold w-[90px]">Severity</th>
              <th className="px-3 py-2 text-right font-semibold w-[100px]">Est. Cost</th>
              <th className="px-3 py-2 text-center font-semibold w-[90px]">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {mom.inspectionFindings.map((f, i) => (
              <tr key={i} className={`border-t border-border ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}>
                <td className="px-3 py-2 text-muted-foreground">{f.sNo}</td>
                <td className="px-3 py-2 text-foreground font-medium">{f.category}</td>
                <td className="px-3 py-2 text-muted-foreground">{f.location}</td>
                <td className="px-3 py-2 text-foreground">{f.finding}</td>
                <td className="px-3 py-2 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                    f.severity === "Critical" ? "bg-destructive/10 text-destructive border-destructive/30" :
                    f.severity === "Moderate" ? "bg-warning/10 text-warning border-warning/30" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {f.severity}
                  </span>
                </td>
                <td className="px-3 py-2 text-right font-medium text-foreground">{f.estimatedCost}</td>
                <td className="px-3 py-2 text-center text-muted-foreground">{f.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BLOCK 8: ACTION ITEMS TABLE */}
      <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
        <ClipboardList className="w-3.5 h-3.5 text-primary" />
        Action Items
      </p>

      <div className="mb-4 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-xs min-w-[900px]">
          <thead>
            <tr className="bg-primary/10">
              <th className="px-3 py-2 text-left font-semibold w-[40px]">S.No</th>
              <th className="px-3 py-2 text-left font-semibold">Action</th>
              <th className="px-3 py-2 text-left font-semibold">Responsibility</th>
              <th className="px-3 py-2 text-center font-semibold w-[100px]">Target Date</th>
              <th className="px-3 py-2 text-center font-semibold w-[90px]">Priority</th>
              <th className="px-3 py-2 text-left font-semibold">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {mom.actionItems.map((a, i) => (
              <tr key={i} className={`border-t border-border ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}>
                <td className="px-3 py-2 text-muted-foreground">{a.sNo}</td>
                <td className="px-3 py-2 text-foreground font-medium">{a.action}</td>
                <td className="px-3 py-2 text-foreground">{a.responsibility}</td>
                <td className="px-3 py-2 text-center text-muted-foreground">{a.targetDate}</td>
                <td className="px-3 py-2 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                    a.priority === "Critical" ? "bg-destructive/10 text-destructive border-destructive/30" :
                    a.priority === "High" ? "bg-warning/10 text-warning border-warning/30" :
                    a.priority === "Moderate" ? "bg-primary/10 text-primary border-primary/30" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {a.priority}
                  </span>
                </td>
                <td className="px-3 py-2 text-muted-foreground">{a.remarks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BLOCK 9: NEXT MEETING BOX */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mb-4 flex items-start gap-3">
        <Calendar className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-semibold text-primary mb-1">
            Next Meeting Scheduled
          </p>
          <p className="text-xs text-foreground">
            {mom.nextMeeting.scheduledDate} at {mom.nextMeeting.time}
          </p>
          <p className="text-xs text-muted-foreground">
            {mom.nextMeeting.venue}
          </p>
          <p className="text-xs text-muted-foreground mt-1 italic">
            Agenda: {mom.nextMeeting.agenda}
          </p>
        </div>
      </div>

      {/* BLOCK 10: SIGNATURE BLOCK */}
      <div className="border border-border rounded-lg overflow-hidden mb-4">
        <div className="bg-muted/30 px-3 py-2 border-b border-border">
          <p className="text-xs font-semibold text-foreground">
            Approval & Circulation
          </p>
        </div>
        <div className="grid grid-cols-2 gap-0">
          <div className="px-4 py-4 border-r border-border text-center">
            <div className="h-8 mb-2 border-b border-dashed border-border" />
            <p className="text-xs font-semibold text-foreground">
              {mom.header.preparedBy.split(',')[0]}
            </p>
            <p className="text-xs text-muted-foreground">
              JE (Civil) — MoM Recorder
            </p>
            <p className="text-xs text-muted-foreground">Date:</p>
          </div>
          <div className="px-4 py-4 text-center">
            <div className="h-8 mb-2 border-b border-dashed border-border" />
            <p className="text-xs font-semibold text-foreground">
              {mom.header.chairperson.split(',')[0]}
            </p>
            <p className="text-xs text-muted-foreground">
              Scientist 'F' & Estate Manager
            </p>
            <p className="text-xs text-muted-foreground">Date:</p>
          </div>
        </div>
        <div className="bg-muted/20 px-3 py-2 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Distribution: {mom.header.distributionList.join(" · ")}
          </p>
        </div>
      </div>

      {/* BLOCK 11: ACTION ROW */}
      <div className="flex items-center gap-2 pt-3 border-t border-border flex-wrap">
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground">
          <ThumbsUp className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-muted-foreground">
          <ThumbsDown className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground">
          <Copy className="w-3.5 h-3.5" /> Copy
        </Button>
        <Button variant="outline" size="sm" className="h-7 text-xs gap-1 ml-1">
          <Download className="w-3.5 h-3.5" /> Export MoM (DOCX)
        </Button>
        <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
          <FileText className="w-3.5 h-3.5" /> Export Action Tracker
        </Button>
        <span className="text-xs text-muted-foreground ml-auto">
          {mom.summaryStats.actionItemsRaised} actions · {mom.summaryStats.totalDeficiencies} findings · {timestamp}
        </span>
      </div>

      <p className="text-xs text-muted-foreground text-right mt-2">
        {timestamp}
      </p>
    </div>
  );
}
