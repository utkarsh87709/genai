Design a corrected and unified workspace layout system for two modules in a defence-grade enterprise platform:

1. Ask AI
2. Drafts

Product:
“GenAI-Based Automated Document Generation System”

The current issues across both modules are:

- some supporting panels are taking too much space
- the right review / evidence panel is partially hidden or clipped
- some content is not visible
- horizontal access to content is broken
- users cannot scroll properly within sections
- layout feels rigid and overcrowded
- too many panels remain permanently expanded, reducing usable workspace

Your task is to redesign both modules so they feel like premium, production-ready enterprise workspaces with:

- collapsible supporting sections
- a stable central working area
- a fully visible right-side panel
- correct independent scrolling
- no clipped or inaccessible content

-----------------------------------
OVERALL OBJECTIVE
-----------------------------------

Create a consistent workspace pattern for BOTH Ask AI and Drafts where:

1. The CENTER MAIN WORK AREA always remains the primary focus
   - Ask AI: main chat / generation workspace
   - Drafts: main document editor

2. The RIGHT PANEL remains visible and usable
   - Ask AI: Evidence & Compliance
   - Drafts: Review / Sources / Comments

3. All OTHER SUPPORTING PANELS can be collapsed / expanded
   - to free space when needed
   - to improve focus
   - to prevent layout compression

4. No content is hidden, clipped, or unreachable
5. Scrolling works smoothly in every panel
6. Layout feels cohesive, responsive, and enterprise-grade

-----------------------------------
MASTER LAYOUT STRUCTURE
-----------------------------------

Use a controlled enterprise multi-panel layout:

[ GLOBAL APP SIDEBAR - fixed ]
[ SUPPORTING LEFT WORKSPACE PANEL - collapsible ]
[ MAIN CENTER WORKSPACE - primary ]
[ RIGHT REVIEW / EVIDENCE PANEL - always available, but optionally minimizable ]

Global left navigation remains fixed.
Top header remains fixed.

Only workspace content area manages internal layout and scrolling.

-----------------------------------
CRITICAL UX RULES
-----------------------------------

1. MAIN CENTER PANEL IS SACRED
- it must never be overly compressed
- it must always get priority width
- it must remain readable and usable at all times

2. RIGHT PANEL MUST NEVER BE CLIPPED
- it must remain fully visible inside viewport
- it must not disappear off-screen
- all right-panel content must be reachable by vertical scrolling
- no horizontal content loss

3. SUPPORTING PANELS SHOULD BE COLLAPSIBLE
- if a supporting panel is not critical at the moment, user should collapse it
- collapsing should give more width to the center workspace

4. NO HORIZONTAL BREAKAGE
- user should not need to “scroll right” to access broken content
- fix the layout so everything fits within a properly bounded viewport

-----------------------------------
MODULE 1 — ASK AI WORKSPACE
-----------------------------------

Design a refined Ask AI layout with these regions:

A. LEFT SUPPORTING PANEL (COLLAPSIBLE)
Purpose:
- workspace summary
- selected sources
- source filters
- source groups
- source collection controls

Behavior:
- expanded by default
- user can collapse to slim icon rail or narrow tab
- when collapsed, center panel expands
- panel header remains visible with expand/collapse button

Contents:
- workspace name
- classification badge
- Add Sources
- Filter Sources
- grouped sources:
  - technical manuals
  - legacy RFPs
  - policy circulars
  - compliance checklists

B. CENTER MAIN PANEL (NOT COLLAPSIBLE)
Purpose:
- main conversation / generation space
- prompt + structured AI response
- recommended sections
- assumptions
- compliance status
- sticky input at bottom

Behavior:
- this is the dominant panel
- long conversation and long generated responses must scroll vertically
- input stays sticky at bottom
- no clipping
- no floating detached layout

C. RIGHT REVIEW / EVIDENCE PANEL (VISIBLE + OPTIONALLY MINIMIZABLE)
Purpose:
- evidence and compliance
- cited sources
- source snippets
- page references
- compliance checks
- confidence indicators

Behavior:
- fully visible within viewport
- fixed width: approx 320–380px
- internal vertical scroll
- sticky header
- optional minimize to vertical tab
- when minimized, center panel expands
- when expanded, panel must not push content off-screen

-----------------------------------
MODULE 2 — DRAFTS WORKSPACE
-----------------------------------

Design a refined Drafts layout with these regions:

A. LEFT SUPPORTING PANEL (COLLAPSIBLE)
Purpose:
- document outline
- section completion
- progress
- section navigator
- add section

Behavior:
- expanded by default
- collapsible to slim section rail
- active section remains visible
- collapsing increases editor width

