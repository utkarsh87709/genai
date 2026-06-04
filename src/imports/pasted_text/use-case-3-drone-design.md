You are building Use Case 3 of 5 for the Creator role in the
GenAI-Based Automated Document Generation System.

PLATFORM CONTEXT:
- Defence-grade, air-gapped, on-premise GenAI platform
- Creator role — clean chat interface in CreatorHome.tsx
- This use case works entirely within STATE B (chat mode)
- The AI responds to a design brief by generating a structured
  low-fidelity prototype with SVG diagrams, spec sheets,
  and a component breakdown — all rendered inline in the chat

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
USE CASE 3 SCENARIO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Creator types:

"Design a low fidelity prototype of a military-grade surveillance
 drone capable of flying up to 3000 ft, 18 hours battery endurance,
 gyroscopic stabilised camera, night vision, IR sensor, and full
 military spec compliance."

The AI responds with:
1. A brief design acknowledgement paragraph
2. A TOP-VIEW SVG wireframe diagram of the drone
3. A SIDE-VIEW SVG profile diagram
4. A component legend/key
5. A full technical specification table
6. A subsystem breakdown with descriptions
7. Design notes and compliance flags

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 1 — TRIGGER & CHIP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Update the "Summarise a document" quick action chip to trigger
Use Case 3 for demo purposes (re-label it for this use case):

Change chip label to: "Design & prototype with AI"
Change chip icon to: Cpu (from lucide-react)
Change iconClass to: "text-accent"

When clicked, pre-fill textarea with:
"Design a low fidelity prototype of a military-grade surveillance
 drone capable of flying up to 3000 ft, 18 hours battery endurance,
 gyroscopic stabilised camera, night vision, IR sensor, and full
 military spec compliance."

Then call handleSend() immediately.
No file attachment needed for this use case.

Detection keyword trigger in getResponseForMessage():
if (
  lower.includes("drone") ||
  lower.includes("prototype") ||
  lower.includes("design") ||
  lower.includes("uav") ||
  lower.includes("surveillance")
) {
  return useCaseThreeResponse;
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 2 — PROCESSING INDICATOR (USE CASE 3)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

While isTyping = true, show this design-specific indicator:

<div className="mb-6">
  <div className="flex items-center gap-2 mb-3">
    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
    <span className="text-xs text-accent font-medium">GenAI Assistant</span>
    <span className="text-xs text-muted-foreground">
      · Generating prototype design…
    </span>
  </div>

  <div className="bg-muted/40 border border-border rounded-xl p-4 max-w-lg">
    <p className="text-xs font-medium text-foreground mb-3">
      Design Generation in Progress
    </p>
    <div className="space-y-2">
      {[
        { label: "Parsing design requirements",           done: true  },
        { label: "Selecting airframe configuration",      done: true  },
        { label: "Generating top-view wireframe",         done: true  },
        { label: "Generating side-view profile",          done: false },
        { label: "Calculating subsystem specifications",  done: false },
        { label: "Compiling compliance checklist",        done: false },
      ].map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          {step.done
            ? <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0"/>
            : <div className="w-3.5 h-3.5 rounded-full border-2 border-accent
                              border-t-transparent animate-spin flex-shrink-0"/>
          }
          <span className={`text-xs ${step.done
            ? "text-foreground" : "text-muted-foreground"}`}>
            {step.label}
          </span>
        </div>
      ))}
    </div>
  </div>
</div>

