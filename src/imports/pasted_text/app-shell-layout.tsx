Design and fix the global application shell for a dark-theme enterprise platform called:

“GenAI Document System”

The current issue:
The left menu/sidebar is always expanded and the application does not respond well when the sidebar needs to collapse. When the sidebar is collapsed, the rest of the UI must expand and reflow properly without breaking, overlapping, clipping, or leaving empty unused space.

Create a robust, production-grade responsive layout system where the LEFT SIDEBAR is COLLAPSIBLE and ALL modules remain stable and responsive when the sidebar changes state.

This must apply across the entire application, including:
- Home
- Workspaces
- Knowledge Base
- Ingestion
- Ask AI
- Compare
- Generate
- Drafts
- Traceability
- Audit Trail
- Any Admin / Settings / Governance / Operations modules

--------------------------------------------------
OBJECTIVE
--------------------------------------------------

Create a universal responsive app shell with:

1. Expanded Sidebar state
2. Collapsed Sidebar state
3. Smooth transition between both
4. Main content area automatically resizing
5. No broken layouts in any module
6. No overlaps, clipped panels, or horizontal scroll caused by sidebar changes

This should feel like a polished enterprise product similar to:
- Palantir-style operational platforms
- high-end SaaS admin consoles
- modern command center interfaces

--------------------------------------------------
PRIMARY REQUIREMENT
--------------------------------------------------

The LEFT SIDEBAR must be collapsible.

When COLLAPSED:
- Only icons remain visible
- Labels are hidden
- Product branding can reduce to a compact icon
- Main content expands automatically
- Every screen/module must reflow cleanly

When EXPANDED:
- Full logo + title visible
- Icon + label navigation visible
- Section group labels visible

--------------------------------------------------
SIDEBAR BEHAVIOR
--------------------------------------------------

Design the sidebar with 2 states:

STATE A — EXPANDED
- Width: approx 260–300px
- Show:
  - logo
  - product title (“GenAI Document”)
  - subtitle (“Defence System”)
  - section headers:
    MAIN
    TOOLS
    GOVERNANCE
    OPERATIONS
  - icon + label for nav items

STATE B — COLLAPSED
- Width: approx 72–88px
- Show:
  - logo icon only
  - navigation icons only
  - active item highlight
- Hide:
  - product subtitle
  - menu labels
  - section header text (optional replace with subtle dividers)
- Tooltips on hover for every icon

Include:
- a collapse/expand toggle button at top-left of sidebar
- smooth animation between states

--------------------------------------------------
GLOBAL LAYOUT RULES
--------------------------------------------------

Use a stable application layout:

[ Collapsible Sidebar ] [ Main App Content ]

And inside Main App Content:

[ Fixed Top Header ]
[ Responsive Page Content ]

Rules:
- Sidebar width change must trigger content reflow
- Main content width must recalculate automatically
- No absolute-positioned elements should remain stuck in old positions
- No module should depend on fixed offsets that break when sidebar collapses

--------------------------------------------------
RESPONSIVE CONTENT BEHAVIOR
--------------------------------------------------

When sidebar collapses:
- Main content expands leftward
- Cards, panels, forms, editors, comparison layouts, and chat windows must resize smoothly
- Gaps should close naturally
- No oversized empty margin should remain where sidebar was expanded

When sidebar expands:
- Content shifts back gracefully
- No jumpy or broken transitions

--------------------------------------------------
MODULE-BY-MODULE REQUIREMENT
--------------------------------------------------

Show responsive examples for ALL major modules:

1. HOME DASHBOARD
- Quick action cards should reflow correctly
- Compliance cards, workspace cards, and operational cards must resize or wrap gracefully

2. WORKSPACES
- Workspace cards / grids should expand and contract cleanly

3. KNOWLEDGE BASE
- Tables, filters, and cards must stay aligned
- Search/filter bars must resize properly

4. INGESTION
- Upload sections, metadata forms, processing pipeline blocks must reflow correctly

