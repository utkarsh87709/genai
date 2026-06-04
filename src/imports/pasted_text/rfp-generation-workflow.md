Design and fix the “RFP Generation Workflow” UI for a defence-grade enterprise platform:

“GenAI-Based Automated Document Generation System”

Current issue:
- After clicking the “Generate RFP” button in the “Configure RFP” step, the next screen (“Generation in Progress”) appears visually overlapped with the previous step
- The previous Configure RFP UI remains partially visible underneath
- The workflow transition feels broken and layered incorrectly
- The user does not feel like they have moved cleanly from one step to the next
- The screen lacks continuity, clarity, and proper stage separation

Your task is to redesign this workflow so that the transition from:

“Configure RFP” → “Generate RFP in Progress”

feels seamless, intentional, and enterprise-grade.

-----------------------------------
OBJECTIVE
-----------------------------------

Create a clean, guided step-based workflow where:

1. Each workflow step occupies its own proper state
2. The “Generation in Progress” stage appears as a fully resolved screen or dedicated stage
3. No previous content remains awkwardly visible underneath
4. The workflow feels linear, stable, and professional
5. The user clearly understands what stage they are in

This should feel like:
- a controlled enterprise workflow
- a procurement command system
- a premium guided AI generation experience

-----------------------------------
WORKFLOW CONTEXT
-----------------------------------

This module is part of an RFP creation journey.

The user flow is:

1. Create Procurement Workspace
2. Select Sources
3. Configure RFP
4. Generate RFP
5. Review & Edit
6. Compare
7. Finalize

The issue occurs between:
Step 3 / 4 → Step 4 / 5
when generation begins.

-----------------------------------
PRIMARY FIX REQUIRED
-----------------------------------

After clicking “Generate RFP”, the UI must transition into a dedicated generation state.

Do NOT allow the Configure RFP screen to remain visibly layered beneath the generation view.

Fix this by designing one of these proper patterns:

OPTION A — FULL PAGE STEP TRANSITION
- The entire main content area updates to the generation screen
- Previous step disappears cleanly
- Same sidebar and top header remain
- New stage takes over the workspace

OPTION B — WORKFLOW STAGE REPLACEMENT
- The generation stage replaces the Configure RFP panel entirely
- Stepper remains visible
- Main canvas becomes the generation progress workspace

Do NOT use a floating overlay that leaves the old screen visible in a messy way.

-----------------------------------
LAYOUT STRUCTURE
-----------------------------------

Maintain:
- fixed left global navigation
- fixed top application header

Within main content area:
- use a dedicated workflow container
- content below the workflow header should switch cleanly from Configure view to Generate view

Structure:

[ Top Header ]
[ Workflow Header / Breadcrumb / Stepper ]
[ Main Workflow Canvas ]
[ Optional Bottom Actions / Status ]

-----------------------------------
SCREEN 1 — CONFIGURE RFP (CLEAN PRE-GENERATION STATE)
-----------------------------------

Design the “Configure RFP” step as a structured form/configuration workspace.

Sections may include:
- Scope Definition
- Technical Requirements
- Compliance Requirements
- Evaluation Criteria
- Output Configuration

Bottom-right action:
- Primary CTA: “Generate RFP”

Important:
- make this screen polished and contained
- show that this is the final setup step before generation starts

-----------------------------------
SCREEN 2 — GENERATION IN PROGRESS (DEDICATED NEXT STAGE)
-----------------------------------

After user clicks “Generate RFP”, transition into a fully dedicated generation stage.

This new screen must feel separate and clean.

Header:
- “RFP Generation Workflow”
- current stage label:
  “Step 4 of 7 — Generate”
- status badge:
  “Secure Generation”
  or
  “Grounded Generation in Progress”

Main hero section:
- centered progress icon / animation
- title:
  “Grounded Generation in Progress”
- subtitle:
  “AI is processing your selected sources to generate compliant RFP content”

