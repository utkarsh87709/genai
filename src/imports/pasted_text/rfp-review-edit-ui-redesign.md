Fix and redesign the “Review & Edit” UI in the RFP Generation Workflow (Step 5) of a dark-theme enterprise defence application called:

“GenAI Document System”

CURRENT ISSUES TO FIX (CRITICAL)
--------------------------------------------------
1. Left “Document Outline” panel does NOT collapse properly
2. Clicking outline items does NOT scroll/anchor to document sections
3. Right panel is partially hidden and requires horizontal scrolling
4. Layout has overlapping elements across panels
5. Main document editor does not properly support editing (pen icon is non-functional)
6. Overall layout feels broken and not grid-aligned

Your task is to FIX these issues and redesign the UI with a clean, stable, responsive layout.

--------------------------------------------------
LAYOUT REQUIREMENTS (MANDATORY FIX)
--------------------------------------------------

Use a STRICT 3-column layout with NO horizontal overflow:

[ Left Panel ] [ Main Editor ] [ Right Panel ]

- Entire layout MUST fit within viewport width
- NO horizontal scrolling allowed
- Panels must resize properly using flex/grid

Recommended widths:
- Left Panel: 280–320px (collapsible → 60px when collapsed)
- Main Editor: flexible (min 700px)
- Right Panel: 320–360px (fixed, always visible)

Use:
- CSS Grid or Flexbox with `overflow: hidden` on container
- Each panel must have independent vertical scroll (`overflow-y: auto`)

--------------------------------------------------
LEFT PANEL — DOCUMENT OUTLINE (FIX COLLAPSE + ANCHOR)
--------------------------------------------------

Fix behavior:

1. COLLAPSE FUNCTION
- Add a clear collapse toggle (chevron icon)
- On click:
  → Panel shrinks to icon-only rail (≈ 60px)
  → Only icons visible (no text)
  → Hover expands temporarily OR click to expand fully

2. ANCHOR NAVIGATION (IMPORTANT)
- Clicking a section (e.g., “3. Scope of Work”) must:
  → Smooth scroll to that section in main editor
  → Highlight the selected section in both:
     - outline
     - document

- Use scroll linking:
  → IntersectionObserver OR scroll spy
  → Active section auto-updates while scrolling

3. VISUAL STATES
- Active section → highlighted (accent border or glow)
- Completed → green check
- Warning → amber icon

4. STRUCTURE
- Title: Document Outline
- Progress bar
- Section list (1–10)

--------------------------------------------------
MAIN PANEL — DOCUMENT EDITOR (FIX EDITING)
--------------------------------------------------

This is the core fix.

1. REMOVE STATIC TEXT BEHAVIOR
- Convert document into TRUE editable content

2. EDIT MODE (on pen icon click)
When user clicks edit (pen icon):
- Section becomes editable
- Show inline editing toolbar:
  - Bold, Italic, Bullet list
  - Add clause
  - Delete section
  - Rewrite (AI)
  - Expand
- Show editable text cursor

3. SUPPORT:
- Add new text
- Delete text
- Modify paragraphs
- Add bullet points
- Edit headings

4. EDIT STATES
- Normal → Read mode
- Editing → Highlighted section with border + subtle glow
- Save indicator: “Editing…” → “Saved”

5. SECTION TOOLBAR (on hover or selection)
- ✏ Edit
- ✨ Rewrite
- ➕ Add content
- 🗑 Delete
- 📎 Add citation

6. DOCUMENT UX
- Proper spacing (no cramped text)
- Clear hierarchy:
  H1 → Title
  H2 → Section
  H3 → Subsection

7. REMOVE OVERLAP
- Ensure:
  → Header actions do NOT overlap content
  → Sticky toolbar does not cover document

--------------------------------------------------
RIGHT PANEL — FIX VISIBILITY & LAYOUT
--------------------------------------------------

CURRENT ISSUE: Not fully visible → FIX COMPLETELY

1. MUST ALWAYS BE VISIBLE
- No horizontal scroll required
- Panel pinned to right

2. STRUCTURE
Tabs:
- Sources
- Compliance
- Quality
- Comments

3. SCROLL FIX
- Panel must have:
  `height: 100%`
  `overflow-y: auto`

4. CONTENT CARDS
Each source card:
- Title
- Classification badge
- Snippet
- Confidence %
- “Open Source” button

5. PANEL BEHAVIOR
- Sticky header tabs
- Independent scroll
- Optional collapse to slim icon rail

--------------------------------------------------
TOP TOOLBAR — FIX OVERLAPPING
--------------------------------------------------

Current issue: buttons overlap / misaligned

Fix:

- Use a single horizontal toolbar row:
  Left:
    Save Draft
    Export DOCX
    Export PDF
    Preview

  Right:
    Submit for Review
    Continue to Compare (Primary CTA)

- Add spacing + alignment
- Prevent wrapping into multiple layers
- Sticky but NOT overlapping content

--------------------------------------------------
GLOBAL FIXES (IMPORTANT)
--------------------------------------------------

1. REMOVE ALL OVERLAPPING
- No panel should overlap another
- Use proper z-index layering only for modals

2. CONTAINER RULES
- Parent container:
  `display: flex`
  `width: 100%`
  `overflow: hidden`

3. EACH PANEL:
- `overflow-y: auto`
- NOT `overflow-x`

4. RESPONSIVENESS
- On smaller screens:
  → Right panel collapses into drawer
  → Left panel collapses automatically

--------------------------------------------------
INTERACTIONS TO SHOW
--------------------------------------------------

Show these UI states clearly:

1. Left panel expanded → collapsed
2. Clicking outline → scrolls to section
3. Active section highlight sync
4. Edit mode ON (pen clicked)
5. Inline editing active
6. Right panel fully visible without scroll issues
7. Smooth scrolling behavior

--------------------------------------------------
VISUAL STYLE
--------------------------------------------------

Maintain:
- Dark defence-grade theme
- Teal/green for active/completed
- Amber for warnings
- Clean spacing
- Premium enterprise feel

Avoid:
- clutter
- misalignment
- overlapping layers
- hidden content

--------------------------------------------------
EXPECTED RESULT
--------------------------------------------------

Final UI should feel like:

✔ A professional document editor (Notion / Google Docs level)
✔ A structured procurement workflow tool
✔ Fully responsive and stable layout
✔ Smooth navigation between outline and document
✔ Fully editable RFP content
✔ No horizontal scrolling required
✔ No overlapping UI elements
