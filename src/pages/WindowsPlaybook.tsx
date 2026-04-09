import { Server, ShieldAlert, CheckCircle2, RefreshCw, Target, BookOpen, ExternalLink } from 'lucide-react';

export function WindowsPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Server className="h-8 w-8 text-slate-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Windows Server & Active Directory Playbook</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          Deep-dive audit procedures for on-premises Windows Server infrastructure and Active Directory Domain Services (AD DS). Focuses on privilege escalation paths, rogue infrastructure, and legacy protocol risks.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-900">High / Critical</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-900">Lateral Movement, Kerberoasting</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Focus</div>
          <div className="text-lg font-medium text-slate-900">Shadow Admins, Legacy Protocols</div>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Technical Testing Strategies</h2>

        {/* 1. On-Premises Active Directory */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Active Directory (Shadow Admins & Infrastructure)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Detect unauthorized privilege escalation paths ("Shadow Admins"), rogue infrastructure, and unmanaged devices joined to the legacy domain.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Audit the <code>AdminSDHolder</code> object and domain root ACLs for accounts with <code>GenericAll</code>, <code>WriteDacl</code>, or <code>Replicating Directory Changes All</code> (DCSync) rights.</li>
                <li>Verify the <code>ms-DS-MachineAccountQuota</code> attribute is set to <code>0</code> to prevent standard users from joining rogue devices to the domain.</li>
                <li>Extract all accounts with Service Principal Names (SPNs) to identify unapproved services running in the environment (Shadow IT infrastructure).</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <h4 className="font-semibold text-amber-900 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-800 list-disc pl-5">
                <li><strong>PAM Roster Reconciliation:</strong> Export the effective permissions against the domain root and cross-reference every account with DCSync rights against the official Privileged Access Management (PAM) roster. Any undocumented account is a Shadow Admin.</li>
                <li><strong>Service Account CMDB Check:</strong> Perform a VLOOKUP of all accounts with SPNs against the CMDB. Unmanaged service accounts are prime targets for Kerberoasting and often represent forgotten or unsanctioned applications.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">PowerShell Query (Active Directory Module):</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all">
                # Check Machine Account Quota (Should be 0)<br/>
                Get-ADObject -Identity (Get-ADDomain).DistinguishedName -Properties ms-DS-MachineAccountQuota<br/><br/>
                # Find users with SPNs (Potential Shadow Infrastructure)<br/>
                Get-ADUser -Filter &#123;ServicePrincipalNames -like "*"&#125; -Properties ServicePrincipalNames | Select-Object Name, ServicePrincipalNames
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
