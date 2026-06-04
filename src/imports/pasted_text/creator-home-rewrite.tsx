You are fixing the Creator role chat experience in the GenAI-Based Automated Document Generation System.

PROBLEM TO FIX:
Currently, when a user clicks a quick action chip or submits a prompt on the CreatorHome screen,
it navigates AWAY to CreatorChat.tsx which shows a complex 3-panel layout with:
- A "Context Sources" left panel
- An "Evidence & Sources" right panel
- A breadcrumb workspace header

THIS IS WRONG FOR THE CREATOR ROLE.

The Creator role must have a simple, clean chat experience exactly like Claude.ai or ChatGPT:
- The Home screen itself TRANSFORMS into a chat view
- Messages appear inline in the same screen
- No navigation happens — the URL can stay as /creator or update to /creator/chat/new silently
- No left context sources panel
- No right evidence & sources panel
- Just: messages list + input box at the bottom — nothing else

---
SCOPE OF CHANGES:
- MODIFY: src/app/components/creator/CreatorHome.tsx  ← primary fix
- DO NOT TOUCH: src/app/components/creator/CreatorChat.tsx (keep it as-is, it may be used elsewhere)
- DO NOT TOUCH: CreatorShell.tsx, routes, or any admin files

---
WHAT TO BUILD — CreatorHome.tsx FULL REWRITE:

The component has TWO visual states controlled by a single boolean: hasMessages (false by default).

════════════════════════════════
STATE A — NO MESSAGES (hasMessages = false)
════════════════════════════════
This is the current home screen. Keep it EXACTLY as-is visually:
- Centered greeting icon + "Hello, Prathith K G" heading + subtitle
- 2x2 grid of suggestion chips
- Chat input box at the bottom (centered, max-w-2xl)

The ONLY change: when Send is pressed OR a chip is clicked,
instead of navigating anywhere, set hasMessages = true and add
the user's message to a messages[] state array.

════════════════════════════════
STATE B — HAS MESSAGES (hasMessages = true)
════════════════════════════════
The screen transforms into a full-height clean chat view.
The greeting, subtitle, and suggestion chips DISAPPEAR completely.
The layout becomes:

[ MESSAGES AREA — flex-1, scrollable, fills all available height ]
[ INPUT BAR — fixed at bottom of content area ]

MESSAGES AREA:
- Background: bg-background
- Padding: px-4 py-6, max-w-3xl mx-auto
- Uses ScrollArea, auto-scrolls to bottom on new message
- Each message is spaced with mb-6

USER MESSAGE:
- Aligned right (flex justify-end)
- Bubble: bg-primary text-primary-foreground rounded-2xl rounded-tr-sm
  px-4 py-3 max-w-[75%] text-sm leading-relaxed
- Below bubble: timestamp text-xs text-muted-foreground text-right mt-1

AI RESPONSE MESSAGE:
- Aligned left (no bubble — open style, exactly like Claude.ai)
- Full width, max-w-[85%]
- Top row: small teal dot (w-2 h-2 rounded-full bg-accent inline-block) +
  "GenAI Assistant" text-xs text-accent font-medium +
  "High Confidence" badge (bg-success/10 text-success border border-success/30
  text-xs px-2 py-0.5 rounded-full) — all in one flex row gap-2 mb-2
- Content:
  - Summary paragraph: text-sm text-foreground leading-relaxed
  - If sections[] exist: render as a simple numbered list
    <ol className="mt-3 space-y-1 text-sm text-foreground list-decimal list-inside pl-2">
  - If assumptions[] exist: a subtle collapsible row —
    a small ChevronDown/ChevronUp button + "Assumptions ({n})" text-xs text-muted-foreground
    when expanded: show assumptions as text-xs text-muted-foreground list, bg-muted/50 rounded-lg px-3 py-2 mt-1
  - Compliance notes: row of small pills —
    each: <span className="inline-flex items-center gap-1 text-xs text-success">
      <CheckCircle className="w-3 h-3" /> {note}
    </span>
    wrapped in a flex-wrap gap-2 row, mt-2
- Bottom action row (mt-3): ThumbsUp, ThumbsDown, Copy icons —
  all Button variant="ghost" size="icon" h-7 w-7 text-muted-foreground hover:text-foreground
  + "8 sources cited" as a plain text-xs text-muted-foreground ml-2 (NOT a clickable badge — no panel to open)
  + timestamp text-xs text-muted-foreground ml-auto

TYPING INDICATOR (shown while isTyping = true):
- Same left-aligned style as AI message
- Top row: teal dot + "GenAI Assistant" text-xs text-accent
- Content: three animated dots
  <div className="flex gap-1 mt-2">
    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{animationDelay: '0ms'}} />
    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{animationDelay: '150ms'}} />
    <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{animationDelay: '300ms'}} />
  </div>

INPUT BAR (bottom, shown in BOTH states but styled differently):

In STATE A (no messages): centered, max-w-2xl mx-auto, not fixed
In STATE B (has messages): fixed at bottom of the main content area —
  position: sticky bottom-0 OR use a flex column layout where the input stays at the bottom
  bg-background border-t border-border
  Inner content: max-w-3xl mx-auto px-4 py-3

