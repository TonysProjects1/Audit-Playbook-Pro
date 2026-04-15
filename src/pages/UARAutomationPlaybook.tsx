import { Users, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export function UARAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Workflow className="h-8 w-8 text-fuchsia-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Automated User Access Reviews (UAR)</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Continuous auditing strategies for Identity Governance. Transitioning from spreadsheet-based quarterly reviews to automated, API-driven access certification.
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
          <div className="text-lg font-medium text-slate-100">SailPoint, Workday, REST APIs</div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Users className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. HR-to-IGA Reconciliation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of terminated employees have their access revoked across all systems within 24 hours.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Automate the reconciliation between the HR Master (e.g., Workday API) and the Identity Governance & Administration (IGA) tool (e.g., SailPoint IdentityNow).
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Data Extraction:</strong> Script pulls the daily termination list from the Workday API (HTTPS/TCP 443).</li>
                <li><strong>IGA Verification:</strong> Script queries the SailPoint API to verify the identity lifecycle state is `inactive` and all associated accounts (AD, Entra ID, AWS) are disabled.</li>
                <li><strong>Exception Handling:</strong> Automatically generate a high-priority ServiceNow ticket for any terminated user whose AD account (LDAP/TCP 389 or LDAPS/TCP 636) remains active after 24 hours.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
