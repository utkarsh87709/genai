import {
  Cpu, Clock, ChevronDown, ThumbsUp, ThumbsDown, Copy,
  Download, FileText, CheckCircle, AlertCircle
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { useState } from "react";

interface DroneDesignResponseContent {
  summary: string;
  designClass: string;
  designation: string;
  classification: string;
  specs: Array<{ param: string; value: string }>;
  subsystems: Array<{
    id: string;
    name: string;
    location: string;
    components: string[];
    specs: string;
    standard: string;
  }>;
  complianceChecklist: Array<{ item: string; status: string }>;
  designNotes: string[];
}

interface DroneDesignResponseBubbleProps {
  content: DroneDesignResponseContent;
  confidence?: string;
  timestamp: string;
}

export function DroneDesignResponseBubble({
  content,
  confidence = "High",
  timestamp
}: DroneDesignResponseBubbleProps) {
  const [expandedSubsystems, setExpandedSubsystems] = useState<number[]>([]);

  const toggleSubsystem = (index: number) => {
    setExpandedSubsystems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="max-w-full">
      {/* BLOCK 1: AI HEADER */}
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
        <Badge variant="outline" className="bg-accent/10 text-accent border-accent/30 text-xs">
          Design Mode
        </Badge>
        <span className="text-xs text-muted-foreground">
          · Confidence: {confidence}
        </span>
      </div>

      {/* BLOCK 2: SUMMARY + DESIGNATION CARD */}
      <div className="bg-muted/40 border border-border rounded-lg p-3 mb-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Cpu className="w-5 h-5 text-primary" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-semibold text-foreground">
              {content.designation} — Low-Fidelity Prototype
            </p>
            <span className="text-xs bg-destructive/10 text-destructive border border-destructive/30 px-2 py-0.5 rounded-full">
              {content.classification}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {content.summary}
          </p>
        </div>
      </div>

      {/* BLOCK 3: TOP VIEW SVG DIAGRAM */}
      <p className="text-xs font-mono text-muted-foreground mb-1">
        Figure 1 — Top View (Plan)
      </p>
      <div className="bg-[#0a1628] rounded-xl border border-primary/30 p-4 mb-2 overflow-x-auto">
        <p className="text-xs text-primary/70 font-mono mb-3 tracking-wider">
          MIL-UAV-S1 — TOP VIEW (PLAN) — SCALE: NTS — REV 0.1
        </p>

        <svg viewBox="0 0 800 420" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[800px] mx-auto">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e3a5f" strokeWidth="0.5"/>
            </pattern>
            <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#3b82f6"/>
            </marker>
          </defs>
          <rect width="800" height="420" fill="#0a1628"/>
          <rect width="800" height="420" fill="url(#grid)"/>

          {/* MAIN WING (left) */}
          <polygon points="400,180 180,130 160,160 370,210" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* MAIN WING (right) */}
          <polygon points="400,180 620,130 640,160 430,210" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* WING INTERNAL STRUCTURE RIBS */}
          <line x1="380" y1="183" x2="240" y2="148" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
          <line x1="360" y1="186" x2="210" y2="152" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
          <line x1="340" y1="192" x2="190" y2="156" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
          <line x1="420" y1="183" x2="560" y2="148" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
          <line x1="440" y1="186" x2="590" y2="152" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
          <line x1="460" y1="192" x2="610" y2="156" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>

          {/* MAIN SPAR LINE */}
          <line x1="175" y1="142" x2="625" y2="142" stroke="#93c5fd" strokeWidth="2" strokeDasharray="6,3"/>

          {/* FUSELAGE BODY (centre) */}
          <rect x="375" y="155" width="50" height="140" rx="8" fill="none" stroke="#60a5fa" strokeWidth="2"/>

          {/* Fuselage centreline */}
          <line x1="400" y1="155" x2="400" y2="295" stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,2"/>

          {/* NOSE SECTION (payload turret) */}
          <ellipse cx="400" cy="150" rx="22" ry="18" fill="none" stroke="#34d399" strokeWidth="2"/>
          <line x1="400" y1="132" x2="400" y2="168" stroke="#34d399" strokeWidth="1"/>
          <line x1="378" y1="150" x2="422" y2="150" stroke="#34d399" strokeWidth="1"/>
          <circle cx="400" cy="150" r="6" fill="none" stroke="#34d399" strokeWidth="1.5"/>

          {/* TWIN BOOM LEFT */}
          <rect x="340" y="210" width="14" height="130" rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* TWIN BOOM RIGHT */}
          <rect x="446" y="210" width="14" height="130" rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* LEFT BOOM MOTOR/PROP */}
          <circle cx="347" cy="348" r="12" fill="none" stroke="#f59e0b" strokeWidth="2"/>
          <line x1="347" y1="336" x2="347" y2="360" stroke="#f59e0b" strokeWidth="1.5"/>
          <line x1="335" y1="348" x2="359" y2="348" stroke="#f59e0b" strokeWidth="1.5"/>
          <path d="M 335,342 Q 347,330 359,342" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2"/>

          {/* RIGHT BOOM MOTOR/PROP */}
          <circle cx="453" cy="348" r="12" fill="none" stroke="#f59e0b" strokeWidth="2"/>
          <line x1="453" y1="336" x2="453" y2="360" stroke="#f59e0b" strokeWidth="1.5"/>
          <line x1="441" y1="348" x2="465" y2="348" stroke="#f59e0b" strokeWidth="1.5"/>
          <path d="M 441,342 Q 453,330 465,342" fill="none" stroke="#f59e0b" strokeWidth="1" strokeDasharray="3,2"/>

          {/* HORIZONTAL STABILISER (left) */}
          <polygon points="340,330 240,315 240,335 340,345" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* HORIZONTAL STABILISER (right) */}
          <polygon points="460,330 560,315 560,335 460,345" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* VERTICAL STABILISER INDICATOR */}
          <line x1="347" y1="330" x2="347" y2="310" stroke="#a78bfa" strokeWidth="2"/>
          <line x1="453" y1="330" x2="453" y2="310" stroke="#a78bfa" strokeWidth="2"/>

          {/* AVIONICS BAY */}
          <rect x="382" y="190" width="36" height="40" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,2"/>
          <line x1="382" y1="190" x2="418" y2="230" stroke="#3b82f6" strokeWidth="0.5"/>
          <line x1="418" y1="190" x2="382" y2="230" stroke="#3b82f6" strokeWidth="0.5"/>

          {/* BATTERY BAYS */}
          <rect x="382" y="235" width="16" height="30" fill="none" stroke="#10b981" strokeWidth="1.5"/>
          <rect x="402" y="235" width="16" height="30" fill="none" stroke="#10b981" strokeWidth="1.5"/>

          {/* SOLAR PANEL STRIP */}
          <rect x="200" y="138" width="170" height="5" fill="#fbbf24" fillOpacity="0.15" stroke="#fbbf24" strokeWidth="1"/>
          <rect x="430" y="138" width="170" height="5" fill="#fbbf24" fillOpacity="0.15" stroke="#fbbf24" strokeWidth="1"/>

          {/* ANTENNA MAST */}
          <circle cx="400" cy="220" r="4" fill="none" stroke="#e879f9" strokeWidth="2"/>
          <line x1="400" y1="220" x2="390" y2="210" stroke="#e879f9" strokeWidth="1" strokeDasharray="2,2"/>
          <line x1="400" y1="220" x2="410" y2="210" stroke="#e879f9" strokeWidth="1" strokeDasharray="2,2"/>

          {/* UNDERCARRIAGE (3-point) */}
          <circle cx="400" cy="158" r="5" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
          <circle cx="370" cy="270" r="6" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
          <circle cx="430" cy="270" r="6" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>

          {/* CALLOUT LABELS */}
          <line x1="422" y1="140" x2="470" y2="110" stroke="#34d399" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="472" y="96" width="120" height="18" rx="3" fill="#0a1628" stroke="#34d399" strokeWidth="1"/>
          <text x="478" y="109" fill="#34d399" fontSize="9" fontFamily="monospace">
            [A] EO/IR GIMBAL TURRET
          </text>

          <line x1="418" y1="210" x2="480" y2="200" stroke="#3b82f6" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="482" y="186" width="108" height="18" rx="3" fill="#0a1628" stroke="#3b82f6" strokeWidth="1"/>
          <text x="488" y="199" fill="#3b82f6" fontSize="9" fontFamily="monospace">
            [B] AVIONICS BAY
          </text>

          <line x1="398" y1="265" x2="480" y2="272" stroke="#10b981" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="482" y="258" width="120" height="18" rx="3" fill="#0a1628" stroke="#10b981" strokeWidth="1"/>
          <text x="488" y="271" fill="#10b981" fontSize="9" fontFamily="monospace">
            [C] Li-S BATTERY ×2
          </text>

          <line x1="335" y1="350" x2="280" y2="370" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="160" y="356" width="118" height="18" rx="3" fill="#0a1628" stroke="#f59e0b" strokeWidth="1"/>
          <text x="166" y="369" fill="#f59e0b" fontSize="9" fontFamily="monospace">
            [D] BLDC PUSHER ×2
          </text>

          <line x1="395" y1="218" x2="310" y2="205" stroke="#e879f9" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="190" y="191" width="118" height="18" rx="3" fill="#0a1628" stroke="#e879f9" strokeWidth="1"/>
          <text x="196" y="204" fill="#e879f9" fontSize="9" fontFamily="monospace">
            [E] COMMS ANTENNA
          </text>

          <line x1="280" y1="140" x2="250" y2="110" stroke="#fbbf24" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="160" y="96" width="88" height="18" rx="3" fill="#0a1628" stroke="#fbbf24" strokeWidth="1"/>
          <text x="166" y="109" fill="#fbbf24" fontSize="9" fontFamily="monospace">
            [F] SOLAR STRIP
          </text>

          <line x1="300" y1="142" x2="280" y2="120" stroke="#93c5fd" strokeWidth="1" markerEnd="url(#arrow)"/>
          <rect x="160" y="122" width="118" height="16" rx="3" fill="#0a1628" stroke="#93c5fd" strokeWidth="1"/>
          <text x="166" y="134" fill="#93c5fd" fontSize="9" fontFamily="monospace">
            [G] CFRP MAIN SPAR
          </text>

          {/* DIMENSION ANNOTATIONS */}
          <line x1="165" y1="400" x2="635" y2="400" stroke="#64748b" strokeWidth="1" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
          <text x="370" y="412" fill="#64748b" fontSize="9" fontFamily="monospace" textAnchor="middle">
            WINGSPAN: 3.2 m
          </text>

          <line x1="760" y1="148" x2="760" y2="298" stroke="#64748b" strokeWidth="1" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
          <text x="762" y="228" fill="#64748b" fontSize="9" fontFamily="monospace" transform="rotate(90, 762, 228)">
            FUSELAGE: 1.8 m
          </text>

          {/* TITLE BLOCK */}
          <rect x="590" y="360" width="200" height="52" fill="#0d1f38" stroke="#1e3a5f" strokeWidth="1"/>
          <line x1="590" y1="375" x2="790" y2="375" stroke="#1e3a5f" strokeWidth="0.5"/>
          <text x="690" y="371" fill="#60a5fa" fontSize="8" fontFamily="monospace" textAnchor="middle">
            MIL-UAV-S1 — TOP VIEW
          </text>
          <text x="596" y="385" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            DRG NO: MUAV-S1-001-TV
          </text>
          <text x="596" y="395" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            SCALE: NTS | REV: 0.1
          </text>
          <text x="596" y="405" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            CLASS: RESTRICTED
          </text>
        </svg>
      </div>

      {/* BLOCK 4: SIDE VIEW SVG DIAGRAM */}
      <p className="text-xs font-mono text-muted-foreground mb-1">
        Figure 2 — Side Elevation
      </p>
      <div className="bg-[#0a1628] rounded-xl border border-primary/30 p-4 mb-4 overflow-x-auto">
        <p className="text-xs text-primary/70 font-mono mb-3 tracking-wider">
          MIL-UAV-S1 — SIDE VIEW (ELEVATION) — SCALE: NTS — REV 0.1
        </p>

        <svg viewBox="0 0 800 380" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[800px] mx-auto">
          <defs>
            <pattern id="grid2" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e3a5f" strokeWidth="0.5"/>
            </pattern>
            <marker id="arr2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill="#3b82f6"/>
            </marker>
          </defs>
          <rect width="800" height="380" fill="#0a1628"/>
          <rect width="800" height="380" fill="url(#grid2)"/>

          {/* GROUND LINE */}
          <line x1="60" y1="300" x2="740" y2="300" stroke="#1e3a5f" strokeWidth="1.5" strokeDasharray="8,4"/>

          {/* FUSELAGE BODY */}
          <path d="M 250,220 Q 270,180 320,170 L 520,170 Q 560,172 580,190 Q 590,210 575,225 L 540,235 L 320,235 Q 275,235 250,220 Z" fill="none" stroke="#60a5fa" strokeWidth="2"/>

          {/* NOSE CONE / EO TURRET */}
          <ellipse cx="248" cy="218" rx="30" ry="22" fill="none" stroke="#34d399" strokeWidth="2"/>
          <circle cx="238" cy="222" r="10" fill="none" stroke="#34d399" strokeWidth="1.5"/>
          <circle cx="238" cy="222" r="4" fill="#34d399" fillOpacity="0.3" stroke="#34d399" strokeWidth="1"/>
          <line x1="250" y1="210" x2="275" y2="200" stroke="#34d399" strokeWidth="1" strokeDasharray="2,2"/>

          {/* AVIONICS FAIRING BUMP */}
          <path d="M 360,170 Q 380,148 420,145 Q 460,148 480,170" fill="none" stroke="#3b82f6" strokeWidth="1.5"/>
          <rect x="370" y="168" width="80" height="12" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3,2"/>

          {/* WING */}
          <line x1="280" y1="172" x2="520" y2="172" stroke="#60a5fa" strokeWidth="3"/>
          <line x1="280" y1="172" x2="290" y2="200" stroke="#60a5fa" strokeWidth="1.5"/>
          <line x1="290" y1="200" x2="510" y2="200" stroke="#60a5fa" strokeWidth="1"/>
          <line x1="510" y1="200" x2="520" y2="172" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* SOLAR PANEL STRIP */}
          <rect x="300" y="169" width="180" height="4" fill="#fbbf24" fillOpacity="0.4" stroke="#fbbf24" strokeWidth="1"/>

          {/* TWIN BOOM */}
          <rect x="490" y="200" width="12" height="100" rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* PUSHER MOTOR/PROP */}
          <circle cx="496" cy="308" r="14" fill="none" stroke="#f59e0b" strokeWidth="2"/>
          <line x1="482" y1="308" x2="510" y2="308" stroke="#f59e0b" strokeWidth="2.5"/>
          <rect x="490" y="295" width="12" height="14" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="1"/>

          {/* HORIZONTAL STABILISER */}
          <polygon points="492,245 440,238 438,248 492,256" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

          {/* VERTICAL STABILISER */}
          <polygon points="496,200 496,245 510,245 506,200" fill="none" stroke="#a78bfa" strokeWidth="1.5"/>

          {/* ANTENNA MAST */}
          <line x1="420" y1="168" x2="420" y2="148" stroke="#e879f9" strokeWidth="2"/>
          <line x1="415" y1="148" x2="425" y2="148" stroke="#e879f9" strokeWidth="1.5"/>
          <path d="M 425,152 Q 432,148 425,144" fill="none" stroke="#e879f9" strokeWidth="1" strokeDasharray="2,1"/>
          <path d="M 428,155 Q 438,148 428,141" fill="none" stroke="#e879f9" strokeWidth="0.8" strokeDasharray="2,1"/>

          {/* LANDING GEAR */}
          <line x1="290" y1="232" x2="285" y2="298" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="275" y1="298" x2="295" y2="298" stroke="#94a3b8" strokeWidth="2.5"/>
          <ellipse cx="285" cy="300" rx="10" ry="5" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>

          <line x1="430" y1="234" x2="430" y2="298" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="418" y1="298" x2="442" y2="298" stroke="#94a3b8" strokeWidth="2.5"/>
          <ellipse cx="430" cy="300" rx="12" ry="6" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>

          {/* BATTERY BAY */}
          <rect x="380" y="228" width="80" height="10" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1.5"/>
          <line x1="400" y1="228" x2="400" y2="238" stroke="#10b981" strokeWidth="0.5"/>
          <line x1="420" y1="228" x2="420" y2="238" stroke="#10b981" strokeWidth="0.5"/>
          <line x1="440" y1="228" x2="440" y2="238" stroke="#10b981" strokeWidth="0.5"/>

          {/* ALTITUDE ANNOTATION */}
          <line x1="680" y1="298" x2="680" y2="50" stroke="#64748b" strokeWidth="1" markerEnd="url(#arr2)"/>
          <text x="682" y="180" fill="#64748b" fontSize="8" fontFamily="monospace" transform="rotate(90,682,180)">
            MAX ALT: 3,000 ft AGL
          </text>

          {/* CALLOUT LABELS */}
          <line x1="228" y1="212" x2="140" y2="190" stroke="#34d399" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="50" y="176" width="88" height="18" rx="3" fill="#0a1628" stroke="#34d399" strokeWidth="1"/>
          <text x="56" y="189" fill="#34d399" fontSize="9" fontFamily="monospace">
            [A] EO/IR TURRET
          </text>

          <line x1="280" y1="190" x2="140" y2="165" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="50" y="151" width="88" height="18" rx="3" fill="#0a1628" stroke="#f59e0b" strokeWidth="1"/>
          <text x="56" y="164" fill="#f59e0b" fontSize="9" fontFamily="monospace">
            [B] NV SECONDARY
          </text>

          <line x1="410" y1="148" x2="410" y2="120" stroke="#3b82f6" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="358" y="106" width="104" height="18" rx="3" fill="#0a1628" stroke="#3b82f6" strokeWidth="1"/>
          <text x="364" y="119" fill="#3b82f6" fontSize="9" fontFamily="monospace">
            [C] AVIONICS FAIRING
          </text>

          <line x1="430" y1="148" x2="490" y2="120" stroke="#e879f9" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="492" y="106" width="110" height="18" rx="3" fill="#0a1628" stroke="#e879f9" strokeWidth="1"/>
          <text x="498" y="119" fill="#e879f9" fontSize="9" fontFamily="monospace">
            [D] COMMS ANTENNA
          </text>

          <line x1="506" y1="220" x2="590" y2="200" stroke="#a78bfa" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="592" y="186" width="110" height="18" rx="3" fill="#0a1628" stroke="#a78bfa" strokeWidth="1"/>
          <text x="598" y="199" fill="#a78bfa" fontSize="9" fontFamily="monospace">
            [E] VERTICAL STAB
          </text>

          <line x1="508" y1="308" x2="590" y2="316" stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="592" y="302" width="114" height="18" rx="3" fill="#0a1628" stroke="#f59e0b" strokeWidth="1"/>
          <text x="598" y="315" fill="#f59e0b" fontSize="9" fontFamily="monospace">
            [F] BLDC PUSHER MOTOR
          </text>

          <line x1="420" y1="238" x2="420" y2="264" stroke="#10b981" strokeWidth="1" markerEnd="url(#arr2)"/>
          <rect x="358" y="266" width="124" height="18" rx="3" fill="#0a1628" stroke="#10b981" strokeWidth="1"/>
          <text x="364" y="279" fill="#10b981" fontSize="9" fontFamily="monospace">
            [G] Li-S BATTERY BAY
          </text>

          {/* FUSELAGE HEIGHT DIMENSION */}
          <line x1="200" y1="170" x2="200" y2="236" stroke="#64748b" strokeWidth="1" markerStart="url(#arr2)" markerEnd="url(#arr2)"/>
          <text x="158" y="208" fill="#64748b" fontSize="8" fontFamily="monospace">
            0.38m
          </text>

          {/* TITLE BLOCK */}
          <rect x="590" y="326" width="200" height="46" fill="#0d1f38" stroke="#1e3a5f" strokeWidth="1"/>
          <line x1="590" y1="340" x2="790" y2="340" stroke="#1e3a5f" strokeWidth="0.5"/>
          <text x="690" y="336" fill="#60a5fa" fontSize="8" fontFamily="monospace" textAnchor="middle">
            MIL-UAV-S1 — SIDE VIEW
          </text>
          <text x="596" y="350" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            DRG NO: MUAV-S1-001-SV
          </text>
          <text x="596" y="360" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            SCALE: NTS | REV: 0.1
          </text>
          <text x="596" y="370" fill="#94a3b8" fontSize="7" fontFamily="monospace">
            CLASS: RESTRICTED
          </text>
        </svg>
      </div>

      {/* BLOCK 5: COMPONENT LEGEND */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          { ref: "A", color: "text-success", label: "EO/IR Gyro-Stabilised Gimbal Turret" },
          { ref: "B", color: "text-warning", label: "Night Vision Secondary Optics" },
          { ref: "C", color: "text-primary", label: "Avionics Bay / Flight Controller" },
          { ref: "D", color: "text-pink-400", label: "Communications Antenna Mast" },
          { ref: "E", color: "text-violet-400", label: "Vertical Stabiliser (Twin Boom)" },
          { ref: "F", color: "text-warning", label: "BLDC Pusher Motor × 2" },
          { ref: "G", color: "text-emerald-400", label: "Li-S Battery Pack × 2 (Belly Bay)" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span className={`font-mono font-bold ${item.color} w-5`}>
              [{item.ref}]
            </span>
            <span className="text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>

      {/* BLOCK 6: TECH SPEC TABLE */}
      <div className="overflow-hidden rounded-lg border border-border mb-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-primary/10">
              <th className="px-3 py-2 text-left font-semibold text-foreground">
                Parameter
              </th>
              <th className="px-3 py-2 text-left font-semibold text-foreground">
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {content.specs.map((s, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                <td className="px-3 py-1.5 text-muted-foreground">{s.param}</td>
                <td className="px-3 py-1.5 text-foreground font-medium">{s.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* BLOCK 7: SUBSYSTEM CARDS */}
      <div className="mb-4">
        {content.subsystems.map((ss, i) => {
          const expanded = expandedSubsystems.includes(i);
          return (
            <div key={i} className="border border-border rounded-lg mb-2 overflow-hidden">
              <button
                onClick={() => toggleSubsystem(i)}
                className="w-full flex items-center justify-between px-3 py-2.5 bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-primary">{ss.id}</span>
                  <span className="text-xs font-semibold text-foreground">{ss.name}</span>
                  <span className="text-xs text-muted-foreground">— {ss.location}</span>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
              {expanded && (
                <div className="px-3 py-2 border-t border-border">
                  <ul className="space-y-1 mb-2">
                    {ss.components.map((c, ci) => (
                      <li key={ci} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="text-primary mt-0.5">·</span>{c}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-foreground font-medium">
                    Specs: {ss.specs}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Standard: {ss.standard}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* BLOCK 8: COMPLIANCE CHECKLIST */}
      <div className="bg-muted/30 rounded-lg p-3 mb-4">
        <p className="text-xs font-semibold text-foreground mb-2">
          Military Standards Compliance
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {content.complianceChecklist.map((c, i) => {
            const isCompliant = c.status === "compliant";
            const isReview = c.status === "in-review";
            return (
              <div key={i} className="flex items-center gap-2 text-xs">
                {isCompliant ? (
                  <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0"/>
                ) : isReview ? (
                  <AlertCircle className="w-3.5 h-3.5 text-warning flex-shrink-0"/>
                ) : (
                  <Clock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0"/>
                )}
                <span className="text-foreground flex-1">{c.item}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  isCompliant ? "bg-success/10 text-success" :
                  isReview ? "bg-warning/10 text-warning" :
                  "bg-muted text-muted-foreground"
                }`}>
                  {c.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* BLOCK 9: DESIGN NOTES */}
      <div className="border-l-2 border-accent pl-3 mb-4">
        <p className="text-xs font-semibold text-accent mb-2">
          Design Rationale Notes
        </p>
        {content.designNotes.map((note, i) => (
          <p key={i} className="text-xs text-muted-foreground leading-relaxed mb-1.5">
            {i + 1}. {note}
          </p>
        ))}
      </div>

      {/* BLOCK 10: ACTION ROW */}
      <div className="flex items-center gap-2 pt-3 border-t border-border flex-wrap">
        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground">
          <ThumbsUp className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground">
          <ThumbsDown className="w-3.5 h-3.5" />
        </Button>
        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 text-muted-foreground">
          <Copy className="w-3.5 h-3.5" /> Copy
        </Button>
        <Button variant="outline" size="sm" className="h-7 text-xs gap-1 ml-1">
          <Download className="w-3.5 h-3.5" /> Export Design Brief
        </Button>
        <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
          <FileText className="w-3.5 h-3.5" /> Generate SRD
        </Button>
        <span className="text-xs text-muted-foreground ml-auto">
          {content.designation} Rev 0.1 · {timestamp}
        </span>
      </div>

      <p className="text-xs text-muted-foreground text-right mt-2">
        {timestamp}
      </p>
    </div>
  );
}
