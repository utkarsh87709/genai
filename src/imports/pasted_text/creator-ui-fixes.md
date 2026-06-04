You are fixing UI bugs in the Creator role screens of the GenAI-Based Automated Document Generation System.

The following files need to be corrected:
- src/app/components/creator/CreatorShell.tsx
- src/app/components/creator/CreatorHome.tsx

Reference the screenshot provided. Below is an exact list of every issue to fix. Do not change anything not listed here.

---
DESIGN TOKEN REMINDER (from src/styles/theme.css):
--primary: #3B82F6 (blue)
--accent: #14B8A6 (teal)
--warning: #F59E0B (amber)
--success: #10B981 (green)
--muted-foreground: #64748B
--border: #E2E8F0
--card: #FFFFFF
All colors must use CSS variable classes (text-primary, text-accent, bg-accent/10, etc.) — no hardcoded hex.

---
FIXES IN CreatorShell.tsx:

FIX 1 — WORKSPACES section header missing + button:
The "WORKSPACES" label row must be a flex row: justify-between items-center.
On the right side of the label, add a <Button variant="ghost" size="icon" className="w-5 h-5 text-muted-foreground hover:text-foreground"> containing a <Plus className="w-3 h-3" /> icon.
This button should navigate to /creator/workspace/new on click.

FIX 2 — RECENT CHATS items missing time labels:
Each recent chat list item must be a flex row: justify-between items-center gap-2.
The LEFT side: flex items-center gap-2 — MessageSquare icon + truncated chat title (text-sm, flex-1, min-w-0, truncate).
The RIGHT side: a <span className="text-xs text-muted-foreground flex-shrink-0"> showing the time — "2h", "1d", "2d", "3d", "5d" respectively.
Time labels must NOT be omitted or hidden.

FIX 3 — Top bar missing Bell icon:
In the top bar right section, add a Bell icon button BEFORE the PK avatar:
<Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
  <Bell className="w-4 h-4" />
</Button>
Order must be: AIR-GAPPED badge → Bell button → PK avatar circle.

FIX 4 — AIR-GAPPED badge missing teal styling:
The badge must use: className="border-accent text-accent bg-accent/10 text-xs"
It must NOT use the default variant which renders as a grey outline.
Use: <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs font-medium">

FIX 5 — Sidebar bottom user row missing separator:
Directly above the user info row at the bottom of the sidebar, add:
<Separator className="my-2" />
Import Separator from "./ui/separator".

---
FIXES IN CreatorHome.tsx:

FIX 6 — Suggestion chip icon colors are all wrong:
Each of the 4 chips must have its icon in the CORRECT color class. Fix as follows:
- Chip 1 "Find a policy clause": <Search className="w-5 h-5 text-primary" />
- Chip 2 "Summarise a document": <FileText className="w-5 h-5 text-accent" />
- Chip 3 "Compare two documents": <GitCompare className="w-5 h-5 text-warning" />
- Chip 4 "Upload & query a file": <Upload className="w-5 h-5 text-success" />
Do NOT use text-muted-foreground or a single shared color class for all icons.

FIX 7 — Suggestion chip cards missing visible border:
Each chip Card must have: className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted transition-colors hover:shadow-sm"
Ensure border-border is explicitly set — do not rely on the default Card border alone as it may not render visibly enough.

FIX 8 — Chat input box layout is broken:
The input box container must be structured EXACTLY as follows:

<div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
  
  {/* TOP — Textarea only */}
  <Textarea
    placeholder="Ask a question, upload a document, or describe what you need…"
    className="border-none bg-transparent resize-none min-h-[80px] px-4 pt-4 pb-2 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
    value={inputText}
    onChange={(e) => setInputText(e.target.value)}
  />
  
  {/* SEPARATOR */}
  <Separator />
  
  {/* BOTTOM BAR — single row: left controls + right controls */}
  <div className="flex items-center justify-between px-3 py-2 gap-2">
    
    {/* LEFT side */}
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-8 w-8">
        <Paperclip className="w-4 h-4" />
      </Button>
      <Select defaultValue="all">
        <SelectTrigger className="h-8 text-xs border-none bg-transparent w-[140px] focus:ring-0 text-muted-foreground">
          <SelectValue placeholder="All Sources" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Sources</SelectItem>
          <SelectItem value="policy">Policy Documents</SelectItem>
          <SelectItem value="manuals">Technical Manuals</SelectItem>
          <SelectItem value="rfp">RFPs & Contracts</SelectItem>
          <SelectItem value="training">Training Materials</SelectItem>
        </SelectContent>
      </Select>
    </div>

    {/* RIGHT side */}
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">
        {inputText.length} / 2000
      </span>
      <Button
        size="sm"
        className="h-8 w-8 p-0 rounded-lg bg-primary text-primary-foreground"
        disabled={inputText.trim().length === 0}
        onClick={handleSend}
      >
        <Send className="w-4 h-4" />
      </Button>
    </div>

  </div>
</div>

The Separator between textarea and bottom bar must use: import { Separator } from "./ui/separator"
The textarea and bottom bar must be INSIDE the same parent container — not split into separate elements.

FIX 9 — Page title in top bar:
In CreatorShell.tsx, the top bar title should NOT hardcode "Creator Workspace".
Pass the title dynamically using useLocation() from react-router.
Add a helper function inside CreatorShell.tsx:

const getPageTitle = () => {
  const path = location.pathname;
  if (path === "/creator" || path === "/creator/") return "Home";
  if (path.includes("/creator/chat")) return "Chat";
  if (path.includes("/creator/workspace")) return "New Workspace";
  return "Creator Workspace";
};

Use: <span className="font-medium text-foreground text-sm">{getPageTitle()}</span> in the top bar.

---
ADDITIONAL IMPORTS TO VERIFY ARE PRESENT IN EACH FILE:

CreatorShell.tsx must import:
- Bell, Plus, Separator (add Separator from "./ui/separator" if missing)
- useLocation from "react-router"

CreatorHome.tsx must import:
- Search, FileText, GitCompare, Upload, Paperclip, Send from "lucide-react"
- Separator from "./ui/separator"
- Select, SelectContent, SelectItem, SelectTrigger, SelectValue from "./ui/select"
- Textarea from "./ui/textarea"

---
DO NOT change:
- Any routing logic
- The overall 3-column layout structure
- Any mock data arrays (workspaces, recent chats)
- Any Prompt 4 (CreatorChat) or Prompt 5 (CreatorWorkspace) files
- Any Admin role files (Root.tsx, NavigationSidebar.tsx, SecureLogin.tsx)