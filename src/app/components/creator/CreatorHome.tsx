import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router";
import {
  Shield, MessageSquare, Search, FileText, GitCompare, Upload,
  Paperclip, Send, ThumbsUp, ThumbsDown, Copy, ChevronDown, ChevronUp,
  CheckCircle, X, BookOpen, AlertCircle, Trophy, Download, Cpu, Clock,
  Mic, Users, Activity, Calendar, ClipboardList
} from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../ui/select";
import { PolicyResponseBubble } from "./PolicyResponseBubble";
import { TechEvalResponseBubble } from "./TechEvalResponseBubble";
import { DroneDesignResponseBubble } from "./DroneDesignResponseBubble";
import { MoMResponseBubble } from "./MoMResponseBubble";

interface AttachedFile {
  name: string;
  type: string;
  size: string;
  role?: string;
  duration?: string;
}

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

interface GenericResponseContent {
  summary: string;
  sections?: string[];
  assumptions?: string[];
  complianceNotes?: string[];
}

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
  complianceRisks: Array<{ vendor: string; issue: string; severity: "warning" | "critical" }>;
}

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

interface Message {
  role: "user" | "assistant";
  content: string | PolicyResponseContent | GenericResponseContent | TechEvalResponseContent | DroneDesignResponseContent;
  attachedFiles?: AttachedFile[];
  citations?: number;
  confidence?: string;
  sourceDoc?: string;
  timestamp: string;
}

