You are building Use Case 2 of 5 for the Creator role in the
GenAI-Based Automated Document Generation System.

PLATFORM CONTEXT:
- Defence-grade, air-gapped, on-premise GenAI platform
- Creator role — clean chat interface in CreatorHome.tsx
- This use case works entirely within the existing STATE B (chat mode)
- File to modify: src/app/components/creator/CreatorHome.tsx

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
USE CASE 2 SCENARIO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Technical Comparison Evaluation Committee (TCEC) member
uploads an RFP and 5 vendor technical proposals. They type:

"Evaluate all 5 vendor technical proposals submitted for
 this RFP and generate a comparative technical evaluation
 scorecard with scores for each vendor."

The AI must:
1. Acknowledge the uploaded files
2. Show a processing/analysis animation
3. Output a FULL structured evaluation with:
   - Narrative summary
   - Per-vendor qualitative assessment
   - A complete comparative scorecard TABLE
   - Winner recommendation with justification

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 1 — MULTI-FILE UPLOAD FOR USE CASE 2
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The existing file upload popover supports single file selection.
Extend it to support MULTIPLE file selection for this use case.

When the "Compare 2 documents" OR "Upload & query a file"
quick action chip is clicked, auto-attach ALL 6 demo files:

const useCaseTwoFiles = [
  { name: "RFP_EMU_BAN_SignalBooster_2026-27.pdf",   type: "PDF",  size: "1.2 MB", role: "rfp" },
  { name: "TechProposal_V1_Netcom_Systems.pdf",       type: "PDF",  size: "890 KB", role: "vendor" },
  { name: "TechProposal_V2_Kiran_Telecom.pdf",        type: "PDF",  size: "760 KB", role: "vendor" },
  { name: "TechProposal_V3_ShieldNet_Infra.pdf",      type: "PDF",  size: "1.1 MB", role: "vendor" },
  { name: "TechProposal_V4_Bharat_Wireless.pdf",      type: "PDF",  size: "680 KB", role: "vendor" },
  { name: "TechProposal_V5_SecureLink_Tech.pdf",      type: "PDF",  size: "920 KB", role: "vendor" },
];

Change attachedFile state to attachedFiles (array):
const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

When multiple files are attached, show a compact multi-file pill
in the input bar instead of a single pill:

<div className="flex items-center gap-2 px-4 pt-3 pb-1 flex-wrap">
  {attachedFiles.map((file, i) => (
    <div key={i}
      className="inline-flex items-center gap-1.5 bg-primary/10
                 border border-primary/20 rounded-lg px-2.5 py-1 text-xs">
      <FileText className="w-3 h-3 text-primary flex-shrink-0" />
      <span className="text-primary font-medium truncate max-w-[140px]">
        {file.name}
      </span>
      <button onClick={() => removeFile(i)}
        className="text-primary/50 hover:text-primary ml-0.5">
        <X className="w-3 h-3" />
      </button>
    </div>
  ))}
</div>

Also show a summary line below the pills:
<p className="text-xs text-muted-foreground px-4 pb-2">
  {attachedFiles.length} files attached ·
  {attachedFiles.filter(f => f.role === "vendor").length} vendor proposals ·
  1 RFP
</p>

When multi-file chip is triggered, also pre-fill textarea with:
"Evaluate all 5 vendor technical proposals submitted for this
 RFP and generate a comparative technical evaluation scorecard
 with scores for each vendor."

Then call handleSend() immediately.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 2 — USER MESSAGE BUBBLE (MULTI-FILE)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

When the user message is sent with multiple files,
render the user bubble as:

