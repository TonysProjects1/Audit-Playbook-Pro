import { Network, ShieldAlert, Server, Settings, ShieldCheck } from 'lucide-react';

export function CcpaInfrastructurePlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Network className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Infrastructure & Network Security</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(5), (10), and (11). Audit procedures for secure configuration, patch management, network segmentation, and port controls.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Audit Procedures</h2>

        {/* 1. Secure Configuration */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Settings className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Secure Configuration (Section 7123(c)(5))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure hardware and software are securely configured, updated, and managed.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Patch Management:</strong> Verify the existence of a systematic process for receiving security notifications, identifying, deploying, and verifying software updates and upgrades.</li>
                <li><strong>Environment Security:</strong> Assess the security configurations of both on-premises and cloud-based environments against industry benchmarks (e.g., CIS).</li>
                <li><strong>Data Masking:</strong> Verify that sensitive personal information (e.g., SSNs, financial accounts) is masked by default in applications (e.g., replacing with asterisks).</li>
                <li><strong>Change Management:</strong> Review change management processes to ensure changes to information systems do not undermine existing safeguards.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Segmentation */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Server className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Network Segmentation (Section 7123(c)(10))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure the information system is properly segmented to limit the blast radius of a potential breach.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Firewall Rules:</strong> Review firewall, router, and switch configurations to verify that networks containing personal information are isolated from less secure networks (e.g., guest Wi-Fi, development environments).</li>
                <li><strong>Micro-segmentation:</strong> If applicable, verify that workload-level segmentation is enforced to prevent lateral movement.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Ports and Services */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">3. Ports, Services, and Protocols (Section 7123(c)(11))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure only necessary ports, services, and protocols are allowed.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Attack Surface Reduction:</strong> Verify that unnecessary or insecure ports (e.g., Telnet, FTP, SMB) are disabled or strictly controlled.</li>
                <li><strong>External Exposure:</strong> Ensure management ports (e.g., SSH, RDP) are not exposed directly to the public internet (0.0.0.0/0).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
