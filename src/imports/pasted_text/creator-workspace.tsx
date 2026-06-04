You are working on the same codebase:
"GenAI-Based Automated Document Generation System"

CODEBASE CONTEXT:
- This screen renders at route: /creator/workspace/:workspaceId (inside CreatorShell)
- Reference: src/app/components/rfp-workflow/CreateWorkspace.tsx — for the step-based form pattern
- Reference: src/app/components/WorkspaceHub.tsx — for workspace card patterns and classification badges
- The Creator role CANNOT access: /admin, /dashboard/traceability, /dashboard/compliance, /dashboard/audit, /dashboard/policy-config, /rfp-workflow (full), /engineering-workflow (full), or any admin route
- The Creator CAN access: their own workspace, chat, document upload, source selection, and basic generation
- Theme tokens: same as previous prompts

YOUR TASK:
Create a NEW file: src/app/components/creator/CreatorWorkspace.tsx

This is the "New Project / Workspace" screen for the Creator — accessed when they click "+ New Workspace" in the sidebar or "New Project" from Home. It's a lightweight, 3-step guided workspace creation flow — simpler than the full Admin RFP workflow.

LAYOUT:
- Full content area, centered, max-w-3xl mx-auto, py-8 px-6
- Step indicator at top
- Form card in center
- Navigation buttons at bottom

---
STEP INDICATOR (top of page):
- 3 steps in a horizontal stepper:
  Step 1: "Define Project" — active (filled circle bg-primary text-white) 
  Step 2: "Add Sources" — pending (outlined circle, text-muted-foreground)
  Step 3: "Start Working" — pending
- Connecting lines between steps (bg-border, active portion bg-primary)
- Step labels below each circle in text-xs

---
STEP 1 — DEFINE PROJECT (default visible):

Card (bg-card border border-border rounded-xl p-8):
- Header: "Step 1 of 3 — Define Your Project" text-lg font-semibold + subtitle "Give your workspace a name and describe what you're working on." text-sm text-muted-foreground

Fields:
- Project Name (Label + Input): placeholder "e.g. Procurement Policy Review 2026"
- Project Type (Label + Select): options — "Policy Review", "Document Analysis", "RFP Reference", "SLA Investigation", "General Research"
- Classification Level (Label + Select): options — "INTERNAL", "RESTRICTED", "CONFIDENTIAL" — each with a colored dot indicator (success, warning, destructive)
- Description (Label + Textarea, 4 rows): placeholder "Describe what you're trying to achieve in this workspace. The AI will use this context to ground its responses."
- Checkboxes row:
  - ☑ Enable source citation in responses (checked by default)
  - ☑ Enable audit logging (checked, grayed out — cannot uncheck — with a lock icon and tooltip "Required for Creator role")
  - ☐ Notify team on document generation

Right info panel (inside the card, 2-column layout: form on left 60%, info on right 40%):
- A light bg-muted/50 rounded-lg p-4 on the right:
  - Title: "What you can do in this workspace" text-sm font-medium
  - List of 5 bullets (CheckCircle icon, text-success, text-xs):
    - Ask questions from internal knowledge base
    - Upload and analyse documents
    - Generate draft summaries and excerpts
    - Compare document versions
    - Export findings as text
  - Separator
  - Title: "What requires Admin access" text-sm font-medium text-muted-foreground
  - List of 3 bullets (X icon, text-muted-foreground, text-xs):
    - Full RFP generation workflow
    - Compliance validation engine
    - Audit trail management

---
STEP 2 — ADD SOURCES (shown when Next is clicked from Step 1):

Card (same styling):
- Header: "Step 2 of 3 — Select Knowledge Sources" + subtitle

Two-column layout:
LEFT — Available Sources (list):
- 4 categories, each collapsible (Accordion pattern):
  - Policy Documents (6 files listed with checkbox, filename text-xs, classification badge)
  - Technical Manuals (5 files)
  - RFPs & Contracts (4 files)
  - Training Materials (3 files)

RIGHT — Selected Sources (dynamic):
- Title: "Selected Sources (0)" — updates as user selects
- Empty state: "No sources selected yet. Choose from the left." text-xs text-muted-foreground, dashed border rounded-lg, centered
- When sources are selected: list of selected source pills with X to remove
- Below: "AI will only use these sources to answer your questions."

---
STEP 3 — START WORKING (shown after Step 2 Next):

Card (same styling):
- Header: "Step 3 of 3 — Your Workspace is Ready"
- A success-style visual:
  - Large CheckCircle icon (text-success, w-16 h-16) centered
  - Workspace name displayed: "Procurement Policy Review 2026" in text-xl font-semibold
  - Classification badge
  - Summary row: "3 sources selected · Audit logging enabled · Creator access"
- Two action buttons centered:
  - Primary: "Open Chat Workspace" (bg-primary, navigate to /creator/chat/new) with MessageSquare icon
  - Secondary outline: "Go to Home" (navigate to /creator)

---
NAVIGATION BUTTONS (bottom of card, outside the main content area):
- Left: "← Back" button (outline) — disabled on Step 1
- Right: "Continue →" button (bg-primary) — changes to "Create Workspace" on Step 3

STATE:
- useState for: currentStep (1 | 2 | 3), formData {name, type, classification, description, enableCitations, notifyTeam}, selectedSources[]

NEW FILE: src/app/components/creator/CreatorWorkspace.tsx

IMPORTANT:
- Do NOT add any link, button, or navigation that goes to /admin, /dashboard/compliance, /dashboard/audit, /rfp-workflow, or /engineering-workflow — Creator is fully locked out of these
- Use: Card, Input, Label, Textarea, Select, Checkbox, Badge, Button, Accordion + AccordionItem/Trigger/Content from "./ui/*"
- Icons: CheckCircle, X, MessageSquare, Lock, FolderOpen, Shield, Database, ChevronDown from lucide-react
- Use the same classification color conventions from existing codebase: RESTRICTED = warning/amber, CONFIDENTIAL = destructive/red, INTERNAL = success/green
- No hardcoded hex values