B. CENTER DOCUMENT EDITOR (NOT COLLAPSIBLE)
Purpose:
- main editing surface
- title, metadata, version, toolbar
- document content
- inline citations
- section-level controls
- long-form document editing

Behavior:
- primary width priority
- must be highly readable
- vertical internal scroll
- no clipping
- no forced squeezing by side panels
- supports deep scroll through long documents

C. RIGHT REVIEW PANEL (VISIBLE + OPTIONALLY MINIMIZABLE)
Purpose:
- source references
- compliance notes
- completeness
- comments / approvals / review thread

Behavior:
- always available
- fully visible within viewport
- internal vertical scroll
- sticky header with tabs if needed
- optional minimize to right-edge tab
- must never be cut off

-----------------------------------
COLLAPSIBLE PANEL BEHAVIOR (VERY IMPORTANT)
-----------------------------------

Design a reusable collapse/expand pattern for both modules.

For left supporting panels:
- default state: expanded
- collapsed state: slim vertical rail with icons / section labels
- smooth transition
- visible affordance to expand again

For right panels:
- default state: expanded
- optional minimized state: slim vertical tab labeled:
  - “Evidence”
  - “Review”
- clicking restores full panel
- minimized mode should give more space to center panel

Show the following states:
1. All panels expanded
2. Left panel collapsed
3. Right panel minimized
4. Both side panels reduced, center workspace in focus mode

-----------------------------------
SCROLL ARCHITECTURE (CRITICAL FIX)
-----------------------------------

Implement proper independent scrolling.

Global app shell:
- left global nav fixed
- top header fixed

Workspace level:
- left supporting panel scrolls independently
- center main workspace scrolls independently
- right panel scrolls independently

Rules:
- do NOT rely on full page scroll for module content
- each panel must have its own vertical overflow behavior
- all content must be reachable
- no frozen panels
- no scroll lock
- no clipped bottom content

Important:
There should be NO need to horizontally scroll to see content that belongs inside the screen.
The layout must fit the viewport properly.

-----------------------------------
RIGHT PANEL FIXES (IMPORTANT)
-----------------------------------

The current right panel is broken in both modules.
Fix these issues:

- panel partially hidden on right side
- content inaccessible
- cards extending outside visible area
- no scroll to reveal lower content
- layout exceeding screen width

Correct behavior:
- panel width constrained
- content cards fully visible
- internal scrolling enabled
- consistent padding
- sticky header
- bottom content reachable
- no clipping at right edge

-----------------------------------
VISUAL CONTINUITY
-----------------------------------

Make the whole workspace feel like one connected system.

Fix:
- panel heights align properly
- shared top alignment across columns
- consistent column gutters
- same radius, border, spacing language
- no random floating card appearance
- no broken continuity between toolbar, content, and side panels

Use:
- enterprise dark theme
- subtle separators
- restrained borders
- strong grid system
- consistent spacing rhythm

-----------------------------------
RESPONSIVE / WIDTH PRIORITY RULES
-----------------------------------

Use width priority logic:

1. center panel gets priority
2. right panel stays visible within safe width
3. left panel collapses first when space is constrained
4. right panel minimizes second if needed
5. center panel never becomes unusably narrow

This is very important.
Do not let secondary panels break the main work area.

-----------------------------------
INTERACTION STATES TO SHOW
-----------------------------------

Design realistic before/after states for both Ask AI and Drafts:

ASK AI
- default expanded layout
- left sources collapsed
- right evidence minimized
- long response with internal scrolling
- many citations in right panel with internal scrolling

DRAFTS
- default editor layout
- left outline collapsed
- right review minimized
- deep document scroll
- long comments / sources list in right panel with internal scrolling

-----------------------------------
MICRO UX DETAILS
-----------------------------------

Add:
- sticky panel headers
- collapse/expand chevrons
- subtle resize affordances (optional)
- scroll shadows at top/bottom
- visible active section highlight
- persistent access to key actions
- strong empty / populated / deep-scroll states

-----------------------------------
DESIGN PRINCIPLES
-----------------------------------

- center workspace first
- supporting panels should be flexible
- right panel must always be usable
- no hidden content
- no horizontal clipping
- no frozen sections
- no unstable layout

-----------------------------------
QUALITY EXPECTATION
-----------------------------------

This must feel like:
- a premium enterprise multi-panel workspace
- a defence-grade operational UI
- a stable, production-ready system

The result should clearly solve:
- panel crowding
- clipping
- missing content
- non-scrollable regions
- lack of focus
- lack of flexibility

Design both Ask AI and Drafts using the same layout logic and interaction language so the product feels consistent across modules.