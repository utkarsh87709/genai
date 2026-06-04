You are building Use Case 4 of 5 for the Creator role in the
GenAI-Based Automated Document Generation System.

PLATFORM CONTEXT:
- Defence-grade, air-gapped, on-premise GenAI platform
- Creator role — clean chat interface in CreatorHome.tsx
- This use case works entirely within STATE B (chat mode)
- The AI processes an uploaded audio file and generates
  a fully structured, formatted Minutes of Meeting document
  rendered inline in the chat

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
USE CASE 4 SCENARIO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The Creator uploads an audio file and types:

"Transcribe this meeting recording and generate formal
 Minutes of Meeting."

The AI responds with:
1. Audio file acknowledgement with waveform visual
2. Transcription processing indicator
3. A fully formatted MoM document with:
   - Meeting header block
   - Attendees table
   - Agenda items
   - Discussion summary per agenda item
   - Inspection findings table
   - Action items table with owners and deadlines
   - Next meeting details
   - Approval/signature block

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 1 — AUDIO FILE UPLOAD TRIGGER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Update the 4th quick action chip:
- Label: "Transcribe audio to MoM"
- Icon: Mic (from lucide-react)
- IconClass: "text-success"

When clicked:
STEP 1 — Auto-attach audio file:
setAttachedFiles([{
  name: "DRDO_Infra_Inspection_Meeting_23Apr2026.mp3",
  type: "AUDIO",
  size: "18.4 MB",
  role: "audio",
  duration: "42:18"
}])

STEP 2 — Pre-fill textarea with:
"Transcribe this meeting recording and generate formal
 Minutes of Meeting."

STEP 3 — Call handleSend() immediately.