export default function CreatorHome() {
  const location = useLocation();
  const [hasMessages, setHasMessages] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedSource, setSelectedSource] = useState("all");
  const [expandedAssumptions, setExpandedAssumptions] = useState<number[]>([]);
  const [expandedSubsystems, setExpandedSubsystems] = useState<number[]>([]);
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const [showUploadPopover, setShowUploadPopover] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const useCaseTwoFiles: AttachedFile[] = [
    { name: "RFP_EMU_BAN_SignalBooster_2026-27.pdf", type: "PDF", size: "1.2 MB", role: "rfp" },
    { name: "TechProposal_V1_Netcom_Systems.pdf", type: "PDF", size: "890 KB", role: "vendor" },
    { name: "TechProposal_V2_Kiran_Telecom.pdf", type: "PDF", size: "760 KB", role: "vendor" },
    { name: "TechProposal_V3_ShieldNet_Infra.pdf", type: "PDF", size: "1.1 MB", role: "vendor" },
    { name: "TechProposal_V4_Bharat_Wireless.pdf", type: "PDF", size: "680 KB", role: "vendor" },
    { name: "TechProposal_V5_SecureLink_Tech.pdf", type: "PDF", size: "920 KB", role: "vendor" },
  ];

  const userName = "Prathith K G";
  const userInitials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    if (location.state?.reset) {
      setHasMessages(false);
      setMessages([]);
      setInputText("");
      setIsTyping(false);
      setSelectedSource("all");
      setExpandedAssumptions([]);
      setExpandedSubsystems([]);
      setAttachedFiles([]);
      setShowUploadPopover(false);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showUploadPopover) {
        setShowUploadPopover(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showUploadPopover]);

  const quickActions = [
    {
      icon: Search,
      label: "Search within a document",
      iconClass: "text-primary"
    },
    {
      icon: Cpu,
      label: "Design & prototype with AI",
      iconClass: "text-accent"
    },
    {
      icon: GitCompare,
      label: "Compare 2 documents",
      iconClass: "text-warning"
    },
    {
      icon: Mic,
      label: "Transcribe audio to MoM",
      iconClass: "text-success"
    }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (inputText.trim()) handleSend();
    }
  };

  const handleFileSelect = () => {
    setAttachedFiles([{
      name: "DRDO_ToT_Policy2025.pdf",
      type: "PDF",
      size: "2.4 MB"
    }]);
    setShowUploadPopover(false);
  };

  const handleKnowledgeBaseSelect = (file: AttachedFile) => {
    setAttachedFiles([file]);
    setShowUploadPopover(false);
  };

  const removeFile = (index: number) => {
    setAttachedFiles(files => files.filter((_, i) => i !== index));
  };

  const getResponseForMessage = (message: string, files: AttachedFile[]) => {
    const lower = message.toLowerCase();

    // USE CASE 4: Audio transcription to Minutes of Meeting
    if (
      lower.includes("transcribe") ||
      lower.includes("minutes of meeting") ||
      lower.includes("mom") ||
      lower.includes("meeting") ||
      files.some(f => f.type === "AUDIO")
    ) {
      return {
        role: "assistant" as const,
        content: {
          transcriptionStats: {
            duration: "42 minutes 18 seconds",
            speakers: 6,
            wordCount: 5840,
            accuracy: "97.3%",
            language: "English (Indian)",
          },
          mom: {
            header: {
              title: "MINUTES OF MEETING",
              subject: "Infrastructure Inspection Review — DRDO Township, CV Raman Nagar, Bangalore",
              meetingNo: "EMU/BAN/INFRA-INSP/MOM/2026-04",
              date: "23 April 2026",
              time: "1000 hrs to 1242 hrs",
              venue: "Conference Room No. 3, Administrative Block, DRDO Township, CV Raman Nagar, Bangalore — 560 093",
              chairperson: "Dr. Rakesh Kumar Sahu, Scientist 'F' & Estate Manager",
              preparedBy: "Sh. Arjun Verma, Junior Engineer (Civil)",
              distributionList: [
                "All Attendees",
                "Director, EMU (R&D) Bangalore",
                "CCE (R&D) Estates South, Hyderabad",
                "File — EMU/BAN/INFRA/2026-27",
              ],
            },
            attendees: [
              { sNo: 1, name: "Dr. Rakesh Kumar Sahu", designation: "Scientist 'F' & Estate Manager", organisation: "EMU (R&D), DRDO, Bangalore", role: "Chairperson", contact: "emubangalore@yahoo.co.in" },
              { sNo: 2, name: "Sh. Pradeep Nair", designation: "Assistant Estate Manager (Civil)", organisation: "EMU (R&D), DRDO, Bangalore", role: "Member", contact: "pradeep.nair@drdo.in" },
              { sNo: 3, name: "Smt. Kavitha Ramesh", designation: "Section Officer (Administration)", organisation: "EMU (R&D), DRDO, Bangalore", role: "Member", contact: "kavitha.r@drdo.in" },
              { sNo: 4, name: "Sh. Dinesh Sharma", designation: "Junior Engineer (Electrical)", organisation: "EMU (R&D), DRDO, Bangalore", role: "Member", contact: "dinesh.sharma@drdo.in" },
              { sNo: 5, name: "Sh. Arjun Verma", designation: "Junior Engineer (Civil)", organisation: "EMU (R&D), DRDO, Bangalore", role: "Member / MoM Recorder", contact: "arjun.verma@drdo.in" },
              { sNo: 6, name: "Sh. Ramesh Babu T.", designation: "Work Inspector / Supervisor", organisation: "EMU (R&D), DRDO, Bangalore", role: "Technical Support", contact: "ramesh.babu@drdo.in" },
            ],
            agenda: [
              "Review of Annual Infrastructure Inspection Report FY 2025-26",
              "Civil Works — Findings and Priority Repair List",
              "Electrical Works — Findings and Procurement Requirements",
              "Plumbing & Sanitation — Deficiencies Identified",
              "Roads, Drains & External Civil Works",
              "New Procurement Requirements — Equipment and Materials",
              "Any Other Matter With Permission of the Chair (AOMWPC)",
            ],
            discussions: [
              {
                agendaNo: 1,
                title: "Review of Annual Infrastructure Inspection Report FY 2025-26",
                discussion: `The Chairperson, Dr. Rakesh Kumar Sahu, opened the meeting at 1000 hrs and welcomed all members. He stated that the purpose of this meeting is to formally review the Annual Infrastructure Inspection Report for FY 2025-26 covering 42 residential units (Type II to Type IV), 3 administrative blocks, 1 community hall, 4 guard rooms, internal roads, storm water drains, and all MEP (Mechanical, Electrical, Plumbing) systems within DRDO Township, Phase-I, CV Raman Nagar, Bangalore.\n\nSh. Pradeep Nair presented the inspection summary noting that physical inspections were conducted between 10-22 April 2026 by a joint team comprising JE (Civil), JE (Electrical), and the Work Supervisor. A total of 87 deficiencies were identified across 6 categories — 14 critical, 38 moderate, and 35 minor. The Chairperson directed that all critical items must be actioned within 30 days and moderate items within 60 days.`,
                decisions: [
                  "Inspection report for FY 2025-26 formally accepted and taken on record.",
                  "All critical deficiencies to be addressed within 30 days.",
                  "Moderate deficiencies to be resolved within 60 days.",
                  "Minor deficiencies to be clubbed and addressed through annual maintenance contract.",
                ],
              },
              {
                agendaNo: 2,
                title: "Civil Works — Findings and Priority Repair List",
                discussion: `Sh. Arjun Verma (JE Civil) presented the civil inspection findings. He reported major observations including roof waterproofing failures in Block A causing seepage, corroded staircase handrails in Block B, and false ceiling collapses in Administrative Block 1. The Community Hall stage flooring requires replacement.`,
                decisions: [
                  "Block A roof waterproofing repair to be tendered immediately — highest priority.",
                  "Staircase handrails in Block B to be replaced on emergency basis within 15 days given safety risk.",
                  "Administrative Block false ceiling replacement to be taken up in Q1 FY 2026-27.",
                ],
              },
            ],
            inspectionFindings: [
              { sNo: 1, category: "Civil — Roofing", location: "Block A, Type IV (4 units)", finding: "Roof waterproofing failed — seepage reported in 4 units during monsoon", severity: "Critical", estimatedCost: "₹1,80,000", actionBy: "JE (Civil)", deadline: "30 days" },
              { sNo: 2, category: "Civil — Safety", location: "Block B Staircases (2 nos.)", finding: "MS staircase handrails corroded — structurally unsafe", severity: "Critical", estimatedCost: "₹45,000", actionBy: "JE (Civil)", deadline: "15 days" },
              { sNo: 3, category: "Electrical — Safety", location: "Sub-Station 1 LT Panel", finding: "Earth leakage protection absent on 6 feeders; cable IR values below limit", severity: "Critical", estimatedCost: "₹95,000", actionBy: "JE (Electrical)", deadline: "7 days" },
              { sNo: 4, category: "Electrical — Power", location: "DG Set #2 (62.5 KVA)", finding: "Governor failed — DG non-operational for 3 months", severity: "Critical", estimatedCost: "₹1,20,000", actionBy: "JE (Electrical)", deadline: "15 days" },
              { sNo: 5, category: "Plumbing — Env. Compliance", location: "Sewage Treatment Plant", finding: "STP blower motor failed — bypassing without aeration for 6 weeks", severity: "Critical", estimatedCost: "₹55,000", actionBy: "AEM (Civil)", deadline: "72 hours" },
            ],
            actionItems: [
              { sNo: 1, action: "Float emergency tender for Block A roof waterproofing repair", responsibility: "Sh. Pradeep Nair, AEM (Civil)", targetDate: "30 Apr 2026", priority: "Critical", remarks: "Estimate ready. NIT to be issued immediately." },
              { sNo: 2, action: "Replace staircase handrails Block B — emergency work order", responsibility: "Sh. Arjun Verma, JE (Civil)", targetDate: "08 May 2026", priority: "Critical", remarks: "Safety risk. In-house + CPWD assistance to be explored." },
              { sNo: 3, action: "Float emergency procurement for LT Panel ELCB/RCCB units", responsibility: "Sh. Dinesh Sharma, JE (Electrical)", targetDate: "26 Apr 2026", priority: "Critical", remarks: "GeM portal — direct purchase within delegated powers." },
              { sNo: 4, action: "Contact OEM for DG Set #2 governor repair", responsibility: "Sh. Dinesh Sharma, JE (Electrical)", targetDate: "25 Apr 2026", priority: "Critical", remarks: "Warranty status to be checked first." },
              { sNo: 5, action: "STP blower motor emergency repair/replacement", responsibility: "Sh. Pradeep Nair, AEM (Civil)", targetDate: "26 Apr 2026", priority: "Critical", remarks: "72-hour deadline. Environment compliance risk." },
              { sNo: 6, action: "OHT cleaning — Block A and Block C", responsibility: "Sh. Arjun Verma, JE (Civil)", targetDate: "30 Apr 2026", priority: "Moderate", remarks: "Engage licensed water tank cleaning agency." },
              { sNo: 7, action: "Desilt storm water drains — 6 blocked locations", responsibility: "Sh. Ramesh Babu T., Work Supervisor", targetDate: "31 May 2026", priority: "High", remarks: "Must complete before monsoon onset." },
              { sNo: 8, action: "Hydro-test and refill 14 fire extinguishers", responsibility: "Sh. Ramesh Babu T., Work Supervisor", targetDate: "30 Apr 2026", priority: "Critical", remarks: "Fire safety compliance — 7 day deadline." },
              { sNo: 9, action: "Prepare consolidated procurement plan FY 2026-27", responsibility: "Sh. Pradeep Nair, AEM (Civil)", targetDate: "08 May 2026", priority: "High", remarks: "Include civil, electrical, plumbing, CCTV, signal booster." },
              { sNo: 10, action: "Compile administrative procurement list", responsibility: "Smt. Kavitha Ramesh, Section Officer", targetDate: "03 May 2026", priority: "Normal", remarks: "Furniture, office equipment, stationery." },
              { sNo: 11, action: "Replace 6 leaning street light poles", responsibility: "Sh. Dinesh Sharma, JE (Electrical)", targetDate: "14 May 2026", priority: "Critical", remarks: "Public safety risk. Barricade poles immediately." },
              { sNo: 12, action: "Rectify earthing failures in 9 residential units", responsibility: "Sh. Dinesh Sharma, JE (Electrical)", targetDate: "30 Apr 2026", priority: "Critical", remarks: "Electrical safety — residents to be informed." },
              { sNo: 13, action: "Replace broken/missing drain covers (11 nos.)", responsibility: "Sh. Ramesh Babu T., Work Supervisor", targetDate: "08 May 2026", priority: "Moderate", remarks: "RCC precast covers — procure from local supplier." },
              { sNo: 14, action: "Engage structural consultant for boundary wall assessment", responsibility: "Sh. Pradeep Nair, AEM (Civil)", targetDate: "14 May 2026", priority: "Critical", remarks: "Empanel from approved DRDO consultant list." },
            ],
            nextMeeting: {
              scheduledDate: "28 May 2026",
              time: "1000 hrs",
              venue: "Conference Room No. 3, Administrative Block, DRDO Township",
              agenda: "Review progress on action items from this meeting",
            },
            summaryStats: {
              totalDeficiencies: 87,
              critical: 14,
              moderate: 38,
              minor: 35,
              totalEstimatedCost: "₹11.84L",
              actionItemsRaised: 14,
              criticalActions: 8,
            },
          },
        },
        confidence: "High",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }

    // USE CASE 3: Drone design prototype
    if (
      lower.includes("drone") ||
      lower.includes("prototype") ||
      lower.includes("design") ||
      lower.includes("uav") ||
      lower.includes("surveillance")
    ) {
      return {
        role: "assistant" as const,
        content: {
          summary: "Low-fidelity prototype design generated for a fixed-wing military-grade surveillance UAV — designated MIL-UAV-S1. The airframe adopts a twin-boom pusher configuration optimised for long-endurance ISR (Intelligence, Surveillance, Reconnaissance) operations at altitudes up to 3,000 ft AGL. All subsystems are specified to MIL-STD-810H environmental standards. Design is schematic/indicative — detailed engineering drawings to follow in subsequent workflow phases.",
          designClass: "Fixed-Wing Twin-Boom Pusher UAV",
          designation: "MIL-UAV-S1 (Prototype Rev 0.1)",
          classification: "RESTRICTED",
          specs: [
            { param: "Designation", value: "MIL-UAV-S1" },
            { param: "Configuration", value: "Fixed-Wing, Twin-Boom, Pusher Prop" },
            { param: "Max Operating Altitude", value: "3,000 ft AGL (914 m)" },
            { param: "Service Ceiling", value: "5,000 ft AGL (1,524 m)" },
            { param: "Battery Endurance", value: "18 hours (dual Li-S battery pack)" },
            { param: "Powerplant", value: "2× Brushless BLDC Motor, 500W each" },
            { param: "Wingspan", value: "3.2 m" },
            { param: "Fuselage Length", value: "1.8 m" },
            { param: "MTOW", value: "12.5 kg" },
            { param: "Payload Capacity", value: "2.8 kg" },
            { param: "Cruise Speed", value: "65 km/h" },
            { param: "Max Speed", value: "110 km/h" },
            { param: "Stall Speed", value: "42 km/h" },
            { param: "Wind Tolerance", value: "Up to 35 km/h crosswind" },
            { param: "Operating Temp Range", value: "-20°C to +55°C" },
            { param: "IP Rating", value: "IP54 (splash/dust resistant)" },
            { param: "Datalink Range", value: "50 km LOS encrypted C2 link" },
            { param: "Nav System", value: "Dual GPS/GLONASS + INS backup" },
            { param: "Environmental Std", value: "MIL-STD-810H" },
            { param: "EMI/EMC Standard", value: "MIL-STD-461G" },
            { param: "Autopilot", value: "Redundant tri-axis flight controller" },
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
            { item: "MIL-STD-810H — Environmental Engineering", status: "compliant" },
            { item: "MIL-STD-461G — EMI/EMC Requirements", status: "compliant" },
            { item: "MIL-STD-704F — Aircraft Electric Power", status: "compliant" },
            { item: "MIL-STD-1553B — Avionics Data Bus", status: "compliant" },
            { item: "DO-160G — Environmental Conditions (Avionics)", status: "compliant" },
            { item: "DO-178C — Software Considerations (Level B)", status: "in-review" },
            { item: "STANAG 4586 — UAV Interoperability", status: "compliant" },
            { item: "DGCA RPAS Rules 2021 (Form UAS-III)", status: "in-review" },
            { item: "MIL-SPEC MIL-I-49428 — Night Vision", status: "compliant" },
            { item: "DRDO Quality Assurance Directive QAD-9", status: "pending" },
          ],
          designNotes: [
            "Twin-boom pusher configuration preferred over tractor for unobstructed nose-mounted sensor FOV.",
            "Li-S battery chemistry selected over Li-Po for superior energy density (500 Wh/kg vs 250 Wh/kg) enabling 18h endurance within MTOW constraints.",
            "Solar assist panel provides approximately 80W supplemental power — extends endurance by ~1.5h in clear-sky conditions.",
            "Modular payload bay allows substitution of EO/IR payload with SIGINT, COMINT, or SAR modules without airframe modification.",
            "Low-observable finish reduces visual detection range by approximately 40% versus white airframe.",
          ]
        } as DroneDesignResponseContent,
        confidence: "High",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }

    // USE CASE 2: Multi-vendor technical evaluation
    if (
      files.length >= 3 ||
      lower.includes("evaluate") ||
      lower.includes("scorecard") ||
      lower.includes("technical proposal") ||
      lower.includes("vendor") ||
      lower.includes("comparative")
    ) {
      return {
        role: "assistant" as const,
        content: {
          summary: "Technical evaluation has been completed for Enquiry No. EMU/BAN/SIGNAL BOOSTER/2026-27 — Provision of Signal Booster, DRDO Transit Facility-1, CV Raman Nagar, Bangalore (Est. Cost: ₹5,34,000). Five vendor proposals were evaluated across 6 weighted criteria totalling 100 marks. ShieldNet Infrastructure Ltd., Pune achieved the highest technical score of 96/100 and is recommended for award. Full comparative scorecard follows below.",
          evaluationMode: "TCEC Evaluation Mode",
          docsAnalysed: 6,
          winner: {
            name: "ShieldNet Infrastructure Ltd., Pune",
            score: 96,
            justification: "ShieldNet Infrastructure Ltd. achieved the highest technical evaluation score of 96/100. They are DCW&E enlisted under both Composite and BIM categories, submitted 5 completed similar works with all supporting documentation, proposed exact BOQ-specified models (SSG-706, SSG-400, SSGAN8025, SSGAN8026), and provided a detailed site survey with floor-plan signal coverage map. Their financial bid of ₹5,21,800 is within acceptable range of the estimate of ₹5,34,000. Although Kiran Telecom is L1 at ₹4,88,200, their overall technical score of 79/100 — combined with incomplete BOQ compliance and no site survey — does not justify award on financial grounds alone. Award to ShieldNet is recommended subject to TCEC approval and negotiation on financial bid.",
            highlights: [
              "DCW&E Composite + BIM",
              "5 similar works verified",
              "Exact model compliance",
              "Full documentation submitted"
            ]
          },
          complianceRisks: [
            {
              vendor: "V2 Kiran Telecom",
              issue: "Conditional clause noted in proposal — liable for rejection per Para 6 of Tender Enquiry. TCEC to decide.",
              severity: "critical" as const
            },
            {
              vendor: "V4 Bharat Wireless",
              issue: "GST quoted as 'extra' — violates Para 7 of Tender Enquiry. May be liable for rejection. TCEC to review.",
              severity: "warning" as const
            },
            {
              vendor: "V2 Kiran Telecom",
              issue: "Hard copies received after due date — non-bonafide tender, Price Bid not to be opened per NIT Para 15(b)(iii).",
              severity: "warning" as const
            }
          ]
        } as TechEvalResponseContent,
        citations: 6,
        confidence: "High",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }

    // USE CASE 1: Software source code clause query
    if (
      lower.includes("source code") ||
      lower.includes("software") ||
      lower.includes("section 16") ||
      (files[0]?.name.includes("DRDO") && lower.includes("transfer"))
    ) {
      return {
        role: "assistant" as const,
        content: {
          summary: "The DRDO Policy for Transfer of Technology 2025 addresses the sharing of Software Source Code under **Section 16**. Here is the complete policy as stated in the document:",
          policySection: {
            sectionNumber: "Section 16",
            sectionTitle: "Transfer of Technology (ToT) involving sharing of Software Source Code",
            documentRef: "DRDO Policy for Transfer of Technology 2025",
            pageRef: "Page 14–15"
          },
          policyContent: [
            {
              heading: "Default Position — No Source Code Transfer",
              text: "The software, in both Category 'A' & Category 'B', will be given to ToT recipient industry WITHOUT transferring source code and in approved format in executable files, binary etc. ToT holder can do customization of software as per user requirement such that there would be no need to access or modify source code."
            },
            {
              heading: "Modifications & Enhancements",
              text: "Based on user requirement, any necessary modification or enhancement in software feature/interface etc. as requested by ToT holder may be carried out on chargeable basis by the Lab after due approval of competent authority as per policy in vogue to support industry. Such modification essentially requires access to the software code. However, IPR remains with DRDO."
            },
            {
              heading: "Exception — When Source Code Transfer is Required",
              text: "In case source code needs to be transferred to industry, a statement of case with justification can be attached with TNF for approval or forwarded at a later date when such requirement arises after ToT is completed. Such cases shall be duly recommended by Lab Director, concurred by concerned DG (Technology Cluster) before seeking approval of Secretary DD R&D and Chairman DRDO."
            },
            {
              heading: "ToT Fees for Source Code Transfer",
              text: "ToT fees in such cases to be charged equal to the expenditure incurred during the development of software with a suitable multiplier factor. The expenditure shall be worked out including man-hours, other resources which were not considered while estimating ToT Fee (without source code) and valuation of technology by 3rd party."
            },
            {
              heading: "Liability Disclaimer",
              text: "DRDO will not be held liable for any liability/responsibility whatsoever in nature, once source code is transferred to industry."
            }
          ],
          keyRules: [
            "Software transferred as executable/binary — NO source code by default",
            "Modifications done by DRDO Lab on chargeable basis — IPR stays with DRDO",
            "Source code transfer requires: Lab Director → DG (Tech Cluster) → Secretary DD R&D approval chain",
            "ToT fee = full software development expenditure + multiplier + 3rd party valuation",
            "DRDO bears zero liability post source code transfer"
          ],
          complianceNotes: [
            "Source: Section 16, DRDO ToT Policy 2025",
            "Applies to both Category A and Category B",
            "Audit log active"
          ]
        } as PolicyResponseContent,
        citations: 1,
        confidence: "High",
        sourceDoc: "DRDO_ToT_Policy2025.pdf",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }

    // DEFAULT: generic mock response
    return {
      role: "assistant" as const,
      content: {
        summary: "I've analysed the relevant internal documents and found the following information based on your query. The response is grounded entirely in indexed internal sources.",
        sections: [
          "1. Relevant clause identified in source document",
          "2. Supporting context from policy circular",
          "3. Cross-reference with procurement standards",
          "4. Applicable constraints and conditions",
          "5. Summary of obligations and timelines"
        ],
        assumptions: [
          "Based on latest indexed version of source documents",
          "Classification level: INTERNAL",
          "Response scope limited to selected corpus"
        ],
        complianceNotes: [
          "All sources internal",
          "Audit log active",
          "Classification respected"
        ]
      } as GenericResponseContent,
      citations: 8,
      confidence: "High",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  const handleChipClick = (action: typeof quickActions[0]) => {
    // USE CASE 1: Search within a document
    if (action.label === "Search within a document") {
      setAttachedFiles([{
        name: "DRDO_ToT_Policy2025.pdf",
        type: "PDF",
        size: "2.4 MB"
      }]);
      setInputText("What is the policy on Transfer of Technology involving sharing of Software Source Code?");
      setTimeout(() => handleSend(), 0);
      return;
    }

    // USE CASE 3: Design & prototype with AI
    if (action.label === "Design & prototype with AI") {
      setInputText("Design a low fidelity prototype of a military-grade surveillance drone capable of flying up to 3000 ft, 18 hours battery endurance, gyroscopic stabilised camera, night vision, IR sensor, and full military spec compliance.");
      setTimeout(() => handleSend(), 0);
      return;
    }

    // USE CASE 2: Compare 2 documents -> triggers multi-vendor evaluation
    if (action.label === "Compare 2 documents") {
      setAttachedFiles(useCaseTwoFiles);
      setInputText("Evaluate all 5 vendor technical proposals submitted for this RFP and generate a comparative technical evaluation scorecard with scores for each vendor.");
      setTimeout(() => handleSend(), 0);
      return;
    }

    // USE CASE 4: Transcribe audio to MoM
    if (action.label === "Transcribe audio to MoM") {
      setAttachedFiles([{
        name: "DRDO_Infra_Inspection_Meeting_23Apr2026.mp3",
        type: "AUDIO",
        size: "18.4 MB",
        role: "audio",
        duration: "42:18"
      }]);
      setInputText("Transcribe this meeting recording and generate formal Minutes of Meeting.");
      setTimeout(() => handleSend(), 0);
      return;
    }

    const prompts: Record<string, string> = {
      "Upload & query a file":
        "I have uploaded a document. Please extract all requirements from it."
    };
    const prompt = prompts[action.label] || action.label;
    setInputText(prompt);
    handleSend();
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: inputText,
      attachedFiles: attachedFiles.length > 0 ? attachedFiles : undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    const queryText = inputText;
    setInputText("");
    const filesToCheck = [...attachedFiles];
    setAttachedFiles([]);
    setHasMessages(true);
    setIsTyping(true);

    // Determine delay based on use case
    const lower = queryText.toLowerCase();
    let delay = 1500; // default
    if (lower.includes("transcribe") || lower.includes("minutes of meeting") || lower.includes("mom") || filesToCheck.some(f => f.type === "AUDIO")) {
      delay = 3500; // Use Case 4 - Audio MoM
    } else if (filesToCheck.length >= 3 || lower.includes("evaluate") || lower.includes("scorecard")) {
      delay = 2500; // Use Case 2
    } else if (lower.includes("drone") || lower.includes("prototype") || lower.includes("design")) {
      delay = 3000; // Use Case 3
    }

    setTimeout(() => {
      const mockResponse = getResponseForMessage(queryText, filesToCheck);
      setMessages(prev => [...prev, mockResponse]);
      setIsTyping(false);
    }, delay);
  };

  const toggleAssumptions = (index: number) => {
    setExpandedAssumptions(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const toggleSubsystem = (index: number) => {
    setExpandedSubsystems(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const isPolicyResponse = (content: any): content is PolicyResponseContent => {
    return content && typeof content === "object" && "policySection" in content;
  };

  const isTechEvalResponse = (content: any): content is TechEvalResponseContent => {
    return content && typeof content === "object" && "evaluationMode" in content;
  };

  const isDroneDesignResponse = (content: any): content is DroneDesignResponseContent => {
    return content && typeof content === "object" && "designClass" in content;
  };

  const isMoMResponse = (content: any): boolean => {
    return content && typeof content === "object" && "mom" in content;
  };

  const renderInputBar = () => (
    <div className="space-y-2">
      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden relative">
        {showUploadPopover && (
          <div
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute bottom-full left-0 mb-2 bg-card border border-border rounded-xl shadow-lg p-3 w-72 z-50"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">
                Attach a document
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setShowUploadPopover(false)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>

            <div
              onClick={handleFileSelect}
              className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 hover:bg-muted/50 transition-colors"
            >
              <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs font-medium text-foreground">
                Click to upload
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                PDF, DOCX, TXT supported
              </p>
            </div>

            <p className="text-xs text-muted-foreground text-center mt-2">
              or select from knowledge base below
            </p>

            <div className="mt-2 space-y-1">
              {[
                { name: "DRDO_ToT_Policy2025.pdf", type: "PDF", size: "2.4 MB" },
                { name: "Defence Procurement Circular 17-B", type: "PDF", size: "1.1 MB" },
                { name: "SLA Agreement — Naval Comms", type: "PDF", size: "890 KB" },
              ].map((file, i) => (
                <div
                  key={i}
                  onClick={() => handleKnowledgeBaseSelect(file)}
                  className="flex items-center gap-2 px-2 py-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                >
                  <div className="w-7 h-7 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {file.type} · {file.size}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {attachedFiles.length > 0 && (
          <>
            <div className="flex items-center gap-2 px-4 pt-3 pb-1 flex-wrap">
              {attachedFiles.map((file, i) => (
                file.type === "AUDIO" ? (
                  <div key={i} className="inline-flex items-center gap-2 bg-success/10 border border-success/20 rounded-lg px-3 py-1.5">
                    <div className="relative">
                      <Mic className="w-3.5 h-3.5 text-success flex-shrink-0" />
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-success animate-pulse" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-medium text-success leading-tight truncate max-w-[220px]">
                        {file.name}
                      </span>
                      <span className="text-xs text-success/70 leading-tight">
                        {file.type} · {file.size} · {file.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 mx-1">
                      {[3, 5, 8, 6, 9, 5, 7, 4, 8, 6, 3, 7, 5].map((h, wi) => (
                        <div key={wi} style={{ height: `${h}px` }} className="w-0.5 bg-success/60 rounded-full" />
                      ))}
                    </div>
                    <button onClick={() => removeFile(i)} className="text-success/60 hover:text-success ml-1">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div
                    key={i}
                    className="inline-flex items-center gap-1.5 bg-primary/10 border border-primary/20 rounded-lg px-2.5 py-1 text-xs"
                  >
                    <FileText className="w-3 h-3 text-primary flex-shrink-0" />
                    <span className="text-primary font-medium truncate max-w-[140px]">
                      {file.name}
                    </span>
                    <button
                      onClick={() => removeFile(i)}
                      className="text-primary/50 hover:text-primary ml-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )
              ))}
            </div>
            {attachedFiles.length > 1 && (
              <p className="text-xs text-muted-foreground px-4 pb-2">
                {attachedFiles.length} files attached ·
                {attachedFiles.filter(f => f.role === "vendor").length} vendor proposals ·
                1 RFP
              </p>
            )}
          </>
        )}

        <Textarea
          placeholder="Ask a question, upload a document, or describe what you need…"
          className="border-none bg-transparent resize-none min-h-[80px] px-4 pt-4 pb-2 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Separator />
        <div className="flex items-center justify-between px-3 py-2 gap-2">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground h-8 w-8"
              onClick={() => setShowUploadPopover(!showUploadPopover)}
            >
              <Paperclip className="w-4 h-4" />
            </Button>
            <Select value={selectedSource} onValueChange={setSelectedSource}>
              <SelectTrigger className="h-8 text-xs border-none bg-transparent w-[140px] focus:ring-0 text-muted-foreground">
                <SelectValue placeholder="All Sources" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sources</SelectItem>
                <SelectItem value="policy">Policy Documents</SelectItem>
                <SelectItem value="manuals">Technical Manuals</SelectItem>
                <SelectItem value="rfp">RFPs & Contracts</SelectItem>
                <SelectItem value="training">Training Materials</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{inputText.length} / 2000</span>
            <Button
              size="sm"
              className="h-8 w-8 p-0 rounded-lg bg-primary text-primary-foreground"
              disabled={inputText.trim().length === 0}
              onClick={handleSend}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
      <p className="text-xs text-muted-foreground text-center">
        Shift+Enter for new line · Responses grounded in internal sources only
      </p>
    </div>
  );

  // STATE A — NO MESSAGES
  if (!hasMessages) {
    return (
      <div className="flex flex-col items-center justify-center min-h-full p-8 pt-16">
        <div className="w-full max-w-2xl mx-auto space-y-8">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary/20 flex items-center justify-center">
              <span className="text-xl font-semibold text-primary select-none">
                {userInitials}
              </span>
            </div>

            <div className="text-center">
              <h1 className="text-2xl font-semibold text-foreground">
                {getGreeting()}, Prathith K G
              </h1>
              <p className="text-muted-foreground text-sm mt-1 max-w-md">
                Ask anything from the internal knowledge base, or start a new project.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2 w-full max-w-2xl mx-auto">
            {quickActions.map((action, index) => (
              <div
                key={index}
                onClick={() => handleChipClick(action)}
                className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:bg-muted hover:border-primary/20 hover:shadow-sm cursor-pointer transition-all duration-150"
              >
                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                  <action.icon className={`w-4 h-4 ${action.iconClass}`} />
                </div>
                <span className="text-sm font-medium text-foreground leading-tight">
                  {action.label}
                </span>
              </div>
            ))}
          </div>

          <div className="relative">
            {renderInputBar()}
          </div>
        </div>
      </div>
    );
  }

  // STATE B — HAS MESSAGES
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 py-6">
          {messages.map((message, idx) => (
            <div key={idx} className="mb-6">
              {message.role === "user" ? (
                <div className="flex justify-end">
                  <div className="max-w-[75%]">
                    {message.attachedFiles && message.attachedFiles.length > 0 && (
                      message.attachedFiles.some(f => f.type === "AUDIO") ? (
                        <div className="flex justify-end mb-2">
                          <div className="inline-flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2 border border-white/20">
                            <div className="w-8 h-8 rounded-lg bg-success/30 flex items-center justify-center flex-shrink-0">
                              <Mic className="w-4 h-4 text-white" />
                            </div>
                            <div>
                              <p className="text-xs font-medium text-white leading-tight">
                                {message.attachedFiles.find(f => f.type === "AUDIO")?.name}
                              </p>
                              <p className="text-xs text-white/70">
                                Audio · {message.attachedFiles.find(f => f.type === "AUDIO")?.size} · {message.attachedFiles.find(f => f.type === "AUDIO")?.duration} mins
                              </p>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {[2, 5, 9, 7, 11, 8, 5, 9, 6, 3, 8, 5, 7, 4].map((h, i) => (
                                <div key={i} style={{ height: `${h}px` }} className="w-0.5 bg-white/50 rounded-full" />
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-1.5 mb-2 justify-end">
                          {message.attachedFiles.map((file, i) => (
                            <div
                              key={i}
                              className="inline-flex items-center gap-1 bg-white/20 rounded-md px-2 py-1"
                            >
                              <FileText className="w-3 h-3" />
                              <span className="text-xs truncate max-w-[110px]">
                                {file.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      )
                    )}
                    <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed">
                      {message.content as string}
                    </div>
                    <p className="text-xs text-muted-foreground text-right mt-1">
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              ) : isMoMResponse(message.content) ? (
                // MOM RESPONSE (USE CASE 4)
                <MoMResponseBubble
                  content={message.content}
                  confidence={message.confidence}
                  timestamp={message.timestamp}
                />
              ) : isDroneDesignResponse(message.content) ? (
                // DRONE DESIGN RESPONSE (USE CASE 3)
                <DroneDesignResponseBubble
                  content={message.content}
                  confidence={message.confidence}
                  timestamp={message.timestamp}
                />
              ) : isTechEvalResponse(message.content) ? (
                // TECH EVAL RESPONSE (USE CASE 2)
                <TechEvalResponseBubble
                  content={message.content}
                  confidence={message.confidence}
                  timestamp={message.timestamp}
                />
              ) : isPolicyResponse(message.content) ? (
                // POLICY RESPONSE (USE CASE 1)
                <PolicyResponseBubble
                  content={message.content}
                  confidence={message.confidence}
                  sourceDoc={message.sourceDoc}
                  citations={message.citations}
                  timestamp={message.timestamp}
                />
              ) : (
                // GENERIC RESPONSE
                <div className="max-w-[85%]">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                    <span className="text-xs bg-success/10 text-success border border-success/30 px-2 py-0.5 rounded-full">
                      {message.confidence || "High"} Confidence
                    </span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed mb-4">
                    {typeof message.content === "object" && "summary" in message.content ? message.content.summary : "Response content"}
                  </p>
                  <p className="text-xs text-muted-foreground text-right mt-2">
                    {message.timestamp}
                  </p>
                </div>
              )}
            </div>
          ))}

          {/* Enhanced typing indicators */}
          {isTyping && (
            <div className="mb-6">
              {(() => {
                const lastUserMsg = messages.filter(m => m.role === "user").pop();
                const lastQuery = lastUserMsg?.content as string || "";
                const lastFiles = lastUserMsg?.attachedFiles || [];
                const lower = lastQuery.toLowerCase();

                // USE CASE 4: Audio transcription
                if (lower.includes("transcribe") || lower.includes("mom") || lastFiles?.some(f => f.type === "AUDIO")) {
                  return (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                        <span className="text-xs text-muted-foreground">· Processing audio…</span>
                      </div>
                      <div className="bg-muted/40 border border-border rounded-xl p-4 max-w-lg">
                        {/* Animated waveform at top */}
                        <div className="flex items-center gap-1 mb-3 h-8">
                          {Array.from({ length: 40 }).map((_, i) => {
                            const heights = [4, 8, 14, 20, 16, 10, 18, 24, 12, 8, 20, 16, 28, 18, 10, 24, 30, 16, 10, 20, 14, 8, 22, 16, 28, 12, 18, 24, 10, 16, 20, 14, 8, 18, 24, 12, 20, 16, 10, 8];
                            return (
                              <div key={i} style={{ height: `${heights[i]}px` }} className={`w-1 rounded-full flex-shrink-0 ${i < 24 ? "bg-success" : "bg-muted-foreground/30"} transition-all duration-300`} />
                            );
                          })}
                        </div>
                        {/* Progress bar */}
                        <div className="w-full bg-muted rounded-full h-1.5 mb-3">
                          <div className="bg-success h-1.5 rounded-full w-[58%] transition-all duration-500" />
                        </div>
                        <p className="text-xs text-muted-foreground mb-3">
                          Transcribing · 24:32 / 42:18
                        </p>
                        {/* Step checklist */}
                        <div className="space-y-2">
                          {[
                            { label: "Audio file validated (MP3, 18.4 MB)", done: true },
                            { label: "Speaker diarisation — 6 speakers detected", done: true },
                            { label: "Transcription in progress (58%)", done: false },
                            { label: "Identifying agenda items", done: false },
                            { label: "Extracting action items", done: false },
                            { label: "Formatting Minutes of Meeting", done: false },
                          ].map((step, i) => (
                            <div key={i} className="flex items-center gap-2">
                              {step.done ? (
                                <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-success border-t-transparent animate-spin flex-shrink-0" />
                              )}
                              <span className={`text-xs ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                                {step.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                }

                // USE CASE 3: Drone design
                if (lower.includes("drone") || lower.includes("prototype") || lower.includes("design")) {
                  return (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                        <span className="text-xs text-muted-foreground">· Generating prototype design…</span>
                      </div>
                      <div className="bg-muted/40 border border-border rounded-xl p-4 max-w-lg">
                        <p className="text-xs font-medium text-foreground mb-3">
                          Design Generation in Progress
                        </p>
                        <div className="space-y-2">
                          {[
                            { label: "Parsing design requirements", done: true },
                            { label: "Selecting airframe configuration", done: true },
                            { label: "Generating top-view wireframe", done: true },
                            { label: "Generating side-view profile", done: false },
                            { label: "Calculating subsystem specifications", done: false },
                            { label: "Compiling compliance checklist", done: false },
                          ].map((step, i) => (
                            <div key={i} className="flex items-center gap-2">
                              {step.done ? (
                                <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-accent border-t-transparent animate-spin flex-shrink-0" />
                              )}
                              <span className={`text-xs ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                                {step.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                }

                // USE CASE 2: Multi-vendor evaluation
                if (lastFiles.length >= 3 || lower.includes("evaluate") || lower.includes("scorecard")) {
                  return (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                        <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                        <span className="text-xs text-muted-foreground">· Analysing documents…</span>
                      </div>
                      <div className="bg-muted/40 border border-border rounded-xl p-4 max-w-lg">
                        <p className="text-xs font-medium text-foreground mb-3">
                          Technical Evaluation in Progress
                        </p>
                        <div className="space-y-2">
                          {[
                            { label: "Parsing RFP requirements", done: true },
                            { label: "Reading 5 vendor proposals", done: true },
                            { label: "Evaluating technical compliance", done: true },
                            { label: "Scoring financial proposals", done: false },
                            { label: "Generating scorecard", done: false },
                          ].map((step, i) => (
                            <div key={i} className="flex items-center gap-2">
                              {step.done ? (
                                <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" />
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-full border-2 border-primary border-t-transparent animate-spin flex-shrink-0" />
                              )}
                              <span className={`text-xs ${step.done ? "text-foreground" : "text-muted-foreground"}`}>
                                {step.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                }

                // DEFAULT: Simple typing indicator
                return (
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-xs text-accent font-medium">GenAI Assistant</span>
                    <span className="text-xs text-muted-foreground">is typing…</span>
                  </div>
                );
              })()}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="border-t border-border bg-background px-4 py-3">
        <div className="max-w-3xl mx-auto relative">
          {renderInputBar()}
        </div>
      </div>
    </div>
  );
}
