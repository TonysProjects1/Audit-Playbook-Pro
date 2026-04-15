import { Cloud, ShieldAlert, Lock, Info, FileText, Download, CheckCircle2, Target } from 'lucide-react';

export function SaaSPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Cloud className="h-8 w-8 text-sky-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Enterprise SaaS & Productivity</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Audit procedures for M365, Google Workspace, and Salesforce. Focuses on identity, data loss prevention (DLP), and third-party app integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-orange-500"></div>
            <span className="text-xl font-semibold text-slate-100">Medium / High</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Data Exfiltration, Phishing</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">Tenant Config Review</div>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            Enterprise SaaS platforms hold critical unstructured data (emails, documents) and customer records. Auditing requires reviewing tenant-wide security settings, external sharing policies, and OAuth consent grants.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-sky-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Access & Authentication</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Legacy Authentication:</strong> Verify legacy protocols (IMAP/TCP 143, POP3/TCP 110, SMTP Auth/TCP 587) are disabled globally, as they do not support modern MFA.</li>
                <li><strong>Conditional Access:</strong> Ensure policies require MFA and compliant devices for all users, especially administrators.</li>
                <li><strong>Session Lifetimes:</strong> Review idle session timeouts and sign-in frequency controls to ensure sessions are actively re-validated.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-sky-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Data Sharing & OAuth</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>External Sharing:</strong> Verify SharePoint/OneDrive and Google Drive settings restrict anonymous link sharing and require authentication for external guests.</li>
                <li><strong>OAuth Consent:</strong> Ensure users cannot consent to third-party applications accessing corporate data (e.g., "Read your emails") without admin approval.</li>
                <li><strong>DLP Policies:</strong> Review Data Loss Prevention rules to ensure PII/PCI data is blocked from being shared externally via email or chat.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
