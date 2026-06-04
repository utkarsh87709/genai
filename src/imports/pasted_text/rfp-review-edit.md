Design a high-fidelity enterprise UI for the “Review & Edit” step of an RFP generation workflow in a defence-grade platform called:

“GenAI-Based Automated Document Generation System”

This is Step 5 in the workflow:
1. Define Context
2. Select Sources
3. Configure RFP
4. Generate
5. Review & Edit
6. Compare
7. Finalize

The current problem:
- After generation, the Review & Edit screen is mostly empty
- The generated RFP is not visible
- The user cannot properly review or edit the created RFP
- The workflow loses continuity after generation

Your task is to design a complete, production-ready “Review & Edit” workspace where the user can:
- see the generated RFP in full
- edit the generated content directly
- review citations and source grounding
- validate compliance and completeness
- use the previously entered procurement context and configuration
- continue to Compare after review

This screen must feel like a premium regulated document editing system, not a placeholder page.

--------------------------------------------------
CORE CONTEXT TO USE IN THE UI
--------------------------------------------------

Use this as already-entered context from previous workflow steps:

Workspace Name:
Naval Communications Upgrade — RFP Draft

Department:
Naval Communications Division

Project Type:
Equipment Procurement

Security Classification:
RESTRICTED

Procurement Objective:
Upgrade and modernize naval communication systems across operational units to ensure secure, reliable, and interoperable communication capabilities in line with current defence standards.

Description of Procurement Scope:
The scope of this procurement includes the supply, integration, testing, and commissioning of advanced naval communication equipment across designated naval units. The project aims to replace legacy communication systems with secure, high-bandwidth, and interoperable solutions capable of operating in diverse maritime environments.
The selected vendor shall be responsible for end-to-end delivery, including system configuration, encryption compliance, installation onboard vessels, integration with existing command systems, training of personnel, and post-deployment support.
The project will be executed in phases, covering pilot deployment, full-scale rollout, and validation against operational requirements and defence communication protocols.

Expected Deliverables:
- Supply of secure naval communication equipment (radio units, terminals, encryption modules)
- System integration with existing naval command and control infrastructure
- Installation and commissioning across designated naval units
- Configuration of secure communication protocols and encryption standards
- Factory Acceptance Testing (FAT) and Site Acceptance Testing (SAT)
- Technical documentation (user manuals, system design documents, maintenance guides)
- Training for operational and technical personnel
- Warranty and post-deployment support (minimum 3–5 years)
- Compliance certification as per defence communication and security standards

Generated RFP to display and edit:
REQUEST FOR PROPOSAL (RFP)
Procurement of Naval Communication Equipment

1. Executive Summary
The Naval Communications Division invites proposals from qualified vendors for the procurement, installation, and integration of advanced naval communication systems. The objective is to modernize existing communication infrastructure to enhance operational efficiency, security, and interoperability across naval units.
This RFP outlines the technical, operational, and compliance requirements that vendors must meet to be considered for this project.

2. Project Background and Objectives
The current naval communication systems are based on legacy technologies that limit bandwidth, security, and interoperability. With evolving operational requirements and increased emphasis on secure communications, there is a need to upgrade these systems.
Objectives:
Enhance secure communication capabilities across naval fleets
Ensure interoperability with existing defence systems
Improve reliability and redundancy in communication networks
Comply with latest defence communication and encryption standards

3. Scope of Work
The vendor shall provide a comprehensive solution covering:
3.1 Equipment Supply
Secure radio communication systems
Satellite communication terminals (if applicable)
Encryption and cryptographic modules
Network management systems
3.2 Installation & Integration
Installation onboard naval vessels and shore stations
Integration with existing command and control systems
Configuration of communication protocols
3.3 Testing & Validation
Factory Acceptance Testing (FAT)
Site Acceptance Testing (SAT)
Performance validation under operational conditions
3.4 Training
Training programs for operators and technical staff
Provision of training materials and documentation
3.5 Support & Maintenance
On-site and remote technical support
Annual maintenance contracts
Spare parts and lifecycle support

4. Technical Requirements
4.1 Communication Capabilities
Frequency range: 30 MHz to 2 GHz (or as specified)
High data throughput with low latency
Multi-channel communication support
4.2 Security Requirements
End-to-end encryption (AES-256 or equivalent)
Compliance with defence-grade cryptographic standards
Secure key management mechanisms
4.3 Environmental Requirements
Operation under extreme maritime conditions
Resistance to vibration, humidity, and temperature variations
4.4 Interoperability
Compatibility with existing naval communication systems
Support for standard military communication protocols

