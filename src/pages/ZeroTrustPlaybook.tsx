import { Lock, ShieldAlert, Fingerprint, MonitorSmartphone, Network, Info, FileText, Download } from 'lucide-react';

export function ZeroTrustPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Lock className="h-8 w-8 text-emerald-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Zero Trust Architecture Playbook</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Comprehensive audit procedures for Zero Trust implementations. Focuses on identity verification, device posture, and micro-segmentation.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-orange-500"></div>
            <span className="text-xl font-semibold text-slate-100">Medium</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Compromised Credentials, Lateral Movement</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">Policy Review & Telemetry</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Zero Trust</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Zero Trust is a security framework requiring all users, whether in or outside the organization's network, to be authenticated, authorized, and continuously validated before being granted or keeping access to applications and data.
          </p>
          <p>
            <strong>Auditor Context:</strong> "Never trust, always verify." The traditional network perimeter is dead. Zero Trust shifts the perimeter to the identity and the device. Auditing Zero Trust means verifying the policies that enforce this continuous validation.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Incomplete Coverage:</strong> Legacy applications that do not support modern authentication (SAML/OIDC) bypassing Zero Trust controls.</li>
            <li><strong>Weak Device Posture Checks:</strong> Allowing access from unmanaged or non-compliant devices (e.g., missing EDR, outdated OS).</li>
            <li><strong>Overly Broad Access:</strong> Failure to implement micro-segmentation, allowing lateral movement once a session is established.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>

        {/* 1. Identity & Device Posture */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Fingerprint className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Identity & Device Posture Enforcement</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Verify that access to corporate resources requires both strong authentication and a compliant device.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Review Conditional Access Policies (Entra ID) or Sign-on Policies (Okta).</li>
                <li>Verify that policies require MFA for all access attempts.</li>
                <li>Verify that policies require the device to be marked as "Compliant" by the MDM (e.g., Intune) or require a specific client certificate.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Micro-segmentation */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Network className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Micro-segmentation & Least Privilege Access</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure that once authenticated, users and services only have access to the specific resources they need.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Review Zero Trust Network Access (ZTNA) policies (e.g., Zscaler Private Access, Cloudflare Access).</li>
                <li>Verify that access is granted on a per-application basis, not via full network VPN tunnels.</li>
                <li>Review application segmentation policies (e.g., Illumio) to ensure lateral movement between servers is restricted.</li>
              </ul>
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
              <li><strong>Entra ID Sign-in Logs:</strong> Filter for Conditional Access failures to identify devices failing posture checks.</li>
              <li><strong>ZTNA Dashboards:</strong> Review access logs in tools like Zscaler Private Access to monitor application access patterns.</li>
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
              <li><strong>BeyondCorp (Google):</strong> While a commercial product, Google's BeyondCorp whitepapers are the foundational open-source blueprints for implementing Zero Trust.</li>
              <li><strong>OpenZiti:</strong> An open-source project focused on embedding Zero Trust networking directly into applications.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