Detection trigger in getResponseForMessage():
if (
  lower.includes("transcribe") ||
  lower.includes("minutes of meeting") ||
  lower.includes("mom") ||
  lower.includes("meeting") ||
  (attachedFiles?.some(f => f.type === "AUDIO"))
) {
  return useCaseFourResponse;
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 2 — AUDIO FILE PILL IN INPUT BAR
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Audio files must render a different pill style from PDFs.
When an audio file is attached, show:

<div className="flex items-center gap-2 px-4 pt-3 pb-1">
  <div className="inline-flex items-center gap-2 bg-success/10
                  border border-success/20 rounded-lg px-3 py-1.5">

    {/* Animated mic icon */}
    <div className="relative">
      <Mic className="w-3.5 h-3.5 text-success flex-shrink-0" />
      <span className="absolute -top-0.5 -right-0.5 w-2 h-2
                       rounded-full bg-success animate-pulse" />
    </div>

    <div className="flex flex-col">
      <span className="text-xs font-medium text-success leading-tight
                       truncate max-w-[220px]">
        {file.name}
      </span>
      <span className="text-xs text-success/70 leading-tight">
        {file.type} · {file.size} · {file.duration}
      </span>
    </div>

    {/* Dummy waveform bars */}
    <div className="flex items-center gap-0.5 mx-1">
      {[3,5,8,6,9,5,7,4,8,6,3,7,5].map((h, i) => (
        <div key={i}
          style={{ height: `${h}px` }}
          className="w-0.5 bg-success/60 rounded-full" />
      ))}
    </div>

    <button onClick={() => setAttachedFiles([])}
      className="text-success/60 hover:text-success ml-1">
      <X className="w-3 h-3" />
    </button>
  </div>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 3 — USER MESSAGE BUBBLE (AUDIO)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The user bubble must show the audio attachment above the text:

<div className="flex justify-end mb-6">
  <div className="max-w-[75%]">

    {/* Audio attachment card */}
    <div className="flex justify-end mb-2">
      <div className="inline-flex items-center gap-2 bg-white/15
                      rounded-xl px-3 py-2 border border-white/20">
        <div className="w-8 h-8 rounded-lg bg-success/30 flex items-center
                        justify-center flex-shrink-0">
          <Mic className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-xs font-medium text-white leading-tight">
            DRDO_Infra_Inspection_Meeting_23Apr2026.mp3
          </p>
          <p className="text-xs text-white/70">
            Audio · 18.4 MB · 42:18 mins
          </p>
        </div>
        {/* Mini waveform */}
        <div className="flex items-center gap-0.5">
          {[2,5,9,7,11,8,5,9,6,3,8,5,7,4].map((h, i) => (
            <div key={i}
              style={{ height: `${h}px` }}
              className="w-0.5 bg-white/50 rounded-full" />
          ))}
        </div>
      </div>
    </div>

    {/* Message text bubble */}
    <div className="bg-primary text-primary-foreground rounded-2xl
                    rounded-tr-sm px-4 py-3 text-sm leading-relaxed">
      {message.content}
    </div>
    <p className="text-xs text-muted-foreground text-right mt-1">
      {message.timestamp}
    </p>
  </div>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 4 — PROCESSING INDICATOR (USE CASE 4)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

While isTyping = true, show audio-specific processing:

<div className="mb-6">
  <div className="flex items-center gap-2 mb-3">
    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
    <span className="text-xs text-accent font-medium">GenAI Assistant</span>
    <span className="text-xs text-muted-foreground">
      · Processing audio…
    </span>
  </div>

  <div className="bg-muted/40 border border-border rounded-xl p-4 max-w-lg">

    {/* Animated waveform at top */}
    <div className="flex items-center gap-1 mb-3 h-8">
      {Array.from({length: 40}).map((_, i) => {
        const heights = [
          4,8,14,20,16,10,18,24,12,8,
          20,16,28,18,10,24,30,16,10,20,
          14,8,22,16,28,12,18,24,10,16,
          20,14,8,18,24,12,20,16,10,8
        ];
        return (
          <div key={i}
            style={{ height: `${heights[i]}px` }}
            className={`w-1 rounded-full flex-shrink-0
              ${i < 24 ? "bg-success" : "bg-muted-foreground/30"}
              transition-all duration-300`} />
        );
      })}
    </div>

    {/* Progress bar */}
    <div className="w-full bg-muted rounded-full h-1.5 mb-3">
      <div className="bg-success h-1.5 rounded-full w-[58%]
                      transition-all duration-500" />
    </div>
    <p className="text-xs text-muted-foreground mb-3">
      Transcribing · 24:32 / 42:18
    </p>

    {/* Step checklist */}
    <div className="space-y-2">
      {[
        { label: "Audio file validated (MP3, 18.4 MB)", done: true  },
        { label: "Speaker diarisation — 6 speakers detected", done: true  },
        { label: "Transcription in progress (58%)",     done: false },
        { label: "Identifying agenda items",            done: false },
        { label: "Extracting action items",             done: false },
        { label: "Formatting Minutes of Meeting",       done: false },
      ].map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          {step.done
            ? <CheckCircle className="w-3.5 h-3.5 text-success
                                       flex-shrink-0" />
            : <div className="w-3.5 h-3.5 rounded-full border-2
                               border-success border-t-transparent
                               animate-spin flex-shrink-0" />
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

Use setTimeout of 3500ms for this response.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 5 — COMPLETE RESPONSE DATA (USE CASE 4)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const useCaseFourResponse = {
  role: "assistant",
  type: "minutes_of_meeting",
  confidence: "High",
  timestamp: "auto",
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
        {
          sNo: 1,
          name: "Dr. Rakesh Kumar Sahu",
          designation: "Scientist 'F' & Estate Manager",
          organisation: "EMU (R&D), DRDO, Bangalore",
          role: "Chairperson",
          contact: "emubangalore@yahoo.co.in",
        },
        {
          sNo: 2,
          name: "Sh. Pradeep Nair",
          designation: "Assistant Estate Manager (Civil)",
          organisation: "EMU (R&D), DRDO, Bangalore",
          role: "Member",
          contact: "pradeep.nair@drdo.in",
        },
        {
          sNo: 3,
          name: "Smt. Kavitha Ramesh",
          designation: "Section Officer (Administration)",
          organisation: "EMU (R&D), DRDO, Bangalore",
          role: "Member",
          contact: "kavitha.r@drdo.in",
        },
        {
          sNo: 4,
          name: "Sh. Dinesh Sharma",
          designation: "Junior Engineer (Electrical)",
          organisation: "EMU (R&D), DRDO, Bangalore",
          role: "Member",
          contact: "dinesh.sharma@drdo.in",
        },
        {
          sNo: 5,
          name: "Sh. Arjun Verma",
          designation: "Junior Engineer (Civil)",
          organisation: "EMU (R&D), DRDO, Bangalore",
          role: "Member / MoM Recorder",
          contact: "arjun.verma@drdo.in",
        },
        {
          sNo: 6,
          name: "Sh. Ramesh Babu T.",
          designation: "Work Inspector / Supervisor",
          organisation: "EMU (R&D), DRDO, Bangalore",
          role: "Technical Support",
          contact: "ramesh.babu@drdo.in",
        },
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
          discussion: `The Chairperson, Dr. Rakesh Kumar Sahu, opened the meeting at 1000 hrs and welcomed all members. He stated that the purpose of this meeting is to formally review the Annual Infrastructure Inspection Report for FY 2025-26 covering 42 residential units (Type II to Type IV), 3 administrative blocks, 1 community hall, 4 guard rooms, internal roads, storm water drains, and all MEP (Mechanical, Electrical, Plumbing) systems within DRDO Township, Phase-I, CV Raman Nagar, Bangalore.

Sh. Pradeep Nair presented the inspection summary noting that physical inspections were conducted between 10-22 April 2026 by a joint team comprising JE (Civil), JE (Electrical), and the Work Supervisor. A total of 87 deficiencies were identified across 6 categories — 14 critical, 38 moderate, and 35 minor. The Chairperson directed that all critical items must be actioned within 30 days and moderate items within 60 days.`,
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
          discussion: `Sh. Arjun Verma (JE Civil) presented the civil inspection findings. He reported the following major observations:

Block A (Type IV Quarters — 12 units): Roof waterproofing has failed in 4 units causing seepage during monsoons. External plaster is spalled in 7 units. Expansion joint sealant has deteriorated across the entire building. Estimated repair cost: ₹3.8 Lakhs.

Block B (Type III Quarters — 18 units): Staircase handrail MS sections corroded and structurally unsafe in 2 staircases. Terrace parapet wall cracks observed. Flooring tiles loose in 6 units. Estimated cost: ₹2.2 Lakhs.

Administrative Block 1: False ceiling tiles collapsed in room nos. 104, 108, and 112. Structural cracks observed on south-facing external wall (non-structural, cosmetic). Main entrance ramp for differently-abled persons requires reconstruction to meet current accessibility norms.

Community Hall: Stage flooring wooden planks rotted and require complete replacement. Acoustic panels deteriorated. Air-handling unit room roof has water seepage.

Sh. Ramesh Babu confirmed physical inspection of all sites and agreed with JE Civil's assessment. Smt. Kavitha Ramesh noted that resident complaints regarding Block A seepage have been pending for two seasons and must be prioritised.`,
          decisions: [
            "Block A roof waterproofing repair to be tendered immediately — highest priority.",
            "Staircase handrails in Block B to be replaced on emergency basis within 15 days given safety risk.",
            "Administrative Block false ceiling replacement to be taken up in Q1 FY 2026-27.",
            "Community Hall stage flooring — JE Civil to prepare detailed estimate and submit within 7 days.",
            "Accessibility ramp at Admin Block 1 — to be redesigned as per RPwD Act 2016 norms.",
          ],
        },
        {
          agendaNo: 3,
          title: "Electrical Works — Findings and Procurement Requirements",
          discussion: `Sh. Dinesh Sharma (JE Electrical) presented the electrical inspection findings. Key observations:

HT/LT Distribution: The main LT panel board in Sub-Station 1 has 3 outgoing feeders with MCCBs rated below load requirements. Earth leakage protection is absent on 6 feeders. Cable insulation on 2 feeders tested below acceptable IR values.

Street Lighting: 14 of 28 street light poles have corroded base sections. 6 poles are leaning beyond safe limits and require immediate replacement. LED drivers in 22 luminaires have failed and require replacement.

Residential Units: 18 units still have old-generation iron-clad service boards (pre-2005 vintage) requiring replacement with modern MCB boards as per current IE Rules. 9 units have earthing continuity failures.

DG Sets: DG Set #2 (62.5 KVA) has a failed governor and has not been operational for 3 months. DG Set #1 (125 KVA) is operational but due for major service (engine hours overrun by 340 hours).

The Chairperson expressed serious concern over the earth leakage and MCB board deficiencies and directed immediate corrective action. Dr. Sahu also directed that DG Set #2 repair be prioritised given criticality of backup power.`,
          decisions: [
            "LT Panel earth leakage protection — JE Electrical to float emergency procurement within 3 days.",
            "6 leaning street light poles to be replaced within 21 days — safety critical.",
            "18 iron-clad service boards to be replaced — phased over 45 days.",
            "DG Set #2 governor repair/replacement — OEM to be contacted immediately by JE Electrical.",
            "DG Set #1 major service to be scheduled within 30 days.",
            "9 units with earthing failures to be rectified within 7 days.",
          ],
        },
        {
          agendaNo: 4,
          title: "Plumbing & Sanitation — Deficiencies Identified",
          discussion: `Sh. Pradeep Nair presented the plumbing findings. The overhead water storage tanks (OHT) in Block A and Block C were inspected; both require cleaning and disinfection as the last cleaning record dates back 18 months (against the prescribed 6-month interval). OHT in Block C has a structural crack on the side wall and requires repair.

Main water supply pipeline from the overhead tank to Block B units has a GI pipe section that has failed at 3 joints causing continuous leakage and consequential water wastage estimated at 8,000 litres per day.

11 residential units have reported low water pressure. Survey indicates partial blockage in branch pipelines. 4 water meters are non-functional.

Sewage: STP (Sewage Treatment Plant) blower motor has failed. STP is currently bypassing treated effluent without aeration — an environmental compliance issue that was flagged as critical. Sh. Ramesh Babu stated the bypass has been in place for 6 weeks.`,
          decisions: [
            "OHT cleaning — Block A and Block C to be undertaken within 7 days. Work order to be issued by AEM.",
            "OHT Block C structural crack — specialised waterproofing agency to be engaged within 15 days.",
            "GI pipeline replacement (Block B joints) — to be included in upcoming civil works tender.",
            "STP blower motor — emergency repair/replacement to be actioned within 72 hours given env compliance.",
            "4 non-functional water meters to be replaced within 30 days.",
          ],
        },
        {
          agendaNo: 5,
          title: "Roads, Drains & External Civil Works",
          discussion: `Sh. Arjun Verma reported on external civil infrastructure. The internal road network was inspected and significant deterioration observed: 340 sq.m of bituminous surface has potholing/alligator cracking, mainly on the stretch between Gate 2 and Residential Block B. Footpaths on the eastern side have upheaved due to tree root growth and are a tripping hazard.

Storm water drains are partially blocked at 6 locations due to silt accumulation and vegetation ingress. During the previous monsoon, 2 locations experienced flooding due to choked drains. Drain covers are broken or missing at 11 locations — safety and security concern.

The boundary wall on the northern perimeter has a section of approximately 18 metres that is cracked and leaning — structural assessment needed.`,
          decisions: [
            "Road resurfacing (340 sq.m) to be included in next tender — JE Civil to prepare estimate.",
            "Footpath repair to be combined with road works tender.",
            "Storm water drain desilting to be completed before monsoon onset (June 2026) — high urgency.",
            "Missing/broken drain covers (11 nos.) to be procured and fixed within 15 days.",
            "Boundary wall structural assessment — empanel a structural consultant within 21 days.",
          ],
        },
        {
          agendaNo: 6,
          title: "New Procurement Requirements",
          discussion: `Based on the inspection findings, the following new procurement requirements were compiled and discussed. Sh. Dinesh Sharma highlighted that the signal booster procurement (Enquiry No. EMU/BAN/SIGNAL BOOSTER/2026-27) already floated addresses the communication infrastructure gap in Transit Facility-1. He requested that a similar assessment be done for the remaining residential blocks.

The Chairperson approved preparation of a consolidated procurement plan for FY 2026-27 to be submitted to CCE (R&D) Estates South, Hyderabad for budget sanction. Smt. Kavitha Ramesh was directed to compile the administrative procurement requirements (furniture, office equipment) separately.`,
          decisions: [
            "Consolidated procurement plan for FY 2026-27 to be prepared by AEM within 15 days.",
            "Signal booster assessment for all residential blocks — JE Electrical to survey and report.",
            "Administrative procurement list to be compiled by Section Officer within 10 days.",
            "All procurement cases to follow GeM portal preference as per latest MoD guidelines.",
          ],
        },
        {
          agendaNo: 7,
          title: "Any Other Matter With Permission of Chair (AOMWPC)",
          discussion: `Smt. Kavitha Ramesh raised the matter of the CCTV surveillance system. She noted that 9 of 24 cameras in the residential zone are non-functional and the DVR at Security Post 2 has failed. She requested this be included in the procurement plan. The Chairperson agreed and directed JE Electrical to include CCTV replacement in the consolidated procurement plan.

Sh. Ramesh Babu raised the matter of the fire fighting equipment in residential blocks — 14 fire extinguishers are past their refilling/hydro-test date. He was directed to arrange hydro-testing and refilling within 7 days on emergency basis.

Meeting concluded at 1242 hrs. Chairperson thanked all members for their thorough preparation.`,
          decisions: [
            "CCTV system repair/replacement to be included in procurement plan.",
            "Fire extinguishers (14 nos.) — hydro-testing and refilling within 7 days.",
          ],
        },
      ],

      inspectionFindings: [
        {
          sNo: 1, category: "Civil — Roofing",
          location: "Block A, Type IV (4 units)",
          finding: "Roof waterproofing failed — seepage reported in 4 units during monsoon",
          severity: "Critical",
          estimatedCost: "₹1,80,000",
          actionBy: "JE (Civil)",
          deadline: "30 days",
        },
        {
          sNo: 2, category: "Civil — Safety",
          location: "Block B Staircases (2 nos.)",
          finding: "MS staircase handrails corroded — structurally unsafe",
          severity: "Critical",
          estimatedCost: "₹45,000",
          actionBy: "JE (Civil)",
          deadline: "15 days",
        },
        {
          sNo: 3, category: "Electrical — Safety",
          location: "Sub-Station 1 LT Panel",
          finding: "Earth leakage protection absent on 6 feeders; cable IR values below limit",
          severity: "Critical",
          estimatedCost: "₹95,000",
          actionBy: "JE (Electrical)",
          deadline: "7 days",
        },
        {
          sNo: 4, category: "Electrical — Power",
          location: "DG Set #2 (62.5 KVA)",
          finding: "Governor failed — DG non-operational for 3 months",
          severity: "Critical",
          estimatedCost: "₹1,20,000",
          actionBy: "JE (Electrical)",
          deadline: "15 days",
        },
        {
          sNo: 5, category: "Plumbing — Env. Compliance",
          location: "Sewage Treatment Plant",
          finding: "STP blower motor failed — bypassing without aeration for 6 weeks",
          severity: "Critical",
          estimatedCost: "₹55,000",
          actionBy: "AEM (Civil)",
          deadline: "72 hours",
        },
        {
          sNo: 6, category: "Electrical — Street Lighting",
          location: "6 street light poles",
          finding: "Poles leaning beyond safe limits — collapse risk",
          severity: "Critical",
          estimatedCost: "₹72,000",
          actionBy: "JE (Electrical)",
          deadline: "21 days",
        },
        {
          sNo: 7, category: "Civil — External",
          location: "Northern perimeter boundary wall",
          finding: "18m section cracked and leaning — structural assessment required",
          severity: "Critical",
          estimatedCost: "TBD (post-assessment)",
          actionBy: "JE (Civil)",
          deadline: "21 days",
        },
        {
          sNo: 8, category: "Plumbing — Supply",
          location: "Block B water supply main",
          finding: "GI pipeline joints failed — ~8,000 litres/day water loss",
          severity: "Moderate",
          estimatedCost: "₹85,000",
          actionBy: "JE (Civil)",
          deadline: "45 days",
        },
        {
          sNo: 9, category: "Civil — Finishes",
          location: "Admin Block 1 — Rooms 104, 108, 112",
          finding: "False ceiling collapsed — areas unusable",
          severity: "Moderate",
          estimatedCost: "₹60,000",
          actionBy: "JE (Civil)",
          deadline: "30 days",
        },
        {
          sNo: 10, category: "Roads & Drains",
          location: "Gate 2 to Block B road stretch",
          finding: "340 sq.m bituminous surface — potholing and alligator cracking",
          severity: "Moderate",
          estimatedCost: "₹2,10,000",
          actionBy: "JE (Civil)",
          deadline: "60 days",
        },
        {
          sNo: 11, category: "Electrical — Residential",
          location: "18 residential units",
          finding: "Old iron-clad service boards — non-compliant with IE Rules",
          severity: "Moderate",
          estimatedCost: "₹1,44,000",
          actionBy: "JE (Electrical)",
          deadline: "45 days",
        },
        {
          sNo: 12, category: "Sanitation",
          location: "OHT Block A & Block C",
          finding: "OHT not cleaned for 18 months — health hazard",
          severity: "Moderate",
          estimatedCost: "₹18,000",
          actionBy: "AEM (Civil)",
          deadline: "7 days",
        },
      ],

      actionItems: [
        {
          sNo: 1,
          action: "Float emergency tender for Block A roof waterproofing repair",
          responsibility: "Sh. Pradeep Nair, AEM (Civil)",
          targetDate: "30 Apr 2026",
          priority: "Critical",
          remarks: "Estimate ready. NIT to be issued immediately.",
        },
        {
          sNo: 2,
          action: "Replace staircase handrails Block B — emergency work order",
          responsibility: "Sh. Arjun Verma, JE (Civil)",
          targetDate: "08 May 2026",
          priority: "Critical",
          remarks: "Safety risk. In-house + CPWD assistance to be explored.",
        },
        {
          sNo: 3,
          action: "Float emergency procurement for LT Panel ELCB/RCCB units",
          responsibility: "Sh. Dinesh Sharma, JE (Electrical)",
          targetDate: "26 Apr 2026",
          priority: "Critical",
          remarks: "GeM portal — direct purchase within delegated powers.",
        },
        {
          sNo: 4,
          action: "Contact OEM for DG Set #2 governor repair",
          responsibility: "Sh. Dinesh Sharma, JE (Electrical)",
          targetDate: "25 Apr 2026",
          priority: "Critical",
          remarks: "Warranty status to be checked first.",
        },
        {
          sNo: 5,
          action: "STP blower motor emergency repair/replacement",
          responsibility: "Sh. Pradeep Nair, AEM (Civil)",
          targetDate: "26 Apr 2026",
          priority: "Critical",
          remarks: "72-hour deadline. Environment compliance risk.",
        },
        {
          sNo: 6,
          action: "Replace 6 leaning street light poles",
          responsibility: "Sh. Dinesh Sharma, JE (Electrical)",
          targetDate: "14 May 2026",
          priority: "Critical",
          remarks: "Public safety risk. Barricade poles immediately.",
        },
        {
          sNo: 7,
          action: "Rectify earthing failures in 9 residential units",
          responsibility: "Sh. Dinesh Sharma, JE (Electrical)",
          targetDate: "30 Apr 2026",
          priority: "Critical",
          remarks: "Electrical safety — residents to be informed.",
        },
        {
          sNo: 8,
          action: "OHT cleaning — Block A and Block C",
          responsibility: "Sh. Arjun Verma, JE (Civil)",
          targetDate: "30 Apr 2026",
          priority: "Moderate",
          remarks: "Engage licensed water tank cleaning agency.",
        },
        {
          sNo: 9,
          action: "Desilt storm water drains — 6 blocked locations",
          responsibility: "Sh. Ramesh Babu T., Work Supervisor",
          targetDate: "31 May 2026",
          priority: "High",
          remarks: "Must complete before monsoon onset.",
        },
        {
          sNo: 10,
          action: "Replace broken/missing drain covers (11 nos.)",
          responsibility: "Sh. Ramesh Babu T., Work Supervisor",
          targetDate: "08 May 2026",
          priority: "Moderate",
          remarks: "RCC precast covers — procure from local supplier.",
        },
        {
          sNo: 11,
          action: "Engage structural consultant for boundary wall assessment",
          responsibility: "Sh. Pradeep Nair, AEM (Civil)",
          targetDate: "14 May 2026",
          priority: "Critical",
          remarks: "Empanel from approved DRDO consultant list.",
        },
        {
          sNo: 12,
          action: "Hydro-test and refill 14 fire extinguishers",
          responsibility: "Sh. Ramesh Babu T., Work Supervisor",
          targetDate: "30 Apr 2026",
          priority: "Critical",
          remarks: "Fire safety compliance — 7 day deadline.",
        },
        {
          sNo: 13,
          action: "Prepare consolidated procurement plan FY 2026-27",
          responsibility: "Sh. Pradeep Nair, AEM (Civil)",
          targetDate: "08 May 2026",
          priority: "High",
          remarks: "Include civil, electrical, plumbing, CCTV, signal booster.",
        },
        {
          sNo: 14,
          action: "Compile administrative procurement list",
          responsibility: "Smt. Kavitha Ramesh, Section Officer",
          targetDate: "03 May 2026",
          priority: "Normal",
          remarks: "Furniture, office equipment, stationery.",
        },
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
        totalEstimatedCost: "₹11,84,000 (approx.)",
        actionItemsRaised: 14,
        criticalActions: 8,
      },
    },
  },
};

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 6 — MOM RESPONSE RENDERER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build a dedicated renderer: <MoMResponseBubble />
Render in this exact order top to bottom:

── BLOCK 1: AI HEADER ────────────────────────────────────
Same pattern as previous use cases, badges:
- "High Confidence" (success)
- "42:18 Audio Processed" (accent/teal)
- "97.3% Accuracy" (primary/blue)
- "6 Speakers Identified" (warning/amber)

── BLOCK 2: TRANSCRIPTION STATS STRIP ───────────────────
A single horizontal strip, flex row, gap-4, bg-muted/40,
border border-border, rounded-lg, px-4, py-2.5, mb-4:

{[
  { icon: Mic,      label: "Duration",   value: "42 min 18 sec"  },
  { icon: Users,    label: "Speakers",   value: "6 identified"   },
  { icon: FileText, label: "Words",      value: "5,840 words"    },
  { icon: Activity, label: "Accuracy",   value: "97.3%"          },
].map((stat, i) => (
  <div key={i} className="flex items-center gap-2 text-xs">
    <stat.icon className="w-3.5 h-3.5 text-muted-foreground" />
    <span className="text-muted-foreground">{stat.label}:</span>
    <span className="font-medium text-foreground">{stat.value}</span>
    {i < 3 && <div className="w-px h-4 bg-border ml-2" />}
  </div>
))}

── BLOCK 3: MOM HEADER CARD ──────────────────────────────
A formal document-style header block:

<div className="border-2 border-foreground/20 rounded-lg
                overflow-hidden mb-4">

  {/* Title bar */}
  <div className="bg-foreground/5 border-b border-foreground/20
                  px-4 py-3 text-center">
    <p className="text-sm font-bold text-foreground uppercase
                  tracking-widest">
      MINUTES OF MEETING
    </p>
    <p className="text-xs text-muted-foreground mt-0.5">
      {mom.header.subject}
    </p>
  </div>

  {/* Header fields grid */}
  <div className="grid grid-cols-2 gap-0 text-xs">
    {[
      ["Meeting No.",   mom.header.meetingNo   ],
      ["Date",         mom.header.date         ],
      ["Time",         mom.header.time         ],
      ["Venue",        mom.header.venue        ],
      ["Chairperson",  mom.header.chairperson  ],
      ["Prepared By",  mom.header.preparedBy   ],
    ].map(([label, value], i) => (
      <div key={i}
        className={`flex gap-0 border-b border-r border-foreground/10
          ${i % 2 === 0 ? "" : "border-r-0"}`}>
        <span className="bg-muted/50 px-3 py-2 font-semibold
                         text-muted-foreground w-[130px] flex-shrink-0
                         border-r border-foreground/10">
          {label}
        </span>
        <span className="px-3 py-2 text-foreground">{value}</span>
      </div>
    ))}
  </div>
