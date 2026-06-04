Design the “Compare (Delta Analysis)” screen (Step 6) in the RFP Generation Workflow of a dark-themed enterprise application:

“GenAI Document System”

--------------------------------------------------
OBJECTIVE
--------------------------------------------------
Create a fully populated comparison UI where:
- The system compares a Generated RFP with a Legacy RFP
- Differences are visually highlighted
- User can analyze improvements and compliance changes

IMPORTANT:
Do NOT create an empty UI.
Preload the UI with BOTH documents (provided below).

--------------------------------------------------
LAYOUT STRUCTURE (NO OVERLAP, NO HORIZONTAL SCROLL)
--------------------------------------------------

[ Header: Stepper + Title ]
[ RFP Selection Bar ]
[ Split Comparison View (2 columns) ]
[ Insights Panel (optional right or floating) ]
[ Bottom Action Bar ]

--------------------------------------------------
HEADER
--------------------------------------------------

Title:
“Delta Analysis & Comparison”

Subtext:
“Compare generated RFP with legacy documents to identify additions, deletions, and compliance improvements.”

--------------------------------------------------
TOP — RFP SELECTION BAR
--------------------------------------------------

LEFT:
Dropdown (pre-selected):
“Legacy Naval Communications RFP 2021”

RIGHT:
Info Card:
- Title: Legacy Naval Communications RFP 2021
- Type: Equipment Procurement
- Classification: INTERNAL
- Summary: “Baseline communication upgrade with limited security and integration capabilities”

Toggle switches:
- Highlight Differences → ON
- Show Only Changes → OFF

--------------------------------------------------
MAIN — SPLIT SCREEN COMPARISON
--------------------------------------------------

LEFT PANEL:
Title: “Generated RFP (Current)”
Badge: RESTRICTED

RIGHT PANEL:
Title: “Legacy RFP (2021)”
Badge: INTERNAL

Both panels:
- Scroll independently
- Section-aligned
- Sticky section headers

--------------------------------------------------
PRELOAD GENERATED RFP (LEFT PANEL)
--------------------------------------------------

REQUEST FOR PROPOSAL (RFP)
Procurement of Naval Communication Equipment

1. Executive Summary
The Naval Communications Division invites proposals from qualified vendors for the procurement, installation, and integration of advanced naval communication systems. The objective is to modernize existing communication infrastructure to enhance operational efficiency, security, and interoperability across naval units.

2. Project Background and Objectives
Objectives:
- Enhance secure communication capabilities across naval fleets
- Ensure interoperability with existing defence systems
- Improve reliability and redundancy
- Comply with defence encryption standards

3. Scope of Work
- Supply of secure communication systems
- Installation onboard vessels
- Integration with command systems
- FAT & SAT testing
- Training programs
- Maintenance support

4. Technical Requirements
- Frequency: 30 MHz – 2 GHz
- AES-256 encryption
- Multi-channel communication
- Environmental resilience

5. Compliance
- Defence-grade compliance required
- Air-gapped system operation
- Full traceability

6. Deliverables
- Equipment supply
- Installation reports
- Test reports
- Documentation
- Training
- Support

--------------------------------------------------
PRELOAD LEGACY RFP (RIGHT PANEL)
--------------------------------------------------

REQUEST FOR PROPOSAL (RFP)
Procurement of Naval Communication Equipment (Legacy — 2021)

1. Executive Summary
The Naval Communications Division invites proposals for procurement of communication equipment to support naval operations.

2. Project Background and Objectives
Objectives:
- Improve communication reliability
- Upgrade selected units

3. Scope of Work
- Supply radio units
- Basic installation
- Limited integration

4. Technical Requirements
- Frequency: 50 MHz – 1 GHz
- Basic encryption

5. Compliance
- Standard procurement compliance

6. Deliverables
- Equipment
- Basic documentation

--------------------------------------------------
DIFF HIGHLIGHTING (MANDATORY)
--------------------------------------------------

Apply visual diff:

GREEN → New content in Generated RFP
RED → Missing content vs legacy
YELLOW → Modified content
BLUE → Compliance improvements

Examples:
- AES-256 encryption → GREEN highlight
- Air-gapped compliance → BLUE highlight
- Expanded scope → GREEN
- Removed outdated specs → RED

--------------------------------------------------
INSIGHTS PANEL (RIGHT SIDE OR FLOATING)
--------------------------------------------------

Tabs:
1. Changes Summary
2. Compliance Gaps
3. Improvements

Populate with:

Changes Summary:
- Total Changes: 18
- Additions: 10
- Modifications: 5
- Deletions: 3

Compliance Insights:
- Encryption upgraded to AES-256
- Air-gap compliance added
- Traceability introduced

--------------------------------------------------
SECTION NAVIGATION (TOP OR LEFT MINI NAV)
--------------------------------------------------

Clickable sections:
- Executive Summary
- Objectives
- Scope
- Technical
- Compliance
- Deliverables

Click → scroll both panels in sync

--------------------------------------------------
BOTTOM ACTION BAR
--------------------------------------------------

LEFT:
← Previous

RIGHT:
- Export Comparison Report
- Accept Changes
- Continue to Finalization (Primary CTA)

--------------------------------------------------
UX REQUIREMENTS
--------------------------------------------------

- NO overlapping UI elements
- NO horizontal scroll
- Proper spacing
- Sticky headers
- Smooth scrolling
- Clear diff readability

--------------------------------------------------
VISUAL STYLE
--------------------------------------------------

- Dark enterprise theme
- Teal/green accents
- Clear typography hierarchy
- Clean, modern layout

--------------------------------------------------
EXPECTED OUTPUT
--------------------------------------------------

A fully populated, production-ready comparison screen similar to:
- Git diff viewer
- Legal contract comparison tools

Must clearly show:
✔ What changed
✔ What improved
✔ What was removed
✔ Compliance upgrades