5. Compliance and Security Requirements
All equipment must comply with applicable defence standards and certifications
Vendors must ensure no external data dependencies
Systems must operate within air-gapped environments
Full traceability of components and software must be provided
Compliance with cybersecurity guidelines and audit requirements is mandatory

6. Deliverables
Complete set of communication equipment
Installation and commissioning reports
Test reports (FAT & SAT)
Technical documentation
Training completion reports
Compliance certification documents

7. Project Timeline
Project Kickoff: Within 2 weeks of contract award
Pilot Deployment: Within 3 months
Full Deployment: Within 9–12 months
Final Acceptance: Post successful validation and testing

8. Evaluation Criteria
Proposals will be evaluated based on:
Technical compliance with requirements
Vendor experience in defence communication systems
Cost effectiveness
Delivery timeline
Support and maintenance capability
Compliance with security standards

9. Submission Guidelines
Proposals must be submitted in the prescribed format
All technical and commercial details must be clearly specified
Supporting documents and certifications must be included
Deadline for submission: [To be specified]

10. Terms and Conditions
The issuing authority reserves the right to accept or reject any proposal
All information shared in this RFP is classified as RESTRICTED
Vendors must adhere to confidentiality and security protocols

--------------------------------------------------
OBJECTIVE
--------------------------------------------------

Create a full review-and-edit interface where the user can:
1. Read the full generated RFP
2. Edit headings, paragraphs, lists, and section content
3. See document outline/navigation
4. View source references and citations
5. Check compliance status and completeness
6. Regenerate or improve selected sections
7. Save, export, submit for review, or continue to Compare

This must be a serious enterprise drafting workspace suitable for defence procurement teams.

--------------------------------------------------
VISUAL STYLE
--------------------------------------------------

Use the same dark defence-grade style as the rest of the product:
- dark navy / graphite background
- subtle borders and soft panel contrast
- teal / green for grounded or complete
- amber for warnings
- red for critical issues
- strong typography hierarchy
- premium enterprise spacing
- minimal visual clutter
- grid-aligned multi-panel workspace

The screen should feel like:
- a regulated document editor
- a secure review console
- a professional procurement drafting environment

--------------------------------------------------
GLOBAL LAYOUT
--------------------------------------------------

Keep:
- fixed left global sidebar
- fixed top header
- workflow breadcrumb and title
- visible stepper at top showing Step 5 active

Main content area should use a 3-panel layout:

[ Left Supporting Panel ] [ Main Document Editor ] [ Right Review / Evidence Panel ]

This is mandatory.

--------------------------------------------------
TOP WORKFLOW HEADER
--------------------------------------------------

At top of content area include:
- Breadcrumb: Home > RFP Workflow
- Title: RFP Generation Workflow
- Horizontal stepper:
  1 Define Context - complete
  2 Select Sources - complete
  3 Configure RFP - complete
  4 Generate - complete
  5 Review & Edit - active
  6 Compare - next
  7 Finalize - next

Below stepper show a progress line.

--------------------------------------------------
LEFT PANEL — RFP OUTLINE / CONTEXT SUMMARY
--------------------------------------------------

This panel should be collapsible but expanded by default.

Section 1: Document Outline
- RFP title
- overall completion score
- section navigation list:
  1 Executive Summary
  2 Project Background and Objectives
  3 Scope of Work
  4 Technical Requirements
  5 Compliance and Security Requirements
  6 Deliverables
  7 Project Timeline
  8 Evaluation Criteria
  9 Submission Guidelines
  10 Terms and Conditions

Each outline row should show:
- section title
- status icon
- progress or review state
- active section highlight

Section 2: Context Summary
Display compact cards or text summary for:
- Workspace Name
- Department
- Project Type
- Security Classification
- Procurement Objective

Section 3: Scope Inputs
Show collapsed or expandable summary of:
- Description of Procurement Scope
- Expected Deliverables

Footer:
- Add Section button
- Collapse panel button

Behavior:
- panel scrolls independently
- clicking a section jumps editor to that section
- current visible section is highlighted automatically

--------------------------------------------------
MAIN PANEL — EDITABLE RFP DOCUMENT
--------------------------------------------------

This is the most important part.

Design a formal editable document editor showing the generated RFP in full.

Top section of editor:
- document title:
  “REQUEST FOR PROPOSAL (RFP)”
- subtitle:
  “Procurement of Naval Communication Equipment”
- metadata row:
  Draft v0.9
  Generated from selected internal sources
  Classification: RESTRICTED
  Last edited: 10 minutes ago
  Auto-save active

