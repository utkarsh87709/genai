Design a “New Chat” experience inside the “Ask AI (Internal Corpus)” section of a dark-themed enterprise application:

“GenAI Document System”

--------------------------------------------------
OBJECTIVE
--------------------------------------------------

Enable users to:
1. Start a new chat session
2. Select reference documents from Knowledge Base
3. Interact with AI Assistant
4. Generate a new document (SLA Breach Penalty Notice)
5. View generated output in structured document format

IMPORTANT:
Preload the UI with realistic dummy data and show the FULL workflow including final generated document.

--------------------------------------------------
ENTRY POINT — ASK AI SCREEN
--------------------------------------------------

Top Right Action:
+ New Chat (Primary button)

On click:
→ Open a new chat workspace (fresh session)

--------------------------------------------------
NEW CHAT LAYOUT
--------------------------------------------------

3-PANEL LAYOUT (NO OVERLAP)

[ Left Panel — Knowledge Sources ]
[ Center Panel — Chat + Generated Output ]
[ Right Panel — Evidence / Citations ]

--------------------------------------------------
LEFT PANEL — KNOWLEDGE BASE SELECTOR
--------------------------------------------------

Title:
“Select Reference Documents”

Search bar:
“Search documents…”

Document list (multi-select):

1. Legacy Naval Communications RFP 2021
   - Type: RFP
   - Status: Awarded
   - Vendor: M/s MarineTech Systems Ltd.
   - Classification: INTERNAL

2. SLA Agreement — Naval Communications Project
   - Type: SLA Contract
   - Status: Active
   - Includes uptime, response time clauses

3. Defence Procurement Circular 17-B
   - Policy document

4. System Design Manual — Tactical Relay Unit
   - Technical reference

Selected Documents (pre-selected):
✔ Legacy Naval Communications RFP 2021
✔ SLA Agreement — Naval Communications Project

--------------------------------------------------
CENTER PANEL — CHAT INTERFACE
--------------------------------------------------

Header:
“AI Assistant — New Chat”

Chat History (Preloaded):

USER MESSAGE:
“Generate an SLA breach penalty notice for the awarded vendor based on the selected RFP and SLA agreement. The vendor has failed to meet uptime and response time commitments. Apply a 5% deduction on the total payable amount.”

--------------------------------------------------
AI RESPONSE (GENERATED OUTPUT)
--------------------------------------------------

Show structured response + document preview

Badge:
High Confidence | 6 Citations

TEXT RESPONSE:
“I have generated an SLA breach penalty notice based on the selected RFP and SLA agreement. The document includes contractual references, breach justification, and financial penalty calculation.”

--------------------------------------------------
GENERATED DOCUMENT (SHOW FULLY)
--------------------------------------------------

DOCUMENT TITLE:
SLA BREACH PENALTY NOTICE

Project:
Naval Communications Upgrade Project

Reference:
Contract awarded under Legacy Naval Communications RFP 2021

Vendor:
M/s MarineTech Systems Ltd.

--------------------------------------------------
1. Background
--------------------------------------------------
This notice is issued in reference to the contract awarded to M/s MarineTech Systems Ltd. under the Naval Communications Upgrade Project. The vendor is obligated to adhere to the Service Level Agreement (SLA) defined within the contract, including uptime guarantees and response timelines.

--------------------------------------------------
2. Nature of Breach
--------------------------------------------------
It has been observed that the vendor has failed to comply with the agreed SLA parameters:

- Failure to maintain minimum uptime of 99.5%
- Delayed response times exceeding defined thresholds
- Repeated service disruptions impacting operational readiness

These deviations constitute a breach of contractual SLA obligations.

--------------------------------------------------
3. Contractual Reference
--------------------------------------------------
As per Clause 4.2 and Clause 5.1 of the SLA Agreement:

“The vendor shall ensure uninterrupted service availability and adhere to defined response timelines. Any deviation shall result in financial penalties as per agreed terms.”

--------------------------------------------------
4. Penalty Imposed
--------------------------------------------------
In accordance with the SLA terms:

- A penalty of 5% of the total payable contract value is hereby imposed
- The deduction shall be applied in the upcoming payment cycle

--------------------------------------------------
5. Corrective Actions Required
--------------------------------------------------
The vendor is required to:

- Immediately restore SLA compliance
- Submit a root cause analysis report
- Implement corrective and preventive measures

--------------------------------------------------
6. Notice
--------------------------------------------------
Failure to comply with SLA obligations may result in further penalties or contract termination as per procurement guidelines.

--------------------------------------------------
7. Issuing Authority
--------------------------------------------------
Naval Communications Division  
Defence Procurement Authority  

--------------------------------------------------
DOCUMENT ACTIONS
--------------------------------------------------

Buttons:
- Edit Document
- Export DOCX
- Export PDF
- Send to Vendor
- Save to Drafts

--------------------------------------------------
RIGHT PANEL — EVIDENCE / CITATIONS
--------------------------------------------------

Title:
“Grounded Evidence”

Show:

[1] Legacy Naval Communications RFP 2021  
- Section: SLA Clause  
- Confidence: 94%  

[2] SLA Agreement — Naval Communications Project  
- Clause 4.2 (Uptime Requirement)  
- Clause 5.1 (Penalty Terms)  
- Confidence: 97%  

[3] Defence Procurement Circular 17-B  
- Compliance enforcement reference  

Each card:
- Title
- Snippet
- Confidence %
- “Open Source” button

--------------------------------------------------
BOTTOM INPUT BAR
--------------------------------------------------

Controls:
- Dropdown: Document Type → “SLA Notice”
- Toggles:
  ✔ Strict Citation
  ✔ Compliance-Aware
  ✔ Approved Sources

Input field:
“Ask AI to generate or modify document…”

Send button

--------------------------------------------------
INTERACTIONS TO SHOW
--------------------------------------------------

1. Clicking “New Chat” → resets conversation
2. Selecting documents → affects output
3. Chat → generates document
4. Document appears inline
5. Evidence panel updates dynamically

--------------------------------------------------
VISUAL STYLE
--------------------------------------------------

- Dark theme (consistent with system)
- Teal highlights for AI actions
- Clean document formatting
- Clear section hierarchy

--------------------------------------------------
EXPECTED OUTPUT
--------------------------------------------------

A complete AI-powered document creation experience where:

✔ User starts new chat  
✔ Selects reference documents  
✔ Inputs request  
✔ AI generates SLA penalty document  
✔ Output is structured, editable, and exportable  
✔ Evidence panel shows grounding  