</div>

── BLOCK 4: ATTENDEES TABLE ──────────────────────────────
Standard styled table:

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
      {attendees.map((a, i) => (
        <tr key={i}
          className={`border-t border-border
            ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}>
          <td className="px-3 py-2 text-muted-foreground">{a.sNo}</td>
          <td className="px-3 py-2 font-medium text-foreground">{a.name}</td>
          <td className="px-3 py-2 text-muted-foreground">{a.designation}</td>
          <td className="px-3 py-2 text-muted-foreground">{a.organisation}</td>
          <td className="px-3 py-2">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium
              ${a.role === "Chairperson"
                ? "bg-primary/10 text-primary"
                : a.role.includes("Recorder")
                ? "bg-accent/10 text-accent"
                : "bg-muted text-muted-foreground"}`}>
              {a.role}
            </span>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

── BLOCK 5: SUMMARY STATS BAR ────────────────────────────
<div className="grid grid-cols-3 gap-3 mb-4">
  {[
    { label: "Total Deficiencies", value: "87",          color: "text-foreground",   bg: "bg-muted/40"       },
    { label: "Critical",           value: "14",          color: "text-destructive",  bg: "bg-destructive/5"  },
    { label: "Moderate",           value: "38",          color: "text-warning",      bg: "bg-warning/5"      },
    { label: "Minor",              value: "35",          color: "text-success",      bg: "bg-success/5"      },
    { label: "Action Items",       value: "14",          color: "text-primary",      bg: "bg-primary/5"      },
    { label: "Est. Cost",          value: "₹11.84L",     color: "text-foreground",   bg: "bg-muted/40"       },
  ].map((stat, i) => (
    <div key={i}
      className={`${stat.bg} border border-border rounded-lg
                  px-3 py-2.5 text-center`}>
      <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
      <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
    </div>
  ))}
</div>

── BLOCK 6: AGENDA & DISCUSSIONS (COLLAPSIBLE) ───────────
Section header:
<p className="text-xs font-semibold text-foreground uppercase
              tracking-wider mb-2 flex items-center gap-2">
  <MessageSquare className="w-3.5 h-3.5 text-primary" />
  Agenda & Discussion Summary
</p>

For each agenda item render a collapsible card:

<div className="border border-border rounded-lg mb-2 overflow-hidden">

  {/* Header row — always visible, clickable */}
  <button onClick={() => toggleDiscussion(i)}
    className="w-full flex items-start gap-3 px-3 py-2.5
               bg-muted/20 hover:bg-muted/40 transition-colors text-left">
    <span className="text-xs font-mono font-bold text-primary
                     flex-shrink-0 mt-0.5">
      {i + 1}.
    </span>
    <span className="text-xs font-semibold text-foreground flex-1">
      {item.title}
    </span>
    <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground
      flex-shrink-0 mt-0.5 transition-transform
      ${expandedDiscussions.includes(i) ? "rotate-180" : ""}`} />
  </button>

  {/* Expanded content */}
  {expandedDiscussions.includes(i) && (
    <div className="px-3 py-3 border-t border-border">

      {/* Discussion text */}
      <p className="text-xs text-muted-foreground leading-relaxed mb-3 whitespace-pre-line">
        {item.discussion}
      </p>

      {/* Decisions list */}
      <div className="bg-success/5 border border-success/20
                      rounded-lg p-2.5">
        <p className="text-xs font-semibold text-success mb-1.5
                      flex items-center gap-1.5">
          <CheckCircle className="w-3 h-3" />
          Decisions / Directions
        </p>
        <ul className="space-y-1">
          {item.decisions.map((d, di) => (
            <li key={di}
              className="flex items-start gap-2 text-xs text-foreground">
              <span className="text-success font-bold flex-shrink-0
                               mt-0.5">{di + 1}.</span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )}
</div>

Default state: first item (index 0) expanded, rest collapsed.
Add state: const [expandedDiscussions, setExpandedDiscussions]
  = useState<number[]>([0]);

── BLOCK 7: INSPECTION FINDINGS TABLE ───────────────────
Section header with AlertCircle icon + "Inspection Findings Summary"

Full table, columns:
S.No | Category | Location | Finding | Severity | Est. Cost | Deadline

Severity badge colours:
- Critical: bg-destructive/10 text-destructive border-destructive/30
- Moderate: bg-warning/10 text-warning border-warning/30
- Minor:    bg-muted text-muted-foreground

Make the table horizontally scrollable with overflow-x-auto.
min-w-[900px] on the table.

── BLOCK 8: ACTION ITEMS TABLE ──────────────────────────
Section header with ClipboardList icon + "Action Items"

Full table, columns:
S.No | Action | Responsibility | Target Date | Priority | Remarks

Priority badge colours same as severity above.
Alternate row bg-muted/30.
All 14 action items rendered.

── BLOCK 9: NEXT MEETING BOX ────────────────────────────
<div className="bg-primary/5 border border-primary/20
                rounded-lg p-3 mb-4 flex items-start gap-3">
  <Calendar className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
  <div>
    <p className="text-xs font-semibold text-primary mb-1">
      Next Meeting Scheduled
    </p>
    <p className="text-xs text-foreground">
      {nextMeeting.scheduledDate} at {nextMeeting.time}
    </p>
    <p className="text-xs text-muted-foreground">
      {nextMeeting.venue}
    </p>
    <p className="text-xs text-muted-foreground mt-1 italic">
      Agenda: {nextMeeting.agenda}
    </p>
  </div>
</div>

── BLOCK 10: SIGNATURE BLOCK ────────────────────────────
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
        Sh. Arjun Verma
      </p>
      <p className="text-xs text-muted-foreground">
        JE (Civil) — MoM Recorder
      </p>
      <p className="text-xs text-muted-foreground">Date:</p>
    </div>
    <div className="px-4 py-4 text-center">
      <div className="h-8 mb-2 border-b border-dashed border-border" />
      <p className="text-xs font-semibold text-foreground">
        Dr. Rakesh Kumar Sahu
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

── BLOCK 11: ACTION ROW ─────────────────────────────────
<div className="flex items-center gap-2 pt-3 border-t border-border
                flex-wrap">
  <Button variant="ghost" size="sm"
    className="h-7 text-xs text-muted-foreground">
    <ThumbsUp className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="sm"
    className="h-7 text-xs text-muted-foreground">
    <ThumbsDown className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="sm"
    className="h-7 text-xs gap-1 text-muted-foreground">
    <Copy className="w-3.5 h-3.5" /> Copy
  </Button>
  <Button variant="outline" size="sm" className="h-7 text-xs gap-1 ml-1">
    <Download className="w-3.5 h-3.5" /> Export MoM (DOCX)
  </Button>
  <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
    <FileText className="w-3.5 h-3.5" /> Export Action Tracker
  </Button>
  <span className="text-xs text-muted-foreground ml-auto">
    14 actions · 87 findings · {timestamp}
  </span>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 7 — TYPE GUARD & RENDERER ROUTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const isMoMResponse = (content: any): boolean =>
  content && typeof content === "object" && "mom" in content;

Updated render order in messages map:
  isMoMResponse()         → <MoMResponseBubble />
  isDroneDesignResponse() → <DroneDesignResponseBubble />
  isPolicyResponse()      → <PolicyResponseBubble />
  isTechEvalResponse()    → <TechEvalResponseBubble />
  default                 → <GenericResponseBubble />

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 8 — NEW IMPORTS NEEDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add to existing imports in CreatorHome.tsx:
- Mic, Users, Activity, MessageSquare,
  Calendar, ClipboardList from "lucide-react"

New state variables:
const [expandedDiscussions, setExpandedDiscussions] =
  useState<number[]>([0]);

const toggleDiscussion = (index: number) => {
  setExpandedDiscussions(prev =>
    prev.includes(index)
      ? prev.filter(i => i !== index)
      : [...prev, index]
  );
};

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DO NOT CHANGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use Cases 1, 2, 3 logic/responses/renderers
- STATE A home screen
- New Chat reset logic
- CreatorShell.tsx
- Any admin role files
- CSS variables — no hardcoded hex values
- Existing chip structure (only replace 4th chip label/icon)