INPUT BAR STRUCTURE (same in both states):
<div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
  <Textarea
    placeholder="Ask a question, upload a document, or describe what you need…"
    className="border-none bg-transparent resize-none min-h-[80px] px-4 pt-4 pb-2 text-sm
               focus-visible:ring-0 focus-visible:ring-offset-0"
    value={inputText}
    onChange={(e) => setInputText(e.target.value)}
    onKeyDown={handleKeyDown}
  />
  <Separator />
  <div className="flex items-center justify-between px-3 py-2 gap-2">
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon"
        className="text-muted-foreground hover:text-foreground h-8 w-8">
        <Paperclip className="w-4 h-4" />
      </Button>
      <Select value={selectedSource} onValueChange={setSelectedSource}>
        <SelectTrigger className="h-8 text-xs border-none bg-transparent
          w-[140px] focus:ring-0 text-muted-foreground">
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
    <div className="flex items-center gap-2">
      <span className="text-xs text-muted-foreground">{inputText.length} / 2000</span>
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
<p className="text-xs text-muted-foreground text-center mt-2">
  Shift+Enter for new line · Responses grounded in internal sources only
</p>

---
CHIP CLICK BEHAVIOUR:
When a suggestion chip is clicked, pre-fill the textarea with a relevant example prompt:
- "Find a policy clause" → "What are the penalty clauses in the SLA agreement for the Naval Communications project?"
- "Summarise a document" → "Summarise the key points of Defence Procurement Circular 17-B"
- "Compare two documents" → "Compare the procurement policy circular 17-B with 18-A and highlight the key differences"
- "Upload & query a file" → "I have uploaded a document. Please extract all requirements from it."

After pre-filling the textarea, immediately call handleSend() so the message is sent at once
and the screen transitions to STATE B.

---
MOCK AI RESPONSE SIMULATION:
When handleSend() is called:
1. Add the user message to messages[] immediately
2. Clear inputText
3. Set isTyping = true
4. After 1500ms (setTimeout), set isTyping = false and push a mock AI response into messages[]

Use this mock response object structure:
{
  role: "assistant",
  content: {
    summary: "I've analysed the relevant internal documents and found the following information based on your query. The response is grounded entirely in indexed internal sources.",
    sections: [
      "1. Relevant clause identified in source document",
      "2. Supporting context from policy circular",
      "3. Cross-reference with procurement standards",
      "4. Applicable constraints and conditions",
      "5. Summary of obligations and timelines"
    ],
    assumptions: [
      "Based on latest indexed version of source documents",
      "Classification level: INTERNAL",
      "Response scope limited to selected corpus"
    ],
    complianceNotes: [
      "All sources internal",
      "Audit log active",
      "Classification respected"
    ]
  },
  citations: 8,
  confidence: "High",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

---
STATE MANAGEMENT:
const [hasMessages, setHasMessages] = useState(false);
const [messages, setMessages] = useState<Message[]>([]);
const [inputText, setInputText] = useState("");
const [isTyping, setIsTyping] = useState(false);
const [selectedSource, setSelectedSource] = useState("all");
const [expandedAssumptions, setExpandedAssumptions] = useState<number[]>([]);
const messagesEndRef = useRef<HTMLDivElement>(null);

Auto-scroll to bottom when messages change:
useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages, isTyping]);

handleKeyDown: send on Enter (without Shift):
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    if (inputText.trim()) handleSend();
  }
};

---
OVERALL LAYOUT STRUCTURE OF THE COMPONENT (STATE B):

<div className="flex flex-col h-full"> ← fills the CreatorShell Outlet area

  {/* MESSAGES — scrollable, fills all space */}
  <div className="flex-1 overflow-y-auto">
    <div className="max-w-3xl mx-auto px-4 py-6">
      {messages.map(...)}
      {isTyping && <TypingIndicator />}
      <div ref={messagesEndRef} />
    </div>
  </div>

  {/* INPUT BAR — sticks to bottom */}
  <div className="border-t border-border bg-background px-4 py-3">
    <div className="max-w-3xl mx-auto">
      {/* input box here */}
    </div>
  </div>

</div>

---
REQUIRED IMPORTS:
- useState, useEffect, useRef from "react"
- ScrollArea removed — use native overflow-y-auto instead (ScrollArea can cause height issues)
- Textarea, Button, Badge, Select + SelectContent/Item/Trigger/Value, Separator from "./ui/*"
- Card, CardContent from "./ui/card" (for chips in State A only)
- ThumbsUp, ThumbsDown, Copy, Send, Paperclip, Search, FileText, GitCompare,
  Upload, ChevronDown, ChevronUp, CheckCircle from "lucide-react"

---
DO NOT:
- Navigate away from the screen on send
- Import or reference CreatorChat.tsx
- Add any panel for sources, context, or evidence
- Add any sidebar toggle or layout complexity
- Use hardcoded hex colors — CSS variables only