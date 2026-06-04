import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowLeft, Sparkles, Download, Copy } from "lucide-react";
import { documentTemplates, type GeneratedDocument } from "../types/templates";
import { toast } from "sonner";

export default function GenerateDocument() {
  const { templateId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [generatedDocument, setGeneratedDocument] = useState<GeneratedDocument | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const template = documentTemplates.find(t => t.id === templateId);

  if (!template) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Template not found.</p>
        <Button onClick={() => navigate("/")} className="mt-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>
    );
  }

  const handleInputChange = (fieldName: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const generateDocumentContent = (data: Record<string, any>) => {
    // This simulates AI-generated content based on the template and input data
    let content = '';

    switch (template.id) {
      case 'business-proposal':
        content = `
# BUSINESS PROPOSAL

## Executive Summary

${data.companyName} is pleased to present this comprehensive proposal to ${data.clientName} for ${data.projectTitle}.

## Project Overview

**Project Title:** ${data.projectTitle}

**Prepared for:** ${data.clientName}
**Prepared by:** ${data.companyName}
**Date:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

## Project Scope

${data.projectScope}

## Timeline

This project is estimated to be completed within ${data.timeline}, with clear milestones and deliverables at each phase.

## Key Deliverables

${data.deliverables}

## Investment

The total investment for this project is **$${Number(data.budget).toLocaleString()}**.

This proposal represents our commitment to delivering exceptional results and creating lasting value for ${data.clientName}. We look forward to partnering with you on ${data.projectTitle}.

## Next Steps

1. Review and approve this proposal
2. Sign the agreement
3. Kickoff meeting scheduled
4. Project initiation

---

*This document was generated using GenAI Document System on ${new Date().toLocaleDateString()}*
        `;
        break;

      case 'contract-agreement':
        content = `
# SERVICE CONTRACT AGREEMENT

## Parties

This Service Contract Agreement ("Agreement") is entered into as of ${data.startDate || new Date().toLocaleDateString()}, by and between:

**Party A (Provider):** ${data.partyA}
**Party B (Client):** ${data.partyB}

## Service Description

The Provider agrees to provide ${data.serviceType} services to the Client under the terms and conditions set forth in this Agreement.

## Term and Duration

This Agreement shall commence on ${data.startDate || 'the effective date'} and shall continue for a period of ${data.duration}.

## Compensation

The Client agrees to pay the Provider ${data.compensation} for the services rendered under this Agreement.

## Terms and Conditions

${data.terms || 'Standard terms and conditions apply as per industry standards.'}

### General Provisions

1. **Confidentiality:** Both parties agree to maintain confidentiality of proprietary information.
2. **Termination:** Either party may terminate this agreement with 30 days written notice.
3. **Governing Law:** This agreement shall be governed by applicable state and federal laws.

## Signatures

**${data.partyA}**
Signature: ___________________
Date: _______________________

**${data.partyB}**
Signature: ___________________
Date: _______________________

---

*This document was generated using GenAI Document System on ${new Date().toLocaleDateString()}*
        `;
        break;

      case 'project-report':
        content = `
# PROJECT STATUS REPORT

## ${data.projectName}

**Report Period:** ${data.reportPeriod}
**Project Manager:** ${data.projectManager}
**Report Date:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

---

## Executive Summary

This report provides a comprehensive overview of ${data.projectName} for the period ${data.reportPeriod}.

## Project Objectives

${data.objectives}

## Key Achievements

${data.achievements}

## Challenges Faced

${data.challenges}

## Risk Assessment

Based on current progress and identified challenges, the project team has implemented mitigation strategies to ensure successful delivery.

## Next Steps

${data.nextSteps}

## Conclusion

The project continues to progress according to plan. The team remains committed to delivering high-quality results and meeting all project objectives.

---

**Prepared by:** ${data.projectManager}
**Distribution:** Project Stakeholders

*This document was generated using GenAI Document System on ${new Date().toLocaleDateString()}*
        `;
        break;

      case 'meeting-minutes':
        content = `
# MEETING MINUTES

## ${data.meetingTitle}

**Date:** ${data.date || new Date().toLocaleDateString()}
**Time:** [Meeting Time]
**Location:** [Meeting Location/Platform]

---

## Attendees

${data.attendees}

## Agenda

${data.agenda}

## Discussions

${data.discussions}

## Decisions Made

${data.decisions}

## Action Items

${data.actionItems}

## Next Meeting

Date: [To be scheduled]
Agenda: [To be determined]

---

**Minutes prepared by:** [Name]
**Date:** ${new Date().toLocaleDateString()}

*These minutes were generated using GenAI Document System*
        `;
        break;

      case 'technical-documentation':
        content = `
# TECHNICAL DOCUMENTATION

## ${data.projectName}

**Version:** ${data.version}
**Author:** ${data.author}
**Last Updated:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

---

## Table of Contents

1. Overview
2. Architecture
3. API Documentation
4. Deployment
5. Support

---

## 1. Overview

${data.overview}

## 2. Architecture

${data.architecture}

### System Components

- Frontend Layer
- Application Layer
- Data Layer
- Integration Layer

## 3. API Documentation

${data.apis}

## 4. Deployment Instructions

${data.deployment}

### Prerequisites

- Node.js v18 or higher
- Database instance
- Environment configuration

### Steps

1. Clone the repository
2. Install dependencies
3. Configure environment variables
4. Run database migrations
5. Start the application

## 5. Support and Maintenance

For technical support, please contact the development team.

---

*Documentation generated using GenAI Document System on ${new Date().toLocaleDateString()}*
        `;
        break;

      case 'job-description':
        content = `
# JOB DESCRIPTION

## ${data.jobTitle}

**Department:** ${data.department}
**Location:** ${data.location}
**Employment Type:** ${data.employmentType}
**Posted:** ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

---

## About the Role

${data.overview}

## Key Responsibilities

${data.responsibilities}

## Requirements

${data.requirements}

## What We Offer

${data.benefits}

## How to Apply

Interested candidates should submit their resume and cover letter through our application portal.

We are an equal opportunity employer and value diversity at our company. We do not discriminate on the basis of race, religion, color, national origin, gender, sexual orientation, age, marital status, veteran status, or disability status.

---

*This job posting was generated using GenAI Document System on ${new Date().toLocaleDateString()}*
        `;
        break;

      default:
        content = `# ${template.name}\n\nDocument generated with the following data:\n\n${Object.entries(data).map(([key, value]) => `**${key}:** ${value}`).join('\n')}`;
    }

    return content.trim();
  };

  const handleGenerate = async () => {
    // Validate required fields
    const missingFields = template.fields
      .filter(field => field.required && !formData[field.name])
      .map(field => field.label);

    if (missingFields.length > 0) {
      toast.error(`Please fill in required fields: ${missingFields.join(', ')}`);
      return;
    }

    setIsGenerating(true);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    const content = generateDocumentContent(formData);
    
    const doc: GeneratedDocument = {
      id: `doc-${Date.now()}`,
      templateId: template.id,
      templateName: template.name,
      content,
      createdAt: new Date(),
      data: formData,
    };

    setGeneratedDocument(doc);
    
    // Save to localStorage for history
    const history = JSON.parse(localStorage.getItem('documentHistory') || '[]');
    history.unshift(doc);
    localStorage.setItem('documentHistory', JSON.stringify(history.slice(0, 50))); // Keep last 50

    setIsGenerating(false);
    toast.success('Document generated successfully!');
  };

  const handleCopy = () => {
    if (generatedDocument) {
      navigator.clipboard.writeText(generatedDocument.content);
      toast.success('Document copied to clipboard!');
    }
  };

  const handleDownload = () => {
    if (generatedDocument) {
      const blob = new Blob([generatedDocument.content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Document downloaded!');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" onClick={() => navigate("/")}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{template.name}</h1>
          <p className="text-gray-600">{template.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Document Details</CardTitle>
            <CardDescription>Fill in the information to generate your document</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {template.fields.map((field) => (
              <div key={field.id} className="space-y-2">
                <Label htmlFor={field.id}>
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </Label>
                {field.type === 'text' && (
                  <Input
                    id={field.id}
                    type="text"
                    placeholder={field.placeholder}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                  />
                )}
                {field.type === 'number' && (
                  <Input
                    id={field.id}
                    type="number"
                    placeholder={field.placeholder}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                  />
                )}
                {field.type === 'date' && (
                  <Input
                    id={field.id}
                    type="date"
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                  />
                )}
                {field.type === 'textarea' && (
                  <Textarea
                    id={field.id}
                    placeholder={field.placeholder}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    rows={4}
                  />
                )}
                {field.type === 'select' && field.options && (
                  <Select
                    value={formData[field.name] || ''}
                    onValueChange={(value) => handleInputChange(field.name, value)}
                  >
                    <SelectTrigger id={field.id}>
                      <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {field.options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            ))}

            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full mt-6"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Document
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Generated Document */}
        <Card className="lg:sticky lg:top-24 h-fit">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Generated Document</CardTitle>
                <CardDescription>Your AI-generated document will appear here</CardDescription>
              </div>
              {generatedDocument && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDownload}>
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {generatedDocument ? (
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm bg-gray-50 p-4 rounded-lg max-h-[600px] overflow-y-auto">
                  {generatedDocument.content}
                </pre>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Fill in the form and click "Generate Document" to see your document here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
