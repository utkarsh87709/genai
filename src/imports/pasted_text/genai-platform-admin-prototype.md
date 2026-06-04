Design a high-fidelity enterprise prototype for:

“System Administration, Deployment Control, and Model Management for an Air-Gapped GenAI Platform”

This is part of the GenAI-Based Automated Document Generation System — a defence-grade, on-premise, air-gapped AI platform.

This prototype should represent the platform’s operational control layer used by:
- IT Security Administrators
- System Administrators
- AI Governance Teams

This is NOT a user-facing feature. This is the backend control system that ensures:
- secure deployment
- model governance
- knowledge lifecycle management
- policy enforcement
- system reliability

The interface should feel:
- extremely controlled
- precise
- secure
- technical but clean
- similar to a mission control system

-----------------------------------
OBJECTIVE OF THIS FLOW
-----------------------------------

Design a system where administrators can:

1. Manage AI models (LLMs, vision, speech)
2. Control knowledge ingestion pipelines
3. Monitor system health and performance
4. Enforce security policies
5. Manage user access and roles
6. Track system usage and audit activity
7. Deploy updates safely within an air-gapped environment

-----------------------------------
VISUAL STYLE
-----------------------------------

Maintain consistency with previous prompts.

Add emphasis on:
- technical dashboards
- system metrics
- control panels
- toggles and configurations
- structured data visualization

-----------------------------------
SCREEN 1 — ADMIN CONTROL DASHBOARD (MISSION CONTROL)
-----------------------------------

Design a central admin dashboard.

Layout:
- Grid of system panels

Panels:

1. System Status
- Air-Gapped: Active
- External Connectivity: Disabled
- Security Status: Secure
- Last System Check: Timestamp

2. Model Status
- Active LLM version
- Vision model version
- Speech-to-text model version
- Last update

3. Knowledge Base Status
- total documents indexed
- ingestion queue
- failed ingestion items

4. Policy Enforcement Status
- citation enforcement: active
- classification enforcement: active
- restricted access violations: 0

5. Usage Metrics
- queries per day
- documents generated
- active users

6. Alerts
- ingestion failure
- policy violation
- outdated model warning

-----------------------------------
SCREEN 2 — MODEL MANAGEMENT
-----------------------------------

Design a model control interface.

Layout:
- list of models

Each model:
- name (LLM, Vision, STT)
- version
- status (active / standby)
- last updated
- performance metrics

Actions:
- switch model version
- deploy new model
- rollback model

Right panel:
- model details
- supported capabilities
- validation status

-----------------------------------
SCREEN 3 — KNOWLEDGE LIFECYCLE MANAGEMENT
-----------------------------------

Design a knowledge governance interface.

Layout:
- list of knowledge packs

Each pack:
- name
- source type
- version
- last updated
- validation status

Actions:
- approve ingestion
- reject ingestion
- archive knowledge
- update knowledge pack

Show:
- ingestion pipeline status
- validation steps

-----------------------------------
SCREEN 4 — SECURITY & POLICY ENFORCEMENT
-----------------------------------

Design a policy control system.

Policies:
- citation enforcement
- access restrictions
- classification rules
- output filtering

Layout:
- toggle rules ON/OFF
- define conditions

Example:
- “Block generation without citations”
- “Restrict confidential documents to authorized roles”

Right panel:
- impact simulation:
  “This rule affects X users and Y workflows”

-----------------------------------
SCREEN 5 — USER & ACCESS MANAGEMENT
-----------------------------------

Design a role-based access system.

Layout:
- user list
- role assignment

Roles:
- Engineer
- Procurement Officer
- Certification Officer
- Admin

Show:
- permissions per role
- classification access

Actions:
- assign role
- restrict access
- revoke access

-----------------------------------
SCREEN 6 — SYSTEM HEALTH & PERFORMANCE
-----------------------------------

Design a monitoring dashboard.

Metrics:
- response time
- query latency
- model load
- storage usage

Visuals:
- charts
- performance trends

Show:
- system uptime
- error rates

-----------------------------------
SCREEN 7 — AUDIT & USAGE ANALYTICS
-----------------------------------

Design analytics view.

Show:
- number of documents generated
- most used workflows
- department usage

Include:
- audit logs
- export analytics

-----------------------------------
SCREEN 8 — AIR-GAPPED DEPLOYMENT MANAGEMENT
-----------------------------------

Design deployment control screen.

Features:
- offline update packages
- model update upload
- knowledge pack update

Show:
- “No external connectivity”
- manual update process

Steps:
1. upload update package
2. validate package
3. deploy internally

-----------------------------------
SCREEN 9 — ALERTS & INCIDENT MANAGEMENT
-----------------------------------

Design alert system.

Show:
- security alerts
- ingestion failures
- policy violations

Actions:
- investigate
- resolve
- escalate

-----------------------------------
SCREEN 10 — SYSTEM CONFIGURATION SUMMARY
-----------------------------------

Design final overview.

Show:
- system configuration
- policies active
- models active
- knowledge baseline

Overlay:
- “System operating in secure, compliant mode”

-----------------------------------
KEY UX PRINCIPLES
-----------------------------------

Across all screens:
- maximum control
- zero ambiguity
- strong visibility into system behavior
- clear system state at all times

-----------------------------------
QUALITY EXPECTATION
-----------------------------------

This must feel like:
- a real enterprise AI platform backend
- a system ready for deployment in defence environments
- a highly controlled operational system

It should communicate:
- reliability
- control
- security
- scalability

Design all screens cohesively with consistent system design and strong hierarchy.