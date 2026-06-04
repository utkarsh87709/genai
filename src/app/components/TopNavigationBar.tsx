import { useNavigate, useLocation } from "react-router";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  ArrowLeft, Search, Bell, User, ChevronRight, Shield
} from "lucide-react";

interface TopNavigationBarProps {
  pageTitle?: string;
  breadcrumbs?: { label: string; path?: string }[];
  isCollapsed?: boolean;
}

export default function TopNavigationBar({ pageTitle, breadcrumbs, isCollapsed = false }: TopNavigationBarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleBack = () => {
    navigate(-1);
  };

  // Generate breadcrumbs if not provided
  const defaultBreadcrumbs = breadcrumbs || (() => {
    const path = location.pathname;
    const crumbs = [{ label: "Home", path: "/dashboard" }];

    if (path.includes("/workspace-hub")) {
      crumbs.push({ label: "Workspace Hub" });
    } else if (path.includes("/admin")) {
      crumbs.push({ label: "Admin" });
      if (path.includes("/model-management")) {
        crumbs.push({ label: "Model Management" });
      } else if (path.includes("/knowledge-lifecycle")) {
        crumbs.push({ label: "Knowledge Lifecycle" });
      } else if (path.includes("/system-health")) {
        crumbs.push({ label: "System Health" });
      }
    } else if (path.includes("/training")) {
      crumbs.push({ label: "Training" });
      if (path.includes("/sandbox")) {
        crumbs.push({ label: "Sandbox Mode" });
      }
    } else if (path.includes("/batch-generation")) {
      crumbs.push({ label: "Batch Generation" });
    } else if (path.includes("/explainability")) {
      crumbs.push({ label: "Explainability" });
    } else if (path.includes("/multi-modal")) {
      crumbs.push({ label: "Multi-Modal View" });
    } else if (path.includes("/rfp-workflow")) {
      crumbs.push({ label: "RFP Workflow" });
    } else if (path.includes("/engineering-workflow")) {
      crumbs.push({ label: "Engineering Workflow" });
    } else if (path.includes("/collections")) {
      crumbs.push({ label: "Collections" });
    } else if (path.includes("/team-collaboration")) {
      crumbs.push({ label: "Team Collaboration" });
    } else if (path.includes("/dashboard")) {
      if (path.includes("/ingestion")) {
        crumbs.push({ label: "Ingestion" });
      } else if (path.includes("/traceability")) {
        crumbs.push({ label: "Traceability" });
      } else if (path.includes("/compliance")) {
        crumbs.push({ label: "Compliance" });
      } else if (path.includes("/audit")) {
        crumbs.push({ label: "Audit Trail" });
      } else if (path.includes("/policy-config")) {
        crumbs.push({ label: "Policy Configuration" });
      }
    }

    return crumbs;
  })();

  // Generate page title if not provided
  const defaultPageTitle = pageTitle || (() => {
    const path = location.pathname;
    if (path === "/dashboard") return "Dashboard";
    if (path.includes("/workspace-hub")) return "Workspace Hub";
    if (path.includes("/admin/model-management")) return "Model Management";
    if (path.includes("/admin/knowledge-lifecycle")) return "Knowledge Lifecycle Management";
    if (path.includes("/admin/system-health")) return "System Health & Performance";
    if (path.includes("/admin")) return "System Administration";
    if (path.includes("/training/sandbox")) return "Sandbox Environment";
    if (path.includes("/training")) return "Training & Onboarding Hub";
    if (path.includes("/batch-generation")) return "Batch Document Generation";
    if (path.includes("/explainability")) return "Explainability Dashboard";
    if (path.includes("/multi-modal")) return "Multi-Modal Interaction View";
    if (path.includes("/rfp-workflow")) return "RFP Generation Workflow";
    if (path.includes("/engineering-workflow")) return "Engineering Document Workflow";
    if (path.includes("/collections")) return "Source Collection Management";
    if (path.includes("/team-collaboration")) return "Team Collaboration";
    if (path.includes("/ingestion")) return "Knowledge Ingestion";
    if (path.includes("/traceability")) return "Traceability Inspector";
    if (path.includes("/compliance")) return "Compliance Validation";
    if (path.includes("/audit")) return "Audit Trail Viewer";
    if (path.includes("/policy-config")) return "Policy Configuration";
    return "GenAI Document System";
  })();

  return (
    <div className={`fixed top-0 right-0 h-16 bg-card border-b border-border px-6 flex items-center justify-between z-20 shadow-sm transition-all duration-300 ease-in-out ${
      isCollapsed ? "left-20" : "left-64"
    }`}>
      {/* Left Side */}
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="flex-shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 overflow-hidden">
          {defaultBreadcrumbs.map((crumb, index) => (
            <div key={index} className="flex items-center gap-2">
              {crumb.path ? (
                <button
                  onClick={() => navigate(crumb.path!)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className="text-sm text-foreground font-medium">{crumb.label}</span>
              )}
              {index < defaultBreadcrumbs.length - 1 && (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Center - Page Title */}
      <div className="flex-1 flex justify-center">
        <h1 className="text-lg font-semibold text-foreground truncate max-w-md">
          {defaultPageTitle}
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3 flex-1 justify-end">
        {/* Global Search */}
        <Button
          variant="ghost"
          size="sm"
        >
          <Search className="w-5 h-5" />
        </Button>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="sm"
          className="relative"
        >
          <Bell className="w-5 h-5" />
          <div className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></div>
        </Button>

        {/* Environment Indicator */}
        <Badge variant="outline" className="border-success text-success bg-success/10 px-3 py-1.5">
          <Shield className="w-3 h-3 mr-1.5" />
          AIR-GAPPED
        </Badge>

        {/* User Profile */}
        <Button
          variant="ghost"
          size="sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-medium">Prathith K G</span>
          </div>
        </Button>
      </div>
    </div>
  );
}