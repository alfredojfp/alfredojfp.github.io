import React from "react";

export interface SoftwareTool {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  badge: string;
  brandColor: string;
  icon: React.ReactNode;
}

export const softwareTools: SoftwareTool[] = [
  {
    id: "quickbooks",
    name: "QuickBooks",
    category: "Accounting & ERP",
    subtitle: "Intuit QuickBooks Online & Desktop, reconciliation & reporting",
    badge: "Core ERP",
    brandColor: "#2CA01C",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <circle cx="12" cy="12" r="11" fill="#2CA01C" />
        <path
          d="M10.8 7.2v3.6h-.72a2.64 2.64 0 0 0-2.64 2.64 2.64 2.64 0 0 0 2.64 2.64h.72v1.8h-.72A4.44 4.44 0 0 1 6 13.44a4.44 4.44 0 0 1 4.44-4.44h.72V7.2zm2.4 9.6v-3.6h.72a2.64 2.64 0 0 0 2.64-2.64 2.64 2.64 0 0 0-2.64-2.64h-.72V6.12h.72A4.44 4.44 0 0 1 18 10.56a4.44 4.44 0 0 1-4.44 4.44h-.72v1.8z"
          fill="white"
        />
      </svg>
    ),
  },
  {
    id: "google-sheets",
    name: "Google Sheets",
    category: "Spreadsheet Modeling",
    subtitle: "QUERY, ARRAYFORMULA, pivot structures & automated dashboards",
    badge: "Advanced",
    brandColor: "#0F9D58",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="3" y="2" width="18" height="20" rx="3.5" fill="#0F9D58" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <rect x="7" y="10" width="10" height="8" rx="1" fill="#FFFFFF" />
        <path d="M7 14h10M12 10v8" stroke="#0F9D58" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: "codex",
    name: "Codex",
    category: "AI Code Synthesis",
    subtitle: "OpenAI algorithm generation, macro scripting & debugging",
    badge: "AI Dev",
    brandColor: "#10A37F",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0A241A" stroke="#10A37F" strokeWidth="1.5" />
        <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 7.5l-3 9" stroke="#10A37F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="1.5" fill="#10A37F" />
      </svg>
    ),
  },
  {
    id: "claude",
    name: "Claude",
    category: "LLM Reasoning & SOPs",
    subtitle: "Anthropic deep financial parsing, audit trails & policy synthesis",
    badge: "Analysis",
    brandColor: "#D97757",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <circle cx="12" cy="12" r="11" fill="#2E160E" stroke="#D97757" strokeWidth="1.2" />
        <path
          d="M12 4.5v15M4.5 12h15M6.7 6.7l10.6 10.6M17.3 6.7L6.7 17.3"
          stroke="#D97757"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="#D97757" />
      </svg>
    ),
  },
  {
    id: "n8n",
    name: "n8n",
    category: "Workflow Automation",
    subtitle: "Self-hosted node workflows, custom webhooks & API bridges",
    badge: "Pipelines",
    brandColor: "#EA4B71",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#2E0E1B" stroke="#EA4B71" strokeWidth="1.2" />
        <circle cx="7" cy="8" r="2.2" fill="#EA4B71" />
        <circle cx="17" cy="8" r="2.2" fill="#EA4B71" />
        <circle cx="12" cy="16" r="2.8" fill="#FF6D5A" />
        <path d="M8.5 9.2l2.3 5.3M15.5 9.2l-2.3 5.3M9 8h6" stroke="#EA4B71" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "zapier",
    name: "Zapier",
    category: "Cloud Integrations",
    subtitle: "Multi-app trigger-action pipelines, instant alerts & syncs",
    badge: "Automation",
    brandColor: "#FF4A00",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <circle cx="12" cy="12" r="11" fill="#291100" stroke="#FF4A00" strokeWidth="1.2" />
        <path
          d="M12 5v14M5 12h14M7 7l10 10M17 7L7 17"
          stroke="#FF4A00"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "make",
    name: "Make",
    category: "Visual Logic Engines",
    subtitle: "Integromat data routing, multi-step branching & error handling",
    badge: "Workflows",
    brandColor: "#7B2BF9",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#1B0E35" stroke="#7B2BF9" strokeWidth="1.2" />
        <path
          d="M12 5.5l5.5 3.2v6.4L12 18.5l-5.5-3.4V8.7L12 5.5z"
          stroke="#C4B5FD"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M12 5.5v6.5l5.5 3.2M12 12l-5.5 3.1" stroke="#7B2BF9" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    id: "crm",
    name: "Enterprise CRM",
    category: "Customer & AR Ops",
    subtitle: "HubSpot, Salesforce & custom client databases & pipeline flows",
    badge: "Operations",
    brandColor: "#FF7A59",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#291508" stroke="#FF7A59" strokeWidth="1.2" />
        <circle cx="12" cy="9" r="3" stroke="#FF7A59" strokeWidth="1.6" />
        <path d="M6.5 18c0-3 2.5-4.5 5.5-4.5s5.5 1.5 5.5 4.5" stroke="#FF7A59" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M17 7a2 2 0 1 1 0 4M19 16c1-.3 2-1 2-2.5" stroke="#FFA187" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "stripe",
    name: "Stripe",
    category: "Payment Processing",
    subtitle: "Merchant payouts, fee audits, recurring billing & webhook alerts",
    badge: "FinTech",
    brandColor: "#635BFF",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#130F33" stroke="#635BFF" strokeWidth="1.2" />
        <path
          d="M13.5 9.2c-1.6-.6-2.5-1-2.5-1.7 0-.6.5-.9 1.4-.9 1.6 0 3.2.6 4.3 1.2l.6-3.8c-1.3-.6-3.1-.9-5.1-.9-4.3 0-7.2 2.2-7.2 5.7 0 3.2 2.7 4.5 5.5 5.4 1.8.6 2.5 1.1 2.5 1.8 0 .7-.6 1.1-1.6 1.1-1.7 0-3.7-.7-5-1.4l-.6 3.9c1.5.7 3.7 1.1 5.8 1.1 4.6 0 7.7-2.2 7.7-5.8 0-3.3-2.7-4.6-6-5.7z"
          fill="#635BFF"
        />
      </svg>
    ),
  },
  {
    id: "opencode",
    name: "OpenCode",
    category: "Agentic AI Coding",
    subtitle: "Terminal-first AI orchestration, automated CLI tools & Python",
    badge: "AI Dev",
    brandColor: "#00DC82",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0A2218" stroke="#00DC82" strokeWidth="1.2" />
        <path d="M7 8l4 4-4 4M13 16h5" stroke="#00DC82" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    category: "Version Control & CI",
    subtitle: "Repository governance, GitHub Actions, releases & code sync",
    badge: "DevOps",
    brandColor: "#E6EDF3",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="#E6EDF3">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    id: "antigravity",
    name: "Antigravity",
    category: "Autonomous AI IDE",
    subtitle: "Google Antigravity agentic pair-programming & autonomous tool use",
    badge: "AI IDE",
    brandColor: "#4285F4",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <circle cx="12" cy="12" r="10" fill="#0C1B33" stroke="#4285F4" strokeWidth="1.2" />
        <ellipse cx="12" cy="12" rx="7.5" ry="3.5" transform="rotate(-30 12 12)" stroke="#8EB0C9" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="7.5" ry="3.5" transform="rotate(30 12 12)" stroke="#4285F4" strokeWidth="1.4" />
        <circle cx="12" cy="12" r="2.5" fill="#4285F4" />
      </svg>
    ),
  },
  {
    id: "google-scripts",
    name: "Google Scripts",
    category: "Workspace Scripting",
    subtitle: "Apps Script triggers, automated Gmail AR drafts & custom APIs",
    badge: "Scripting",
    brandColor: "#FBBC05",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#211C06" stroke="#FBBC05" strokeWidth="1.2" />
        <path d="M7 8l-3 4 3 4M17 8l3 4-3 4" stroke="#4285F4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 6l-4 12" stroke="#FBBC05" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "slack",
    name: "Slack",
    category: "Ops Communication",
    subtitle: "Automated webhook notifications, channel alerts & team triage",
    badge: "Comms",
    brandColor: "#E01E5A",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <path d="M6 14.5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5h1.5v1.5a1.5 1.5 0 0 1-1.5 1.5zm2.5-3a1.5 1.5 0 0 1 1.5 1.5v3.5a1.5 1.5 0 0 1-3 0v-3.5a1.5 1.5 0 0 1 1.5-1.5z" fill="#E01E5A" />
        <path d="M9.5 6a1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5v1.5h-1.5a1.5 1.5 0 0 1-1.5-1.5zm3 2.5a1.5 1.5 0 0 1 1.5-1.5h3.5a1.5 1.5 0 0 1 0 3h-3.5a1.5 1.5 0 0 1-1.5-1.5z" fill="#36C5F0" />
        <path d="M18 9.5a1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5h-1.5v-1.5a1.5 1.5 0 0 1 1.5-1.5zm-2.5 3a1.5 1.5 0 0 1-1.5-1.5v-3.5a1.5 1.5 0 0 1 3 0v3.5a1.5 1.5 0 0 1-1.5 1.5z" fill="#2EB67D" />
        <path d="M14.5 18a1.5 1.5 0 0 1-1.5 1.5 1.5 1.5 0 0 1-1.5-1.5v-1.5h1.5a1.5 1.5 0 0 1 1.5 1.5zm-3-2.5a1.5 1.5 0 0 1-1.5 1.5h-3.5a1.5 1.5 0 0 1 0-3h3.5a1.5 1.5 0 0 1 1.5 1.5z" fill="#ECB22E" />
      </svg>
    ),
  },
  {
    id: "office",
    name: "Office 365",
    category: "Executive Productivity",
    subtitle: "Advanced Excel modeling, Power Query, pivot tables & Word docs",
    badge: "Productivity",
    brandColor: "#D83B01",
    icon: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#260D04" stroke="#D83B01" strokeWidth="1.2" />
        <path d="M6 7l5.5-2v14L6 17V7z" fill="#D83B01" />
        <path d="M11.5 5l7 2.5v9l-7 2.5V5z" fill="#FF5722" fillOpacity="0.85" />
        <rect x="8" y="10" width="8" height="4" rx="0.5" fill="#FFFFFF" fillOpacity="0.9" />
      </svg>
    ),
  },
];
