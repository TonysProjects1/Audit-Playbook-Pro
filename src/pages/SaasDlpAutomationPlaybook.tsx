import { FileLock, ShieldAlert, Info, FileText, Download } from 'lucide-react';

export function SaasDlpAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <FileLock className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">SaaS Data Exposure & DLP Automation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for Data Loss Prevention. Focuses on programmatic detection of sensitive corporate data shared publicly via SaaS applications.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-slate-600"></div>
            <span className="text-xl font-semibold text-slate-100">API & Telemetry Driven</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Accidental Data Leakage, PII Exposure</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">Google Workspace, M365, CASB</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: SaaS Collaboration</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Cloud collaboration platforms like Google Workspace (Drive) and Microsoft 365 (SharePoint/OneDrive) where employees create and share documents.
          </p>
          <p>
            <strong>Auditor Context:</strong> The ease of sharing in modern SaaS platforms is a double-edged sword. A single click can expose a spreadsheet containing thousands of customer records to the public internet.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Public Links:</strong> Files shared with "Anyone with the link" that are subsequently indexed by search engines.</li>
            <li><strong>Over-sharing Internally:</strong> Sensitive HR or financial data shared with "All Company" instead of a restricted group.</li>
            <li><strong>External Guest Access:</strong> Former vendors or contractors retaining access to shared folders long after their contract ended.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Public Link & Sensitive Data Detection</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Detect sensitive corporate data (PII, PCI, Source Code) being shared publicly via sanctioned SaaS applications.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Leverage CASB (Cloud Access Security Broker) APIs or native SaaS APIs (Google Workspace, M365) to continuously query for files containing sensitive data types that have their sharing permissions set to public.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Users frequently over-share documents for convenience. Automating the detection of public links on sensitive files prevents silent data breaches that would never be caught by manual sampling.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>API Query:</strong> Search the SaaS platform for files where the visibility is set to public/anyone.</li>
                <li><strong>DLP Scanning:</strong> For the identified public files, trigger a DLP scan (regex matching for SSNs, Credit Cards, API keys).</li>
                <li><strong>Auto-Remediation:</strong> If a public file contains sensitive data, automatically revoke the public link and notify the file owner.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Google Workspace API Snippet (Public Files):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Using Google Drive API v3<br/>
                query = "visibility='anyoneCanFind' or visibility='anyoneWithLink'"<br/>
                results = drive_service.files().list(q=query, fields="files(id, name, owners)").execute()<br/><br/>
                for file in results.get('files', []):<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;print(f"PUBLIC FILE DETECTED: &#123;file['name']&#125; owned by &#123;file['owners'][0]['emailAddress']&#125;")<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;# Pass file ID to DLP engine for content inspection
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Uses the native Drive API to quickly find all files exposed to the internet, creating a targeted list for deep content inspection.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes the auditor has a service account with domain-wide delegation to query all user drives, or that a CASB is already integrated via API.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reporting & Open-Source Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Reporting & Open-Source Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Platform Reports</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>Google Workspace Security Center:</strong> Native dashboards showing external file sharing trends and DLP rule violations.</li>
              <li><strong>Microsoft Purview (Compliance Center):</strong> Native reporting on sensitive information types (SITs) discovered across SharePoint and OneDrive.</li>
            </ul>
          </div>
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Open-Source & Free Tools</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>GAM (Google Apps Manager):</strong> A command-line tool for Google Workspace administrators to manage domain and user settings, widely used for extracting sharing permissions and auditing Drive files.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