Use setTimeout of 3000ms for this response.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 3 — COMPLETE RESPONSE DATA (USE CASE 3)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const useCaseThreeResponse = {
  role: "assistant",
  type: "drone_design",
  confidence: "High",
  timestamp: "auto",
  content: {

    summary: `Low-fidelity prototype design generated for a fixed-wing
    military-grade surveillance UAV — designated MIL-UAV-S1. The airframe
    adopts a twin-boom pusher configuration optimised for long-endurance
    ISR (Intelligence, Surveillance, Reconnaissance) operations at altitudes
    up to 3,000 ft AGL. All subsystems are specified to MIL-STD-810H
    environmental standards. Design is schematic/indicative — detailed
    engineering drawings to follow in subsequent workflow phases.`,

    designClass: "Fixed-Wing Twin-Boom Pusher UAV",
    designation: "MIL-UAV-S1 (Prototype Rev 0.1)",
    classification: "RESTRICTED",

    specs: [
      { param: "Designation",           value: "MIL-UAV-S1" },
      { param: "Configuration",         value: "Fixed-Wing, Twin-Boom, Pusher Prop" },
      { param: "Max Operating Altitude",value: "3,000 ft AGL (914 m)" },
      { param: "Service Ceiling",       value: "5,000 ft AGL (1,524 m)" },
      { param: "Battery Endurance",     value: "18 hours (dual Li-S battery pack)" },
      { param: "Powerplant",            value: "2× Brushless BLDC Motor, 500W each" },
      { param: "Wingspan",              value: "3.2 m" },
      { param: "Fuselage Length",       value: "1.8 m" },
      { param: "MTOW",                  value: "12.5 kg" },
      { param: "Payload Capacity",      value: "2.8 kg" },
      { param: "Cruise Speed",          value: "65 km/h" },
      { param: "Max Speed",             value: "110 km/h" },
      { param: "Stall Speed",           value: "42 km/h" },
      { param: "Wind Tolerance",        value: "Up to 35 km/h crosswind" },
      { param: "Operating Temp Range",  value: "-20°C to +55°C" },
      { param: "IP Rating",             value: "IP54 (splash/dust resistant)" },
      { param: "Datalink Range",        value: "50 km LOS encrypted C2 link" },
      { param: "Nav System",            value: "Dual GPS/GLONASS + INS backup" },
      { param: "Environmental Std",     value: "MIL-STD-810H" },
      { param: "EMI/EMC Standard",      value: "MIL-STD-461G" },
      { param: "Autopilot",             value: "Redundant tri-axis flight controller" },
    ],

    subsystems: [
      {
        id: "SS-01",
        name: "Electro-Optical / IR Payload",
        location: "Nose gimbal turret",
        components: [
          "30× optical zoom EO camera (Sony IMX585 sensor)",
          "640×512 LWIR thermal imager (FLIR Lepton 3.5 equivalent)",
          "940nm IR illuminator for active night operations",
          "3-axis gyroscopically stabilised gimbal (±0.02° RMS jitter)",
          "Auto-tracking + geolocation lock capability",
        ],
        specs: "FOV: 2.3°–69°; stabilisation: 3-axis; slew rate: 60°/s",
        standard: "MIL-STD-1553 databus interface"
      },
      {
        id: "SS-02",
        name: "Night Vision System",
        location: "Forward fuselage, secondary bay",
        components: [
          "Gen III image intensifier tube (photocathode sensitivity >2000 µA/lm)",
          "Binocular NV optics, 40° FOV",
          "Auto-gated power supply for bright-source protection",
          "Compatible with NVG-compatible cockpit lighting standard",
        ],
        specs: "Detection range: 600 m (human), 1,200 m (vehicle)",
        standard: "MIL-SPEC MIL-I-49428 compliant"
      },
      {
        id: "SS-03",
        name: "Propulsion & Power",
        location: "Twin-boom rear nacelles",
        components: [
          "2× BLDC pusher motors, 500W, 6S configuration",
          "2× 18Ah Lithium-Sulphur (Li-S) battery packs",
          "Smart BMS with cell-level monitoring",
          "Redundant motor controller with auto-failover",
          "Solar-assist panel on upper wing surface (supplemental)",
        ],
        specs: "Combined power: 1,000W; endurance: 18h at eco cruise (55 km/h)",
        standard: "DO-160G Section 16 (power input)"
      },
      {
        id: "SS-04",
        name: "Avionics & Flight Control",
        location: "Centre fuselage avionics bay",
        components: [
          "Tri-redundant autopilot with independent IMU modules",
          "Dual GPS/GLONASS receivers with SBAS correction",
          "Barometric + radar altimeter (dual)",
          "4G LTE / satellite fallback datalink (encrypted AES-256)",
          "Electronic Speed Controllers (ESC) × 2 with thermal protection",
        ],
        specs: "Positioning accuracy: <1.5m CEP; altitude hold: ±5m",
        standard: "DO-178C Software Level B; MIL-STD-704F power"
      },
      {
        id: "SS-05",
        name: "Airframe Structure",
        location: "Primary structure",
        components: [
          "Carbon fibre reinforced polymer (CFRP) main spar",
          "Kevlar-reinforced fuselage skin (blast/fragment resistance)",
          "Retractable undercarriage with shock-absorbing gear",
          "Modular nose cone for payload swap in <10 minutes",
          "Low-observable matte grey finish (reduced visual signature)",
        ],
        specs: "Load factor: +4.0g / -2.0g; fatigue life: 500 flight hours",
        standard: "MIL-HDBK-5J (metallic materials), MIL-STD-810H shock/vibration"
      },
      {
        id: "SS-06",
        name: "Communications & Datalink",
        location: "Dorsal antenna mast + belly antenna",
        components: [
          "Primary: 900MHz FHSS encrypted C2 datalink (50 km LOS)",
          "Secondary: 4G/LTE encrypted fallback link",
          "Video downlink: H.265 compressed 1080p @ 30fps",
          "AES-256 end-to-end encryption on all channels",
          "IFF Transponder: Mode S + Mode 4 (military)",
        ],
        specs: "Latency: <150ms; bandwidth: 10 Mbps downlink",
        standard: "MIL-STD-188-136 (ECCM); STANAG 4586 interoperability"
      },
    ],

    complianceChecklist: [
      { item: "MIL-STD-810H — Environmental Engineering",   status: "compliant" },
      { item: "MIL-STD-461G — EMI/EMC Requirements",        status: "compliant" },
      { item: "MIL-STD-704F — Aircraft Electric Power",     status: "compliant" },
      { item: "MIL-STD-1553B — Avionics Data Bus",          status: "compliant" },
      { item: "DO-160G — Environmental Conditions (Avionics)", status: "compliant" },
      { item: "DO-178C — Software Considerations (Level B)", status: "in-review" },
      { item: "STANAG 4586 — UAV Interoperability",         status: "compliant" },
      { item: "DGCA RPAS Rules 2021 (Form UAS-III)",        status: "in-review" },
      { item: "MIL-SPEC MIL-I-49428 — Night Vision",        status: "compliant" },
      { item: "DRDO Quality Assurance Directive QAD-9",     status: "pending"   },
    ],

    designNotes: [
      "Twin-boom pusher configuration preferred over tractor for unobstructed nose-mounted sensor FOV.",
      "Li-S battery chemistry selected over Li-Po for superior energy density (500 Wh/kg vs 250 Wh/kg) enabling 18h endurance within MTOW constraints.",
      "Solar assist panel provides approximately 80W supplemental power — extends endurance by ~1.5h in clear-sky conditions.",
      "Modular payload bay allows substitution of EO/IR payload with SIGINT, COMINT, or SAR modules without airframe modification.",
      "Low-observable finish reduces visual detection range by approximately 40% versus white airframe.",
    ]
  }
};

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 4 — SVG DIAGRAMS (EXACT CODE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Render TWO SVG diagrams inline in the response.
Both are low-fidelity technical wireframe style —
blueprint aesthetic: dark background, light stroke lines,
label callouts, component annotation boxes.

══════════════════════════════════════
DIAGRAM 1 — TOP VIEW (overhead plan view)
══════════════════════════════════════

Render this SVG inside a styled container:

<div className="bg-[#0a1628] rounded-xl border border-primary/30
                p-4 mb-2 overflow-x-auto">
  <p className="text-xs text-primary/70 font-mono mb-3 tracking-wider">
    MIL-UAV-S1 — TOP VIEW (PLAN) — SCALE: NTS — REV 0.1
  </p>

  <svg viewBox="0 0 800 420" xmlns="http://www.w3.org/2000/svg"
       className="w-full max-w-[800px] mx-auto">

    {/* === BACKGROUND GRID === */}
    <defs>
      <pattern id="grid" width="20" height="20"
               patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none"
              stroke="#1e3a5f" strokeWidth="0.5"/>
      </pattern>
      <marker id="arrow" markerWidth="6" markerHeight="6"
              refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#3b82f6"/>
      </marker>
    </defs>
    <rect width="800" height="420" fill="#0a1628"/>
    <rect width="800" height="420" fill="url(#grid)"/>

    {/* === MAIN WING (left) === */}
    {/* Left wing — tapered from root to tip */}
    <polygon
      points="400,180 180,130 160,160 370,210"
      fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === MAIN WING (right) === */}
    <polygon
      points="400,180 620,130 640,160 430,210"
      fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === WING INTERNAL STRUCTURE RIBS === */}
    {/* Left wing ribs */}
    <line x1="380" y1="183" x2="240" y2="148"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
    <line x1="360" y1="186" x2="210" y2="152"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
    <line x1="340" y1="192" x2="190" y2="156"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
    {/* Right wing ribs */}
    <line x1="420" y1="183" x2="560" y2="148"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
    <line x1="440" y1="186" x2="590" y2="152"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>
    <line x1="460" y1="192" x2="610" y2="156"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,4"/>

    {/* === MAIN SPAR LINE === */}
    <line x1="175" y1="142" x2="625" y2="142"
          stroke="#93c5fd" strokeWidth="2" strokeDasharray="6,3"/>

    {/* === FUSELAGE BODY (centre) === */}
    <rect x="375" y="155" width="50" height="140"
          rx="8" fill="none" stroke="#60a5fa" strokeWidth="2"/>

    {/* Fuselage centreline */}
    <line x1="400" y1="155" x2="400" y2="295"
          stroke="#1e3a5f" strokeWidth="1" strokeDasharray="4,2"/>

    {/* === NOSE SECTION (payload turret) === */}
    <ellipse cx="400" cy="150" rx="22" ry="18"
             fill="none" stroke="#34d399" strokeWidth="2"/>
    {/* Gimbal cross-hairs */}
    <line x1="400" y1="132" x2="400" y2="168"
          stroke="#34d399" strokeWidth="1"/>
    <line x1="378" y1="150" x2="422" y2="150"
          stroke="#34d399" strokeWidth="1"/>
    <circle cx="400" cy="150" r="6"
            fill="none" stroke="#34d399" strokeWidth="1.5"/>

    {/* === TWIN BOOM LEFT === */}
    <rect x="340" y="210" width="14" height="130"
          rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === TWIN BOOM RIGHT === */}
    <rect x="446" y="210" width="14" height="130"
          rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === LEFT BOOM MOTOR/PROP === */}
    <circle cx="347" cy="348" r="12"
            fill="none" stroke="#f59e0b" strokeWidth="2"/>
    <line x1="347" y1="336" x2="347" y2="360"
          stroke="#f59e0b" strokeWidth="1.5"/>
    <line x1="335" y1="348" x2="359" y2="348"
          stroke="#f59e0b" strokeWidth="1.5"/>
    {/* Prop arc */}
    <path d="M 335,342 Q 347,330 359,342"
          fill="none" stroke="#f59e0b" strokeWidth="1"
          strokeDasharray="3,2"/>

    {/* === RIGHT BOOM MOTOR/PROP === */}
    <circle cx="453" cy="348" r="12"
            fill="none" stroke="#f59e0b" strokeWidth="2"/>
    <line x1="453" y1="336" x2="453" y2="360"
          stroke="#f59e0b" strokeWidth="1.5"/>
    <line x1="441" y1="348" x2="465" y2="348"
          stroke="#f59e0b" strokeWidth="1.5"/>
    <path d="M 441,342 Q 453,330 465,342"
          fill="none" stroke="#f59e0b" strokeWidth="1"
          strokeDasharray="3,2"/>

    {/* === HORIZONTAL STABILISER (left) === */}
    <polygon points="340,330 240,315 240,335 340,345"
             fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === HORIZONTAL STABILISER (right) === */}
    <polygon points="460,330 560,315 560,335 460,345"
             fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === VERTICAL STABILISER INDICATOR (top view shows as line) === */}
    <line x1="347" y1="330" x2="347" y2="310"
          stroke="#a78bfa" strokeWidth="2"/>
    <line x1="453" y1="330" x2="453" y2="310"
          stroke="#a78bfa" strokeWidth="2"/>

    {/* === AVIONICS BAY (hatched rectangle in fuselage centre) === */}
    <rect x="382" y="190" width="36" height="40"
          fill="none" stroke="#3b82f6" strokeWidth="1"
          strokeDasharray="3,2"/>
    <line x1="382" y1="190" x2="418" y2="230"
          stroke="#3b82f6" strokeWidth="0.5"/>
    <line x1="418" y1="190" x2="382" y2="230"
          stroke="#3b82f6" strokeWidth="0.5"/>

    {/* === BATTERY BAYS (left and right of avionics) === */}
    <rect x="382" y="235" width="16" height="30"
          fill="none" stroke="#10b981" strokeWidth="1.5"/>
    <rect x="402" y="235" width="16" height="30"
          fill="none" stroke="#10b981" strokeWidth="1.5"/>

    {/* === SOLAR PANEL STRIP (upper wing surface indication) === */}
    <rect x="200" y="138" x2="600" width="400" height="5"
          fill="none" stroke="#fbbf24" strokeWidth="1"
          strokeDasharray="8,4"/>
    <rect x="200" y="138" width="170" height="5"
          fill="#fbbf24" fillOpacity="0.15" stroke="#fbbf24" strokeWidth="1"/>
    <rect x="430" y="138" width="170" height="5"
          fill="#fbbf24" fillOpacity="0.15" stroke="#fbbf24" strokeWidth="1"/>

    {/* === ANTENNA MAST (dorsal — shown as dot with radiating lines) === */}
    <circle cx="400" cy="220" r="4"
            fill="none" stroke="#e879f9" strokeWidth="2"/>
    <line x1="400" y1="220" x2="390" y2="210"
          stroke="#e879f9" strokeWidth="1" strokeDasharray="2,2"/>
    <line x1="400" y1="220" x2="410" y2="210"
          stroke="#e879f9" strokeWidth="1" strokeDasharray="2,2"/>

    {/* === UNDERCARRIAGE (3-point) === */}
    {/* Nose gear */}
    <circle cx="400" cy="158" r="5"
            fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
    {/* Left main gear */}
    <circle cx="370" cy="270" r="6"
            fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
    {/* Right main gear */}
    <circle cx="430" cy="270" r="6"
            fill="none" stroke="#94a3b8" strokeWidth="1.5"/>

    {/* === CALLOUT LABELS === */}
    {/* [A] EO/IR Turret */}
    <line x1="422" y1="140" x2="470" y2="110"
          stroke="#34d399" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="472" y="96" width="120" height="18"
          rx="3" fill="#0a1628" stroke="#34d399" strokeWidth="1"/>
    <text x="478" y="109" fill="#34d399"
          fontSize="9" fontFamily="monospace">
      [A] EO/IR GIMBAL TURRET
    </text>

    {/* [B] Avionics Bay */}
    <line x1="418" y1="210" x2="480" y2="200"
          stroke="#3b82f6" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="482" y="186" width="108" height="18"
          rx="3" fill="#0a1628" stroke="#3b82f6" strokeWidth="1"/>
    <text x="488" y="199" fill="#3b82f6"
          fontSize="9" fontFamily="monospace">
      [B] AVIONICS BAY
    </text>

    {/* [C] Battery Bays */}
    <line x1="398" y1="265" x2="480" y2="272"
          stroke="#10b981" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="482" y="258" width="120" height="18"
          rx="3" fill="#0a1628" stroke="#10b981" strokeWidth="1"/>
    <text x="488" y="271" fill="#10b981"
          fontSize="9" fontFamily="monospace">
      [C] Li-S BATTERY ×2
    </text>

    {/* [D] Left Motor */}
    <line x1="335" y1="350" x2="280" y2="370"
          stroke="#f59e0b" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="160" y="356" width="118" height="18"
          rx="3" fill="#0a1628" stroke="#f59e0b" strokeWidth="1"/>
    <text x="166" y="369" fill="#f59e0b"
          fontSize="9" fontFamily="monospace">
      [D] BLDC PUSHER ×2
    </text>

    {/* [E] Antenna */}
    <line x1="395" y1="218" x2="310" y2="205"
          stroke="#e879f9" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="190" y="191" width="118" height="18"
          rx="3" fill="#0a1628" stroke="#e879f9" strokeWidth="1"/>
    <text x="196" y="204" fill="#e879f9"
          fontSize="9" fontFamily="monospace">
      [E] COMMS ANTENNA
    </text>

    {/* [F] Solar Panel */}
    <line x1="280" y1="140" x2="250" y2="110"
          stroke="#fbbf24" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="160" y="96" width="88" height="18"
          rx="3" fill="#0a1628" stroke="#fbbf24" strokeWidth="1"/>
    <text x="166" y="109" fill="#fbbf24"
          fontSize="9" fontFamily="monospace">
      [F] SOLAR STRIP
    </text>

    {/* [G] Main Spar */}
    <line x1="300" y1="142" x2="280" y2="120"
          stroke="#93c5fd" strokeWidth="1"
          markerEnd="url(#arrow)"/>
    <rect x="160" y="122" width="118" height="16"
          rx="3" fill="#0a1628" stroke="#93c5fd" strokeWidth="1"/>
    <text x="166" y="134" fill="#93c5fd"
          fontSize="9" fontFamily="monospace">
      [G] CFRP MAIN SPAR
    </text>

    {/* === DIMENSION ANNOTATIONS === */}
    {/* Wingspan dimension */}
    <line x1="165" y1="400" x2="635" y2="400"
          stroke="#64748b" strokeWidth="1"
          markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
    <text x="370" y="412" fill="#64748b"
          fontSize="9" fontFamily="monospace" textAnchor="middle">
      WINGSPAN: 3.2 m
    </text>

    {/* Fuselage length */}
    <line x1="760" y1="148" x2="760" y2="298"
          stroke="#64748b" strokeWidth="1"
          markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
    <text x="762" y="228" fill="#64748b"
          fontSize="9" fontFamily="monospace"
          transform="rotate(90, 762, 228)">
      FUSELAGE: 1.8 m
    </text>

    {/* === TITLE BLOCK (bottom right) === */}
    <rect x="590" y="360" width="200" height="52"
          fill="#0d1f38" stroke="#1e3a5f" strokeWidth="1"/>
    <line x1="590" y1="375" x2="790" y2="375"
          stroke="#1e3a5f" strokeWidth="0.5"/>
    <text x="690" y="371" fill="#60a5fa" fontSize="8"
          fontFamily="monospace" textAnchor="middle">
      MIL-UAV-S1 — TOP VIEW
    </text>
    <text x="596" y="385" fill="#94a3b8" fontSize="7"
          fontFamily="monospace">
      DRG NO: MUAV-S1-001-TV
    </text>
    <text x="596" y="395" fill="#94a3b8" fontSize="7"
          fontFamily="monospace">
      SCALE: NTS | REV: 0.1
    </text>
    <text x="596" y="405" fill="#94a3b8" fontSize="7"
          fontFamily="monospace">
      CLASS: RESTRICTED
    </text>

  </svg>
