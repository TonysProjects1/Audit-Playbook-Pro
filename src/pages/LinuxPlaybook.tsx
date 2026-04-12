import { Server, ShieldAlert, Key, Terminal, FileCode, Info, FileText, Download } from 'lucide-react';

export function LinuxPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Server className="h-8 w-8 text-slate-700" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Linux Infrastructure Playbook</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          Comprehensive audit procedures for Linux server environments. Focuses on SSH configuration, Sudoers privileges, and system logging.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-900">High</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-900">Privilege Escalation, Lateral Movement</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-900">Configuration Review & Scripts</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-600" />
          <h2 className="text-xl font-bold text-slate-900">Platform Overview: Linux Infrastructure</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-700">
          <p>
            <strong>What it is:</strong> Linux is the dominant operating system for enterprise servers, cloud infrastructure, and containerized environments.
          </p>
          <p>
            <strong>Auditor Context:</strong> Unlike Windows environments which are heavily centralized via Active Directory, Linux environments can be highly fragmented. Configuration management tools (Ansible, Puppet, Chef) are critical for maintaining consistent security baselines across fleets of servers.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Weak SSH Configurations:</strong> Allowing root login, password authentication, or using weak ciphers.</li>
            <li><strong>Overly Permissive Sudoers:</strong> Users granted `ALL=(ALL) NOPASSWD: ALL`, effectively making them root without an audit trail.</li>
            <li><strong>Unpatched Vulnerabilities:</strong> Outdated kernel versions or services exposed to the network.</li>
            <li><strong>Inadequate Logging:</strong> Auditd not configured, or logs not forwarded to a central syslog server.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Deep Dive Testing Procedures</h2>

        {/* 1. SSH Security */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-slate-700" />
            <h3 className="text-lg font-semibold text-slate-900">1. SSH Configuration Auditing</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure remote access is secure, authenticated via keys, and root login is disabled.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Review `/etc/ssh/sshd_config` for `PermitRootLogin no`.</li>
                <li>Verify `PasswordAuthentication no` to enforce public key authentication.</li>
                <li>Check for `Protocol 2` (though default in modern systems, still worth verifying on legacy boxes).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Bash Command:</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                grep -E "^PermitRootLogin|^PasswordAuthentication" /etc/ssh/sshd_config
              </code>
            </div>
          </div>
        </div>

        {/* 2. Sudoers & Privilege Escalation */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Terminal className="h-6 w-6 text-slate-700" />
            <h3 className="text-lg font-semibold text-slate-900">2. Sudoers & Privilege Management</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Prevent unauthorized privilege escalation and ensure accountability for administrative actions.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Review `/etc/sudoers` and files in `/etc/sudoers.d/`.</li>
                <li>Flag any entries containing `NOPASSWD` unless strictly required for automated service accounts.</li>
                <li>Identify users in the `wheel` or `sudo` groups in `/etc/group`.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Bash Command:</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                cat /etc/sudoers | grep -v "^#" | grep -i "NOPASSWD"
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* Reporting & Open-Source Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Reporting & Open-Source Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Native Platform Reports</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              <li><strong>Auditd Logs:</strong> The native Linux auditing framework. Review `/var/log/audit/audit.log` for system calls and file access.</li>
              <li><strong>Auth.log / Secure:</strong> Review `/var/log/auth.log` (Debian/Ubuntu) or `/var/log/secure` (RHEL/CentOS) for authentication successes and failures.</li>
            </ul>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Open-Source & Free Tools</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              <li><strong>Lynis:</strong> A battle-tested security auditing tool for UNIX derivatives. It performs an extensive health scan and provides a hardening index.</li>
              <li><strong>OpenSCAP:</strong> An open-source framework for integrating with the Security Content Automation Protocol (SCAP), useful for checking compliance against DISA STIGs or CIS Benchmarks.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