<div className="flex justify-end mb-6">
  <div className="max-w-[75%]">

    {/* Files row */}
    <div className="flex flex-wrap gap-1.5 mb-2 justify-end">
      {message.attachedFiles.map((file, i) => (
        <div key={i}
          className="inline-flex items-center gap-1 bg-white/20
                     rounded-md px-2 py-1">
          <FileText className="w-3 h-3" />
          <span className="text-xs truncate max-w-[110px]">
            {file.name}
          </span>
        </div>
      ))}
    </div>

    {/* Message bubble */}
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
PART 3 — PROCESSING INDICATOR (SPECIAL FOR USE CASE 2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

While isTyping = true AND the query is a multi-file evaluation,
show an ENHANCED processing indicator instead of 3 dots:

<div className="mb-6">
  <div className="flex items-center gap-2 mb-3">
    <span className="w-2 h-2 rounded-full bg-accent" />
    <span className="text-xs text-accent font-medium">GenAI Assistant</span>
    <span className="text-xs text-muted-foreground">· Analysing documents…</span>
  </div>

  <div className="bg-muted/40 border border-border rounded-xl p-4 max-w-lg">
    <p className="text-xs font-medium text-foreground mb-3">
      Technical Evaluation in Progress
    </p>
    <div className="space-y-2">
      {[
        { label: "Parsing RFP requirements",         done: true  },
        { label: "Reading 5 vendor proposals",       done: true  },
        { label: "Evaluating technical compliance",  done: true  },
        { label: "Scoring financial proposals",      done: false },
        { label: "Generating scorecard",             done: false },
      ].map((step, i) => (
        <div key={i} className="flex items-center gap-2">
          {step.done
            ? <CheckCircle className="w-3.5 h-3.5 text-success flex-shrink-0" />
            : <div className="w-3.5 h-3.5 rounded-full border-2
                              border-primary border-t-transparent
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

Use setTimeout of 2500ms (instead of 1500ms) for this response
to simulate heavier processing.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 4 — COMPLETE AI RESPONSE DATA (USE CASE 2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use this EXACT hardcoded response object for Use Case 2.
All content below is based on the real RFP:
  Enquiry No: EMU/BAN/SIGNAL BOOSTER/2026-27
  Work: Provision of Signal Booster, DRDO Transit Facility-1,
        CV Raman Nagar, Bangalore
  Estimated Cost: Rs. 5,34,000 | EMD: Rs. 10,680
  Duration: 3 Months | Bid Validity: 120 days

── EVALUATION CRITERIA & MAX MARKS ──────────────────────
Total Technical Marks: 100
Breakdown:
  A. Pre-Qualification Compliance          → 15 marks
  B. Technical Qualification & Enlistment → 20 marks
  C. Similar Work Experience (7 yrs)       → 20 marks
  D. Proposed Technical Solution           → 20 marks
  E. Compliance to BOQ Specifications      → 15 marks
  F. Financial Proposal (L1 basis)         → 10 marks
──────────────────────────────────────────────────────────

── 5 DUMMY VENDOR PROFILES ───────────────────────────────

VENDOR 1 — Netcom Systems Pvt. Ltd., Bengaluru
  A. Pre-Qualification:   14/15
     EMD submitted: ₹10,680 DD (Canara Bank) ✓
     Annexure-I Undertaking: Signed ✓
     Annexure-II Bid Security: Signed ✓
     Not blacklisted: Self-declared ✓
     DSC uploaded: ✓
     Minor: GST registration certificate missing — deducted 1 mark

  B. Technical Qualification: 17/20
     DCW&E enlisted under BIM category ✓
     Valid enlistment certificate submitted ✓
     Not enlisted under Composite category (BIM only) — partial mark

  C. Similar Work Experience: 18/20
     3 completed works in last 7 years:
     - Signal booster installation, HAL Township Bangalore (2021): ₹4.2L ✓
     - Wi-Fi network upgrade, BEL Campus Bangalore (2022): ₹6.8L ✓
     - Wireless infra, ISRO Guest House Bangalore (2023): ₹3.5L ✓
     Work orders and completion certificates submitted ✓
     Slightly below threshold in one order value — minor deduction

  D. Proposed Technical Solution: 17/20
     Proposed: Seguro SSG-706 (4 sets) — exact model match ✓
     Co-axial SSG-400, 350 mtr ✓
     Extra antenna SSGAN 8025 (8 sets) ✓
     Banana Antenna SSGAN8026 (4 sets) ✓
     Site survey report submitted ✓
     Installation methodology: adequate but lacks signal coverage map

  E. BOQ Compliance: 14/15
     All 4 line items priced ✓
     GST included ✓
     Minor: No breakdown for coaxial connector unit cost

  F. Financial Proposal: 8/10
     Quoted: ₹5,12,400 (L2 — not lowest)
     Reasonability: within 5% of estimate ✓

  TOTAL: 88/100

─────────────────────────────────────────────────────────

VENDOR 2 — Kiran Telecom Solutions, Hyderabad
  A. Pre-Qualification:   13/15
     EMD: ₹10,680 submitted via Insurance Surety Bond ✓
     Annexure-I: Signed ✓
     Annexure-II: Signed ✓
     Not blacklisted: ✓
     DSC: Uploaded ✓
     Hard copies received 2 days late — 2 mark deduction

  B. Technical Qualification: 15/20
     No DCW&E enlistment ✗
     Claims 7-year experience as alternative ✓
     Experience documents partially complete — missing 1 completion cert

  C. Similar Work Experience: 14/20
     2 works submitted (minimum 3 recommended):
     - Network infra, APDRDA Hyderabad (2020): ₹7.1L ✓
     - Signal booster, ECIL Township (2023): ₹2.9L ✓
     Insufficient depth of similar work evidence

  D. Proposed Technical Solution: 15/20
     Proposed alternate brand (Nextivity CEL-FI) — not exact model match
     Justification provided for equivalent specs
     No site survey report ✗
     Installation plan: basic, no floor plan overlay

  E. BOQ Compliance: 12/15
     Items 1, 2, 4 priced ✓
     Item 3 (SSGAN 8025) — no separate rate, clubbed with Item 1 ✗
     Conditional remark on scope — liable for rejection noted

  F. Financial Proposal: 10/10
     Quoted: ₹4,88,200 (L1 — lowest bid) ✓

  TOTAL: 79/100

─────────────────────────────────────────────────────────

VENDOR 3 — ShieldNet Infrastructure Ltd., Pune ⭐ RECOMMENDED
  A. Pre-Qualification:   15/15
     EMD: ₹10,680 DD (SBI) ✓
     Annexure-I: Signed on company letterhead ✓
     Annexure-II: Signed with corporate seal ✓
     Not blacklisted: ✓ (CA certificate enclosed)
     DSC: Valid, uploaded ✓
     All hard copies received by 08 May 2026, 1730 hrs ✓

  B. Technical Qualification: 20/20
     DCW&E enlisted under BOTH Composite AND BIM category ✓
     Enlistment valid till Mar 2028 ✓
     ISO 9001:2015 certified ✓
     MSME registered (note: MSME exemption not applicable here) ✓

  C. Similar Work Experience: 20/20
     5 completed works in last 7 years (exceeds requirement):
     - Signal booster, MES Cantt Pune (2019): ₹5.5L ✓
     - Wireless network, DRDO Lab Pune (2020): ₹8.2L ✓
     - RF infra upgrade, NDA Khadakwasla (2021): ₹6.1L ✓
     - Wi-Fi + signal booster, DRDO Delhi (2023): ₹4.8L ✓
     - Signal booster, Army HQ Delhi (2024): ₹9.3L ✓
     All work orders + completion certs + user feedback submitted ✓

  D. Proposed Technical Solution: 19/20
     Exact models: SSG-706, SSG-400, SSGAN8025, SSGAN8026 ✓
     Detailed site survey report with floor plan signal map ✓
     3-phase installation methodology: survey → install → test ✓
     Post-installation test report format enclosed ✓
     Minor: Warranty terms not explicitly mentioned

  E. BOQ Compliance: 15/15
     All 4 items priced individually ✓
     GST @ 18% explicitly stated ✓
     Unit rates + total rates both provided ✓
     No conditions attached ✓

  F. Financial Proposal: 7/10
     Quoted: ₹5,21,800 (L3)
     Within 10% of estimate ✓
     Not L1 but best overall technical score

  TOTAL: 96/100 ← HIGHEST

─────────────────────────────────────────────────────────

VENDOR 4 — Bharat Wireless Networks, Chennai
  A. Pre-Qualification:   12/15
     EMD: ₹10,680 via Bank Guarantee (50% DD + 50% BG) ✓
     Annexure-I: Signed ✓
     Annexure-II: Missing corporate seal — noted deficiency
     Not blacklisted: ✓
     DSC: Uploaded ✓
     3 marks deducted for missing seal and incomplete form

  B. Technical Qualification: 14/20
     No DCW&E enlistment
     Experience claimed — 5 years only (requirement: 7 years)
     Period shortfall: 2 years — significant deduction

  C. Similar Work Experience: 16/20
     3 works submitted:
     - BSNL exchange upgrade, Chennai (2021): ₹3.1L ✓
     - Wi-Fi setup, TIDEL Park Chennai (2022): ₹5.4L ✓
     - Signal booster, Indian Navy Kattupalli (2023): ₹4.7L ✓
     Works are relevant but one completion cert is self-certified — invalid

  D. Proposed Technical Solution: 14/20
     Alternate brand proposed (Weboost Drive Reach)
     No model match for SSGAN8025 — proposed substitute
     No site survey ✗
     Installation plan: 1-page, insufficient

  E. BOQ Compliance: 13/15
     All items priced ✓
     GST mentioned as "extra" — violates Para 7 of tender enquiry
     Conditional note on freight: potential rejection risk

  F. Financial Proposal: 9/10
     Quoted: ₹4,96,500 (L2 position)
     Competitive pricing ✓

  TOTAL: 78/100

─────────────────────────────────────────────────────────

VENDOR 5 — SecureLink Technologies, Bengaluru
  A. Pre-Qualification:   13/15
     EMD: ₹10,680 FDR submitted ✓
     Annexure-I: Signed ✓
     Annexure-II: Signed ✓
     Not blacklisted: ✓
     DSC: Uploaded ✓
     2 marks deducted: hard copies via courier — tracking not shared

  B. Technical Qualification: 16/20
     DCW&E enlisted under Composite category only ✓
     Enlistment valid ✓
     Partial mark: No ISO certification

  C. Similar Work Experience: 17/20
     4 works in last 7 years:
     - Signal booster, CSIR-NAL Bengaluru (2020): ₹3.8L ✓
     - Wi-Fi infra, IISc Bengaluru (2021): ₹5.2L ✓
     - Network upgrade, DRDO Aeronautical Bengaluru (2022): ₹4.6L ✓
     - Signal booster, ISRO VSSC Trivandrum (2023): ₹6.1L ✓
     Good experience but 1 work order has expired contact person

  D. Proposed Technical Solution: 16/20
     Correct models: SSG-706, SSG-400 ✓
     SSGAN8025 and SSGAN8026: correct ✓
     Site survey conducted, basic report submitted ✓
     No post-installation test plan ✗
     Methodology: acceptable but generic

  E. BOQ Compliance: 14/15
     All 4 items priced ✓
     GST included ✓
     Minor ambiguity in coaxial wire unit vs. lot pricing

  F. Financial Proposal: 8/10
     Quoted: ₹5,08,900 (L4)
     Within estimate ✓

  TOTAL: 84/100

──────────────────────────────────────────────────────────
FINAL RANKING:
  1st: ShieldNet Infrastructure Ltd.    — 96/100  ← RECOMMENDED
  2nd: Netcom Systems Pvt. Ltd.         — 88/100
  3rd: SecureLink Technologies          — 84/100
  4th: Kiran Telecom Solutions          — 79/100
  5th: Bharat Wireless Networks         — 78/100
──────────────────────────────────────────────────────────

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 5 — AI RESPONSE RENDERING (USE CASE 2)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is the most complex response rendering in the platform.
Build a dedicated renderer: <TechEvalResponseBubble />.

Structure of the rendered response top to bottom:

── BLOCK 1: AI HEADER ────────────────────────────────────
<div className="flex items-center gap-2 mb-3 flex-wrap">
  <span className="w-2 h-2 rounded-full bg-accent" />
  <span className="text-xs text-accent font-medium">GenAI Assistant</span>
  <span className="text-xs bg-success/10 text-success border
                   border-success/30 px-2 py-0.5 rounded-full">
    High Confidence
  </span>
  <span className="text-xs bg-primary/10 text-primary border
                   border-primary/20 px-2 py-0.5 rounded-full">
    6 documents analysed
  </span>
  <span className="text-xs bg-warning/10 text-warning border
                   border-warning/20 px-2 py-0.5 rounded-full">
    TCEC Evaluation Mode
  </span>
</div>

── BLOCK 2: SUMMARY PARAGRAPH ────────────────────────────
<p className="text-sm text-foreground leading-relaxed mb-4">
  Technical evaluation has been completed for Enquiry No.
  EMU/BAN/SIGNAL BOOSTER/2026-27 — Provision of Signal Booster,
  DRDO Transit Facility-1, CV Raman Nagar, Bangalore (Est. Cost:
  ₹5,34,000). Five vendor proposals were evaluated across 6 weighted
  criteria totalling 100 marks. ShieldNet Infrastructure Ltd., Pune
  achieved the highest technical score of 96/100 and is recommended
  for award. Full comparative scorecard follows below.
</p>

── BLOCK 3: EVALUATION PARAMETERS BOX ───────────────────
<div className="bg-muted/40 border border-border rounded-lg p-3 mb-4">
  <p className="text-xs font-semibold text-foreground mb-2">
    Evaluation Parameters & Weightage
  </p>
  <div className="grid grid-cols-2 gap-x-6 gap-y-1">
    {[
      ["A. Pre-Qualification Compliance",          "15 marks"],
      ["B. Technical Qualification & Enlistment",  "20 marks"],
      ["C. Similar Work Experience (7 yrs)",        "20 marks"],
      ["D. Proposed Technical Solution",            "20 marks"],
      ["E. Compliance to BOQ Specifications",      "15 marks"],
      ["F. Financial Proposal (L1 basis)",          "10 marks"],
    ].map(([label, marks], i) => (
      <div key={i} className="flex justify-between items-center
                               text-xs py-0.5">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium text-foreground">{marks}</span>
      </div>
    ))}
  </div>
  <div className="border-t border-border mt-2 pt-2 flex justify-between">
    <span className="text-xs font-semibold text-foreground">
      Total
    </span>
    <span className="text-xs font-semibold text-primary">
      100 marks
    </span>
  </div>
</div>

── BLOCK 4: THE MASTER SCORECARD TABLE ───────────────────
This is the PRIMARY output. Render a full HTML table.

<div className="mb-4 overflow-x-auto rounded-lg border border-border">
  <table className="w-full text-xs border-collapse min-w-[900px]">

    {/* HEADER ROW */}
    <thead>
      <tr className="bg-primary text-primary-foreground">
        <th className="px-3 py-2.5 text-left font-semibold
                       border-r border-primary-foreground/20 w-[200px]
                       sticky left-0 bg-primary z-10">
          Evaluation Criteria
        </th>
        <th className="px-3 py-2.5 text-center font-semibold
                       border-r border-primary-foreground/20 w-[36px]">
          Max
        </th>
        {/* One column per vendor — 5 columns */}
        <th className="px-3 py-2.5 text-center font-semibold
                       border-r border-primary-foreground/20">
          V1: Netcom Systems
        </th>
        <th className="px-3 py-2.5 text-center font-semibold
                       border-r border-primary-foreground/20">
          V2: Kiran Telecom
        </th>
        <th className="px-3 py-2.5 text-center font-semibold
                       border-r border-primary-foreground/20 bg-success
                       text-success-foreground">
          ⭐ V3: ShieldNet
        </th>
        <th className="px-3 py-2.5 text-center font-semibold
                       border-r border-primary-foreground/20">
          V4: Bharat Wireless
        </th>
        <th className="px-3 py-2.5 text-center font-semibold">
          V5: SecureLink
        </th>
      </tr>
    </thead>

    <tbody>
      {/* Render these EXACT rows: */}

      {/* Row group header A */}
      <tr className="bg-muted/60">
        <td colSpan={7}
          className="px-3 py-1.5 text-xs font-semibold
                     text-muted-foreground tracking-wide uppercase">
          A. Pre-Qualification Compliance
        </td>
      </tr>

      {/* Sub-rows for A */}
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
          <tr key={i}
            className={isSubtotal
              ? "bg-primary/5 font-semibold border-t border-border"
              : "border-b border-border hover:bg-muted/30"}>
            <td className={`px-3 py-2 text-foreground sticky left-0
                           bg-white border-r border-border
                           ${isSubtotal ? "font-semibold" : ""}`}>
              {criteria}
            </td>
            <td className="px-3 py-2 text-center text-muted-foreground
                           border-r border-border font-medium">{max}</td>
            {[v1,v2,v3,v4,v5].map((val, vi) => (
              <td key={vi}
                className={`px-3 py-2 text-center border-r border-border
                  ${vi === 2 ? "bg-success/5 font-semibold text-success" : ""}
                  ${val.includes("✗") ? "text-destructive" : ""}
                  ${isSubtotal ? "font-bold" : ""}`}>
                {val}
              </td>
            ))}
          </tr>
        );
      })}

      {/* REPEAT THIS EXACT PATTERN for sections B, C, D, E, F
          using the scores from Part 4 data above.
          Each section has a group header row + individual criteria rows
          + a sub-total row */}

      {/* Row group B: Technical Qualification */}
      <tr className="bg-muted/60">
        <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold
          text-muted-foreground tracking-wide uppercase">
          B. Technical Qualification & Enlistment
        </td>
      </tr>
      {[
        ["DCW&E Enlistment (Composite/BIM)", "10", "BIM ✓ 8", "None ✗ 5", "Both ✓ 10", "None ✗ 4", "Comp ✓ 8"],
        ["Enlistment Validity", "5", "✓ 5", "N/A 4", "✓ 5", "N/A 4", "✓ 5"],
        ["Quality Certifications", "5", "— 4", "— 6", "ISO ✓ 5", "— 6", "— 3"],
        ["Sub-Total B", "20", "17", "15", "20", "14", "16"],
      ].map(/* same render pattern as above */)}

      {/* Row group C: Similar Work Experience */}
      <tr className="bg-muted/60">
        <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold
          text-muted-foreground tracking-wide uppercase">
          C. Similar Work Experience (Last 7 Years)
        </td>
      </tr>
      {[
        ["No. of Similar Works Completed",    "8",  "3 ✓ 7", "2 ✗ 5", "5 ✓ 8", "3 ✓ 6", "4 ✓ 7"],
        ["Work Orders + Completion Certs",    "7",  "✓ 7",   "Partial 5", "✓ 7", "1 invalid 6", "✓ 7"],
        ["Relevance to Signal Booster Work",  "5",  "✓ 4",   "✓ 4",   "✓ 5",   "✓ 4",   "✓ 3"],
        ["Sub-Total C",                       "20", "18",    "14",    "20",    "16",    "17"],
      ].map(/* same render pattern */)}

      {/* Row group D: Proposed Technical Solution */}
      <tr className="bg-muted/60">
        <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold
          text-muted-foreground tracking-wide uppercase">
          D. Proposed Technical Solution
        </td>
      </tr>
      {[
        ["Exact Model Match (SSG-706/SSG-400/SSGAN)", "8", "✓ 8", "Alt brand 5", "✓ 8", "Alt brand 5", "✓ 7"],
        ["Site Survey Report Submitted",              "4", "✓ 3", "✗ 0",         "✓ 4", "✗ 0",         "✓ 2"],
        ["Installation Methodology",                  "5", "✓ 4", "Basic 4",     "✓ 5", "Basic 4",     "✓ 4"],
        ["Post-Installation Test Plan",               "3", "— 2", "— 6",         "✓ 2", "— 5",         "✗ 3"],
        ["Sub-Total D",                               "20", "17", "15",          "19",  "14",           "16"],
      ].map(/* same render pattern */)}

      {/* Row group E: BOQ Compliance */}
      <tr className="bg-muted/60">
        <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold
          text-muted-foreground tracking-wide uppercase">
          E. Compliance to BOQ Specifications
        </td>
      </tr>
      {[
        ["All 4 BOQ Line Items Priced",      "6", "✓ 6", "Item 3 clubbed ✗ 4", "✓ 6", "✓ 5", "✓ 6"],
        ["GST Explicitly Included",          "5", "✓ 4", "✓ 4",                "✓ 5", "✗ GST extra 3", "✓ 5"],
        ["No Conditional Clauses",           "4", "✓ 4", "Conditional ✗ 4",    "✓ 4", "Partial 5",     "✓ 3"],
        ["Sub-Total E",                      "15","14",  "12",                  "15",  "13",             "14"],
      ].map(/* same render pattern */)}

      {/* Row group F: Financial Proposal */}
      <tr className="bg-muted/60">
        <td colSpan={7} className="px-3 py-1.5 text-xs font-semibold
          text-muted-foreground tracking-wide uppercase">
          F. Financial Proposal
        </td>
      </tr>
      {[
        ["Quoted Amount (₹)",          "—",  "5,12,400", "4,88,200 (L1)", "5,21,800 (L3)", "4,96,500 (L2)", "5,08,900 (L4)"],
        ["L1 Score (Lowest = 10 pts)", "10", "8",        "10",            "7",             "9",             "8"],
        ["Sub-Total F",                "10", "8",        "10",            "7",             "9",             "8"],
      ].map(/* same render pattern */)}

      {/* GRAND TOTAL ROW */}
      <tr className="bg-foreground text-background font-bold
                     border-t-2 border-foreground">
        <td className="px-3 py-3 sticky left-0 bg-foreground text-background
                       text-sm">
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
          <td key={i}
            className={`px-3 py-3 text-center text-lg
              ${v.winner ? "bg-success text-white" : "text-background"}`}>
            <div className="font-bold">{v.score}</div>
            <div className="text-xs font-normal opacity-80">{v.rank}</div>
          </td>
        ))}
      </tr>

    </tbody>
  </table>
