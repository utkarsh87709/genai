Design a high-fidelity enterprise prototype focused on:

“Compliance, Auditability, Traceability, and Governance for a Defence-Grade GenAI System”

This is part of the GenAI-Based Automated Document Generation System — a secure, air-gapped, on-premise AI platform used in defence, government, and high-security engineering environments.

This prototype must visually demonstrate how the system ensures:
- zero data leakage
- full traceability of AI outputs
- strict policy compliance
- audit-ready documentation
- explainability of every generated result

This is NOT a secondary feature. This is a core pillar of the system and must feel powerful, precise, and indispensable.

-----------------------------------
OBJECTIVE OF THIS FLOW
-----------------------------------

Design a complete governance and compliance experience where:

1. Every AI-generated output is traceable to source documents
2. Users can inspect evidence behind each paragraph
3. Compliance checks are automatically applied
4. Audit logs capture every action
5. Administrators define policy rules and guardrails
6. System enforces classification and access restrictions

-----------------------------------
VISUAL STYLE
-----------------------------------

Maintain the same design system as previous prompts, but with:
- stronger emphasis on precision and control
- more structured layouts
- slightly denser information panels
- subtle use of warning/validation colors

This should feel like:
- an intelligence audit system
- a compliance command center
- a controlled environment for verification

-----------------------------------
SCREEN 1 — TRACEABILITY INSPECTOR (DEEP EVIDENCE VIEW)
-----------------------------------

Design a detailed traceability panel or full-page view.

Purpose:
Allow users to understand exactly how a generated output was created.

Layout:
- Left: Generated document section
- Right: Traceability inspector

Right panel sections:

1. Evidence Chain
- Prompt → Retrieved Sources → Policy Checks → Generated Output
- Visual flow diagram or stacked chain

2. Source References
- List of documents used
- Each item shows:
  - document name
  - page number
  - snippet preview
  - confidence score
  - classification
- “Open Source Viewer” action

3. Citation Mapping
- Map each paragraph → specific sources
- Highlight which sentence came from which source

4. Confidence Indicators
- High / Medium / Low grounding
- Source diversity score
- Coverage completeness

5. Flags
- Unverified claim
- Low-confidence inference
- Missing reference

This screen must feel extremely transparent and trustworthy.

-----------------------------------
SCREEN 2 — COMPLIANCE VALIDATION DASHBOARD
-----------------------------------

Design a dashboard showing document compliance status.

Layout:
- Center: compliance summary
- Left: document sections
- Right: issues and recommendations

Main panel:
- Overall compliance score (e.g., 92%)
- Breakdown:
  - policy alignment
  - clause completeness
  - terminology consistency
  - citation coverage

Section-wise validation:
- Scope: ✔ compliant
- Technical requirements: ⚠ missing clause
- Compliance section: ✔ aligned
- Evaluation criteria: ⚠ terminology mismatch

Right panel:
- Detected issues:
  - missing mandatory clause (Policy 17-B)
  - outdated terminology used
  - incomplete evaluation criteria
- Suggested fixes:
  - “Insert clause from Defence Procurement Circular 17-B”
  - “Replace terminology with approved glossary”

Buttons:
- Auto-fix issues
- Regenerate section
- Mark as reviewed

-----------------------------------
SCREEN 3 — AUDIT TRAIL VIEWER
-----------------------------------

Design a detailed audit log interface.

Layout:
- Timeline view (center)
- Filters (left)
- Details panel (right)

Timeline:
- chronological list of events:
  - user prompt
  - sources retrieved
  - generation executed
  - validation applied
  - edits made
  - export triggered

Each event shows:
- timestamp
- user
- action
- affected document

Filters:
- by user
- by workspace
- by document
- by action type
- by classification

Right panel:
- detailed event view:
  - prompt text
  - sources used
  - output snapshot
  - policy checks applied

Include:
- “Replay generation” button
- “Export audit log” option

-----------------------------------
SCREEN 4 — POLICY & GUARDRAIL CONFIGURATION (ADMIN VIEW)
-----------------------------------

Design an admin interface for defining system rules.

Layout:
- Left: policy categories
- Center: rule configuration
- Right: impact preview

Policy categories:
- Data access control
- Classification rules
- Citation enforcement
- Output restrictions
- Model behavior constraints

Example rules:
- “Only allow generation from approved sources”
- “Block output without citations”
- “Enforce use of latest policy versions”
- “Restrict access to classified documents”

Center panel:
- toggle rules ON/OFF
- define conditions
- assign to roles

Right panel:
- simulation preview:
  - “If user generates RFP → system will enforce X, Y, Z”

-----------------------------------
SCREEN 5 — CLASSIFICATION & ACCESS CONTROL VIEW
-----------------------------------

Design a screen for managing secure access.

Layout:
- Role matrix view

Columns:
- roles:
  - Procurement Officer
  - Engineer
  - Certification Officer
  - IT Security Admin

Rows:
- permissions:
  - view documents
  - upload sources
  - generate outputs
  - access classified data
  - export documents

Include:
- classification tiers:
  - Internal
  - Restricted
  - Confidential

Show:
- who can access what
- restrictions visually

-----------------------------------
SCREEN 6 — SOURCE VIEWER WITH EVIDENCE HIGHLIGHTING
-----------------------------------

Design a full-page source viewer.

Features:
- PDF / text viewer
- highlighted referenced sections
- side-by-side comparison with generated content
- metadata panel:
  - document origin
  - classification
  - last updated
- “used in outputs” indicator

-----------------------------------
SCREEN 7 — FINAL COMPLIANCE APPROVAL FLOW
-----------------------------------

Design the final step before document approval.

Layout:
- checklist-based interface

Checklist:
- all sections complete
- citations attached
- policy compliance verified
- classification validated
- audit log generated

Show:
- compliance score
- risk level
- unresolved flags

Buttons:
- approve document
- request changes
- escalate for review

-----------------------------------
KEY UX PRINCIPLES
-----------------------------------

Across all screens:
- everything must be explainable
- nothing should feel like a black box
- compliance should be visible and proactive
- users should feel in control

-----------------------------------
QUALITY EXPECTATION
-----------------------------------

This should look like:
- a defence-grade compliance system
- an audit-ready AI platform
- a trusted system for high-stakes decision making

It should clearly communicate:
- zero hallucination tolerance
- full traceability
- complete governance
- operational trust

Design all screens with high polish and consistency with previous prompts.