import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { Users, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export function UARAutomationPlaybook() {
  return (
    <PlaybookTemplate
      title="Automated User Access Reviews (UAR)"
      description="Continuous auditing strategies for Identity Governance. Transitioning from spreadsheet-based quarterly reviews to automated, API-driven access certification."
      icon={Workflow}
      complexity="Continuous / API-Driven"
      tools="SailPoint, Workday, REST APIs"
      focus="100% Automated Testing"
    >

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
    </PlaybookTemplate>
  );
}
