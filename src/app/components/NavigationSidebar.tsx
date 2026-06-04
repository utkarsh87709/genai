import { Link, useLocation } from "react-router";
import { 
  Home, Database, Upload, MessageSquare, GitCompare, 
  FileText, Eye, Activity, Shield, Layers, GraduationCap,
  TrendingUp, Settings, ChevronLeft, ChevronRight
} from "lucide-react";
import { Button } from "./ui/button";

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  path: string;
  group?: string;
}

interface NavigationSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export default function NavigationSidebar({ isCollapsed, onToggle }: NavigationSidebarProps) {
  const location = useLocation();

  const navItems: NavItem[] = [
    { id: "home", label: "Home", icon: Home, path: "/dashboard", group: "main" },
    { id: "workspaces", label: "Workspaces", icon: Layers, path: "/workspace-hub", group: "main" },
    { id: "knowledge", label: "Knowledge Base", icon: Database, path: "/collections", group: "main" },
    
    { id: "ingestion", label: "Ingestion", icon: Upload, path: "/dashboard/ingestion", group: "tools" },
    { id: "ask-ai", label: "Ask AI", icon: MessageSquare, path: "/dashboard/workspace/ask-ai", group: "tools" },
    { id: "compare", label: "Compare", icon: GitCompare, path: "/dashboard/workspace/compare", group: "tools" },
    { id: "generate", label: "Generate", icon: FileText, path: "/rfp-workflow", group: "tools" },
    { id: "drafts", label: "Drafts", icon: FileText, path: "/dashboard/drafts/recent", group: "tools" },
    
    { id: "traceability", label: "Traceability", icon: Eye, path: "/dashboard/traceability", group: "governance" },
    { id: "audit", label: "Audit Trail", icon: Activity, path: "/dashboard/audit", group: "governance" },
    
    { id: "training", label: "Training", icon: GraduationCap, path: "/training", group: "operations" },
    { id: "batch", label: "Batch Process", icon: Layers, path: "/batch-generation", group: "operations" },
    { id: "explainability", label: "Explainability", icon: TrendingUp, path: "/explainability", group: "operations" },
    
    { id: "admin", label: "Admin", icon: Shield, path: "/admin", group: "system" },
    { id: "settings", label: "Settings", icon: Settings, path: "/dashboard/policy-config", group: "system" },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;
    const active = isActive(item.path);

    return (
      <Link key={item.id} to={item.path} title={isCollapsed ? item.label : undefined}>
        <div
          className={`flex items-center gap-3 rounded-lg transition-all cursor-pointer ${
            isCollapsed ? "px-3 py-2.5 justify-center" : "px-4 py-2.5"
          } ${
            active
              ? "bg-primary/10 border border-primary/30 text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
        >
          <Icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-primary" : ""}`} />
          {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
        </div>
      </Link>
    );
  };

  const groupLabels: Record<string, string> = {
    main: "MAIN",
    tools: "TOOLS",
    governance: "GOVERNANCE",
    operations: "OPERATIONS",
    system: "SYSTEM"
  };

  const groups = ["main", "tools", "governance", "operations", "system"];

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col overflow-hidden z-30 transition-all duration-300 ease-in-out shadow-lg ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border flex-shrink-0">
        {isCollapsed ? (
          <div className="flex items-center justify-center">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm">
              <Shield className="w-6 h-6 text-foreground" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-base font-semibold text-sidebar-foreground">GenAI Document</div>
              <div className="text-xs text-muted-foreground">Defence System</div>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className={`h-8 w-8 ${
            isCollapsed ? "mx-auto mt-3" : "absolute top-6 right-3"
          }`}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </Button>
      </div>

      {/* Navigation Items - Scrollable */}
      <div className="flex-1 overflow-y-auto py-4 px-3">
        {groups.map((group) => {
          const items = navItems.filter((item) => item.group === group);
          if (items.length === 0) return null;

          return (
            <div key={group} className="mb-6">
              {!isCollapsed && (
                <div className="text-xs font-semibold text-muted-foreground px-4 mb-2 uppercase tracking-wide">
                  {groupLabels[group]}
                </div>
              )}
              {isCollapsed && (
                <div className="h-px bg-border mb-2"></div>
              )}
              <div className="space-y-1">
                {items.map(renderNavItem)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border flex-shrink-0">
          <div className="px-4 py-2 rounded-lg bg-success/10 border border-success/30 shadow-sm">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span className="text-xs font-semibold text-success">AIR-GAPPED</span>
            </div>
            <div className="text-[10px] text-muted-foreground">Internal Only • Secure</div>
          </div>
        </div>
      )}

      {isCollapsed && (
        <div className="p-4 border-t border-sidebar-border flex-shrink-0 flex justify-center">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
        </div>
      )}
    </div>
  );
}
