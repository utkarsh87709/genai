You are building Use Case 1 of 5 for the Creator role in the
GenAI-Based Automated Document Generation System.

PLATFORM CONTEXT:
- This is a defence-grade, air-gapped, on-premise GenAI platform
- The Creator role has a clean Claude/ChatGPT-style chat interface
- File: src/app/components/creator/CreatorHome.tsx
- The existing component has two states: STATE A (home/greeting) and STATE B (chat mode)
- This use case must work ENTIRELY within CreatorHome.tsx
- No navigation, no new routes, no external components

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
USE CASE 1 SCENARIO:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

A Creator user wants to find a specific clause from the
DRDO Policy for Transfer of Technology 2025.

The exact user journey is:
1. User is on the Home screen (STATE A)
2. User clicks the "+ New Chat" button OR starts fresh
3. User uploads a file: "DRDO_ToT_Policy2025.pdf"
4. User types the query:
   "What is the policy on Transfer of Technology involving
    sharing of Software Source Code?"
5. The AI responds with the exact clause content from Section 16
6. The response is formatted clearly with the policy content,
   section reference, and key rules highlighted

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 1 — FILE UPLOAD FEATURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ADD a file upload trigger to the input bar's paperclip button.
This is a VISUAL/DUMMY implementation — no real file processing.

WHEN Paperclip button is clicked:
Show a small upload popover anchored to the paperclip button:

<div className="absolute bottom-14 left-0 bg-card border border-border
                rounded-xl shadow-lg p-3 w-72 z-50">

  {/* Header */}
  <div className="flex items-center justify-between mb-3">
    <span className="text-sm font-medium text-foreground">
      Attach a document
    </span>
    <Button variant="ghost" size="icon" className="h-6 w-6"
      onClick={() => setShowUploadPopover(false)}>
      <X className="w-3 h-3" />
    </Button>
  </div>

  {/* Upload zone */}
  <div
    onClick={() => handleFileSelect()}
    className="border-2 border-dashed border-border rounded-lg p-4
               text-center cursor-pointer hover:border-primary/50
               hover:bg-muted/50 transition-colors"
  >
    <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
    <p className="text-xs font-medium text-foreground">
      Click to upload
    </p>
    <p className="text-xs text-muted-foreground mt-1">
      PDF, DOCX, TXT supported
    </p>
  </div>

  {/* Quick select label */}
  <p className="text-xs text-muted-foreground text-center mt-2">
    or select from knowledge base below
  </p>

  {/* Knowledge base quick-pick list */}
  <div className="mt-2 space-y-1">
    {[
      { name: "DRDO_ToT_Policy2025.pdf", type: "PDF", size: "2.4 MB" },
      { name: "Defence Procurement Circular 17-B", type: "PDF", size: "1.1 MB" },
      { name: "SLA Agreement — Naval Comms", type: "PDF", size: "890 KB" },
    ].map((file, i) => (
      <div
        key={i}
        onClick={() => handleKnowledgeBaseSelect(file)}
        className="flex items-center gap-2 px-2 py-2 rounded-lg
                   hover:bg-muted cursor-pointer transition-colors"
      >
        <div className="w-7 h-7 rounded bg-primary/10 flex items-center
                        justify-center flex-shrink-0">
          <FileText className="w-3.5 h-3.5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-foreground truncate">
            {file.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {file.type} · {file.size}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>

WHEN a file is selected (either upload click or knowledge base pick):
1. Close the popover (setShowUploadPopover(false))
2. Set attachedFile state to the selected file object
3. Show a file attachment pill ABOVE the textarea inside the input box:

<div className="flex items-center gap-2 px-4 pt-3 pb-1">
  <div className="inline-flex items-center gap-2 bg-primary/10
                  border border-primary/20 rounded-lg px-3 py-1.5">
    <FileText className="w-3.5 h-3.5 text-primary flex-shrink-0" />
    <span className="text-xs font-medium text-primary truncate max-w-[200px]">
      {attachedFile.name}
    </span>
    <button
      onClick={() => setAttachedFile(null)}
      className="text-primary/60 hover:text-primary ml-1"
    >
      <X className="w-3 h-3" />
    </button>
  </div>
</div>

For USE CASE 1 specifically, call handleKnowledgeBaseSelect() automatically
with { name: "DRDO_ToT_Policy2025.pdf", type: "PDF", size: "2.4 MB" }
when the component mounts in demo mode — OR make the "Upload & query a file"
quick action chip trigger this file selection automatically before sending
its pre-filled prompt.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 2 — USE CASE 1 TRIGGER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Update the quick action chip for "Search within a document" to trigger
USE CASE 1 specifically:

When "Search within a document" chip is clicked:
STEP 1: Auto-attach the file first:
  setAttachedFile({ name: "DRDO_ToT_Policy2025.pdf", type: "PDF", size: "2.4 MB" })

STEP 2: Pre-fill the textarea with:
  "What is the policy on Transfer of Technology involving sharing
   of Software Source Code?"

STEP 3: Call handleSend() so it fires immediately

The user message that appears in the chat bubble must show:
- The file attachment pill INSIDE the user bubble (above the message text):
  <div className="flex items-center gap-1.5 mb-2 bg-white/20 rounded-lg
                  px-2 py-1.5 w-fit">
    <FileText className="w-3 h-3" />
    <span className="text-xs">DRDO_ToT_Policy2025.pdf</span>
  </div>
- Then the query text below it

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 3 — AI RESPONSE CONTENT (USE CASE 1)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CRITICAL: The mock AI response for this specific query must contain the
REAL content from Section 16 of DRDO Policy for Transfer of Technology 2025.
Do NOT use the generic placeholder response. Use this exact structured response:

const useCaseOneResponse = {
  role: "assistant",
  content: {
    summary: "The DRDO Policy for Transfer of Technology 2025 addresses the sharing of Software Source Code under **Section 16**. Here is the complete policy as stated in the document:",

    policySection: {
      sectionNumber: "Section 16",
      sectionTitle: "Transfer of Technology (ToT) involving sharing of Software Source Code",
      documentRef: "DRDO Policy for Transfer of Technology 2025",
      pageRef: "Page 14–15"
    },

    policyContent: [
      {
        heading: "Default Position — No Source Code Transfer",
        text: "The software, in both Category 'A' & Category 'B', will be given to ToT recipient industry WITHOUT transferring source code and in approved format in executable files, binary etc. ToT holder can do customization of software as per user requirement such that there would be no need to access or modify source code."
      },
      {
        heading: "Modifications & Enhancements",
        text: "Based on user requirement, any necessary modification or enhancement in software feature/interface etc. as requested by ToT holder may be carried out on chargeable basis by the Lab after due approval of competent authority as per policy in vogue to support industry. Such modification essentially requires access to the software code. However, IPR remains with DRDO."
      },
      {
        heading: "Exception — When Source Code Transfer is Required",
        text: "In case source code needs to be transferred to industry, a statement of case with justification can be attached with TNF for approval or forwarded at a later date when such requirement arises after ToT is completed. Such cases shall be duly recommended by Lab Director, concurred by concerned DG (Technology Cluster) before seeking approval of Secretary DD R&D and Chairman DRDO."
      },
      {
        heading: "ToT Fees for Source Code Transfer",
        text: "ToT fees in such cases to be charged equal to the expenditure incurred during the development of software with a suitable multiplier factor. The expenditure shall be worked out including man-hours, other resources which were not considered while estimating ToT Fee (without source code) and valuation of technology by 3rd party."
      },
      {
        heading: "Liability Disclaimer",
        text: "DRDO will not be held liable for any liability/responsibility whatsoever in nature, once source code is transferred to industry."
      }
    ],

    keyRules: [
      "Software transferred as executable/binary — NO source code by default",
      "Modifications done by DRDO Lab on chargeable basis — IPR stays with DRDO",
      "Source code transfer requires: Lab Director → DG (Tech Cluster) → Secretary DD R&D approval chain",
      "ToT fee = full software development expenditure + multiplier + 3rd party valuation",
      "DRDO bears zero liability post source code transfer"
    ],

    complianceNotes: [
      "Source: Section 16, DRDO ToT Policy 2025",
      "Applies to both Category A and Category B",
      "Audit log active"
    ]
  },
  citations: 1,
  confidence: "High",
  sourceDoc: "DRDO_ToT_Policy2025.pdf",
  timestamp: "10:47 AM"
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 4 — AI RESPONSE RENDERING FOR USE CASE 1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The AI response bubble for this use case must render differently
from the generic response — it must show structured policy content.

Render the assistant message as follows:

{/* AI header row — same as existing */}
<div className="flex items-center gap-2 mb-3">
  <span className="w-2 h-2 rounded-full bg-accent" />
  <span className="text-xs text-accent font-medium">GenAI Assistant</span>
  <span className="text-xs bg-success/10 text-success border border-success/30
                   px-2 py-0.5 rounded-full">High Confidence</span>
  <span className="text-xs bg-primary/10 text-primary border border-primary/20
                   px-2 py-0.5 rounded-full ml-1">
    <FileText className="w-3 h-3 inline mr-1" />
    DRDO_ToT_Policy2025.pdf
  </span>
</div>

{/* Summary line */}
<p className="text-sm text-foreground leading-relaxed mb-4">
  {response.content.summary}
</p>

{/* Section reference badge */}
<div className="flex items-center gap-2 mb-4 p-3 bg-primary/5
                border border-primary/20 rounded-lg">
  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center
                  justify-center flex-shrink-0">
    <BookOpen className="w-4 h-4 text-primary" />
  </div>
  <div>
    <p className="text-xs font-semibold text-primary">
      {response.content.policySection.sectionNumber} —
      {response.content.policySection.sectionTitle}
    </p>
    <p className="text-xs text-muted-foreground">
      {response.content.policySection.documentRef} ·
      {response.content.policySection.pageRef}
    </p>
  </div>
</div>

{/* Policy content blocks */}
<div className="space-y-3 mb-4">
  {response.content.policyContent.map((block, i) => (
    <div key={i} className="border-l-2 border-border pl-3">
      <p className="text-xs font-semibold text-foreground mb-1">
        {block.heading}
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {block.text}
      </p>
    </div>
  ))}
</div>

{/* Key Rules summary box */}
<div className="bg-muted/50 rounded-lg p-3 mb-3">
  <p className="text-xs font-semibold text-foreground mb-2 flex items-center gap-1.5">
    <AlertCircle className="w-3.5 h-3.5 text-warning" />
    Key Rules at a Glance
  </p>
  <ul className="space-y-1.5">
    {response.content.keyRules.map((rule, i) => (
      <li key={i} className="flex items-start gap-2 text-xs text-foreground">
        <span className="text-primary font-bold mt-0.5 flex-shrink-0">
          {i + 1}.
        </span>
        {rule}
      </li>
    ))}
  </ul>
</div>

{/* Compliance notes row */}
<div className="flex flex-wrap gap-2 mb-3">
  {response.content.complianceNotes.map((note, i) => (
    <span key={i}
      className="inline-flex items-center gap-1 text-xs text-success">
      <CheckCircle className="w-3 h-3" />{note}
    </span>
  ))}
</div>

{/* Action row */}
<div className="flex items-center gap-2 mt-3 pt-3 border-t border-border">
  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
    <ThumbsUp className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
    <ThumbsDown className="w-3.5 h-3.5" />
  </Button>
  <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground">
    <Copy className="w-3.5 h-3.5" />
  </Button>
  <span className="text-xs text-muted-foreground ml-1">
    1 source cited · DRDO ToT Policy 2025
  </span>
  <span className="text-xs text-muted-foreground ml-auto">
    {response.timestamp}
  </span>
</div>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 5 — RESPONSE DETECTION LOGIC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The component needs to know WHICH mock response to show.
Use a simple keyword detection on the sent message:

const getResponseForMessage = (message: string, file: AttachedFile | null) => {
  const lower = message.toLowerCase();

  // USE CASE 1: Software source code clause query
  if (
    lower.includes("source code") ||
    lower.includes("software") ||
    (lower.includes("section 16") ) ||
    (file?.name.includes("DRDO") && lower.includes("software"))
  ) {
    return useCaseOneResponse;
  }

  // DEFAULT: fall back to existing generic mock response
  return defaultMockResponse;
};

Call this inside handleSend() instead of always using the generic response:
const mockResponse = getResponseForMessage(inputText, attachedFile);
// then after setTimeout, push mockResponse into messages[]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 6 — FULL STATE ADDITIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ADD these new state variables to the existing ones in CreatorHome.tsx:

const [attachedFile, setAttachedFile] = useState<{
  name: string;
  type: string;
  size: string;
} | null>(null);

const [showUploadPopover, setShowUploadPopover] = useState(false);

ADD these handler functions:

const handleFileSelect = () => {
  // Simulate file picker — auto-select the DRDO policy doc for demo
  setAttachedFile({
    name: "DRDO_ToT_Policy2025.pdf",
    type: "PDF",
    size: "2.4 MB"
  });
  setShowUploadPopover(false);
};

const handleKnowledgeBaseSelect = (file: {
  name: string; type: string; size: string
}) => {
  setAttachedFile(file);
  setShowUploadPopover(false);
};

MODIFY handleSend() to:
1. Include attachedFile in the user message object
2. Clear attachedFile after sending: setAttachedFile(null)
3. Use getResponseForMessage() to pick the right response

MODIFY the user message object structure to include file:
{
  role: "user",
  content: inputText,
  attachedFile: attachedFile,   // <-- ADD THIS FIELD
  timestamp: new Date().toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit'
  })
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 7 — USER MESSAGE BUBBLE UPDATE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Update the user message bubble renderer to show attached file:

{message.attachedFile && (
  <div className="flex items-center gap-1.5 mb-2 bg-white/20
                  rounded-lg px-2.5 py-1.5 w-fit">
    <FileText className="w-3 h-3 flex-shrink-0" />
    <span className="text-xs font-medium truncate max-w-[180px]">
      {message.attachedFile.name}
    </span>
  </div>
)}
<p className="text-sm leading-relaxed">{message.content}</p>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 8 — POPOVER CLOSE ON OUTSIDE CLICK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

The upload popover must close when clicking outside it.
Wrap the input bar container in a relative div and add:

useEffect(() => {
  const handleClickOutside = (e: MouseEvent) => {
    if (showUploadPopover) {
      setShowUploadPopover(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, [showUploadPopover]);

The popover div itself must call e.stopPropagation() on its mousedown
to prevent it closing when clicking inside:
<div onMouseDown={(e) => e.stopPropagation()} ...>

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REQUIRED NEW IMPORTS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Add to existing imports in CreatorHome.tsx:
- BookOpen, AlertCircle from "lucide-react"
  (ThumbsUp, ThumbsDown, Copy, CheckCircle, FileText, X,
   Upload already exist — verify they are imported)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TYPE DEFINITIONS TO ADD:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

interface AttachedFile {
  name: string;
  type: string;
  size: string;
}

interface Message {
  role: "user" | "assistant";
  content: string | PolicyResponseContent | GenericResponseContent;
  attachedFile?: AttachedFile | null;
  citations?: number;
  confidence?: string;
  sourceDoc?: string;
  timestamp: string;
}

interface PolicyResponseContent {
  summary: string;
  policySection: {
    sectionNumber: string;
    sectionTitle: string;
    documentRef: string;
    pageRef: string;
  };
  policyContent: { heading: string; text: string }[];
  keyRules: string[];
  complianceNotes: string[];
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RENDERING LOGIC FOR MESSAGES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

In the messages map, detect which template to use:

{messages.map((message, index) => (
  <div key={index} className="mb-6">
    {message.role === "user" ? (
      <UserBubble message={message} />
    ) : isPolicyResponse(message.content) ? (
      <PolicyResponseBubble message={message} />  // USE CASE 1 renderer
    ) : (
      <GenericResponseBubble message={message} />  // existing renderer
    )}
  </div>
))}

Helper type guard:
const isPolicyResponse = (content: any): content is PolicyResponseContent => {
  return content && typeof content === "object" && "policySection" in content;
};

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DO NOT CHANGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- STATE A home screen layout (greeting, avatar, chips)
- New Chat reset behaviour (useLocation + useEffect)
- CreatorShell.tsx
- Any admin role files
- Any routing
- The existing generic response renderer
- Tailwind classes for layout structure
- CSS variable color usage (no hardcoded hex)