</div>

══════════════════════════════════════
DIAGRAM 2 — SIDE VIEW (profile / elevation)
══════════════════════════════════════

<div className="bg-[#0a1628] rounded-xl border border-primary/30
                p-4 mb-4 overflow-x-auto">
  <p className="text-xs text-primary/70 font-mono mb-3 tracking-wider">
    MIL-UAV-S1 — SIDE VIEW (ELEVATION) — SCALE: NTS — REV 0.1
  </p>

  <svg viewBox="0 0 800 380" xmlns="http://www.w3.org/2000/svg"
       className="w-full max-w-[800px] mx-auto">

    <defs>
      <pattern id="grid2" width="20" height="20"
               patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none"
              stroke="#1e3a5f" strokeWidth="0.5"/>
      </pattern>
      <marker id="arr2" markerWidth="6" markerHeight="6"
              refX="3" refY="3" orient="auto">
        <path d="M0,0 L0,6 L6,3 z" fill="#3b82f6"/>
      </marker>
    </defs>
    <rect width="800" height="380" fill="#0a1628"/>
    <rect width="800" height="380" fill="url(#grid2)"/>

    {/* === GROUND LINE === */}
    <line x1="60" y1="300" x2="740" y2="300"
          stroke="#1e3a5f" strokeWidth="1.5"
          strokeDasharray="8,4"/>

    {/* === FUSELAGE BODY (side profile — streamlined ovoid) === */}
    {/* Main fuselage outline */}
    <path d="M 250,220 Q 270,180 320,170 L 520,170
             Q 560,172 580,190 Q 590,210 575,225
             L 540,235 L 320,235 Q 275,235 250,220 Z"
          fill="none" stroke="#60a5fa" strokeWidth="2"/>

    {/* === NOSE CONE / EO TURRET SIDE VIEW === */}
    <ellipse cx="248" cy="218" rx="30" ry="22"
             fill="none" stroke="#34d399" strokeWidth="2"/>
    {/* Lens circle */}
    <circle cx="238" cy="222" r="10"
            fill="none" stroke="#34d399" strokeWidth="1.5"/>
    <circle cx="238" cy="222" r="4"
            fill="#34d399" fillOpacity="0.3"
            stroke="#34d399" strokeWidth="1"/>
    {/* Gimbal mount line */}
    <line x1="250" y1="210" x2="275" y2="200"
          stroke="#34d399" strokeWidth="1" strokeDasharray="2,2"/>

    {/* === COCKPIT/AVIONICS FAIRING BUMP === */}
    <path d="M 360,170 Q 380,148 420,145 Q 460,148 480,170"
          fill="none" stroke="#3b82f6" strokeWidth="1.5"/>
    {/* Avionics bay hatch line */}
    <rect x="370" y="168" width="80" height="12"
          fill="none" stroke="#3b82f6" strokeWidth="1"
          strokeDasharray="3,2"/>

    {/* === WING (side view — appears as a horizontal line with thickness) === */}
    {/* Wing root to tip (side on) */}
    <line x1="280" y1="172" x2="520" y2="172"
          stroke="#60a5fa" strokeWidth="3"/>
    {/* Wing chord depth */}
    <line x1="280" y1="172" x2="290" y2="200"
          stroke="#60a5fa" strokeWidth="1.5"/>
    <line x1="290" y1="200" x2="510" y2="200"
          stroke="#60a5fa" strokeWidth="1"/>
    <line x1="510" y1="200" x2="520" y2="172"
          stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === SOLAR PANEL STRIP ON WING TOP === */}
    <rect x="300" y="169" width="180" height="4"
          fill="#fbbf24" fillOpacity="0.4"
          stroke="#fbbf24" strokeWidth="1"/>

    {/* === TWIN BOOM (side view — shows as one, overlapping) === */}
    <rect x="490" y="200" width="12" height="100"
          rx="4" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === PUSHER MOTOR/PROP (rear) === */}
    <circle cx="496" cy="308" r="14"
            fill="none" stroke="#f59e0b" strokeWidth="2"/>
    {/* Prop blades side view */}
    <line x1="482" y1="308" x2="510" y2="308"
          stroke="#f59e0b" strokeWidth="2.5"/>
    {/* Motor housing */}
    <rect x="490" y="295" width="12" height="14"
          fill="#f59e0b" fillOpacity="0.2"
          stroke="#f59e0b" strokeWidth="1"/>

    {/* === HORIZONTAL STABILISER (rear) === */}
    <polygon points="492,245 440,238 438,248 492,256"
             fill="none" stroke="#60a5fa" strokeWidth="1.5"/>

    {/* === VERTICAL STABILISER === */}
    <polygon points="496,200 496,245 510,245 506,200"
             fill="none" stroke="#a78bfa" strokeWidth="1.5"/>

    {/* === ANTENNA MAST (dorsal) === */}
    <line x1="420" y1="168" x2="420" y2="148"
          stroke="#e879f9" strokeWidth="2"/>
    <line x1="415" y1="148" x2="425" y2="148"
          stroke="#e879f9" strokeWidth="1.5"/>
    {/* Antenna signal arcs */}
    <path d="M 425,152 Q 432,148 425,144"
          fill="none" stroke="#e879f9" strokeWidth="1"
          strokeDasharray="2,1"/>
    <path d="M 428,155 Q 438,148 428,141"
          fill="none" stroke="#e879f9" strokeWidth="0.8"
          strokeDasharray="2,1"/>

    {/* === LANDING GEAR === */}
    {/* Nose gear strut */}
    <line x1="290" y1="232" x2="285" y2="298"
          stroke="#94a3b8" strokeWidth="1.5"/>
    <line x1="275" y1="298" x2="295" y2="298"
          stroke="#94a3b8" strokeWidth="2.5"/>
    {/* Wheel */}
    <ellipse cx="285" cy="300" rx="10" ry="5"
             fill="none" stroke="#94a3b8" strokeWidth="1.5"/>

    {/* Main gear strut */}
    <line x1="430" y1="234" x2="430" y2="298"
          stroke="#94a3b8" strokeWidth="1.5"/>
    <line x1="418" y1="298" x2="442" y2="298"
          stroke="#94a3b8" strokeWidth="2.5"/>
    <ellipse cx="430" cy="300" rx="12" ry="6"
             fill="none" stroke="#94a3b8" strokeWidth="1.5"/>

    {/* === BATTERY BAY (belly of fuselage) === */}
    <rect x="380" y="228" width="80" height="10"
          fill="#10b981" fillOpacity="0.2"
          stroke="#10b981" strokeWidth="1.5"/>
    {/* Battery bay hatch lines */}
    <line x1="400" y1="228" x2="400" y2="238"
          stroke="#10b981" strokeWidth="0.5"/>
    <line x1="420" y1="228" x2="420" y2="238"
          stroke="#10b981" strokeWidth="0.5"/>
    <line x1="440" y1="228" x2="440" y2="238"
          stroke="#10b981" strokeWidth="0.5"/>

    {/* === ALTITUDE ANNOTATION === */}
    {/* Altitude arrow on right side */}
    <line x1="680" y1="298" x2="680" y2="50"
          stroke="#64748b" strokeWidth="1"
          markerEnd="url(#arr2)"/>
    <text x="682" y="180" fill="#64748b" fontSize="8"
          fontFamily="monospace" transform="rotate(90,682,180)">
      MAX ALT: 3,000 ft AGL
    </text>

    {/* === CALLOUT LABELS === */}
    {/* [A] EO/IR */}
    <line x1="228" y1="212" x2="140" y2="190"
          stroke="#34d399" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="50" y="176" width="88" height="18"
          rx="3" fill="#0a1628" stroke="#34d399" strokeWidth="1"/>
    <text x="56" y="189" fill="#34d399"
          fontSize="9" fontFamily="monospace">
      [A] EO/IR TURRET
    </text>

    {/* [B] NV/IR secondary */}
    <line x1="280" y1="190" x2="140" y2="165"
          stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="50" y="151" width="88" height="18"
          rx="3" fill="#0a1628" stroke="#f59e0b" strokeWidth="1"/>
    <text x="56" y="164" fill="#f59e0b"
          fontSize="9" fontFamily="monospace">
      [B] NV SECONDARY
    </text>

    {/* [C] Avionics fairing */}
    <line x1="410" y1="148" x2="410" y2="120"
          stroke="#3b82f6" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="358" y="106" width="104" height="18"
          rx="3" fill="#0a1628" stroke="#3b82f6" strokeWidth="1"/>
    <text x="364" y="119" fill="#3b82f6"
          fontSize="9" fontFamily="monospace">
      [C] AVIONICS FAIRING
    </text>

    {/* [D] Antenna */}
    <line x1="430" y1="148" x2="490" y2="120"
          stroke="#e879f9" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="492" y="106" width="110" height="18"
          rx="3" fill="#0a1628" stroke="#e879f9" strokeWidth="1"/>
    <text x="498" y="119" fill="#e879f9"
          fontSize="9" fontFamily="monospace">
      [D] COMMS ANTENNA
    </text>

    {/* [E] Vertical stab */}
    <line x1="506" y1="220" x2="590" y2="200"
          stroke="#a78bfa" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="592" y="186" width="110" height="18"
          rx="3" fill="#0a1628" stroke="#a78bfa" strokeWidth="1"/>
    <text x="598" y="199" fill="#a78bfa"
          fontSize="9" fontFamily="monospace">
      [E] VERTICAL STAB
    </text>

    {/* [F] Pusher motor */}
    <line x1="508" y1="308" x2="590" y2="316"
          stroke="#f59e0b" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="592" y="302" width="114" height="18"
          rx="3" fill="#0a1628" stroke="#f59e0b" strokeWidth="1"/>
    <text x="598" y="315" fill="#f59e0b"
          fontSize="9" fontFamily="monospace">
      [F] BLDC PUSHER MOTOR
    </text>

    {/* [G] Battery belly */}
    <line x1="420" y1="238" x2="420" y2="264"
          stroke="#10b981" strokeWidth="1" markerEnd="url(#arr2)"/>
    <rect x="358" y="266" width="124" height="18"
          rx="3" fill="#0a1628" stroke="#10b981" strokeWidth="1"/>
    <text x="364" y="279" fill="#10b981"
          fontSize="9" fontFamily="monospace">
      [G] Li-S BATTERY BAY
    </text>

    {/* === FUSELAGE HEIGHT DIMENSION === */}
    <line x1="200" y1="170" x2="200" y2="236"
          stroke="#64748b" strokeWidth="1"
          markerStart="url(#arr2)" markerEnd="url(#arr2)"/>
    <text x="158" y="208" fill="#64748b"
          fontSize="8" fontFamily="monospace">
      0.38m
    </text>

    {/* === TITLE BLOCK === */}
    <rect x="590" y="326" width="200" height="46"
          fill="#0d1f38" stroke="#1e3a5f" strokeWidth="1"/>
    <line x1="590" y1="340" x2="790" y2="340"
          stroke="#1e3a5f" strokeWidth="0.5"/>
    <text x="690" y="336" fill="#60a5fa" fontSize="8"
          fontFamily="monospace" textAnchor="middle">
      MIL-UAV-S1 — SIDE VIEW
    </text>
    <text x="596" y="350" fill="#94a3b8"
          fontSize="7" fontFamily="monospace">
      DRG NO: MUAV-S1-001-SV
    </text>
    <text x="596" y="360" fill="#94a3b8"
          fontSize="7" fontFamily="monospace">
      SCALE: NTS | REV: 0.1
    </text>
    <text x="596" y="370" fill="#94a3b8"
          fontSize="7" fontFamily="monospace">
      CLASS: RESTRICTED
    </text>

  </svg>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 5 — FULL RESPONSE RENDERER (USE CASE 3)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build a dedicated renderer: <DroneDesignResponseBubble />

