Design a corrected and polished UI for the “Drafts” module in a defence-grade enterprise platform:

“GenAI-Based Automated Document Generation System”

The Drafts section is used for reviewing, editing, validating, and finalizing formal generated documents such as:
- SRD
- SDD
- ICD
- RFP
- Compliance documents
- Policy documents

Current problems to fix:
- The document editor in the center is getting visually cut or constrained
- The left outline panel, center editor, and right review panel are not balanced
- The layout feels broken when scrolling deeper into the draft
- Content continuity is weak
- The editor does not feel like a proper document authoring workspace
- The right review/comments panel feels detached
- The document canvas is not getting enough space or visual priority

Your task is to redesign this screen so it feels like a premium, production-ready enterprise document drafting environment.

-----------------------------------
OBJECTIVE
-----------------------------------

Create a cohesive document editing workspace where:

1. The left outline panel is stable and usable
2. The center document editor is the clear primary focus
3. The right review panel supports editing without overpowering the editor
4. Long documents are easy to scroll and review
5. The entire layout feels continuous, balanced, and editorial

This should feel like:
- a high-end enterprise document system
- a regulated document preparation workspace
- a controlled defence-grade editing environment

-----------------------------------
CORE LAYOUT STRUCTURE
-----------------------------------

Use a structured 3-panel editing layout:

[ LEFT OUTLINE PANEL ] [ CENTER DOCUMENT EDITOR ] [ RIGHT REVIEW / SOURCE / COMMENT PANEL ]

The layout must be balanced and aligned.

Recommended proportions:
- Left outline: 260–320px
- Center editor: dominant / flexible / minimum 700px usable width
- Right review panel: 320–380px

Top global header remains fixed.
Left global navigation remains fixed.

ONLY the drafting workspace area should manage internal scrolling.

-----------------------------------
KEY FIXES REQUIRED
-----------------------------------

1. CENTER EDITOR MUST BE THE PRIMARY FOCUS
- Give the document editor significantly more visual width and importance
- The document must never feel squeezed between side panels
- Long-form text must remain highly readable

2. NO CONTENT CUTTING OR CROPPING
- Document text should wrap naturally
- No horizontal clipping
- No hidden paragraphs
- No panel overlap

3. BETTER PANEL BALANCE
- Left outline and right review should support, not dominate
- Editor should visually sit in the center as the main authoring canvas

4. STRONG CONTINUITY
- The toolbar, document canvas, and section editing controls should feel like one continuous editing system
- Avoid disconnected floating cards

-----------------------------------
LEFT PANEL — DOCUMENT OUTLINE
-----------------------------------

Design a structured outline panel for navigating the document.

Contents:
- Document Outline title
- Progress indicator
- Section completion summary
- Expandable hierarchy:
  - Executive Summary
  - Project Background
  - Technical Requirements
  - Scope of Work
  - Compliance Requirements
  - Evaluation Criteria
  - Submission Guidelines
- Status icons:
  - complete
  - in progress
  - needs review
  - missing
- Add Section button at bottom

Behavior:
- panel scrolls independently
- outline remains usable for long documents
- active section is highlighted
- clicking a section jumps the editor to that section

Fix visual issues:
- clean indentation
- consistent spacing
- no oversized gaps
- progress bars aligned

-----------------------------------
CENTER PANEL — DOCUMENT EDITOR (MOST IMPORTANT)
-----------------------------------

This is the core drafting canvas.

It should feel like:
- a real editorial workspace
- formal, readable, and high-trust
- optimized for long technical / official documents

Structure:
1. Document Header
   - Document title
   - Version
   - Last edited
   - Classification badge
   - Auto-save status
   - Toolbar actions:
     - Save Draft
     - Export DOCX
     - Export PDF
     - Preview
     - Submit for Review
     - Lock Draft

2. Document Canvas
   - Clean document body
   - Generous reading width
   - Strong typographic hierarchy
   - Sections and subsections
   - Inline citations
   - AI-generated markers where relevant
   - Section status tags
   - Formal document layout

