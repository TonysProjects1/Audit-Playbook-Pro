import { Activity, ShieldAlert, Search, FileText, ShieldCheck } from 'lucide-react';

export function CcpaMonitoringPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Activity className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Monitoring & Defenses</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(6), (7), (8), and (9). Audit procedures for vulnerability scans, audit-log management, network monitoring (IDS/IPS, DLP), and antimalware protections.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Audit Procedures</h2>

        {/* 1. Vulnerability Scans */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Search className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Vulnerability Scans & Pen Testing (Section 7123(c)(6))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure the business proactively identifies and mitigates vulnerabilities.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Internal/External Scans:</strong> Review the frequency and coverage of internal and external vulnerability scans. Verify that all critical assets are included.</li>
                <li><strong>Penetration Testing:</strong> Verify that penetration testing is conducted regularly by qualified, independent professionals.</li>
                <li><strong>Vulnerability Disclosure:</strong> Check for the existence of bug bounty or ethical hacking programs to encourage responsible disclosure.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Audit-log Management */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <FileText className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Audit-log Management (Section 7123(c)(7))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure comprehensive logging is enabled, centralized, and monitored.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Centralized Storage:</strong> Verify that logs from critical systems (firewalls, servers, applications) are forwarded to a centralized SIEM or log management solution.</li>
                <li><strong>Retention:</strong> Review log retention policies to ensure logs are kept long enough to support incident investigations.</li>
                <li><strong>Monitoring:</strong> Verify that alerts are configured for suspicious activities (e.g., multiple failed logins, privilege escalation).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Network Monitoring */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Activity className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">3. Network Monitoring & Defenses (Section 7123(c)(8))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure the network is actively monitored for intrusions and data exfiltration.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Intrusion Detection/Prevention:</strong> Verify the deployment of IDS/IPS or bot-detection technologies to monitor authorized users and detect unauthorized activity.</li>
                <li><strong>Data Loss Prevention (DLP):</strong> Verify that DLP systems are in place to detect and prevent the unauthorized access, use, or disclosure of personal information (e.g., blocking SSNs from being emailed externally).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. Antivirus */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">4. Antivirus and Antimalware (Section 7123(c)(9))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure endpoints and servers are protected against malicious software.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Coverage:</strong> Verify that Next-Generation Antivirus (NGAV) or Endpoint Detection and Response (EDR) agents are installed and active on all endpoints and servers.</li>
                <li><strong>Updates:</strong> Ensure virus definitions and behavioral models are updated automatically and frequently.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