5. ASK AI
- Sources panel, center chat panel, and evidence panel must adapt to new content width
- If sidebar collapses, chat should gain space
- No clipping of right evidence panel

6. COMPARE
- Split-screen comparison must remain aligned
- Insights panel must remain visible and scrollable
- No horizontal scroll caused by sidebar transition

7. GENERATE
- Workflow stepper, forms, progress trackers, and pipeline states must stay centered and aligned

8. DRAFTS
- Outline panel, editor, and review panel must all remain responsive
- Editor should gain space when sidebar collapses

9. TRACEABILITY
- Evidence chains, graphs, source cards, and tables must reflow properly

10. AUDIT TRAIL
- Timeline, filters, and detail panels must resize without clipping

11. SETTINGS / ADMIN / POLICY / GOVERNANCE
- Config panels, switches, tables, and analytics cards must remain stable

--------------------------------------------------
RESPONSIVE RULES FOR COMPLEX 3-PANEL SCREENS
--------------------------------------------------

For modules like Ask AI, Drafts, and Compare:

Expanded sidebar state:
- Sidebar visible with labels
- Content uses remaining width

Collapsed sidebar state:
- Main content expands
- Left support panels may stay same width or become slightly wider
- Center panel should gain priority width
- Right panel must remain visible
- No horizontal overflow

If needed:
- secondary panels may collapse before content breaks
- but main content should always remain readable

--------------------------------------------------
DESIGN SYSTEM RULES
--------------------------------------------------

Enforce these rules globally:

1. Use fluid layout containers
- flex or grid based
- no hard-coded page offsets tied to expanded sidebar width

2. Use width tokens
- expanded sidebar width
- collapsed sidebar width
- content max widths
- adaptive gutters

3. Use consistent spacing
- 24px outer padding desktop
- 16–24px gutters between sections
- same vertical rhythm

4. Use responsive cards
- cards should stretch or wrap, not break

5. Use sticky top header
- header remains fixed regardless of sidebar state

--------------------------------------------------
TRANSITION BEHAVIOR
--------------------------------------------------

Design the actual interaction between states:

On click collapse:
- Sidebar animates inward
- Labels fade or slide away
- Main content smoothly expands
- No element jumps unpredictably

On click expand:
- Sidebar returns to full width
- Labels reappear
- Content shifts smoothly

Transition should feel:
- premium
- controlled
- enterprise-grade
- subtle, not flashy

--------------------------------------------------
VISUAL DETAILS
--------------------------------------------------

Collapsed sidebar should still feel polished:
- active item glow or filled background
- icon tooltips
- subtle divider lines
- compact but elegant branding

Expanded sidebar should match existing UI:
- same dark theme
- same active state styling
- same section grouping

--------------------------------------------------
ERRORS TO AVOID
--------------------------------------------------

Do NOT:
- leave empty dead space when sidebar collapses
- let cards overlap
- break panel layouts
- clip content
- create horizontal scroll
- keep main content fixed at old width
- let right panels disappear
- let forms or tables extend beyond viewport

--------------------------------------------------
SHOW THESE STATES EXPLICITLY
--------------------------------------------------

Create side-by-side or sequential examples showing:

1. Home screen with expanded sidebar
2. Home screen with collapsed sidebar
3. Ask AI with expanded sidebar
4. Ask AI with collapsed sidebar
5. Drafts with expanded sidebar
6. Drafts with collapsed sidebar
7. Compare with expanded sidebar
8. Compare with collapsed sidebar

Make sure the user can clearly see that the app remains stable in all cases.

--------------------------------------------------
QUALITY EXPECTATION
--------------------------------------------------

This must feel like:
- a real production-ready responsive application shell
- a premium enterprise product
- a stable UI framework across all modules

The final result should clearly prove:
- the sidebar is collapsible
- the entire product is responsive
- no module breaks when sidebar state changes
- all layouts remain clean, aligned, and usable