Toolbar:
- Save Draft
- Export DOCX
- Export PDF
- Preview
- Compare
- Submit for Review
- Continue to Comparison
- More actions menu

Document body:
Render the full RFP content provided above as a real editable document.

Formatting rules:
- section headings clearly styled
- subheadings like 3.1, 3.2, 4.1, 4.2 clearly nested
- bullet points displayed properly
- paragraphs spaced for readability
- inline citations visible as tags or superscript references on applicable paragraphs
- editable text cursor states implied
- hover state on paragraphs/sections to show editing affordances

Editing interactions to visualize:
- click into paragraph to edit
- inline text editing
- drag to select text
- comment on selection
- edit section heading
- add new bullet point
- add missing clause
- insert policy language
- split or merge sections

Per-section action bar:
When a section is selected, show actions such as:
- Rewrite Formal
- Expand from Source
- Regenerate Section
- Add Compliance Reference
- Insert Clause
- Compare with Source
- Mark Reviewed

Use the provided RFP content exactly and show it distributed through the document body.

--------------------------------------------------
RIGHT PANEL — REVIEW / EVIDENCE / COMPLIANCE
--------------------------------------------------

This panel should be fully visible, scrollable, and not clipped.

Use tabs or stacked sections:
1. Sources
2. Compliance
3. Completeness
4. Comments

Tab 1: Sources
Show relevant cited internal sources such as:
- Legacy Naval Communications RFP 2021
- Defence Procurement Circular 17-B
- System Design Manual — Tactical Relay Unit
- Communication Protocol Specifications v4.2
- Security Classification Guidelines 2026

Each source card should show:
- source name
- classification label
- snippet preview
- page/section reference
- confidence score
- open source action

Tab 2: Compliance
Show checks like:
- terminology normalized
- security clauses present
- no external references
- classification preserved
- mandatory procurement language included
- section 9 deadline placeholder requires completion
- section 4 technical requirements may need SME review

Use green/amber/red indicators.

Tab 3: Completeness
Show progress bars or scores for:
- content quality
- citation coverage
- policy alignment
- section completeness
- review status

Tab 4: Comments
Show reviewer-style comments such as:
- “Add explicit encryption certification requirement”
- “Clarify whether SAT will be vendor-led or jointly executed”
- “Submission deadline placeholder still unresolved”
- “Timeline section should specify acceptance sign-off authority”

Allow:
- Add Comment
- Resolve
- Request Revision

Panel behavior:
- sticky header
- independent scroll
- optional minimize to side tab

--------------------------------------------------
KEY UI STATES TO SHOW
--------------------------------------------------

Show multiple states on the same design exploration or connected screens:

STATE 1 — Default Review Mode
- full generated RFP visible
- section selected
- sources panel open

STATE 2 — Edit Mode
- user editing Executive Summary or Technical Requirements
- inline editing active
- action bar visible

STATE 3 — Compliance Review Mode
- right panel on Compliance tab
- warnings highlighted in document
- one section flagged

STATE 4 — Ready to Compare
- section reviews mostly complete
- “Continue to Comparison” button visible as primary CTA

--------------------------------------------------
CONTENT-SPECIFIC DETAILS TO INCLUDE
--------------------------------------------------

Use the actual procurement details meaningfully throughout the UI:
- workspace name should appear in header/context
- classification badge RESTRICTED should be visible
- objectives should match naval communications modernization
- deliverables should appear under Deliverables section
- evaluation criteria fields should match 70 technical / 30 financial / 0 compliance if you show score chips from previous config
- use the naval procurement examples consistently

--------------------------------------------------
MICROINTERACTIONS / UX DETAILS
--------------------------------------------------

Show these details:
- auto-save indicator
- edit pencil icons on hover
- highlighted selected text
- section status badges:
  Draft / Reviewed / Needs Attention / Complete
- citation pills like [3], [7]
- inline warning markers
- smooth scroll shadows in side panels
- sticky toolbar
- section anchor highlighting in outline
- continue button to Compare at upper-right or lower-right

--------------------------------------------------
AVOID
--------------------------------------------------

Do NOT:
- show an empty placeholder screen
- hide the generated RFP
- make the document non-editable
- compress the editor into a tiny center strip
- allow right panel clipping
- remove the workflow continuity
- make this look like a generic text area

--------------------------------------------------
QUALITY EXPECTATION
--------------------------------------------------

This must feel like:
- a full procurement document review console
- a defence-grade drafting and compliance environment
- a polished enterprise editing workflow
- a screen that naturally follows after successful RFP generation

The final UI should clearly show:
- the generated RFP in full
- editable structured content
- source-backed review
- compliance awareness
- a clear next step to Compare