Render in this exact order top to bottom:

── BLOCK 1: AI HEADER ────────────────────────────────────
Same pattern as previous use cases + add badge:
"Design Mode" in bg-accent/10 text-accent border-accent/30

── BLOCK 2: SUMMARY + DESIGNATION CARD ──────────────────
<div className="bg-muted/40 border border-border rounded-lg
                p-3 mb-4 flex items-start gap-3">
  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center
                  justify-center flex-shrink-0">
    <Cpu className="w-5 h-5 text-primary" />
  </div>
  <div>
    <div className="flex items-center gap-2 mb-1">
      <p className="text-sm font-semibold text-foreground">
        MIL-UAV-S1 — Low-Fidelity Prototype
      </p>
      <span className="text-xs bg-destructive/10 text-destructive
                       border border-destructive/30 px-2 py-0.5 rounded-full">
        RESTRICTED
      </span>
    </div>
    <p className="text-xs text-muted-foreground leading-relaxed">
      {response.content.summary}
    </p>
  </div>
</div>

── BLOCK 3: TOP VIEW SVG DIAGRAM (as defined in Part 4) ──
Label above: "Figure 1 — Top View (Plan)"
text-xs font-mono text-muted-foreground mb-1

── BLOCK 4: SIDE VIEW SVG DIAGRAM (as defined in Part 4) ─
Label above: "Figure 2 — Side Elevation"
text-xs font-mono text-muted-foreground mb-1

