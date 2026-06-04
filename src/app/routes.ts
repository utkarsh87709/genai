import { createBrowserRouter } from "react-router";
import SecureLogin from "./components/SecureLogin";
import Root from "./components/Root";
import Dashboard from "./components/Dashboard";
import AIWorkspace from "./components/AIWorkspace";
import KnowledgeIngestion from "./components/KnowledgeIngestion";
import DocumentDrafting from "./components/DocumentDrafting";
import RFPWorkflow from "./components/RFPWorkflow";
import TraceabilityInspector from "./components/TraceabilityInspector";
import ComplianceValidation from "./components/ComplianceValidation";
import AuditTrailViewer from "./components/AuditTrailViewer";
import PolicyConfiguration from "./components/PolicyConfiguration";
import EngineeringWorkflow from "./components/EngineeringWorkflow";
import WorkspaceHub from "./components/WorkspaceHub";
import WorkspaceOverview from "./components/WorkspaceOverview";
import SourceCollectionManagement from "./components/SourceCollectionManagement";
import TeamCollaboration from "./components/TeamCollaboration";
import AdminControlDashboard from "./components/AdminControlDashboard";
import ModelManagement from "./components/ModelManagement";
import KnowledgeLifecycleManagement from "./components/KnowledgeLifecycleManagement";
import SystemHealthPerformance from "./components/SystemHealthPerformance";
import TrainingOnboardingHub from "./components/TrainingOnboardingHub";
import SandboxSimulationMode from "./components/SandboxSimulationMode";
import BatchDocumentGeneration from "./components/BatchDocumentGeneration";
import ExplainabilityDashboard from "./components/ExplainabilityDashboard";
import MultiModalInteractionView from "./components/MultiModalInteractionView";
import CompareDocuments from "./components/CompareDocuments";
import SLABreachNoticeChat from "./components/SLABreachNoticeChat";
import { CreatorShell, CreatorHome, CreatorChat, CreatorWorkspace } from "./components/creator";
import NotFound from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SecureLogin,
  },
  {
    path: "creator",
    Component: CreatorShell,
    children: [
      { index: true, Component: CreatorHome },
      { path: "chat/:chatId", Component: CreatorChat },
      { path: "workspace/:workspaceId", Component: CreatorWorkspace },
    ],
  },
  {
    path: "/",
    Component: Root,
    children: [
      { path: "dashboard", Component: Dashboard },
      { path: "dashboard/workspace/:workspaceId", Component: AIWorkspace },
      { path: "dashboard/workspace/ask-ai", Component: AIWorkspace },
      { path: "dashboard/workspace/compare", Component: CompareDocuments },
      { path: "dashboard/ingestion", Component: KnowledgeIngestion },
      { path: "dashboard/drafts/:draftId", Component: DocumentDrafting },
      { path: "dashboard/traceability", Component: TraceabilityInspector },
      { path: "dashboard/compliance", Component: ComplianceValidation },
      { path: "dashboard/audit", Component: AuditTrailViewer },
      { path: "dashboard/policy-config", Component: PolicyConfiguration },
      { path: "rfp-workflow", Component: RFPWorkflow },
      { path: "engineering-workflow", Component: EngineeringWorkflow },
      { path: "workspace-hub", Component: WorkspaceHub },
      { path: "workspace-overview", Component: WorkspaceOverview },
      { path: "collections", Component: SourceCollectionManagement },
      { path: "team-collaboration", Component: TeamCollaboration },
      { path: "admin", Component: AdminControlDashboard },
      { path: "admin/model-management", Component: ModelManagement },
      { path: "admin/knowledge-lifecycle", Component: KnowledgeLifecycleManagement },
      { path: "admin/system-health", Component: SystemHealthPerformance },
      { path: "training", Component: TrainingOnboardingHub },
      { path: "training/sandbox", Component: SandboxSimulationMode },
      { path: "batch-generation", Component: BatchDocumentGeneration },
      { path: "explainability", Component: ExplainabilityDashboard },
      { path: "multi-modal", Component: MultiModalInteractionView },
      { path: "sla-breach-notice", Component: SLABreachNoticeChat },
      { path: "*", Component: NotFound },
    ],
  },
]);