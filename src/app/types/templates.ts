export interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  fields: TemplateField[];
}

export interface TemplateField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'date' | 'number';
  required: boolean;
  options?: string[];
  placeholder?: string;
}

export interface GeneratedDocument {
  id: string;
  templateId: string;
  templateName: string;
  content: string;
  createdAt: Date;
  data: Record<string, any>;
}

export const documentTemplates: DocumentTemplate[] = [
  {
    id: 'business-proposal',
    name: 'Business Proposal',
    description: 'Professional business proposal for client projects',
    category: 'Business',
    icon: '📊',
    fields: [
      { id: 'companyName', name: 'companyName', label: 'Company Name', type: 'text', required: true, placeholder: 'Acme Corporation' },
      { id: 'clientName', name: 'clientName', label: 'Client Name', type: 'text', required: true, placeholder: 'John Doe' },
      { id: 'projectTitle', name: 'projectTitle', label: 'Project Title', type: 'text', required: true, placeholder: 'Digital Transformation Initiative' },
      { id: 'projectScope', name: 'projectScope', label: 'Project Scope', type: 'textarea', required: true, placeholder: 'Describe the project scope...' },
      { id: 'budget', name: 'budget', label: 'Budget (USD)', type: 'number', required: true, placeholder: '50000' },
      { id: 'timeline', name: 'timeline', label: 'Timeline', type: 'text', required: true, placeholder: '3 months' },
      { id: 'deliverables', name: 'deliverables', label: 'Key Deliverables', type: 'textarea', required: true, placeholder: 'List key deliverables...' },
    ],
  },
  {
    id: 'contract-agreement',
    name: 'Contract Agreement',
    description: 'Standard contract agreement for service providers',
    category: 'Legal',
    icon: '📝',
    fields: [
      { id: 'partyA', name: 'partyA', label: 'Party A (Provider)', type: 'text', required: true, placeholder: 'Service Provider Inc.' },
      { id: 'partyB', name: 'partyB', label: 'Party B (Client)', type: 'text', required: true, placeholder: 'Client Company LLC' },
      { id: 'serviceType', name: 'serviceType', label: 'Service Type', type: 'select', required: true, options: ['Consulting', 'Development', 'Design', 'Marketing', 'Other'] },
      { id: 'startDate', name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { id: 'duration', name: 'duration', label: 'Duration', type: 'text', required: true, placeholder: '12 months' },
      { id: 'compensation', name: 'compensation', label: 'Compensation', type: 'text', required: true, placeholder: '$100,000 annually' },
      { id: 'terms', name: 'terms', label: 'Additional Terms', type: 'textarea', required: false, placeholder: 'Any additional terms or conditions...' },
    ],
  },
  {
    id: 'project-report',
    name: 'Project Report',
    description: 'Comprehensive project status and analysis report',
    category: 'Reports',
    icon: '📈',
    fields: [
      { id: 'projectName', name: 'projectName', label: 'Project Name', type: 'text', required: true, placeholder: 'Q1 Marketing Campaign' },
      { id: 'reportPeriod', name: 'reportPeriod', label: 'Report Period', type: 'text', required: true, placeholder: 'January - March 2026' },
      { id: 'projectManager', name: 'projectManager', label: 'Project Manager', type: 'text', required: true, placeholder: 'Jane Smith' },
      { id: 'objectives', name: 'objectives', label: 'Project Objectives', type: 'textarea', required: true, placeholder: 'List project objectives...' },
      { id: 'achievements', name: 'achievements', label: 'Key Achievements', type: 'textarea', required: true, placeholder: 'Describe achievements...' },
      { id: 'challenges', name: 'challenges', label: 'Challenges Faced', type: 'textarea', required: true, placeholder: 'Describe challenges...' },
      { id: 'nextSteps', name: 'nextSteps', label: 'Next Steps', type: 'textarea', required: true, placeholder: 'Outline next steps...' },
    ],
  },
  {
    id: 'meeting-minutes',
    name: 'Meeting Minutes',
    description: 'Formal documentation of meeting discussions and decisions',
    category: 'Business',
    icon: '🗓️',
    fields: [
      { id: 'meetingTitle', name: 'meetingTitle', label: 'Meeting Title', type: 'text', required: true, placeholder: 'Weekly Team Sync' },
      { id: 'date', name: 'date', label: 'Date', type: 'date', required: true },
      { id: 'attendees', name: 'attendees', label: 'Attendees', type: 'textarea', required: true, placeholder: 'List all attendees...' },
      { id: 'agenda', name: 'agenda', label: 'Agenda', type: 'textarea', required: true, placeholder: 'Meeting agenda items...' },
      { id: 'discussions', name: 'discussions', label: 'Key Discussions', type: 'textarea', required: true, placeholder: 'Summary of discussions...' },
      { id: 'decisions', name: 'decisions', label: 'Decisions Made', type: 'textarea', required: true, placeholder: 'List decisions made...' },
      { id: 'actionItems', name: 'actionItems', label: 'Action Items', type: 'textarea', required: true, placeholder: 'Action items with owners...' },
    ],
  },
  {
    id: 'technical-documentation',
    name: 'Technical Documentation',
    description: 'Detailed technical documentation for software projects',
    category: 'Technical',
    icon: '⚙️',
    fields: [
      { id: 'projectName', name: 'projectName', label: 'Project Name', type: 'text', required: true, placeholder: 'API Service v2.0' },
      { id: 'version', name: 'version', label: 'Version', type: 'text', required: true, placeholder: '2.0.1' },
      { id: 'author', name: 'author', label: 'Author', type: 'text', required: true, placeholder: 'Development Team' },
      { id: 'overview', name: 'overview', label: 'Overview', type: 'textarea', required: true, placeholder: 'Project overview...' },
      { id: 'architecture', name: 'architecture', label: 'Architecture', type: 'textarea', required: true, placeholder: 'Describe system architecture...' },
      { id: 'apis', name: 'apis', label: 'API Endpoints', type: 'textarea', required: true, placeholder: 'List API endpoints...' },
      { id: 'deployment', name: 'deployment', label: 'Deployment Instructions', type: 'textarea', required: true, placeholder: 'Deployment steps...' },
    ],
  },
  {
    id: 'job-description',
    name: 'Job Description',
    description: 'Professional job posting and role description',
    category: 'HR',
    icon: '💼',
    fields: [
      { id: 'jobTitle', name: 'jobTitle', label: 'Job Title', type: 'text', required: true, placeholder: 'Senior Software Engineer' },
      { id: 'department', name: 'department', label: 'Department', type: 'text', required: true, placeholder: 'Engineering' },
      { id: 'location', name: 'location', label: 'Location', type: 'text', required: true, placeholder: 'San Francisco, CA / Remote' },
      { id: 'employmentType', name: 'employmentType', label: 'Employment Type', type: 'select', required: true, options: ['Full-time', 'Part-time', 'Contract', 'Internship'] },
      { id: 'overview', name: 'overview', label: 'Role Overview', type: 'textarea', required: true, placeholder: 'Brief role description...' },
      { id: 'responsibilities', name: 'responsibilities', label: 'Responsibilities', type: 'textarea', required: true, placeholder: 'List key responsibilities...' },
      { id: 'requirements', name: 'requirements', label: 'Requirements', type: 'textarea', required: true, placeholder: 'List requirements...' },
      { id: 'benefits', name: 'benefits', label: 'Benefits', type: 'textarea', required: true, placeholder: 'List benefits...' },
    ],
  },
];
