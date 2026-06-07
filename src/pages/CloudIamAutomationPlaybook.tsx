import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { Cloud, ShieldAlert, Info, FileText, Download } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export function CloudIamAutomationPlaybook() {
  return (
    <PlaybookTemplate title="Cloud IAM & Entitlement Automation" description="
          Deep-dive continuous auditing procedures for AWS and GCP IAM. Focuses on programmatic detection of over-privileged cloud identities and unused roles.
        " icon={Cloud} complexity="Medium / High" tools="API querying" focus="Access Control / IAM">

      {/* Quick Stats / Risk Overview */}
      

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
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Cloud className="h-4 w-4 text-slate-500" /> Python CloudTrail/Credential Health Audit (boto3):
              </h4>
              <CodeBlock
                language="python"
                code={`import boto3\nimport csv\nimport base64\nfrom datetime import datetime, timezone, timedelta\n\ndef audit_unused_credentials():\n    iam = boto3.client('iam')\n    \n    # Generate credential report\n    iam.generate_credential_report()\n    response = iam.get_credential_report()\n    \n    # Decode from base64 and parse CSV lines\n    csv_content = base64.b64decode(response['Content']).decode('utf-8')\n    reader = csv.DictReader(csv_content.splitlines())\n    \n    cutoff_date = datetime.now(timezone.utc) - timedelta(days=90)\n    \n    for row in reader:\n        user = row['user']\n        key1_active = row['access_key_1_active'] == 'true'\n        key1_last_used = row['access_key_1_last_used_date']\n        \n        if key1_active and key1_last_used != 'N/A':\n            last_used_dt = datetime.fromisoformat(key1_last_used.replace('Z', '+00:00'))\n            if last_used_dt < cutoff_date:\n                print(f"[!] DORMANT CREDENTIAL VIOLATION: User {user} is using an access key untouched for over 90 days (Last used: {key1_last_used})")`}
              />
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400 mt-3">
                <strong>Query Concept:</strong> This script extracts the live AWS IAM credential report, parses the active keys, and flags any keys that have not recorded any access requests within the 90-day compliance SLA window.<br/><br/>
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
    </PlaybookTemplate>
  );
}
