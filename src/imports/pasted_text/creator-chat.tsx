You are working on the same codebase:
"GenAI-Based Automated Document Generation System"

CODEBASE CONTEXT:
- This screen renders at route: /creator/chat/:chatId (inside CreatorShell)
- Reference components from existing codebase:
  - src/app/components/AIWorkspace.tsx — for chat message patterns, source citation structure, and confidence indicators
  - src/app/components/SLABreachNoticeChat.tsx — for document attachment and evidence panel patterns
- The conversationHistory array pattern in AIWorkspace.tsx shows: user messages (plain string) and assistant messages (object with summary, sections[], assumptions[], complianceNotes[], citations count, confidence)
- Theme tokens: same as previous prompts

YOUR TASK:
Create a NEW file: src/app/components/creator/CreatorChat.tsx

This is the MAIN CHAT INTERFACE for the Creator role — the equivalent of the Claude.ai or ChatGPT conversation screen. It should feel like a premium, secure, enterprise chat — not a toy chatbot.

LAYOUT (3-column with collapsible panels):
[ LEFT CONTEXT PANEL — 280px, collapsible ] [ CENTER CHAT AREA — flex-1, primary ] [ RIGHT SOURCES PANEL — 300px, collapsible ]

---
LEFT CONTEXT PANEL (collapsible, default: visible):
- Panel header: "Context Sources" text-sm font-medium + a X/close icon to collapse
- When collapsed: a small vertical tab on the left edge with Database icon to re-open
- Content:
  - Search bar (Input, placeholder "Search sources...", Search icon)
  - Source categories (same 5 groups as AIWorkspace.tsx):
    - Technical Manuals (4 files)
    - Legacy RFPs (4 files)
    - Policy Circulars (4 files)
    - Training Materials (3 files)
    - Test Reports (3 files)
  - Each file item: checkbox + filename (text-xs truncated) + classification badge (RESTRICTED/CONFIDENTIAL/INTERNAL in respective colors: destructive/warning/muted)
  - Selected count at bottom: "8 sources selected" with a "Clear all" link

---
CENTER CHAT AREA (always visible, scrollable):
- Top bar inside this panel: breadcrumb showing workspace > chat name. On the right: 3 icons — Download (export chat), Copy, MoreHorizontal
- Scrollable messages area (ScrollArea):

  USER MESSAGE bubble:
  - Aligned right
  - bg-primary text-primary-foreground, rounded-2xl rounded-tr-sm, max-w-[70%], px-4 py-3, text-sm
  - Below the bubble: timestamp text-xs text-muted-foreground

  ASSISTANT MESSAGE bubble:
  - Aligned left, full width style (not a bubble — more like Claude/ChatGPT)
  - No background — sits directly on bg-background
  - Top: small AI indicator: Shield icon (w-3 h-3 text-accent) + "GenAI Assistant" text-xs text-accent font-medium + confidence badge ("High Confidence" in bg-success/10 text-success border-success text-xs)
  - Content area:
    - Summary paragraph: text-sm text-foreground leading-relaxed
    - If sections exist: a numbered list of sections in a bg-muted rounded-lg p-3 mt-2, text-sm
    - If assumptions exist: a collapsible "Assumptions" section (ChevronDown to expand), text-xs text-muted-foreground
    - If complianceNotes exist: a row of small green checkmark badges at the bottom
  - Bottom action row: ThumbsUp icon, ThumbsDown icon, Copy icon, "8 sources cited" badge (clickable — opens right panel), Bookmark icon — all text-muted-foreground hover:text-foreground

  Show the SAME mock conversation from AIWorkspace.tsx (3 user + 3 assistant turns) as pre-populated content.

- TYPING INDICATOR: when "isTyping" state is true, show a 3-dot animated pulse in an assistant-style row

---
RIGHT SOURCES PANEL (collapsible, default: visible):
- Panel header: "Evidence & Sources" + X to collapse
- When collapsed: vertical tab on right edge with Eye icon to re-open
- Content (ScrollArea):
  - Section: "CITED IN THIS RESPONSE" label text-xs uppercase tracking-wider text-muted-foreground
  - 4 evidence source cards (from SLABreachNoticeChat.tsx evidenceSources pattern):
    Each card: bg-card border border-border rounded-lg p-3 mb-2
    - Source name: text-xs font-medium text-foreground
    - Section: text-xs text-muted-foreground
    - Snippet: text-xs text-muted-foreground italic (2 lines max, truncated)
    - Bottom: confidence bar (thin Progress component) + "94% confidence" label + classification badge
  - Section: "COMPLIANCE STATUS" label
  - 3 compliance check rows: CheckCircle (green) + label text-xs: "All sources internal", "Classification respected", "Audit log active"

---
BOTTOM INPUT BAR (fixed at bottom of center area, inside center panel):
- bg-card border-t border-border px-4 py-3
- Upload attachment area: If a file is attached, show a small pill above the input: file icon + filename + X to remove
- Main row:
  - Paperclip icon button (attach file)
  - Textarea: placeholder "Ask a follow-up question, request edits, or add a new query…" min-h-[52px] resize-none bg-transparent border-none text-sm
  - Right side: character counter text-xs + Send button (bg-primary, disabled when empty)
- Below: text-xs text-muted-foreground "Shift+Enter for new line · Sources: 8 selected · Audit logging active"

FILE ATTACHMENT BEHAVIOUR:
- When Paperclip is clicked: show a small popover/dropdown with:
  - "Upload new file" option (Upload icon) — shows a simulated file picker feedback
  - "Select from knowledge base" option (Database icon) — highlights the left panel

STATE:
- useState for: messages[], isTyping, leftPanelVisible, rightPanelVisible, inputText, attachedFile

NEW FILE: src/app/components/creator/CreatorChat.tsx

IMPORTANT:
- The center chat area must have independent scrolling — do NOT let the whole page scroll
- Use ScrollArea from "./ui/scroll-area" for the messages area
- Use the EXACT conversation data structure from AIWorkspace.tsx (role, content object with summary/sections/assumptions/complianceNotes, citations, confidence)
- No hardcoded hex colors — CSS variables only
- Icons: Send, Paperclip, Database, Eye, Shield, CheckCircle, ThumbsUp, ThumbsDown, Copy, Bookmark, Download, MoreHorizontal, ChevronDown, X from lucide-react