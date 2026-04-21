import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { Building, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export function ThirdPartyRiskAutomationPlaybook() {
  return (
    <PlaybookTemplate
      title="Continuous Third-Party Risk Monitoring"
      description="Continuous auditing strategies for Vendor Risk Management. Moving away from annual questionnaires to real-time API monitoring of vendor security posture."
      icon={Workflow}
      complexity="Continuous / API-Driven"
      tools="BitSight, SecurityScorecard, APIs"
      focus="100% Automated Testing"
    >

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Building className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Dynamic Vendor Scoring</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure critical third-party vendors maintain an acceptable security posture continuously, not just during annual assessments.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Integrate security rating service APIs into the GRC platform to trigger alerts when a vendor's external security score drops.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>API Integration:</strong> Script polls the BitSight or SecurityScorecard API (HTTPS/TCP 443) daily for the company's top 100 critical vendors.</li>
                <li><strong>Threshold Monitoring:</strong> If a vendor's score drops below the acceptable threshold (e.g., due to an open RDP port/TCP 3389 or a malware infection), an alert is generated.</li>
                <li><strong>Automated Outreach:</strong> The GRC platform automatically emails the vendor's security contact requesting remediation and evidence within 72 hours.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PlaybookTemplate>
  );
}