── BLOCK 5: COMPONENT LEGEND ─────────────────────────────
A two-column grid of legend items matching diagram callouts:

<div className="grid grid-cols-2 gap-2 mb-4">
  {[
    { ref: "A", color: "text-success",       label: "EO/IR Gyro-Stabilised Gimbal Turret"   },
    { ref: "B", color: "text-warning",       label: "Night Vision Secondary Optics"          },
    { ref: "C", color: "text-primary",       label: "Avionics Bay / Flight Controller"        },
    { ref: "D", color: "text-pink-400",      label: "Communications Antenna Mast"            },
    { ref: "E", color: "text-violet-400",    label: "Vertical Stabiliser (Twin Boom)"        },
    { ref: "F", color: "text-warning",       label: "BLDC Pusher Motor × 2"                 },
    { ref: "G", color: "text-emerald-400",   label: "Li-S Battery Pack × 2 (Belly Bay)"     },
  ].map((item, i) => (
    <div key={i} className="flex items-center gap-2 text-xs">
      <span className={`font-mono font-bold ${item.color} w-5`}>
        [{item.ref}]
      </span>
      <span className="text-muted-foreground">{item.label}</span>
    </div>
  ))}
</div>

── BLOCK 6: TECH SPEC TABLE ──────────────────────────────
Two-column table, zebra-striped:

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
      {specs.map((s, i) => (
        <tr key={i}
          className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}>
          <td className="px-3 py-1.5 text-muted-foreground">{s.param}</td>
          <td className="px-3 py-1.5 text-foreground font-medium">{s.value}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

── BLOCK 7: SUBSYSTEM CARDS ──────────────────────────────
Collapsible accordion — each subsystem:

{subsystems.map((ss, i) => (
  <div key={i}
    className="border border-border rounded-lg mb-2 overflow-hidden">
    <button
      onClick={() => toggleSubsystem(i)}
      className="w-full flex items-center justify-between px-3 py-2.5
                 bg-muted/30 hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-primary">{ss.id}</span>
        <span className="text-xs font-semibold text-foreground">{ss.name}</span>
        <span className="text-xs text-muted-foreground">— {ss.location}</span>
      </div>
      <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground
        transition-transform ${expanded ? "rotate-180" : ""}`} />
    </button>
    {expanded && (
      <div className="px-3 py-2 border-t border-border">
        <ul className="space-y-1 mb-2">
          {ss.components.map((c, ci) => (
            <li key={ci}
              className="flex items-start gap-2 text-xs text-muted-foreground">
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
))}

── BLOCK 8: COMPLIANCE CHECKLIST ─────────────────────────
<div className="bg-muted/30 rounded-lg p-3 mb-4">
  <p className="text-xs font-semibold text-foreground mb-2">
    Military Standards Compliance
  </p>
  <div className="grid grid-cols-1 gap-1.5">
    {complianceChecklist.map((c, i) => {
      const isCompliant = c.status === "compliant";
      const isReview   = c.status === "in-review";
      return (
        <div key={i} className="flex items-center gap-2 text-xs">
          {isCompliant
            ? <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0"/>
            : isReview
            ? <AlertCircle className="w-3.5 h-3.5 text-warning flex-shrink-0"/>
            : <Clock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0"/>
          }
          <span className="text-foreground flex-1">{c.item}</span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium
            ${isCompliant ? "bg-success/10 text-success"
              : isReview  ? "bg-warning/10 text-warning"
              : "bg-muted text-muted-foreground"}`}>
            {c.status}
          </span>
        </div>
      );
    })}
  </div>
