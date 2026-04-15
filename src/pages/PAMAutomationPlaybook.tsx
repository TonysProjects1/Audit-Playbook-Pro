import { Clock, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export function PAMAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Workflow className="h-8 w-8 text-fuchsia-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">PAM Just-In-Time (JIT) Auditing</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Continuous auditing strategies for Privileged Access Management. Ensuring zero standing privileges and validating JIT access workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-fuchsia-500"></div>
            <span className="text-xl font-semibold text-slate-100">Continuous / API-Driven</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Population Coverage</div>
          <div className="text-lg font-medium text-slate-100">100% Automated Testing</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">CyberArk, BeyondTrust, ServiceNow</div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Clock className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. JIT Access & Ticket Reconciliation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of privileged access (e.g., Domain Admin, root) is granted dynamically, tied to an approved change ticket, and automatically revoked.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Automate the reconciliation between the PAM vault logs and the IT Service Management (ITSM) ticketing system.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Log Extraction:</strong> Script pulls all privileged session checkouts from the CyberArk/BeyondTrust API (HTTPS/TCP 443).</li>
                <li><strong>Ticket Validation:</strong> For each checkout, the script queries the ServiceNow API to verify the provided ticket number is valid, approved, and within its scheduled change window.</li>
                <li><strong>Standing Privilege Check:</strong> Script queries Active Directory (LDAPS/TCP 636) to ensure no users reside permanently in high-privileged groups (e.g., `Domain Admins`), proving Zero Standing Privileges (ZSP).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
