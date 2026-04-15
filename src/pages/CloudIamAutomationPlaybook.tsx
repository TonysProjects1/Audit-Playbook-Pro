import { Cloud, ShieldAlert, Info, FileText, Download } from 'lucide-react';

export function CloudIamAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Cloud className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Cloud IAM & Entitlement Automation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for AWS and GCP IAM. Focuses on programmatic detection of over-privileged cloud identities and unused roles.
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
          <div className="text-lg font-medium text-slate-100">Cloud Account Takeover, Data Exfil</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">AWS IAM, GCP IAM, CSPM</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Cloud IAM</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Identity and Access Management (IAM) in public clouds (AWS, GCP, Azure) controls who can take what action on which resources.
          </p>
          <p>
            <strong>Auditor Context:</strong> Cloud breaches rarely happen via zero-days; they happen because a developer attached an overly permissive IAM role to a compute instance that was accidentally exposed to the internet. Cloud IAM is vastly more complex than on-premise AD.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Over-privileged Roles:</strong> Roles granted `AdministratorAccess` (`*:*`) when they only need to read from a single S3 bucket.</li>
            <li><strong>Unused Credentials:</strong> Active access keys belonging to former developers or abandoned service accounts.</li>
            <li><strong>Cross-Account Trust Abuse:</strong> Misconfigured trust policies allowing external accounts to assume internal roles.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Least Privilege & Unused Role Detection</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Continuously detect over-privileged cloud identities and unused roles across all cloud accounts.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Utilize Cloud Security Posture Management (CSPM) APIs or native tools (AWS IAM Access Analyzer) to automatically flag IAM roles that haven't been used in 90 days, or roles that possess excessive permissions compared to their actual usage telemetry.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Manual review of JSON IAM policies is impossible at scale. Automated analysis of CloudTrail telemetry proves exactly which permissions are actually needed, allowing for mathematical enforcement of least privilege.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Credential Report:</strong> Generate and parse the AWS IAM Credential Report across all accounts.</li>
                <li><strong>Age Analysis:</strong> Flag any active access keys older than 90 days or users who haven't logged in for 90 days.</li>
                <li><strong>Access Analyzer:</strong> Query AWS IAM Access Analyzer for active findings regarding external access or unused permissions.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">AWS CLI Automation Snippet (Unused Keys):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Generate credential report<br/>
                aws iam generate-credential-report<br/><br/>
                # Parse report for old active keys (Conceptual bash/jq)<br/>
                aws iam get-credential-report --query 'Content' --output text | base64 -d | awk -F, '$9 == "true" &#123;print $1, $10, $11&#125;' | while read user last_used;<br/>
                do<br/>
                &nbsp;&nbsp;# Compare last_used date to 90 days ago<br/>
                done
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Automates the extraction and parsing of the IAM credential report to find violations of credential rotation and lifecycle policies.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes AWS Organizations is used to run this centrally across all member accounts via StackSets or a central security auditing role.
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
              <li><strong>AWS IAM Credential Report:</strong> Native CSV export detailing all users and the status of their passwords, access keys, and MFA devices.</li>
              <li><strong>AWS IAM Access Analyzer:</strong> Native tool that analyzes resource-based policies to help identify unintended public or cross-account access.</li>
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
              <li><strong>Cloudsplaining:</strong> An IAM security assessment tool by Salesforce that identifies violations of least privilege and generates a risk-prioritized HTML report.</li>
              <li><strong>Prowler:</strong> Open-source security tool to perform AWS security best practices assessments, audits, and incident response.</li>
              <li><strong>ScoutSuite:</strong> Multi-cloud security-auditing tool, which enables security posture assessment of cloud environments.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