</div>

── BLOCK 9: DESIGN NOTES ─────────────────────────────────
<div className="border-l-2 border-accent pl-3 mb-4">
  <p className="text-xs font-semibold text-accent mb-2">
    Design Rationale Notes
  </p>
  {designNotes.map((note, i) => (
    <p key={i} className="text-xs text-muted-foreground
                          leading-relaxed mb-1.5">
      {i + 1}. {note}
    </p>
  ))}
</div>

── BLOCK 10: ACTION ROW ──────────────────────────────────
<div className="flex items-center gap-2 pt-3 border-t border-border flex-wrap">
  <Button variant="ghost" size="sm" className="h-7 text-xs gap-1
    text-muted-foreground">
    <ThumbsUp className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="sm" className="h-7 text-xs gap-1
    text-muted-foreground">
    <ThumbsDown className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="sm" className="h-7 text-xs gap-1
    text-muted-foreground">
    <Copy className="w-3.5 h-3.5" /> Copy
  </Button>
  <Button variant="outline" size="sm" className="h-7 text-xs gap-1 ml-1">
    <Download className="w-3.5 h-3.5" /> Export Design Brief
  </Button>
  <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
    <FileText className="w-3.5 h-3.5" /> Generate SRD
  </Button>
  <span className="text-xs text-muted-foreground ml-auto">
    MIL-UAV-S1 Rev 0.1 · {timestamp}
  </span>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 6 — TYPE GUARD & RENDERER ROUTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add type guard to route this response to the right renderer:

const isDroneDesignResponse = (content: any): boolean => {
  return content && typeof content === "object"
    && "designClass" in content;
};

In the messages map:
{message.role === "user" ? <UserBubble /> :
 isDroneDesignResponse(message.content) ? <DroneDesignResponseBubble /> :
 isPolicyResponse(message.content)      ? <PolicyResponseBubble /> :
                                          <GenericResponseBubble />}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 7 — NEW IMPORTS & STATE NEEDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

New lucide-react imports to add:
- Cpu, Clock (other icons already present)

New state for subsystem accordion:
const [expandedSubsystems, setExpandedSubsystems] = useState<number[]>([]);

const toggleSubsystem = (index: number) => {
  setExpandedSubsystems(prev =>
    prev.includes(index)
      ? prev.filter(i => i !== index)
      : [...prev, index]
  );
};

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DO NOT CHANGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use Case 1 or Use Case 2 logic/responses
- STATE A home screen
- New Chat reset logic
- CreatorShell.tsx
- Any admin role files
- CSS variables (no hardcoded hex except SVG fill
  colours inside <svg> tags which require hex literals)