import { AlertTriangle, CheckCircle2, Info, Shield, ShieldAlert, RefreshCw, MonitorSmartphone, EyeOff, Target, BookOpen, ExternalLink, FileText, Download } from 'lucide-react';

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
          Deep-dive continuous auditing procedures for Microsoft Entra ID (Azure AD). Focuses on programmatic detection of privileged role abuse, Conditional Access bypasses, and Service Principal vulnerabilities.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-slate-600"></div>
            <span className="text-xl font-semibold text-slate-900">API & Telemetry Driven</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-900">Token Theft, App Consent Phishing</div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-900">Graph API, KQL, Sentinel</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-sky-600" />
          <h2 className="text-xl font-bold text-slate-900">Platform Overview: Entra ID</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-700">
          <p>
            <strong>What it is:</strong> Microsoft Entra ID (formerly Azure AD) is a cloud-based identity and access management (IAM) solution. It serves as the identity backbone for Microsoft 365, Azure, and thousands of third-party SaaS applications via SSO.
          </p>
          <p>
            <strong>Auditor Context:</strong> Entra ID is fundamentally different from on-premises Active Directory. It relies on modern authentication protocols (SAML, OAuth 2.0, OIDC) rather than Kerberos or NTLM. Security in Entra ID is perimeter-less; it relies on <strong>Conditional Access</strong> to enforce Zero Trust principles based on user risk, device compliance, and location.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Token Theft & Phishing:</strong> Attackers bypassing MFA by stealing session tokens or using Adversary-in-the-Middle (AiTM) phishing frameworks.</li>
            <li><strong>App Consent Phishing:</strong> Tricking users into granting malicious third-party applications access to their corporate data (OAuth abuse).</li>
            <li><strong>Standing Privileges:</strong> Administrators retaining permanent Global Admin rights instead of using Just-In-Time (JIT) access via Privileged Identity Management (PIM).</li>
            <li><strong>Conditional Access Gaps:</strong> Misconfigured exclusions or failure to block legacy authentication protocols (like IMAP/POP3) which are highly susceptible to password spraying.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Continuous Auditing Solutions (100% Coverage)</h2>

        {/* 1. Privileged Identity Management (PIM) */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Privileged Identity Management (PIM) & Role Assignments</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-600">
                <strong>Audit Objective:</strong> Ensure 100% of highly privileged roles (e.g., Global Admin, Security Admin) are managed via PIM with active MFA and justification requirements, and detect any permanent (standing) assignments.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Approach:</strong> Programmatically extract all role assignments via Microsoft Graph API and cross-reference against the PIM eligible assignments list to find permanent or "Shadow" admins.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Why this works:</strong> Manual review of the Entra ID portal is prone to missing nested group assignments or newly created custom roles. API extraction ensures every single assignment is evaluated against the PIM baseline.
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Role Extraction:</strong> Query the Graph API for all active directory role assignments.</li>
                <li><strong>PIM Reconciliation:</strong> Compare active assignments against PIM eligibility schedules. Any active assignment without a corresponding PIM schedule is a permanent standing privilege.</li>
                <li><strong>Alerting:</strong> Trigger an alert for any standing assignment to a Tier 0 role (Global Admin, Privileged Role Admin).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Microsoft Graph API Query (Role Assignments):</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                # Fetch all active role assignments<br/>
                GET https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments?$expand=principal,roleDefinition<br/><br/>
                # Fetch PIM eligible assignments<br/>
                GET https://graph.microsoft.com/v1.0/roleManagement/directory/roleEligibilitySchedules
              </code>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-700">
                <strong>Query Concept:</strong> These endpoints extract the actual active role assignments and the PIM eligibility schedules. By diffing the two datasets, auditors can mathematically prove which users have bypassed PIM to obtain standing privileges.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes the auditor's service principal or account has <code>RoleManagement.Read.Directory</code> permissions. Assumes Entra ID P2 licenses are deployed for PIM functionality.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Conditional Access & Legacy Auth */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Shield className="h-6 w-6 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Conditional Access & Legacy Authentication Telemetry</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-600">
                <strong>Audit Objective:</strong> Continuously verify that Conditional Access (CA) policies are actively blocking legacy authentication and enforcing MFA, without overly broad exclusions.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Approach:</strong> Analyze Entra ID Sign-in logs via KQL in Microsoft Sentinel to detect any successful authentications using legacy protocols or bypassing CA policies due to exclusions.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Why this works:</strong> Reviewing CA policy configuration is theoretical; analyzing the actual sign-in telemetry proves whether the policies are effectively blocking threats in reality and highlights misconfigured exclusions.
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Log Aggregation:</strong> Ensure Entra ID Sign-in logs are forwarded to a Log Analytics Workspace / Microsoft Sentinel.</li>
                <li><strong>Event Correlation:</strong> Query for successful sign-ins where the <code>clientAppUsed</code> indicates a legacy protocol (e.g., IMAP, POP, Exchange ActiveSync).</li>
                <li><strong>Exclusion Analysis:</strong> Query for sign-ins where CA policies were "Not Applied" to identify active exclusions and verify they match approved break-glass accounts.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">KQL Query (Microsoft Sentinel - Legacy Auth Success):</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                SigninLogs<br/>
                | where ResultType == 0 // Success<br/>
                | where ClientAppUsed in ("Exchange ActiveSync", "IMAP4", "POP3", "SMTP", "Other clients")<br/>
                | summarize Count=count(), Latest=max(TimeGenerated) by UserPrincipalName, ClientAppUsed, IPAddress<br/>
                | sort by Count desc
              </code>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-700">
                <strong>Query Concept:</strong> This Kusto Query Language (KQL) script searches the SigninLogs table for successful authentications utilizing legacy protocols that do not support modern MFA. Any results indicate a failure or bypass in the tenant's Conditional Access baseline.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes Entra ID diagnostic settings are configured to send SigninLogs to a Log Analytics Workspace.
              </div>
            </div>
          </div>
        </div>

        {/* 3. App Registrations & Service Principals */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Target className="h-6 w-6 text-rose-600" />
            <h3 className="text-lg font-semibold text-slate-900">3. App Registrations & Service Principal Abuse</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-600">
                <strong>Audit Objective:</strong> Detect over-privileged App Registrations and Enterprise Applications (e.g., those with <code>RoleManagement.ReadWrite.Directory</code>) and monitor for credential/secret modifications.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Approach:</strong> Automate the extraction of all service principals and their assigned Microsoft Graph application permissions, flagging any that hold Tier 0 equivalent rights.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Why this works:</strong> Attackers use service principals for persistence because they bypass MFA and are rarely monitored. Automated permission auditing is the only way to track thousands of apps in a large tenant and prevent lateral movement.
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Extraction:</strong> Query the Graph API for all service principals and their <code>appRoleAssignments</code>.</li>
                <li><strong>Risk Scoring:</strong> Cross-reference the assigned roles against a list of critical Graph API permissions (e.g., <code>AppRoleAssignment.ReadWrite.All</code>, <code>Directory.ReadWrite.All</code>).</li>
                <li><strong>Credential Audit:</strong> Check the <code>keyCredentials</code> and <code>passwordCredentials</code> arrays for secrets nearing expiration or newly added secrets (potential backdoor).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">PowerShell Snippet (High-Privilege App Detection):</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                # Using Microsoft.Graph module<br/>
                $CriticalRoles = @("RoleManagement.ReadWrite.Directory", "AppRoleAssignment.ReadWrite.All")<br/>
                $ServicePrincipals = Get-MgServicePrincipal -Property Id, DisplayName, AppRoles<br/><br/>
                foreach ($sp in $ServicePrincipals) &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;$assignments = Get-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $sp.Id<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;# Logic to match $assignments against $CriticalRoles and flag the SP<br/>
                &#125;
              </code>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-700">
                <strong>Query Concept:</strong> Iterates through all Service Principals in the tenant and retrieves their App Role Assignments. It flags any application that has been granted permissions capable of modifying the directory or assigning roles, which are Tier 0 equivalent privileges.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes the auditor has <code>Application.Read.All</code> permissions. In a Fortune 100, this script must handle pagination gracefully due to the massive volume of service principals.
              </div>
            </div>
          </div>
        </div>

        {/* 4. Shadow Tenants & Rogue Devices */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <MonitorSmartphone className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">4. Shadow Tenants & Rogue Devices</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-600">
                <strong>Audit Objective:</strong> Identify unmanaged Entra ID tenants created by corporate users (Shadow Tenants) and rogue devices bypassing MDM controls.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Approach:</strong> Compare Entra ID device objects against the Intune/MDM device inventory and analyze network proxy logs for <code>Restrict-Access-To-Tenants</code> header absence.
              </p>
              <p className="text-sm text-slate-600">
                <strong>Why this works:</strong> Users may create free Entra ID tenants to bypass corporate policies or exfiltrate data. Reconciling device trust and enforcing tenant restrictions at the network layer prevents corporate identities from being used in unauthorized tenants.
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Device Extraction:</strong> Query Entra ID for devices where <code>isManaged == false</code> or <code>trustType == 'AzureAdRegistered'</code> (BYOD) that have recently accessed corporate resources.</li>
                <li><strong>MDM Gap Analysis:</strong> Compare Entra ID device objects against the Intune/MDM device inventory. Devices present in Entra ID but missing from MDM are unmanaged endpoints.</li>
                <li><strong>Tenant Restriction Check:</strong> Verify that network proxies (SWG/Firewalls) are actively injecting the <code>Restrict-Access-To-Tenants</code> HTTP header.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Microsoft Graph API Query (Device Trust):</h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                # Find unmanaged devices accessing the tenant<br/>
                GET https://graph.microsoft.com/v1.0/devices?$filter=isManaged eq false and approximateLastSignInDateTime ge 2024-01-01T00:00:00Z<br/>
                &$select=displayName,operatingSystem,trustType,isManaged,approximateLastSignInDateTime
              </code>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-700">
                <strong>Query Concept:</strong> This Graph API call filters the device directory for endpoints that are not managed by MDM (<code>isManaged eq false</code>) but have a recent sign-in timestamp, indicating active rogue devices accessing corporate cloud resources.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes Intune or a third-party MDM is integrated with Entra ID for device compliance state syncing.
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

      {/* 100% Testing Advised */}
      <div className="mt-12 bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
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

      {/* Reporting & Open-Source Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Reporting & Open-Source Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Native Reporting */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Native Platform Reports</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              <li><strong>Entra ID Sign-in & Audit Logs:</strong> The foundational native reports. Can be exported to CSV directly from the portal for point-in-time audits, or streamed to Log Analytics for continuous KQL querying.</li>
              <li><strong>Identity Protection Risk Reports:</strong> Native dashboards (requires P2) detailing "Risky Users" and "Risky Sign-ins" based on Microsoft's threat intelligence (e.g., impossible travel, anonymous IP).</li>
              <li><strong>Microsoft Secure Score:</strong> Provides a quantifiable posture score for Identity, recommending native actions like enforcing MFA or blocking legacy authentication.</li>
              <li><strong>Access Reviews:</strong> Native P2 feature to generate compliance reports proving that managers or resource owners have periodically recertified access for guests and privileged users.</li>
            </ul>
          </div>

          {/* Open-Source Tools */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Open-Source & Free Tools</h3>
            </div>
            <p className="text-xs text-slate-500 mb-3">High-impact tools for audit departments with limited budgets:</p>
            <ul className="space-y-3 text-sm text-slate-700">
              <li><strong>CISA ScubaGear:</strong> An open-source assessment tool developed by CISA that evaluates a Microsoft 365 / Entra ID tenant against CISA's secure configuration baselines, outputting an HTML report.</li>
              <li><strong>Maester:</strong> A rapidly growing open-source PowerShell test automation framework specifically built for Microsoft 365 and Entra ID security auditing.</li>
              <li><strong>AzureHound:</strong> The cloud counterpart to BloodHound. Collects data from Entra ID and Azure Resource Manager to map out complex, hidden privilege escalation paths in the cloud.</li>
              <li><strong>ROADtools:</strong> The Rogue Office 365 and Azure (Active) Directory tools. A framework to dump Entra ID data into a local database for deep-dive offline analysis.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
