import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { Key, ShieldAlert, Code, FileText, Download, AlertTriangle } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export function SecretScanningAutomationPlaybook() {
  return (
    <PlaybookTemplate
      title="Secret Scanning & Automated Rotation"
      description="Continuous auditing strategies for corporate source repositories. Detecting hardcoded secrets, api keys, and passwords, and automatically revoking or rotating compromised keys."
      icon={Key}
      complexity="High"
      tools="GitHub Advanced Security, Gitleaks, TruffleHog"
      focus="SLA Enforcement & Risk Mitigation"
    >
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        {/* Section 1 */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Automated Detection & AWS STS Verification</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of code commits and pull requests are scanned for secrets (API keys, passwords, bearer tokens) and that exposed credentials are automatically verified for validity before alerting.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Establish pre-receive hooks or hook into GitHub/GitLab webhook events. Upon finding a candidate AWS credentials pattern, make a secure, outbound non-destructive AWS command to verify authentication status.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800 text-sm text-slate-400">
              <h4 className="font-semibold text-slate-100 mb-2">Automation Workflow:</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Regex Trigger:</strong> A regex parser detects AWS access key pattern `AKIA[0-9A-Z]{16}`.</li>
                <li><strong>Dry-Run Verification:</strong> Run `get_caller_identity()` via AWS STS to ascertain if the key is live and active.</li>
                <li><strong>Mitigation Notification:</strong> If live, invoke a Lambda or automation playbook to revoke permissions instantly.</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Verification & Revocation Handler (boto3):
              </h4>
              <CodeBlock
                language="python"
                code={`import boto3\nfrom botocore.exceptions import ClientError\n\ndef verify_and_revoke_key(access_key, secret_key):\n    # Initialize AWS Client with suspected compromised keys\n    session = boto3.Session(\n        aws_access_key_id=access_key,\n        aws_secret_access_key=secret_key\n    )\n    sts = session.client('sts')\n    \n    try:\n        # Verify if the keys are valid by checking identity\n        identity = sts.get_caller_identity()\n        print(f"[!] COMPROMISED KEY IS LIVE. Arn: {identity['Arn']}")\n        \n        # Initialize admin client to revoke key\n        admin_iam = boto3.client('iam')\n        username = identity['Arn'].split('/')[-1]\n        \n        # Deactivate compromised key\n        print(f"[*] Deactivating IAM Access Key: {access_key} for user: {username}")\n        admin_iam.update_access_key(\n            UserName=username,\n            AccessKeyId=access_key,\n            Status='Inactive'\n        )\n        return True\n    except ClientError as e:\n        # If validation fails, the key is already inactive/invalid\n        print("[+] Key is already inactive/invalid. No revocation needed.")\n        return False`}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" /> STS GetCallerIdentity is completely safe and read-only. It generates no resource mutations but validates the credential instantly.
            </p>
          </div>
        </div>

        {/* Platform Reporting & Open-Source Tools */}
        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Platform Reporting & Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Platform Reports</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><strong>GitHub Advanced Security:</strong> Repository and Organization alerts center for Secrets Scanning. Includes partner program alerts (which auto-notify Slack, AWS, Stripe).</li>
                <li><strong>GitLab Secret Detection:</strong> Pipeline results integrated dynamically into developer merge request workflows.</li>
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
                <li><strong>TruffleHog:</strong> Scans git records, filesystems, and databases natively for entropy and specific regular-expression secrets.</li>
                <li><strong>Gitleaks:</strong> Fast, golang-based secret scanning engine that can easily be run in local pre-commit hooks or CI.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </PlaybookTemplate>
  );
}
