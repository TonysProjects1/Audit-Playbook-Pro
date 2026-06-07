import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { FileLock, ShieldAlert, Info, FileText, Download } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export function SaasDlpAutomationPlaybook() {
  return (
    <PlaybookTemplate title="SaaS Data Exposure & DLP Automation" description="
          Deep-dive continuous auditing procedures for Data Loss Prevention. Focuses on programmatic detection of sensitive corporate data shared publicly via SaaS applications.
        " icon={FileLock} complexity="Medium / High" tools="API querying" focus="Access Control / IAM">

      {/* Quick Stats / Risk Overview */}
      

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
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <FileLock className="h-4 w-4 text-slate-500" /> Google Workspace API Snippet (Public Files):
              </h4>
              <CodeBlock
                language="python"
                code={`# Use Google Drive API v3 to identify publicly accessible resources\nquery = "visibility='anyoneCanFind' or visibility='anyoneWithLink'"\nresults = drive_service.files().list(q=query, fields="files(id, name, owners)").execute()\n\nfor file in results.get('files', []):\n    owner_email = file['owners'][0]['emailAddress'] if file['owners'] else 'unknown'\n    print(f"PUBLIC FILE DETECTED: {file['name']} (ID: {file['id']}) owned by {owner_email}")\n    # Enqueue file ID to the organization's DLP inspection service`}
              />
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400 mt-3">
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
    </PlaybookTemplate>
  );
}
