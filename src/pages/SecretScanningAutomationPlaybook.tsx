import { Key, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';

export function SecretScanningAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Workflow className="h-8 w-8 text-fuchsia-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Secret Scanning & Automated Rotation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Continuous auditing strategies for code repositories. Detecting hardcoded secrets and automatically revoking them before they can be exploited.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-fuchsia-500"></div>
            <span className="text-xl font-semibold text-slate-100">Event-Driven / Auto-Remediation</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Population Coverage</div>
          <div className="text-lg font-medium text-slate-100">100% Automated Testing</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">TruffleHog, GitHub Advanced Security</div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Hardcoded Secret Auto-Revocation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of code commits are scanned for secrets (API keys, passwords, tokens) and that exposed secrets are instantly neutralized.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Integrate secret scanning into the pre-commit hooks and CI/CD pipeline, paired with automated revocation APIs.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Detection:</strong> A developer accidentally pushes an AWS Access Key to a GitHub repository (HTTPS/TCP 443). GitHub Advanced Security or TruffleHog detects the regex pattern.</li>
                <li><strong>Verification:</strong> The scanner makes a dry-run API call to AWS STS (`GetCallerIdentity`) to verify if the key is active.</li>
                <li><strong>Auto-Remediation:</strong> If active, a webhook triggers a serverless function to call the AWS IAM API and disable the compromised access key, preventing exploitation.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
