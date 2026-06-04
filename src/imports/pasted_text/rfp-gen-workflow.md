Design an advanced, high-fidelity workflow prototype for a defence-grade GenAI system focused specifically on:

“Procurement Workflow & RFP Generation using Internal Knowledge”

This is part of the GenAI-Based Automated Document Generation System — a secure, air-gapped, on-premise AI platform used in defence, government, and high-security engineering environments.

This prototype should visually demonstrate how a procurement officer or technical officer generates a Request for Proposal (RFP) using internal documents, legacy RFPs, policy circulars, and technical manuals — all within a secure, offline AI system.

The experience should feel:
- powerful
- structured
- compliant
- traceable
- guided but flexible
- highly trustworthy

It should NOT feel like a generic chatbot. It should feel like a mission-critical procurement intelligence system.

-----------------------------------
OBJECTIVE OF THIS FLOW
-----------------------------------

Design a complete step-by-step journey where a user:

1. Creates a procurement workspace
2. Selects and curates internal source materials
3. Defines procurement intent
4. Uses AI to generate an RFP
5. Validates compliance against policies
6. Reviews traceability and citations
7. Edits and finalizes the document
8. Submits for approval

This flow should be clearly visible across multiple connected screens.

-----------------------------------
VISUAL STYLE
-----------------------------------

Maintain consistency with Prompt 1:
- dark enterprise UI
- defence-grade design language
- structured panels
- minimal clutter
- strong hierarchy
- subtle animations implied

Add slightly more emphasis on:
- workflow progression
- step indicators
- validation states
- compliance awareness

-----------------------------------
SCREEN 1 — CREATE PROCUREMENT WORKSPACE
-----------------------------------

Design a screen where a user initializes a new procurement project.

Layout:
- Centered creation form or modal over dashboard
- Step indicator at top:
  “Step 1 of 5 — Define Procurement Context”

Fields:
- Workspace name:
  “Naval Communications Upgrade — RFP Draft”
- Department:
  Procurement / Engineering / Joint
- Project type:
  Equipment / Software / Infrastructure / Mixed
- Classification:
  Confidential / Restricted / Internal
- Objective:
  Short text area:
  “Upgrade communication systems across naval units with secure relay capability”

Options:
- Enable strict compliance mode (toggle ON by default)
- Enforce citation-only generation (toggle ON)
- Include legacy RFPs (checkbox)
- Include policy circulars (checkbox)

Buttons:
- Create Workspace
- Cancel

Right side panel:
- “What this workspace enables”
  - AI-assisted RFP drafting
  - Policy-compliant generation
  - Source-grounded outputs
  - Audit-ready documentation

-----------------------------------
SCREEN 2 — SOURCE SELECTION & CURATION
-----------------------------------

Design a powerful source selection interface.

Layout:
- Left: available knowledge base
- Center: selected sources
- Right: source details

Left panel:
- Filterable list:
  - Legacy RFPs
  - Policy Circulars
  - Technical Manuals
  - Compliance Checklists
  - Training Documents
- Search bar
- Filters:
  - classification
  - date
  - department
  - approval status

Each item shows:
- document name
- type
- classification
- last updated
- usage frequency
- “verified source” badge

Center panel:
- “Selected Sources for RFP Generation”
- Drag-and-drop area
- Grouping:
  - Policy Sources
  - Technical Sources
  - Reference RFPs

Right panel:
- Detailed preview of selected document
- Metadata
- Key sections extracted
- “Relevance score for current task”
- “Used in previous outputs”

Top banner:
- “All outputs will be grounded only in selected sources”

-----------------------------------
SCREEN 3 — DEFINE RFP STRUCTURE & INTENT
-----------------------------------

Design a guided configuration screen before generation.

Layout:
- Multi-step structured form

Sections:

1. Scope Definition
- Description of procurement scope
- Expected deliverables

2. Technical Requirements
- Input or select from existing sources
- Toggle:
  - auto-extract from manuals

3. Compliance Requirements
- Auto-detected policies listed
- Option to include/exclude

4. Evaluation Criteria
- Technical score
- Financial score
- Compliance score

5. Output Configuration
- RFP format template
- Level of detail (high / medium / detailed)
- Tone:
  - formal / highly formal / regulatory

Right side:
- Live preview of RFP outline
- Sections auto-building:
  - Introduction
  - Scope
  - Technical Requirements
  - Compliance
  - Evaluation
  - Terms

Bottom:
- Generate RFP button (primary CTA)

-----------------------------------
SCREEN 4 — AI GENERATION (LIVE STATE)
-----------------------------------

Design a dynamic generation screen.

Layout:
- Center: generation progress
- Left: sources used
- Right: validation preview

Center:
- Progress steps:
  - analyzing sources
  - extracting requirements
  - aligning policies
  - generating sections
- Animated progress bars
- “Grounded generation in progress”
- Show sample generated sections appearing in real time

Left:
- Sources actively used (highlighted)
- “Cited sections detected”

Right:
- Live compliance checks:
  - mandatory clauses present
  - missing references flagged
  - outdated policy detected

-----------------------------------
SCREEN 5 — GENERATED RFP REVIEW (CORE SCREEN)
-----------------------------------

This is the most important screen.

Layout:
- Left: section navigator
- Center: RFP document
- Right: traceability + compliance

Center:
- Fully structured RFP document
- Professional formatting
- Sections expandable
- Inline citations visible
- Highlighted policy-derived clauses

Buttons per section:
- Regenerate
- Expand
- Compare with source
- Add justification

Right panel:
1. Source citations
   - exact references
   - page numbers
   - snippet previews

2. Compliance validation
   - terminology alignment
   - clause completeness
   - policy match

3. Flags:
   - missing approval language
   - ambiguous requirement
   - unverified statement

4. Confidence score

Top bar:
- Save draft
- Export
- Submit for compliance review
- Compare with legacy RFP

-----------------------------------
SCREEN 6 — DELTA ANALYSIS / COMPARISON
-----------------------------------

Design a comparison interface.

Layout:
- Split screen

Left:
- generated RFP

Right:
- legacy RFP / policy

Highlight:
- additions
- deletions
- modifications

Insights panel:
- terminology differences
- policy deviations
- structural differences

-----------------------------------
SCREEN 7 — FINALIZATION & SUBMISSION
-----------------------------------

Design final approval flow.

Layout:
- Summary view

Sections:
- completeness score
- compliance score
- citation coverage
- risk flags

Checklist:
- all sections completed
- policy validated
- citations attached
- classification verified

Buttons:
- Submit for approval
- Export final version
- Lock document

-----------------------------------
KEY UX ELEMENTS TO EMPHASIZE
-----------------------------------

Across all screens, ensure:
- strong sense of control
- traceability everywhere
- visible grounding in internal sources
- compliance-first UX
- structured workflow (not freeform chat chaos)
- clear progression from input → output → validation

-----------------------------------
CONTENT EXAMPLES
-----------------------------------

Use realistic defence/procurement content:
- “Naval Communication System Upgrade RFP”
- “Defence Procurement Circular 17-B”
- “Legacy RFP — Secure Radio Systems 2021”
- “Compliance Checklist — Signal Integrity”
- “Technical Manual — Tactical Relay Unit”

-----------------------------------
QUALITY EXPECTATION
-----------------------------------

This must feel like:
- a real enterprise procurement system
- a high-value AI assistant embedded into workflow
- something that can be shown in a defence demo video

It should clearly communicate:
- time savings
- accuracy
- compliance
- security
- auditability

Design all screens cohesively with strong transitions and consistent components.