import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { Code, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export function IaCDriftAutomationPlaybook() {
  return (
    <PlaybookTemplate
      title="IaC Drift Detection & Remediation"
      description="Continuous auditing strategies for Cloud Infrastructure. Detecting and automatically reverting manual changes made outside the CI/CD pipeline."
      icon={Workflow}
      complexity="Event-Driven / Auto-Remediation"
      tools="Terraform, AWS Config, Lambda"
      focus="100% Automated Testing"
    >

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Code className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Cloud Console Drift Detection</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of cloud infrastructure changes are deployed via approved Infrastructure as Code (IaC) pipelines, preventing manual "ClickOps" in the console.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Use cloud-native configuration monitoring (e.g., AWS Config) to detect drift between the actual cloud state and the Git repository state.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Event Trigger:</strong> AWS CloudTrail detects a manual `AuthorizeSecurityGroupIngress` API call made by a user via the AWS Console (HTTPS/TCP 443).</li>
                <li><strong>Drift Evaluation:</strong> AWS Config evaluates the change against the approved Terraform state file.</li>
                <li><strong>Auto-Remediation:</strong> If drift is detected, an AWS Lambda function is triggered to automatically revert the security group rule and alert the security team via Slack/PagerDuty.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PlaybookTemplate>
  );
}
