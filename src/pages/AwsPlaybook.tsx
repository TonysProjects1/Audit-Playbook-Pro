import { Cloud, ShieldAlert, CheckCircle2, RefreshCw, Target, BookOpen, ExternalLink, Key, Network, FileCode, Activity, Info, FileText, Download, Database } from 'lucide-react';
import { ExportButtons } from '../components/ExportButtons';

export function AwsPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Cloud className="h-8 w-8 text-orange-400" />
            <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">AWS IAM & Security Playbook</h1>
          </div>
          <p className="text-lg text-slate-400 max-w-3xl">
            Comprehensive audit procedures for Amazon Web Services. Focuses on Identity and Access Management (IAM), S3 bucket security, and VPC configurations.
          </p>
        </div>
        <div className="shrink-0">
          <ExportButtons title="AWS IAM & Security Playbook" />
        </div>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-100">High / Critical</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Data Exfiltration, Account Takeover</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">API & CLI Driven</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Amazon Web Services (AWS)</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> AWS is the world's most comprehensive and broadly adopted cloud platform, offering over 200 fully featured services from data centers globally.
          </p>
          <p>
            <strong>Auditor Context:</strong> Cloud security is a shared responsibility. AWS secures the infrastructure, but the customer is responsible for securing their data, identity, and configurations. Misconfigurations in AWS (like public S3 buckets or overly permissive IAM roles) are the leading cause of cloud data breaches.
          </p>
          <p>
            <strong>Application Integration Architectures:</strong> Applications typically integrate with AWS using the following methods:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>IAM Roles for EC2/EKS/Lambda:</strong> The most secure method. Applications running on AWS compute assume an IAM role dynamically via the instance metadata service (IMDSv2), eliminating the need for hardcoded credentials.</li>
            <li><strong>IAM Users with Access Keys:</strong> Often used by external or legacy applications. Long-lived access keys (Access Key ID and Secret Access Key) are generated and stored within the application to make API calls to AWS. This is a high-risk pattern if keys are leaked.</li>
            <li><strong>OIDC Federation (Web Identity):</strong> Used by external CI/CD pipelines (like GitHub Actions) or Kubernetes clusters to assume an AWS IAM role temporarily without storing long-lived credentials, using OpenID Connect.</li>
            <li><strong>Amazon Cognito:</strong> Used for customer-facing applications (CIAM) to handle user sign-up, sign-in, and access control to web and mobile apps, often federating with social identity providers or enterprise SAML.</li>
          </ul>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Publicly Accessible Storage:</strong> S3 buckets misconfigured to allow public read/write access.</li>
            <li><strong>Over-privileged IAM Roles:</strong> Roles and users granted `AdministratorAccess` or `*` permissions when they only need specific access.</li>
            <li><strong>Exposed Compute:</strong> EC2 instances with Security Groups allowing `0.0.0.0/0` (public internet) access to sensitive ports like SSH (22) or RDP (3389).</li>
            <li><strong>Lack of Logging:</strong> CloudTrail not enabled across all regions, blinding incident responders.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>

        {/* 1. IAM Auditing */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-orange-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Identity and Access Management (IAM)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure the principle of least privilege is enforced and root account usage is strictly controlled.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Verify MFA is enabled for the "Root" account and all IAM users with console access.</li>
                <li>Check for active access keys older than 90 days.</li>
                <li>Identify any IAM policies attached directly to users instead of groups or roles.</li>
                <li>Review policies for the use of wildcard `*` permissions (e.g., `s3:*` or `*:*`).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">AWS CLI Query (Credential Report):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                aws iam generate-credential-report<br/>
                aws iam get-credential-report --query 'Content' --output text | base64 -d &gt; cred_report.csv
              </code>
            </div>
          </div>
        </div>

        {/* 2. S3 Bucket Security */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-orange-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. S3 Bucket Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Prevent data exposure by ensuring S3 buckets are private and encrypted.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Verify "Block Public Access" is enabled at the account level.</li>
                <li>Check bucket policies for `Principal: "*"` combined with `Action: "s3:GetObject"`.</li>
                <li>Ensure default encryption (SSE-S3 or SSE-KMS) is enabled for all buckets.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">AWS CLI Query (Block Public Access):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                aws s3control get-public-access-block --account-id &lt;YOUR_ACCOUNT_ID&gt;
              </code>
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
              <li><strong>AWS Security Hub:</strong> Provides a comprehensive view of security alerts and security posture across AWS accounts.</li>
              <li><strong>AWS Trusted Advisor:</strong> Offers real-time guidance to help provision resources following AWS best practices (including security checks).</li>
              <li><strong>IAM Access Analyzer:</strong> Identifies resources in your organization and accounts, such as S3 buckets or IAM roles, shared with an external entity.</li>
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
              <li><strong>Prowler:</strong> An open-source security tool to perform AWS security best practices assessments, audits, incident response, and continuous monitoring.</li>
              <li><strong>CloudMapper:</strong> Helps analyze AWS environments by generating network diagrams and identifying security issues.</li>
              <li><strong>ScoutSuite:</strong> A multi-cloud security-auditing tool, which enables security posture assessment of cloud environments.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