</div>

── BLOCK 5: WINNER RECOMMENDATION CARD ─────────────────
<div className="border border-success bg-success/5 rounded-xl p-4 mb-4">
  <div className="flex items-start gap-3">
    <div className="w-10 h-10 rounded-full bg-success/20 flex items-center
                    justify-center flex-shrink-0">
      <Trophy className="w-5 h-5 text-success" />
    </div>
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
        <p className="text-sm font-semibold text-foreground">
          Recommended for Award: ShieldNet Infrastructure Ltd., Pune
        </p>
        <span className="text-xs bg-success text-white px-2 py-0.5
                         rounded-full font-medium">
          96 / 100
        </span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        ShieldNet Infrastructure Ltd. achieved the highest technical
        evaluation score of 96/100. They are DCW&E enlisted under both
        Composite and BIM categories, submitted 5 completed similar works
        with all supporting documentation, proposed exact BOQ-specified
        models (SSG-706, SSG-400, SSGAN8025, SSGAN8026), and provided
        a detailed site survey with floor-plan signal coverage map.
        Their financial bid of ₹5,21,800 is within acceptable range of
        the estimate of ₹5,34,000. Although Kiran Telecom is L1 at
        ₹4,88,200, their overall technical score of 79/100 — combined
        with incomplete BOQ compliance and no site survey — does not
        justify award on financial grounds alone. Award to ShieldNet
        is recommended subject to TCEC approval and negotiation on
        financial bid.
      </p>
      <div className="flex items-center gap-3 mt-3 flex-wrap">
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-success" />
          DCW&E Composite + BIM
        </span>
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-success" />
          5 similar works verified
        </span>
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-success" />
          Exact model compliance
        </span>
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-success" />
          Full documentation submitted
        </span>
      </div>
    </div>
  </div>
