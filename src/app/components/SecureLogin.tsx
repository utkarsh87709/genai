import { Shield, Lock, Network, HardDrive, Activity, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router";
import { useState } from "react";

type Role = "admin" | "creator" | null;
type Step = "role-select" | "login";

export default function SecureLogin() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [secureToken, setSecureToken] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [currentStep, setCurrentStep] = useState<Step>("role-select");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === "admin") {
      navigate("/dashboard");
    } else if (selectedRole === "creator") {
      navigate("/creator");
    }
  };

  const handleContinue = () => {
    if (selectedRole) {
      setCurrentStep("login");
    }
  };

  const handleChangeRole = () => {
    setCurrentStep("role-select");
    setSelectedRole(null);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Security indicators - Top bar */}
      <div className="absolute top-0 left-0 right-0 bg-card border-b border-border px-6 py-3 z-10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <Badge variant="outline" className="border-accent text-accent bg-accent/10">
              <Network className="w-3 h-3 mr-1.5" />
              AIR-GAPPED
            </Badge>
            <Badge variant="outline" className="border-primary text-primary bg-primary/10">
              <HardDrive className="w-3 h-3 mr-1.5" />
              ON-PREMISE
            </Badge>
            <Badge variant="outline" className="border-success text-success bg-success/10">
              <Activity className="w-3 h-3 mr-1.5" />
              AUDIT ENABLED
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground">
            Model Pack: v3.2.1 | Knowledge Base: 2026-03-30 | Policy: 2026.1
          </div>
        </div>
      </div>

      <div className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl w-full items-center">
          {/* Left side - Product info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-2">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium text-foreground">Defence-Grade Intelligence Platform</span>
              </div>
              
              <h1 className="text-4xl font-semibold text-foreground leading-tight">
                GenAI-Based Automated<br />Document Generation System
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Secure Intelligence for Air-Gapped Document Operations
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center flex-shrink-0">
                  <Network className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Fully Air-Gapped Environment</div>
                  <p className="text-sm text-muted-foreground">No external connectivity. All operations remain within secure perimeter.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center flex-shrink-0">
                  <Lock className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Classification-Aware Processing</div>
                  <p className="text-sm text-muted-foreground">Respects document classification and access controls at all times.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-success" />
                </div>
                <div>
                  <div className="font-medium text-foreground mb-1">Complete Traceability</div>
                  <p className="text-sm text-muted-foreground">Every output is grounded in internal sources with full audit trail.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                No external connectivity. All prompts, documents, and outputs remain inside the secure environment. 
                This system operates entirely within your classified network perimeter.
              </p>
            </div>
          </div>

          {/* Right side - Role selection or Login form */}
          {currentStep === "role-select" ? (
            /* STEP 1: Role Selection */
            <Card className="bg-card border-border p-8 transition-opacity duration-300">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">Select Access Role</h2>
                      <p className="text-sm text-muted-foreground">Choose your operational role to continue</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Administrator Role Card */}
                  <button
                    onClick={() => setSelectedRole("admin")}
                    className={`p-5 rounded-lg border-2 transition-all text-left hover:shadow-sm ${
                      selectedRole === "admin"
                        ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="space-y-3">
                      <Shield className={`w-8 h-8 ${selectedRole === "admin" ? "text-primary" : "text-primary/70"}`} />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Administrator</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Full platform access — document generation, compliance, audit, system administration, model management, knowledge lifecycle.
                        </p>
                      </div>
                      <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-xs">
                        FULL ACCESS
                      </Badge>
                    </div>
                  </button>

                  {/* Creator Role Card */}
                  <button
                    onClick={() => setSelectedRole("creator")}
                    className={`p-5 rounded-lg border-2 transition-all text-left hover:shadow-sm ${
                      selectedRole === "creator"
                        ? "border-accent bg-accent/5 ring-2 ring-accent/20"
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <div className="space-y-3">
                      <MessageSquare className={`w-8 h-8 ${selectedRole === "creator" ? "text-accent" : "text-accent/70"}`} />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Creator</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          Conversational workspace — ask questions from internal corpus, upload documents, create projects, generate drafts via chat.
                        </p>
                      </div>
                      <Badge variant="outline" className="border-accent text-accent bg-accent/10 text-xs">
                        RESTRICTED ACCESS
                      </Badge>
                    </div>
                  </button>
                </div>

                <div className="space-y-3 pt-2">
                  <Button
                    onClick={handleContinue}
                    disabled={!selectedRole}
                    className="w-full bg-primary hover:bg-primary/90 text-white h-11 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </Button>
                  <p className="text-xs text-muted-foreground text-center leading-relaxed">
                    Your role determines the features and data you can access within this session.
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            /* STEP 2: Login Form */
            <Card className="bg-card border-border p-8 transition-opacity duration-300">
              <div className="space-y-6">
                {/* Change Role Link */}
                <button
                  onClick={handleChangeRole}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                >
                  ← Change Role
                </button>

                {/* Role Indicator */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted border border-border">
                  {selectedRole === "admin" ? (
                    <>
                      <Shield className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-primary">Administrator Access</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium text-accent">Creator Access</span>
                    </>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">Secure Access</h2>
                      <p className="text-sm text-muted-foreground">Restricted Environment Login</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="userId" className="text-foreground">Official Email / User ID</Label>
                    <Input
                      id="userId"
                      type="text"
                      placeholder="user.name@defence.mil"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-foreground">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="token" className="text-foreground">Secure Token / Smart Card Authentication</Label>
                    <Input
                      id="token"
                      type="text"
                      placeholder="Enter 6-digit token"
                      value={secureToken}
                      onChange={(e) => setSecureToken(e.target.value)}
                      className="bg-muted border-border text-foreground placeholder:text-muted-foreground font-mono"
                      maxLength={6}
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-white h-11"
                    >
                      <Lock className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="w-full border-border text-foreground hover:bg-muted h-11"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Use CAC / Hardware Token
                    </Button>
                  </div>
                </form>

                <div className="pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-success"></div>
                      <span className="text-muted-foreground">Internal Access Only</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-success"></div>
                      <span className="text-muted-foreground">Audit Logging Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}