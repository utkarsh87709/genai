import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { 
  GraduationCap, PlayCircle, CheckCircle, Clock, BookOpen,
  Users, Shield, FileText, TrendingUp, Lock
} from "lucide-react";
import { Link } from "react-router";

interface TrainingModule {
  id: string;
  title: string;
  role: string;
  duration: string;
  completed: boolean;
  progress: number;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export default function TrainingOnboardingHub() {
  const [selectedRole, setSelectedRole] = useState<string>("all");

  const trainingModules: TrainingModule[] = [
    {
      id: "1",
      title: "Getting Started with GenAI Platform",
      role: "All Roles",
      duration: "15 min",
      completed: true,
      progress: 100,
      difficulty: "beginner"
    },
    {
      id: "2",
      title: "Security and Classification Best Practices",
      role: "All Roles",
      duration: "20 min",
      completed: true,
      progress: 100,
      difficulty: "beginner"
    },
    {
      id: "3",
      title: "Generating System Requirements Documents (SRD)",
      role: "Engineer",
      duration: "30 min",
      completed: false,
      progress: 65,
      difficulty: "intermediate"
    },
    {
      id: "4",
      title: "Creating RFPs with AI Assistance",
      role: "Procurement Officer",
      duration: "25 min",
      completed: false,
      progress: 0,
      difficulty: "intermediate"
    },
    {
      id: "5",
      title: "Compliance Validation and Traceability",
      role: "Certification Officer",
      duration: "35 min",
      completed: false,
      progress: 0,
      difficulty: "advanced"
    },
    {
      id: "6",
      title: "Advanced Source Management and Knowledge Organization",
      role: "Engineer",
      duration: "40 min",
      completed: false,
      progress: 30,
      difficulty: "advanced"
    },
    {
      id: "7",
      title: "Batch Document Generation and Automation",
      role: "All Roles",
      duration: "25 min",
      completed: false,
      progress: 0,
      difficulty: "intermediate"
    },
    {
      id: "8",
      title: "Multi-Modal Data Interaction",
      role: "Engineer",
      duration: "30 min",
      completed: false,
      progress: 0,
      difficulty: "advanced"
    },
  ];

  const quickGuides = [
    { title: "Upload and Process Technical Documents", time: "5 min", icon: FileText },
    { title: "Generate Your First Document", time: "8 min", icon: PlayCircle },
    { title: "Understanding Confidence Scores", time: "10 min", icon: TrendingUp },
    { title: "Using Simulation Mode Safely", time: "7 min", icon: Shield },
  ];

  const learningPaths = [
    {
      role: "Engineer",
      modules: 6,
      completed: 2,
      recommended: "Generating System Requirements Documents (SRD)"
    },
    {
      role: "Procurement Officer",
      modules: 5,
      completed: 2,
      recommended: "Creating RFPs with AI Assistance"
    },
    {
      role: "Certification Officer",
      modules: 4,
      completed: 2,
      recommended: "Compliance Validation and Traceability"
    },
  ];

  const filteredModules = selectedRole === "all" 
    ? trainingModules 
    : trainingModules.filter(m => m.role === selectedRole || m.role === "All Roles");

  const overallProgress = Math.round(
    (trainingModules.reduce((acc, m) => acc + m.progress, 0) / trainingModules.length)
  );

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case "beginner": return "text-success";
      case "intermediate": return "text-warning";
      case "advanced": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-3">
                <GraduationCap className="w-8 h-8 text-primary" />
                Training & Onboarding Hub
              </h1>
              <p className="text-muted-foreground">Learn the platform and master advanced workflows</p>
            </div>
            <Link to="/training/sandbox">
              <Button className="bg-primary hover:bg-primary/90 text-foreground">
                <PlayCircle className="w-4 h-4 mr-2" />
                Enter Sandbox Mode
              </Button>
            </Link>
          </div>

          {/* Overall Progress */}
          <div className="mt-6 p-4 rounded-lg bg-muted border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Overall Training Progress</span>
              <span className="text-sm font-semibold text-primary">{overallProgress}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
            <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4 text-success" />
                {trainingModules.filter(m => m.completed).length} Completed
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-warning" />
                {trainingModules.filter(m => !m.completed && m.progress > 0).length} In Progress
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                {trainingModules.filter(m => m.progress === 0).length} Not Started
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Quick Guides */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent" />
              Quick Guides
            </CardTitle>
            <p className="text-xs text-muted-foreground mt-1">Fast-track your learning with these essential guides</p>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
              {quickGuides.map((guide, idx) => {
                const Icon = guide.icon;
                return (
                  <Link key={idx} to={`/training/guide/${idx + 1}`}>
                    <div className="p-4 rounded-lg bg-muted border border-border hover:border-primary transition-colors cursor-pointer">
                      <Icon className="w-8 h-8 text-primary mb-3" />
                      <div className="text-sm font-medium text-foreground mb-2 leading-tight">{guide.title}</div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{guide.time}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Role-Based Learning Paths */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Users className="w-5 h-5 text-success" />
                Learning Paths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {learningPaths.map((path, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-muted border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <div className="font-medium text-foreground text-sm">{path.role}</div>
                      <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-xs">
                        {path.completed}/{path.modules}
                      </Badge>
                    </div>
                    <div className="mb-3">
                      <Progress value={(path.completed / path.modules) * 100} className="h-2" />
                    </div>
                    <div className="text-xs text-muted-foreground mb-2">Recommended Next:</div>
                    <div className="text-xs text-foreground">{path.recommended}</div>
                    <Button 
                      size="sm" 
                      onClick={() => setSelectedRole(path.role)}
                      className="w-full mt-3 bg-primary hover:bg-primary/90 text-foreground h-8"
                    >
                      View Modules
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Training Modules List */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Training Modules</CardTitle>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant={selectedRole === "all" ? "default" : "outline"}
                      onClick={() => setSelectedRole("all")}
                      className={selectedRole === "all" ? "bg-primary text-foreground h-8" : "border-border text-muted-foreground h-8"}
                    >
                      All
                    </Button>
                    <Button 
                      size="sm" 
                      variant={selectedRole === "Engineer" ? "default" : "outline"}
                      onClick={() => setSelectedRole("Engineer")}
                      className={selectedRole === "Engineer" ? "bg-primary text-foreground h-8" : "border-border text-muted-foreground h-8"}
                    >
                      Engineer
                    </Button>
                    <Button 
                      size="sm" 
                      variant={selectedRole === "Procurement Officer" ? "default" : "outline"}
                      onClick={() => setSelectedRole("Procurement Officer")}
                      className={selectedRole === "Procurement Officer" ? "bg-primary text-foreground h-8" : "border-border text-muted-foreground h-8"}
                    >
                      Procurement
                    </Button>
                    <Button 
                      size="sm" 
                      variant={selectedRole === "Certification Officer" ? "default" : "outline"}
                      onClick={() => setSelectedRole("Certification Officer")}
                      className={selectedRole === "Certification Officer" ? "bg-primary text-foreground h-8" : "border-border text-muted-foreground h-8"}
                    >
                      Certification
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-3">
                  <div className="space-y-3">
                    {filteredModules.map((module) => (
                      <Link key={module.id} to={`/training/module/${module.id}`}>
                        <div className="p-4 rounded-lg bg-muted border border-border hover:border-primary transition-colors">
                          <div className="flex items-start gap-3">
                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              module.completed 
                                ? "bg-success/10 border border-success"
                                : module.progress > 0
                                ? "bg-warning/10 border border-warning"
                                : "bg-muted/50 border border-muted"
                            }`}>
                              {module.completed ? (
                                <CheckCircle className="w-6 h-6 text-success" />
                              ) : module.progress > 0 ? (
                                <Clock className="w-6 h-6 text-warning" />
                              ) : (
                                <BookOpen className="w-6 h-6 text-muted-foreground" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-medium text-foreground mb-2">{module.title}</div>
                              <div className="flex items-center gap-2 mb-3">
                                <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                                  {module.role}
                                </Badge>
                                <Badge variant="outline" className={`border-border ${getDifficultyColor(module.difficulty)} text-xs`}>
                                  {module.difficulty}
                                </Badge>
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {module.duration}
                                </span>
                              </div>
                              {!module.completed && (
                                <div>
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs text-muted-foreground">Progress</span>
                                    <span className="text-xs font-medium text-foreground">{module.progress}%</span>
                                  </div>
                                  <Progress value={module.progress} className="h-2" />
                                </div>
                              )}
                            </div>
                            <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground">
                              {module.completed ? "Review" : module.progress > 0 ? "Continue" : "Start"}
                            </Button>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}