</div>

── BLOCK 6: DISQUALIFICATION NOTES ─────────────────────
<div className="bg-warning/5 border border-warning/30 rounded-lg p-3 mb-4">
  <p className="text-xs font-semibold text-warning flex items-center gap-1.5 mb-2">
    <AlertCircle className="w-3.5 h-3.5" />
    Compliance Risks Flagged
  </p>
  <ul className="space-y-1.5 text-xs text-muted-foreground">
    <li className="flex items-start gap-2">
      <span className="text-destructive font-bold mt-0.5">●</span>
      <span><strong>V2 Kiran Telecom:</strong> Conditional clause noted
        in proposal — liable for rejection per Para 6 of Tender Enquiry.
        TCEC to decide.</span>
    </li>
    <li className="flex items-start gap-2">
      <span className="text-warning font-bold mt-0.5">●</span>
      <span><strong>V4 Bharat Wireless:</strong> GST quoted as "extra" —
        violates Para 7 of Tender Enquiry. May be liable for rejection.
        TCEC to review.</span>
    </li>
    <li className="flex items-start gap-2">
      <span className="text-warning font-bold mt-0.5">●</span>
      <span><strong>V2 Kiran Telecom:</strong> Hard copies received
        after due date — non-bonafide tender, Price Bid not to be
        opened per NIT Para 15(b)(iii).</span>
    </li>
  </ul>
