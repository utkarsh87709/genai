import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle, ChevronLeft, Download, Lock } from "lucide-react";
import { useNavigate } from "react-router";

interface Props {
  onNext: (data: any) => void;
  onPrevious: () => void;
  workspaceData: any;
}

export default function Finalization({ onPrevious, workspaceData }: Props) {
  const navigate = useNavigate();

  const handleSubmit = () => {
    // Navigate to dashboard or drafts page
    navigate("/dashboard");
  };

  return (
    <div className="h-[calc(100vh-13rem)] overflow-y-auto bg-background">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">Finalization & Submission</h2>
          <p className="text-muted-foreground">Review final quality metrics before submitting for approval</p>
        </div>

        {/* Quality Metrics */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-semibold text-success mb-1">98%</div>
              <div className="text-xs text-muted-foreground">Completeness</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-semibold text-success mb-1">95%</div>
              <div className="text-xs text-muted-foreground">Compliance</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-semibold text-accent mb-1">100%</div>
              <div className="text-xs text-muted-foreground">Citation Coverage</div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 text-center">
              <div className="text-3xl font-semibold text-success mb-1">Low</div>
              <div className="text-xs text-muted-foreground">Risk Flags</div>
            </CardContent>
          </Card>
        </div>

        {/* Final Checklist */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Submission Checklist</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-foreground">All sections completed</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-foreground">Policy requirements validated</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-foreground">All citations properly attached</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-foreground">Security classification verified</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-foreground">Compliance review completed</span>
            </div>
          </CardContent>
        </Card>

        {/* Document Info */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Document Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Workspace Name</span>
              <span className="text-foreground">{workspaceData.workspaceName || "Naval Communications Upgrade — RFP Draft"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Classification</span>
              <Badge variant="outline" className="border-warning text-warning bg-warning/10">
                {workspaceData.classification?.toUpperCase() || "RESTRICTED"}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sources Used</span>
              <span className="text-foreground">{workspaceData.selectedSources?.length || 0} documents</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Generated On</span>
              <span className="text-foreground">{new Date().toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4">
          <Button
            onClick={onPrevious}
            variant="outline"
            className="border-border text-foreground hover:bg-muted"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-muted"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Final Version
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-success hover:bg-success/90 text-foreground"
            >
              <Lock className="w-4 h-4 mr-2" />
              Submit for Approval
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
