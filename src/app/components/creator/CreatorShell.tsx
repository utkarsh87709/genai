import { Outlet, useNavigate, useLocation } from "react-router";
import { Shield, Plus, FolderOpen, MessageSquare, Settings, Bell, User } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";

export default function CreatorShell() {
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === "/creator" || path === "/creator/") return "Home";
    if (path.includes("/creator/chat")) return "Chat";
    if (path.includes("/creator/workspace")) return "New Workspace";
    return "Creator Workspace";
  };

  const handleNewChat = () => {
    navigate("/creator", { state: { reset: true } });
  };

  const workspaces = [
    "Procurement Policy Review",
    "Naval SRD Q2",
    "SLA Breach Analysis",
    "Training Circular 2026"
  ];

  const recentChats = [
    { title: "What are the SLA penalty clauses?", time: "2h" },
    { title: "Compare policy circular 17-B vs 18-A", time: "1d" },
    { title: "Extract requirements from uploaded SRD", time: "2d" },
    { title: "Summarise Naval RFP amendments", time: "3d" },
    { title: "Find encryption standards in technical manual", time: "5d" }
  ];

  const userName = "Prathith K G";
  const userInitials = userName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-background">
      {/* FIXED LEFT SIDEBAR - 260px */}
      <aside className="fixed top-0 left-0 h-screen w-[260px] bg-card border-r border-border flex flex-col">
        {/* TOP SECTION - Logo & New Chat */}
        <div className="p-4 space-y-4 border-b border-border">
          {/* Logo Area */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-semibold text-foreground">GenAI Platform</span>
            </div>
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent text-xs">
              CREATOR MODE
            </Badge>
          </div>

          {/* New Chat Button */}
          <Button
            onClick={handleNewChat}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg flex items-center gap-2 justify-center h-10"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </Button>
        </div>

        {/* MIDDLE SECTION - Scrollable Content */}
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-6">
            {/* WORKSPACES SECTION */}
            <div className="space-y-2">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                  Workspaces
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-5 h-5 text-muted-foreground hover:text-foreground"
                  onClick={() => navigate("/creator/workspace/new")}
                >
                  <Plus className="w-3 h-3" />
                </Button>
              </div>
              <div className="space-y-1">
                {workspaces.map((workspace, index) => (
                  <button
                    key={index}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-left"
                  >
                    <FolderOpen className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm text-foreground truncate">{workspace}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* RECENT CHATS SECTION */}
            <div className="space-y-2">
              <h3 className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-2">
                Recent Chats
              </h3>
              <div className="space-y-1">
                {recentChats.map((chat, index) => (
                  <div
                    key={index}
                    onClick={() => navigate("/creator", { state: { reset: true } })}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <MessageSquare className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm text-foreground truncate">{chat.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{chat.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* BOTTOM SECTION - User Info */}
        <Separator className="my-2" />
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">Prathith K G</p>
              <p className="text-xs text-muted-foreground">Creator</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* FIXED TOP BAR - To the right of sidebar */}
      <header className="fixed top-0 left-[260px] right-0 h-[56px] bg-card border-b border-border z-10">
        <div className="h-full px-6 flex items-center justify-between">
          {/* Left - Page Title */}
          <span className="font-medium text-foreground text-sm">{getPageTitle()}</span>

          {/* Center - Flexible space */}
          <div className="flex-1"></div>

          {/* Right - Status & User Controls */}
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
              AIR-GAPPED
            </Badge>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Bell className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
              {userInitials}
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA - Below top bar, to the right of sidebar */}
      <main className="ml-[260px] mt-[56px] min-h-[calc(100vh-56px)] bg-background overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