</div>

── BLOCK 7: ACTION ROW ──────────────────────────────────
<div className="flex items-center gap-2 pt-3 border-t border-border
                flex-wrap">
  <Button variant="ghost" size="sm"
    className="h-7 text-xs text-muted-foreground gap-1">
    <ThumbsUp className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="sm"
    className="h-7 text-xs text-muted-foreground gap-1">
    <ThumbsDown className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="sm"
    className="h-7 text-xs text-muted-foreground gap-1">
    <Copy className="w-3.5 h-3.5" /> Copy
  </Button>
  <Button variant="outline" size="sm"
    className="h-7 text-xs gap-1 ml-1">
    <Download className="w-3.5 h-3.5" /> Export Scorecard
  </Button>
  <span className="text-xs text-muted-foreground ml-auto">
    6 documents · 5 vendors evaluated · {timestamp}
  </span>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 6 — TRIGGER & DETECTION LOGIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add Use Case 2 detection to getResponseForMessage():

if (
  attachedFiles.length >= 3 ||
  lower.includes("evaluate") ||
  lower.includes("scorecard") ||
  lower.includes("technical proposal") ||
  lower.includes("vendor") ||
  lower.includes("comparative")
) {
  return useCaseTwoResponse;
}

Also: when the "Compare 2 documents" chip is clicked,
it should trigger Use Case 2 (multi-vendor evaluation),
not the generic comparison flow.
Update the chip's handleChipClick to:
  setAttachedFiles(useCaseTwoFiles);
  setInputText("Evaluate all 5 vendor technical proposals...");
  handleSend();

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 7 — NEW IMPORTS NEEDED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add to existing imports:
- Trophy, Download from "lucide-react"
  (AlertCircle, CheckCircle, Copy, ThumbsUp,
   ThumbsDown, FileText already exist)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DO NOT CHANGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Use Case 1 logic or response
- STATE A (home screen)
- New Chat reset logic
- CreatorShell.tsx
- Any admin role files
- CSS variables (no hardcoded hex)
- Existing generic response renderer