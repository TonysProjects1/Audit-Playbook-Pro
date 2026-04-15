import { Cloud, ShieldAlert, Key, Database, Network, Info, FileText, Download } from 'lucide-react';

export function GcpPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Cloud className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">GCP Security Playbook</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Comprehensive audit procedures for Google Cloud Platform. Focuses on Cloud IAM, Google Cloud Storage (GCS), and VPC Service Controls.
        </p>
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
          <div className="text-lg font-medium text-slate-100">Data Exfiltration, Privilege Escalation</div>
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
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Google Cloud Platform (GCP)</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> GCP is a suite of cloud computing services that runs on the same infrastructure that Google uses internally for its end-user products.
          </p>
          <p>
            <strong>Auditor Context:</strong> GCP's resource hierarchy (Organization &gt; Folder &gt; Project &gt; Resource) dictates how IAM policies are inherited. Understanding this hierarchy is critical, as a permissive policy at the Organization level cascades down to all projects.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Service Account Key Leakage:</strong> Long-lived JSON keys for service accounts committed to source code or exposed publicly.</li>
            <li><strong>Primitive Roles:</strong> Overuse of legacy primitive roles (`Owner`, `Editor`, `Viewer`) instead of granular predefined or custom roles.</li>
            <li><strong>Public Cloud Storage:</strong> Buckets configured with `allUsers` or `allAuthenticatedUsers` granting public access.</li>
            <li><strong>VPC Service Controls Bypasses:</strong> Misconfigured perimeter bridges allowing data exfiltration.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>

        {/* 1. Cloud IAM Auditing */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Cloud Identity and Access Management (IAM)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure least privilege is enforced, primitive roles are avoided, and service account keys are rotated.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Review IAM policies at the Organization, Folder, and Project levels for the use of `roles/owner` or `roles/editor`.</li>
                <li>Identify service accounts with user-managed keys older than 90 days.</li>
                <li>Verify that Cloud Identity / Google Workspace is configured to enforce MFA for all human users.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">gcloud CLI Query (IAM Policy):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                gcloud projects get-iam-policy &lt;PROJECT_ID&gt; --format=json
              </code>
            </div>
          </div>
        </div>

        {/* 2. Cloud Storage Security */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Google Cloud Storage (GCS) Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Prevent data exposure by ensuring GCS buckets are not publicly accessible and enforce uniform bucket-level access.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Check bucket IAM policies for `allUsers` or `allAuthenticatedUsers` (which means any Google account).</li>
                <li>Verify "Uniform Bucket-Level Access" is enabled to prevent object-level ACLs from overriding bucket policies.</li>
                <li>Ensure the Organization Policy `constraints/storage.publicAccessPrevention` is set to `enforced`.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">gcloud CLI Query (Bucket IAM):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                gcloud storage buckets get-iam-policy gs://&lt;BUCKET_NAME&gt;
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
              <li><strong>Security Command Center (SCC):</strong> GCP's native security and risk management platform. Provides vulnerability and threat reporting.</li>
              <li><strong>Policy Intelligence:</strong> Tools like IAM Recommender help identify overly permissive roles and suggest least-privilege alternatives.</li>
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
              <li><strong>Forseti Security:</strong> An open-source collection of community-driven tools to help secure GCP environments.</li>
              <li><strong>ScoutSuite:</strong> Multi-cloud security-auditing tool that supports GCP.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
