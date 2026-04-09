import { AlertTriangle, CheckCircle2, Info, Shield, ShieldAlert, RefreshCw, MonitorSmartphone, EyeOff, Target, BookOpen, ExternalLink } from 'lucide-react';

export function EntraIdPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <ShieldAlert className="h-8 w-8 text-sky-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Entra ID (Azure AD) Audit Playbook</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          Comprehensive audit procedures for Microsoft Entra ID. Focuses on identity and access management, privileged role administration, and conditional access policies for Fortune 100 enterprise environments.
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
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Frameworks</div>
          <div className="text-lg font-medium text-slate-900">SOX ITGC, NIST CSF, SOC 2</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Frequency</div>
          <div className="text-lg font-medium text-slate-900">Annual / Continuous</div>
        </div>
      </div>

      {/* Audit Objectives */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Key Audit Objectives</h2>
        </div>
        <div className="p-6">
          <ul className="space-y-4">
            <li className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">Authentication & Access Control:</strong>
                <span className="text-slate-600 ml-2">Ensure robust authentication mechanisms (MFA, Passwordless) are enforced across all user types, especially privileged accounts.</span>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">Privileged Identity Management (PIM):</strong>
                <span className="text-slate-600 ml-2">Validate that administrative roles are assigned using Just-In-Time (JIT) access and require approval/MFA for activation.</span>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">App Registrations & Enterprise Apps:</strong>
                <span className="text-slate-600 ml-2">Review service principals, API permissions (especially application permissions), and credential lifecycles to prevent lateral movement.</span>
              </div>
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900">Conditional Access Policies:</strong>
                <span className="text-slate-600 ml-2">Evaluate policy design for gaps (e.g., exclusions, legacy authentication, unmanaged device access).</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Technical Audit Procedures Data Grid */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Technical Audit Procedures</h2>
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          
          {/* Grid Header */}
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <div className="col-span-3">Control Area</div>
            <div className="col-span-4">Audit Procedure</div>
            <div className="col-span-3">PowerShell / Graph API Query</div>
            <div className="col-span-2">Risk Level</div>
          </div>

          {/* Grid Rows */}
          <div className="divide-y divide-slate-200">
            
            {/* Row 1 */}
            <div className="grid grid-cols-12 gap-4 p-4 hover:bg-slate-50 transition-colors">
              <div className="col-span-3 font-medium text-slate-900">Conditional Access (CA)</div>
              <div className="col-span-4 text-sm text-slate-600">
                Review CA policies to ensure MFA is required for all administrators. Check for overly broad exclusions (e.g., "Break Glass" accounts without monitoring).
              </div>
              <div className="col-span-3">
                <code className="block p-2 bg-slate-100 rounded text-xs font-mono text-slate-800 break-all">
                  Get-AzureADMSConditionalAccessPolicy
                </code>
              </div>
              <div className="col-span-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  Critical
                </span>
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-12 gap-4 p-4 hover:bg-slate-50 transition-colors">
              <div className="col-span-3 font-medium text-slate-900">Legacy Authentication</div>
              <div className="col-span-4 text-sm text-slate-600">
                Verify that legacy authentication protocols (POP, IMAP, SMTP Auth) are blocked tenant-wide to prevent password spray attacks.
              </div>
              <div className="col-span-3">
                <code className="block p-2 bg-slate-100 rounded text-xs font-mono text-slate-800 break-all">
                  Get-AzureADMSConditionalAccessPolicy | Where-Object &#123;$_.Conditions.ClientAppTypes -contains 'ExchangeActiveSync' -or $_.Conditions.ClientAppTypes -contains 'Other'&#125;
                </code>
              </div>
              <div className="col-span-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  Critical
                </span>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-12 gap-4 p-4 hover:bg-slate-50 transition-colors">
              <div className="col-span-3 font-medium text-slate-900">Privileged Identity Management</div>
              <div className="col-span-4 text-sm text-slate-600">
                Confirm Global Admin, Privileged Role Admin, and Security Admin roles require PIM activation with justification and MFA. Ensure permanent assignments are minimized.
              </div>
              <div className="col-span-3">
                <code className="block p-2 bg-slate-100 rounded text-xs font-mono text-slate-800 break-all">
                  Get-AzureADMSPrivilegeRoleAssignment
                </code>
              </div>
              <div className="col-span-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  High
                </span>
              </div>
            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-12 gap-4 p-4 hover:bg-slate-50 transition-colors">
              <div className="col-span-3 font-medium text-slate-900">App Registrations & Secrets</div>
              <div className="col-span-4 text-sm text-slate-600">
                Identify applications with highly privileged API permissions (e.g., RoleManagement.ReadWrite.Directory). Verify secret/certificate expiration dates and rotation practices.
              </div>
              <div className="col-span-3">
                <code className="block p-2 bg-slate-100 rounded text-xs font-mono text-slate-800 break-all">
                  Get-AzureADApplication | Select-Object DisplayName, PasswordCredentials, KeyCredentials
                </code>
              </div>
              <div className="col-span-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  High
                </span>
              </div>
            </div>

            {/* Row 5 */}
            <div className="grid grid-cols-12 gap-4 p-4 hover:bg-slate-50 transition-colors">
              <div className="col-span-3 font-medium text-slate-900">Guest User Lifecycle (B2B)</div>
              <div className="col-span-4 text-sm text-slate-600">
                Review external collaboration settings. Ensure guest users are subject to access reviews and inactive guests are automatically removed.
              </div>
              <div className="col-span-3">
                <code className="block p-2 bg-slate-100 rounded text-xs font-mono text-slate-800 break-all">
                  Get-AzureADUser -Filter "UserType eq 'Guest'"
                </code>
              </div>
              <div className="col-span-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Medium
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-6 w-6 text-emerald-400" />
          <h2 className="text-xl font-bold">Industry Best Practices</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-emerald-400 font-semibold mb-2">Break-Glass Accounts</h3>
            <p className="text-slate-300 text-sm">
              Maintain 2+ emergency access accounts. They should be excluded from Conditional Access MFA policies but heavily monitored via Azure Monitor alerts. Passwords should be split-knowledge and stored in physical safes or secure vaults.
            </p>
          </div>
          <div>
            <h3 className="text-emerald-400 font-semibold mb-2">Continuous Access Evaluation (CAE)</h3>
            <p className="text-slate-300 text-sm">
              Enable CAE to allow Entra ID to revoke access tokens in near real-time based on critical events (e.g., password reset, user location change, account disablement).
            </p>
          </div>
          <div>
            <h3 className="text-emerald-400 font-semibold mb-2">Identity Protection</h3>
            <p className="text-slate-300 text-sm">
              Implement user risk and sign-in risk policies. High-risk sign-ins should automatically require MFA or block access. High-risk users should be forced to perform a secure password reset.
            </p>
          </div>
          <div>
            <h3 className="text-emerald-400 font-semibold mb-2">Log Retention</h3>
            <p className="text-slate-300 text-sm">
              Entra ID default log retention is 30 days (P1/P2). Ensure sign-in and audit logs are exported to a SIEM (e.g., Microsoft Sentinel, Splunk) or Azure Storage Account for long-term retention (1+ years).
            </p>
          </div>
        </div>
      </div>

      {/* Continuous Auditing & Advanced Controls */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Continuous Auditing & Ecosystem Controls</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Continuous Auditing */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-sky-100 rounded-lg text-sky-600">
                <RefreshCw className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Continuous Auditing</h3>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Transition from point-in-time audits to continuous control monitoring using native Microsoft tooling.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" /> Monitor <strong>Azure AD Identity Protection</strong> for real-time user and sign-in risks.</li>
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" /> Ingest Entra ID diagnostic logs into <strong>Microsoft Sentinel</strong> with automated playbooks for PIM activations.</li>
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" /> Implement <strong>Continuous Access Evaluation (CAE)</strong> for immediate session revocation.</li>
            </ul>
          </div>

          {/* Infrastructure Controls */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <MonitorSmartphone className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Infrastructure Adoption</h3>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Ensure Microsoft security controls are uniformly applied across all infrastructure assets.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" /> Validate <strong>Defender for Servers / Endpoint</strong> coverage across all VMs and endpoints.</li>
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" /> Audit <strong>Azure Policy</strong> compliance states to ensure baseline security configurations are enforced.</li>
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" /> Check <strong>Azure Arc</strong> enrollment for on-premises and multi-cloud server management.</li>
            </ul>
          </div>

          {/* Shadow IT Remediation */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-rose-100 rounded-lg text-rose-600">
                <EyeOff className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Shadow IT Remediation</h3>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Identify and control unsanctioned applications accessing corporate data.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" /> Utilize <strong>Defender for Cloud Apps (MDA)</strong> to discover unsanctioned SaaS usage.</li>
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" /> Audit <strong>OAuth Consent Grants</strong> to identify malicious or overly permissive third-party apps.</li>
              <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" /> Review policies blocking unsanctioned apps at the endpoint via Defender network protection.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Advanced Deep Dives */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Advanced Deep Dives</h2>
        
        {/* Entra ID Advanced (Shadow Tenants) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-900">Entra ID Advanced (Shadow Tenants & Rogue Devices)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Identify unmanaged Entra ID tenants created by corporate users (Shadow Tenants) and rogue devices bypassing MDM controls.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li>Audit Entra ID Tenant Creation settings to ensure non-administrators are blocked from creating new tenants using their corporate identities.</li>
                <li>Query Entra ID for devices where <code>isManaged == false</code> or <code>trustType == 'AzureAdRegistered'</code> (BYOD) that have recently accessed corporate resources.</li>
                <li>Review "Cross-tenant access settings" for unauthorized B2B inbound/outbound syncs that could facilitate data exfiltration to Shadow Tenants.</li>
              </ul>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <h4 className="font-semibold text-amber-900 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-800 list-disc pl-5">
                <li><strong>Tenant Restriction Reconciliation:</strong> Verify that network proxies (SWG/Firewalls) are actively injecting the <code>Restrict-Access-To-Tenants</code> HTTP header. Without this, users can log into personal/shadow Entra ID tenants from corporate devices and exfiltrate data.</li>
                <li><strong>MDM Gap Analysis:</strong> Compare Entra ID device objects against the Intune/MDM device inventory. Devices present in Entra ID but missing from MDM are unmanaged endpoints accessing cloud apps, representing a significant Shadow IT hardware risk.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Microsoft Graph API Query (Device Trust):</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all">
                # Find unmanaged devices accessing the tenant<br/>
                GET https://graph.microsoft.com/v1.0/devices?$filter=isManaged eq false and approximateLastSignInDateTime ge 2024-01-01T00:00:00Z<br/>
                ?$select=displayName,operatingSystem,trustType,isManaged,approximateLastSignInDateTime
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* 100% Testing Advised */}
      <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Target className="h-6 w-6 text-red-600" />
          <h3 className="text-xl font-bold text-red-900">Areas Requiring 100% Population Testing</h3>
        </div>
        <p className="text-sm text-red-800 mb-4">
          For Fortune 100 environments, sampling is insufficient for highly privileged or critical control areas. The following domains <strong>must</strong> be tested across the entire population (100% coverage):
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg border border-red-100 shadow-sm">
            <h4 className="font-semibold text-slate-900 mb-1">1. Global & Privileged Administrators</h4>
            <p className="text-xs text-slate-600">100% verification that all Global Admin, Privileged Role Admin, and Security Admin accounts are tied to authorized personnel, use PIM, and enforce MFA.</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-red-100 shadow-sm">
            <h4 className="font-semibold text-slate-900 mb-1">2. Conditional Access Exclusions</h4>
            <p className="text-xs text-slate-600">100% review of all users, groups, and service principals excluded from core Conditional Access policies (e.g., MFA requirements, legacy auth blocking).</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-red-100 shadow-sm">
            <h4 className="font-semibold text-slate-900 mb-1">3. Break-Glass / Emergency Accounts</h4>
            <p className="text-xs text-slate-600">100% validation of emergency access accounts, ensuring passwords are rotated, stored securely, and monitoring alerts are active and untested.</p>
          </div>
          <div className="bg-white p-4 rounded-lg border border-red-100 shadow-sm">
            <h4 className="font-semibold text-slate-900 mb-1">4. High-Privilege Service Principals</h4>
            <p className="text-xs text-slate-600">100% audit of App Registrations and Enterprise Apps holding Directory.ReadWrite.All, RoleManagement.ReadWrite.Directory, or AppRoleAssignment.ReadWrite.All permissions.</p>
          </div>
        </div>
      </div>

      {/* References & Further Reading */}
      <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="h-6 w-6 text-slate-600" />
          <h3 className="text-xl font-bold text-slate-900">Vendor Documentation & Further Reading</h3>
        </div>
        <ul className="space-y-3">
          <li>
            <a href="https://learn.microsoft.com/en-us/entra/architecture/security-operations-introduction" target="_blank" rel="noopener noreferrer" className="text-sm text-sky-600 hover:text-sky-800 flex items-center gap-1.5 w-fit">
              Microsoft Entra security operations guide <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a href="https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access" target="_blank" rel="noopener noreferrer" className="text-sm text-sky-600 hover:text-sky-800 flex items-center gap-1.5 w-fit">
              Conditional Access architecture and deployment <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a href="https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure" target="_blank" rel="noopener noreferrer" className="text-sm text-sky-600 hover:text-sky-800 flex items-center gap-1.5 w-fit">
              What is Microsoft Entra Privileged Identity Management? <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a href="https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation" target="_blank" rel="noopener noreferrer" className="text-sm text-sky-600 hover:text-sky-800 flex items-center gap-1.5 w-fit">
              Continuous access evaluation in Microsoft Entra <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>
            <a href="https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps" target="_blank" rel="noopener noreferrer" className="text-sm text-sky-600 hover:text-sky-800 flex items-center gap-1.5 w-fit">
              Microsoft Defender for Cloud Apps overview <ExternalLink className="h-3 w-3" />
            </a>
          </li>
        </ul>
      </div>

    </div>
  );
}
