import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Users, Plus, MessageSquare, CheckCircle, Clock, Edit3
} from "lucide-react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  status: "online" | "offline";
  currentActivity: string;
  activityTime: string;
  permissions: string[];
}

export default function TeamCollaboration() {
  const teamMembers: TeamMember[] = [
    {
      id: "1",
      name: "Prathith K G",
      role: "Lead Engineer",
      department: "Engineering",
      status: "online",
      currentActivity: "Editing SRD Section 3: Functional Requirements",
      activityTime: "Active now",
      permissions: ["Edit", "Review", "Approve", "Export"]
    },
    {
      id: "2",
      name: "M. Chen",
      role: "Engineer",
      department: "Engineering",
      status: "online",
      currentActivity: "Reviewing technical specifications",
      activityTime: "5 min ago",
      permissions: ["Edit", "Review"]
    },
    {
      id: "3",
      name: "A. Patel",
      role: "Certification Officer",
      department: "Certification",
      status: "online",
      currentActivity: "Validating compliance requirements",
      activityTime: "15 min ago",
      permissions: ["Review", "Approve"]
    },
    {
      id: "4",
      name: "R. Johnson",
      role: "Procurement Officer",
      department: "Procurement",
      status: "offline",
      currentActivity: "Last active: Reviewing RFP Draft v0.8",
      activityTime: "2 hours ago",
      permissions: ["Edit", "Review", "Export"]
    },
    {
      id: "5",
      name: "S. Williams",
      role: "IT Security Admin",
      department: "IT Security",
      status: "online",
      currentActivity: "Reviewing classification settings",
      activityTime: "30 min ago",
      permissions: ["Admin", "Review", "Approve", "Export"]
    },
  ];

  const [selectedMember, setSelectedMember] = useState<TeamMember>(teamMembers[0]);

  const tasks = [
    { id: "1", title: "Review SRD Section 4", assignee: "M. Chen", status: "In Progress", due: "Today" },
    { id: "2", title: "Validate compliance checklist", assignee: "A. Patel", status: "Pending", due: "Tomorrow" },
    { id: "3", title: "Approve final RFP draft", assignee: "R. Johnson", status: "Overdue", due: "Yesterday" },
    { id: "4", title: "Review security requirements", assignee: "S. Williams", status: "Complete", due: "2 days ago" },
  ];

  const comments = [
    { id: "1", user: "Prathith K G", section: "Section 3", text: "Updated latency requirements to 50ms", time: "10 min ago" },
    { id: "2", user: "A. Patel", section: "Section 5", text: "Added mandatory compliance clause reference", time: "1 hour ago" },
    { id: "3", user: "M. Chen", section: "Section 2", text: "Clarified system architecture diagram", time: "2 hours ago" },
  ];

  const getRoleColor = (role: string) => {
    if (role.includes("Lead") || role.includes("Admin")) return "text-warning";
    if (role.includes("Officer")) return "text-accent";
    return "text-primary";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-2">Team Collaboration & Roles</h1>
              <p className="text-muted-foreground">Manage team members, permissions, and collaborative tasks</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90 text-foreground">
              <Plus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left - Team List */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground text-base">Team Members</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">{teamMembers.length} members</p>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-2">
                  {teamMembers.map((member) => {
                    const isSelected = selectedMember.id === member.id;
                    
                    return (
                      <div
                        key={member.id}
                        onClick={() => setSelectedMember(member)}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-primary/10 border-primary"
                            : "bg-muted border-border hover:border-primary"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                              <span className="text-sm font-medium text-primary">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-muted ${
                              member.status === "online" ? "bg-success" : "bg-muted"
                            }`}></div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-foreground text-sm mb-1">{member.name}</div>
                            <div className={`text-xs ${getRoleColor(member.role)} mb-1`}>{member.role}</div>
                            <Badge variant="outline" className="border-border text-muted-foreground text-[10px]">
                              {member.department}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Center - Activity & Tasks */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Current Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[280px]">
                  <div className="space-y-3">
                    {teamMembers.filter(m => m.status === "online").map((member) => (
                      <div key={member.id} className="p-3 rounded-lg bg-muted border border-border">
                        <div className="flex items-start gap-2 mb-2">
                          <Users className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-foreground mb-1">{member.name}</div>
                            <div className="text-xs text-muted-foreground mb-1">{member.currentActivity}</div>
                            <div className="text-[10px] text-success">{member.activityTime}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground text-base">Assigned Tasks</CardTitle>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-foreground h-8">
                    <Plus className="w-4 h-4 mr-1" />
                    Assign
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[260px]">
                  <div className="space-y-2">
                    {tasks.map((task) => (
                      <div key={task.id} className="p-3 rounded-lg bg-muted border border-border">
                        <div className="flex items-start gap-2 mb-2">
                          <div className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 ${
                            task.status === "Complete"
                              ? "bg-success/10 border border-success"
                              : task.status === "Overdue"
                              ? "bg-destructive/10 border border-destructive"
                              : "bg-warning/10 border border-warning"
                          }`}>
                            {task.status === "Complete" ? (
                              <CheckCircle className="w-3 h-3 text-success" />
                            ) : (
                              <Clock className="w-3 h-3 text-warning" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-foreground mb-1">{task.title}</div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">{task.assignee}</span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <Badge 
                                variant="outline" 
                                className={`text-[10px] ${
                                  task.status === "Complete"
                                    ? "border-success text-success bg-success/10"
                                    : task.status === "Overdue"
                                    ? "border-destructive text-destructive bg-destructive/10"
                                    : "border-warning text-warning bg-warning/10"
                                }`}
                              >
                                {task.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Right - Member Details & Comments */}
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Member Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                        <span className="text-xl font-medium text-primary">
                          {selectedMember.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-muted ${
                        selectedMember.status === "online" ? "bg-success" : "bg-muted"
                      }`}></div>
                    </div>
                    <div>
                      <div className="font-medium text-foreground mb-1">{selectedMember.name}</div>
                      <div className={`text-sm ${getRoleColor(selectedMember.role)}`}>{selectedMember.role}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Department</div>
                    <Badge variant="outline" className="border-border text-foreground">
                      {selectedMember.department}
                    </Badge>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Current Activity</div>
                    <div className="p-3 rounded-lg bg-muted border border-border">
                      <div className="text-sm text-foreground mb-1">{selectedMember.currentActivity}</div>
                      <div className="text-xs text-success">{selectedMember.activityTime}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-medium mb-2">Permissions</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.permissions.map((perm, idx) => (
                        <Badge key={idx} variant="outline" className="border-primary text-primary bg-primary/10 text-[10px]">
                          {perm}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border space-y-2">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                    <Button variant="outline" className="w-full border-border text-foreground hover:bg-muted">
                      <Edit3 className="w-4 h-4 mr-2" />
                      Edit Permissions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground text-base">Recent Comments</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[280px]">
                  <div className="space-y-3">
                    {comments.map((comment) => (
                      <div key={comment.id} className="pb-3 border-b border-border last:border-0">
                        <div className="flex items-start gap-2 mb-2">
                          <MessageSquare className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs text-muted-foreground mb-1">
                              {comment.user} • {comment.section}
                            </div>
                            <div className="text-sm text-foreground mb-1">{comment.text}</div>
                            <div className="text-[10px] text-muted-foreground">{comment.time}</div>
                          </div>
                        </div>
                      </div>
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