3. Section-level Actions
   - Rewrite Formal
   - Expand from Source
   - Add Compliance Reference
   - Compare Against Previous Version
   - Regenerate Section

4. Sticky subsection toolbar (optional)
   - appears while editing

Rules:
- long documents must scroll naturally
- editor content must be fully visible at all times
- no clipping at bottom or right edges
- maintain comfortable reading column width
- use proper padding on both sides

Important:
The document editor should look more like a premium authoring surface than a dashboard card.

-----------------------------------
RIGHT PANEL — REVIEW / SOURCE / COMMENTS INSPECTOR
-----------------------------------

Design a right-side review panel that supports the editor without overwhelming it.

Tabs or stacked sections:
1. Source References
   - referenced source cards
   - page number
   - snippet preview
   - classification
   - open source action

2. Compliance Notes
   - terminology normalized
   - mandatory clauses present
   - flagged policy issues
   - missing review items

3. Section Completeness
   - content quality
   - citation coverage
   - traceability completeness

4. Comments / Review Thread
   - reviewer name
   - timestamp
   - note
   - status:
     - open
     - resolved
     - needs revision

Behavior:
- panel scrolls independently
- sticky header inside the panel
- does not push or compress editor width too much

Optional:
- allow collapse/expand of right panel
- minimized mode for more writing focus

-----------------------------------
SCROLL BEHAVIOR (CRITICAL)
-----------------------------------

Implement correct independent scroll behavior:

- Global sidebar stays fixed
- Top app header stays fixed
- Left outline panel scrolls independently
- Center document editor scrolls independently
- Right review panel scrolls independently

Very important:
- The editor must remain fully navigable even for very long documents
- No scroll locking
- No frozen panels
- No clipped bottom content

Show at least two states:
1. Top of document
2. Deep scroll inside section 3 or 4

In both states:
- layout remains stable
- editor remains primary
- side panels remain usable

-----------------------------------
VISUAL CONTINUITY FIXES
-----------------------------------

The screen must feel like one unified document workspace.

Fix:
- panel edges align vertically
- spacing between columns is consistent
- toolbar aligns with document canvas
- no detached floating containers
- comments panel and editor should feel like parts of the same review workflow

Use:
- subtle separators
- restrained borders
- consistent corner radius
- strong internal rhythm

-----------------------------------
TYPOGRAPHY & READABILITY
-----------------------------------

Prioritize readability for long-form official documents.

Use:
- clear section headings
- smaller metadata text
- comfortable body text line height
- readable column width
- strong spacing between paragraphs and subsections

The document should feel suitable for:
- engineering teams
- procurement teams
- certification officers
- governance reviewers

-----------------------------------
INTERACTION STATES TO SHOW
-----------------------------------

Design multiple realistic states:

STATE 1 — Draft Editing
- user editing an SRD
- section is in progress

STATE 2 — Review Mode
- comments visible
- compliance warning on one section

STATE 3 — Deep Scroll
- inside technical requirements section
- right panel still usable
- outline still highlights current location

STATE 4 — Focus Mode (optional)
- right panel collapsed
- editor expands for concentrated writing

-----------------------------------
CONTENT EXAMPLES
-----------------------------------

Use realistic defence-grade content examples such as:
- “System Requirements Document — Naval Communications Upgrade”
- “Executive Summary”
- “3. Technical Requirements”
- “3.1 Frequency and Power Specifications”
- “3.2 Encryption and Security”
- “Section 3.2 needs policy review”
- “Terminology normalized”
- “Mandatory clauses present”

-----------------------------------
DESIGN PRINCIPLES
-----------------------------------

- editor first
- review second
- navigation third
- no broken continuity
- no clipped content
- no unstable layout
- must feel serious, official, and enterprise-grade

-----------------------------------
QUALITY EXPECTATION
-----------------------------------

This must feel like:
- a premium regulated document editor
- a defence-ready drafting and review system
- a real product, not a rough dashboard composition

The final UI should be:
- balanced
- readable
- scrollable
- continuous
- structured
- production-ready