You are fixing two specific UI elements in the Creator Home screen of the
GenAI-Based Automated Document Generation System.

FILE TO MODIFY: src/app/components/creator/CreatorHome.tsx

DO NOT change anything else — no layout, no chat logic, no input bar,
no state management, no other components.

════════════════════════════════
FIX 1 — QUICK ACTION CHIPS: Remove descriptions, update titles, redesign cards
════════════════════════════════

CURRENT PROBLEM:
- Each chip has a title + a description line below it
- The descriptions make the cards tall and text-heavy
- The titles are too specific / domain-specific

WHAT TO CHANGE:

STEP A — Update the chips data to exactly these 4 entries (no description field):

const quickActions = [
  {
    icon: Search,
    label: "Search within a document",
    iconClass: "text-primary"
  },
  {
    icon: FileText,
    label: "Summarise a document",
    iconClass: "text-accent"
  },
  {
    icon: GitCompare,
    label: "Compare 2 documents",
    iconClass: "text-warning"
  },
  {
    icon: Upload,
    label: "Upload & query a file",
    iconClass: "text-success"
  }
];

STEP B — Redesign the chip card layout (description is completely removed):

Each chip must render as:
<div
  key={index}
  onClick={() => handleChipClick(action)}
  className="flex items-center gap-3 p-4 rounded-xl border border-border
             bg-card hover:bg-muted hover:border-primary/20 hover:shadow-sm
             cursor-pointer transition-all duration-150"
>
  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-muted
                  flex items-center justify-center">
    <action.icon className={`w-4 h-4 ${action.iconClass}`} />
  </div>
  <span className="text-sm font-medium text-foreground leading-tight">
    {action.label}
  </span>
</div>

KEY CHANGES from current design:
- NO description text — completely removed
- Icon is now inside a small rounded square bg-muted container (w-9 h-9 rounded-lg)
  rather than floating alone
- Label sits to the RIGHT of the icon (flex-row), NOT below it
- Cards are shorter in height — just one line of text + icon
- Grid layout changes from 2x2 grid to a single column stack:
  <div className="grid grid-cols-1 gap-2 w-full max-w-2xl mx-auto">

This makes each chip a clean, compact, single-line action row —
similar to how Claude.ai renders its suggestion pills.

STEP C — Update handleChipClick pre-fill prompts to match new labels:

const handleChipClick = (action: typeof quickActions[0]) => {
  const prompts: Record<string, string> = {
    "Search within a document":
      "Search for all references to penalty clauses within the uploaded SLA document.",
    "Summarise a document":
      "Summarise the key points of Defence Procurement Circular 17-B.",
    "Compare 2 documents":
      "Compare procurement policy circular 17-B with 18-A and highlight the key differences.",
    "Upload & query a file":
      "I have uploaded a document. Please extract all requirements from it."
  };
  const prompt = prompts[action.label] || action.label;
  setInputText(prompt);
  handleSend();
};

════════════════════════════════
FIX 2 — GREETING AVATAR: Replace the app icon with a personal user avatar
════════════════════════════════

CURRENT PROBLEM:
The icon above "Hello, Prathith K G" is the GenAI Platform app icon
(a teal/blue gradient rounded square with a chat+shield logo inside it).
This looks like a product logo, not a personal greeting.
It should be a personal avatar representing the logged-in user — Prathith K G.

WHAT TO REPLACE IT WITH:

Remove this entire block (the current app icon):
<div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary
                to-accent flex items-center justify-center mx-auto">
  {/* whatever icon is currently inside */}
</div>

Replace with a personal avatar circle:
<div className="flex flex-col items-center gap-3">

  {/* Avatar circle */}
  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20
                  to-accent/20 border-2 border-primary/20
                  flex items-center justify-center">
    <span className="text-xl font-semibold text-primary select-none">
      PK
    </span>
  </div>

  {/* Time-based greeting */}
  <div className="text-center">
    <h1 className="text-2xl font-semibold text-foreground">
      {getGreeting()}, Prathith K G
    </h1>
    <p className="text-muted-foreground text-sm mt-1 max-w-md">
      Ask anything from the internal knowledge base, or start a new project.
    </p>
  </div>

</div>

ADD this helper function inside the component (before the return statement):

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

This makes the greeting feel personal and dynamic — "Good morning, Prathith K G" /
"Good afternoon, Prathith K G" / "Good evening, Prathith K G" — exactly like
a personalised assistant interface.

════════════════════════════════
FINAL STATE A LAYOUT AFTER BOTH FIXES:
════════════════════════════════

The home screen (no messages) should look like this top to bottom:

[  large white space / vertical centering  ]

[  User avatar circle — 64px, initials "JS", gradient border  ]
[  "Good morning, Prathith K G" — text-2xl font-semibold          ]
[  subtitle — text-sm text-muted-foreground                   ]

[  gap / spacing mt-8  ]

[  4 single-line chip rows — max-w-2xl full width             ]
[  each: icon square + label, compact height ~52px            ]

[  gap / spacing mt-6  ]

[  Chat input box — max-w-2xl, same as before                 ]
[  "Shift+Enter for new line · Responses grounded..." text    ]

[  large white space / vertical centering  ]

════════════════════════════════
IMPORTS — VERIFY THESE ARE ALL PRESENT:
════════════════════════════════
- Search, FileText, GitCompare, Upload, Paperclip, Send,
  MessageSquare, ChevronRight from "lucide-react"
- Card is NO LONGER NEEDED for chips (plain div now) — remove if unused elsewhere
- All other existing imports remain unchanged

════════════════════════════════
DO NOT CHANGE:
════════════════════════════════
- STATE B (chat mode) — messages, typing indicator, input bar behaviour
- handleSend() logic
- useEffect for reset
- useLocation, useNavigate hooks
- The input bar structure (textarea + separator + bottom bar)
- CreatorShell.tsx
- Any admin role files
- Any routing