import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Plus, Play, Pause, X, CheckCircle, Clock, AlertTriangle,
  FileText, Layers, TrendingUp
} from "lucide-react";

interface BatchTask {
  id: string;
  name: string;
  documentType: string;
  inputDataset: string;
  totalDocuments: number;
  completed: number;
  status: "queued" | "processing" | "completed" | "paused" | "failed";
  startTime?: string;
  estimatedCompletion?: string;
}

export default function BatchDocumentGeneration() {
  const [batchTasks, setBatchTasks] = useState<BatchTask[]>([
    {
      id: "1",
      name: "Q1 2026 Naval RFPs",
      documentType: "RFP",
      inputDataset: "Naval Procurement Specs",
      totalDocuments: 12,
      completed: 8,
      status: "processing",
      startTime: "10:30 AM",
      estimatedCompletion: "11:45 AM"
    },
    {
      id: "2",
      name: "System Architecture SRDs",
      documentType: "SRD",
      inputDataset: "Technical Requirements Pack",
      totalDocuments: 5,
      completed: 5,
      status: "completed",
      startTime: "9:00 AM",
      estimatedCompletion: "10:15 AM"
    },
    {
      id: "3",
      name: "Compliance Validation Reports",
      documentType: "Report",
      inputDataset: "Audit Checklists",
      totalDocuments: 8,
      completed: 0,
      status: "queued"
    },
    {
      id: "4",
      name: "Training Documentation Batch",
      documentType: "Document",
      inputDataset: "Legacy Training Materials",
      totalDocuments: 15,
      completed: 0,
      status: "queued"
    },
  ]);

  const stats = {
    totalTasks: batchTasks.length,
    processing: batchTasks.filter(t => t.status === "processing").length,
    completed: batchTasks.filter(t => t.status === "completed").length,
    queued: batchTasks.filter(t => t.status === "queued").length,
    totalDocuments: batchTasks.reduce((acc, t) => acc + t.totalDocuments, 0),
    completedDocuments: batchTasks.reduce((acc, t) => acc + t.completed, 0)
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "completed": return { bg: "bg-success/10", border: "border-success", text: "text-success" };
      case "processing": return { bg: "bg-accent/10", border: "border-accent", text: "text-accent" };
      case "queued": return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
      case "paused": return { bg: "bg-warning/10", border: "border-warning", text: "text-warning" };
      case "failed": return { bg: "bg-destructive/10", border: "border-destructive", text: "text-destructive" };
      default: return { bg: "bg-muted/10", border: "border-muted", text: "text-muted-foreground" };
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex items-center justify-between">
          <Button className="bg-primary hover:bg-primary/90 text-foreground">
            <Plus className="w-4 h-4 mr-2" />
            Create Batch Job
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-5 gap-4 mt-6">
          <Card className="bg-muted border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground mb-1">Total Tasks</div>
              <div className="text-2xl font-semibold text-foreground">{stats.totalTasks}</div>
            </CardContent>
          </Card>
          <Card className="bg-muted border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground mb-1">Processing</div>
              <div className="text-2xl font-semibold text-accent">{stats.processing}</div>
            </CardContent>
          </Card>
          <Card className="bg-muted border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground mb-1">Completed</div>
              <div className="text-2xl font-semibold text-success">{stats.completed}</div>
            </CardContent>
          </Card>
          <Card className="bg-muted border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground mb-1">Queued</div>
              <div className="text-2xl font-semibold text-muted-foreground">{stats.queued}</div>
            </CardContent>
          </Card>
          <Card className="bg-muted border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground mb-1">Documents</div>
              <div className="text-2xl font-semibold text-foreground">
                {stats.completedDocuments}/{stats.totalDocuments}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Processing Overview */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Total Documents Processed</span>
                  <span className="text-sm font-semibold text-foreground">
                    {stats.completedDocuments} / {stats.totalDocuments} ({Math.round((stats.completedDocuments / stats.totalDocuments) * 100)}%)
                  </span>
                </div>
                <Progress value={(stats.completedDocuments / stats.totalDocuments) * 100} className="h-3" />
              </div>

              <div className="grid md:grid-cols-3 gap-4 pt-3">
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <Play className="w-4 h-4 text-accent" />
                    <span className="text-xs text-muted-foreground">Active Processing</span>
                  </div>
                  <div className="text-lg font-semibold text-accent">{stats.processing} tasks</div>
                </div>
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span className="text-xs text-muted-foreground">Completed Tasks</span>
                  </div>
                  <div className="text-lg font-semibold text-success">{stats.completed} tasks</div>
                </div>
                <div className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Pending Queue</span>
                  </div>
                  <div className="text-lg font-semibold text-muted-foreground">{stats.queued} tasks</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Batch Tasks List */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-foreground">Batch Tasks Queue</CardTitle>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted">
                  <Play className="w-4 h-4 mr-1" />
                  Start All
                </Button>
                <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-muted">
                  <Pause className="w-4 h-4 mr-1" />
                  Pause All
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px] pr-3">
              <div className="space-y-3">
                {batchTasks.map((task) => {
                  const statusColors = getStatusColor(task.status);
                  const progress = task.totalDocuments > 0 ? (task.completed / task.totalDocuments) * 100 : 0;
                  
                  return (
                    <div key={task.id} className="p-4 rounded-lg bg-muted border border-border">
                      <div className="flex items-start gap-4">
                        {/* Status Icon */}
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${statusColors.bg} border ${statusColors.border}`}>
                          {task.status === "completed" ? (
                            <CheckCircle className={`w-6 h-6 ${statusColors.text}`} />
                          ) : task.status === "processing" ? (
                            <Play className={`w-6 h-6 ${statusColors.text}`} />
                          ) : task.status === "failed" ? (
                            <AlertTriangle className={`w-6 h-6 ${statusColors.text}`} />
                          ) : (
                            <Clock className={`w-6 h-6 ${statusColors.text}`} />
                          )}
                        </div>

                        {/* Task Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-medium text-foreground">{task.name}</div>
                            <Badge 
                              variant="outline" 
                              className={`${statusColors.bg} ${statusColors.border} ${statusColors.text} text-xs`}
                            >
                              {task.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-3 gap-3 mb-3">
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Document Type</div>
                              <Badge variant="outline" className="border-border text-foreground text-xs">
                                {task.documentType}
                              </Badge>
                            </div>
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Input Dataset</div>
                              <div className="text-xs text-foreground">{task.inputDataset}</div>
                            </div>
                            <div>
                              <div className="text-xs text-muted-foreground mb-1">Documents</div>
                              <div className="text-xs font-medium text-foreground">
                                {task.completed} / {task.totalDocuments}
                              </div>
                            </div>
                          </div>

                          {/* Progress Bar */}
                          {task.status !== "queued" && (
                            <div className="mb-3">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-muted-foreground">Progress</span>
                                <span className="text-xs font-medium text-foreground">{Math.round(progress)}%</span>
                              </div>
                              <Progress value={progress} className="h-2" />
                            </div>
                          )}

                          {/* Timing Info */}
                          {task.status === "processing" && task.startTime && task.estimatedCompletion && (
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>Started: {task.startTime}</span>
                              <span>•</span>
                              <span>Est. Completion: {task.estimatedCompletion}</span>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          {task.status === "queued" && (
                            <Button size="sm" className="bg-success hover:bg-success/90 text-foreground">
                              <Play className="w-4 h-4" />
                            </Button>
                          )}
                          {task.status === "processing" && (
                            <>
                              <Button size="sm" variant="outline" className="border-border text-foreground hover:bg-card">
                                <Pause className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                          {task.status === "completed" && (
                            <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground">
                              <FileText className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Parallel Processing Info */}
        <Card className="bg-card border-accent">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Layers className="w-6 h-6 text-accent flex-shrink-0" />
              <div>
                <div className="font-medium text-foreground mb-1">Parallel Processing Enabled</div>
                <div className="text-sm text-muted-foreground">
                  Up to 3 batch tasks can be processed simultaneously. Tasks are automatically queued and processed 
                  based on priority and resource availability.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}