Below:
- overall progress bar
- clean step list / processing pipeline

Pipeline steps:
1. Analyzing Sources — Complete
2. Extracting Requirements — Complete
3. Aligning Policies — In Progress
4. Generating Sections — Pending
5. Validating Compliance — Pending

Style:
- completed steps with clear success state
- active step with animated status
- pending steps subdued but visible

-----------------------------------
KEY VISUAL FIXES
-----------------------------------

1. REMOVE OVERLAP
- no underlying Configure screen visible behind generation stage
- no partial cards bleeding through
- no duplicate spacing layers

2. CREATE CLEAR STAGE SEPARATION
- generation state should feel like a new step, not a popup
- consistent vertical spacing
- strong container boundaries

3. MAINTAIN WORKFLOW CONTINUITY
- keep top stepper visible
- highlight current step
- visually show that the user progressed forward

-----------------------------------
WORKFLOW HEADER / STEPPER
-----------------------------------

Design a persistent workflow header across all RFP stages.

Include:
- breadcrumb:
  Home > RFP Workflow
- page title:
  RFP Generation Workflow
- horizontal stepper:
  1. Define Context
  2. Select Sources
  3. Configure RFP
  4. Generate
  5. Review & Edit
  6. Compare
  7. Finalize

Rules:
- current step clearly highlighted
- completed steps marked complete
- future steps disabled or muted

Important:
During Generate stage, only Step 4 should be active.
Do not visually keep content from Step 3 open beneath it.

-----------------------------------
STATE TRANSITION DESIGN
-----------------------------------

Show a clean transition between states:

STATE A:
- Configure RFP visible
- Generate button available

STATE B:
- after button click
- loading / transition moment
- stepper advances to Generate

STATE C:
- full Generate Progress screen visible
- no overlap with previous step

Design the transition to feel:
- smooth
- controlled
- enterprise-grade
- not flashy, but clear and stable

-----------------------------------
OPTIONAL UX ENHANCEMENTS
-----------------------------------

Add one or more of the following:

1. Estimated Time
- “Estimated completion: 1–2 minutes”

2. Security Notice
- “Generation is restricted to selected internal sources only”

3. Background Task Logic
- show that the user may stay or monitor progress
- but keep focus on the generation state

4. Expandable details
- “Show processing details”
- reveals source counts, policy packs, selected templates

-----------------------------------
PROGRESS SCREEN CONTENT BLOCKS
-----------------------------------

Below the main generation tracker, optionally include small status cards:

- Selected Sources
  e.g., 23 internal documents
- Policy Pack Applied
  e.g., Defence Procurement Circular 17-B
- Output Template
  e.g., Standard RFP Template
- Classification Level
  e.g., Restricted

These should support the generation state without cluttering it.

-----------------------------------
VISUAL STYLE
-----------------------------------

Use the same dark defence-grade visual language as the rest of the product:
- dark background
- teal / cyan / green accents for active secure generation
- clear progress states
- premium enterprise spacing
- subtle shadows and borders
- no modal-like clutter

This should feel like:
- a procurement workflow engine
- a secure AI generation process
- a professional command center for document creation

-----------------------------------
AVOID
-----------------------------------

Do NOT:
- leave the previous step partially visible underneath
- stack panels on top of each other awkwardly
- create visual confusion between Configure and Generate
- make the progress screen look like a popup
- compress the step content into overlapping containers

-----------------------------------
KEY UX PRINCIPLES
-----------------------------------

- one stage at a time
- no overlapping workflow states
- clear forward progression
- stable transition between steps
- visible progress and confidence

-----------------------------------
QUALITY EXPECTATION
-----------------------------------

This must feel like:
- a polished enterprise workflow
- a controlled AI-assisted procurement pipeline
- a production-ready guided generation experience

The final result should clearly solve:
- step overlap
- broken transitions
- unclear stage separation
- messy layered UI

Design both the pre-generation screen and the post-click generation state so the progression feels seamless and professional.