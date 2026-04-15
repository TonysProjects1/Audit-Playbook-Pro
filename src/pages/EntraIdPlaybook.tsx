import { AlertTriangle, CheckCircle2, Info, Shield, ShieldAlert, RefreshCw, MonitorSmartphone, EyeOff, Target, BookOpen, ExternalLink, FileText, Download } from 'lucide-react';

export function EntraIdPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <ShieldAlert className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Entra ID (Azure AD) Audit Playbook</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for Microsoft Entra ID (Azure AD). Focuses on programmatic detection of privileged role abuse, Conditional Access bypasses, and Service Principal vulnerabilities.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors">
          <div className="text-sm font-medium text-slate-500 mb-1 font-mono">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
            <span className="text-xl font-semibold text-slate-200">API & Telemetry Driven</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors">
          <div className="text-sm font-medium text-slate-500 mb-1 font-mono">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-200">Token Theft, App Consent Phishing</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/50 transition-colors">
          <div className="text-sm font-medium text-slate-500 mb-1 font-mono">Key Technologies</div>
          <div className="text-lg font-medium text-slate-200">Graph API, KQL, Sentinel</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Entra ID</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong className="text-slate-200">What it is:</strong> Microsoft Entra ID (formerly Azure AD) is a cloud-based identity and access management (IAM) solution. It serves as the identity backbone for Microsoft 365, Azure, and thousands of third-party SaaS applications via SSO.
          </p>
          <p>
            <strong className="text-slate-200">Auditor Context:</strong> Entra ID is fundamentally different from on-premises Active Directory. It relies on modern authentication protocols (SAML, OAuth 2.0, OIDC) rather than Kerberos or NTLM. Security in Entra ID is perimeter-less; it relies on <strong className="text-slate-200">Conditional Access</strong> to enforce Zero Trust principles based on user risk, device compliance, and location.
          </p>
          <p>
            <strong className="text-slate-200">Application Integration Architectures:</strong> Applications typically integrate with Entra ID using the following methods:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong className="text-slate-200">App Registrations (OAuth 2.0 / OIDC):</strong> Used for custom-developed applications or modern SaaS apps. They define how the app requests tokens and what API permissions (e.g., Microsoft Graph) it requires.</li>
            <li><strong className="text-slate-200">Enterprise Applications (SAML / SSO):</strong> The instantiation of an App Registration within a specific tenant, often used for configuring SAML-based Single Sign-On for third-party SaaS applications (like Salesforce or Workday).</li>
            <li><strong className="text-slate-200">Managed Identities:</strong> Automatically managed service principals used by Azure resources (like VMs or App Services) to authenticate to other Azure services (like Key Vault or SQL) without managing credentials in code.</li>
          </ul>
          <p>
            <strong className="text-slate-200">Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong className="text-slate-200">Token Theft & Phishing:</strong> Attackers bypassing MFA by stealing session tokens or using Adversary-in-the-Middle (AiTM) phishing frameworks.</li>
            <li><strong className="text-slate-200">App Consent Phishing:</strong> Tricking users into granting malicious third-party applications access to their corporate data (OAuth abuse).</li>
            <li><strong className="text-slate-200">Standing Privileges:</strong> Administrators retaining permanent Global Admin rights instead of using Just-In-Time (JIT) access via Privileged Identity Management (PIM).</li>
            <li><strong className="text-slate-200">Conditional Access Gaps:</strong> Misconfigured exclusions or failure to block legacy authentication protocols (like IMAP/POP3) which are highly susceptible to password spraying.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        {/* 1. Privileged Identity Management (PIM) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden hover:border-cyan-500/30 transition-colors">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Privileged Identity Management (PIM) & Role Assignments</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Audit Objective:</strong> Ensure 100% of highly privileged roles (e.g., Global Admin, Security Admin) are managed via PIM with active MFA and justification requirements, and detect any permanent (standing) assignments.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Approach:</strong> Programmatically extract all role assignments via Microsoft Graph API and cross-reference against the PIM eligible assignments list to find permanent or "Shadow" admins.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Why this works:</strong> Manual review of the Entra ID portal is prone to missing nested group assignments or newly created custom roles. API extraction ensures every single assignment is evaluated against the PIM baseline.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong className="text-slate-300">Role Extraction:</strong> Query the Graph API for all active directory role assignments.</li>
                <li><strong className="text-slate-300">PIM Reconciliation:</strong> Compare active assignments against PIM eligibility schedules. Any active assignment without a corresponding PIM schedule is a permanent standing privilege.</li>
                <li><strong className="text-slate-300">Alerting:</strong> Trigger an alert for any standing assignment to a Tier 0 role (Global Admin, Privileged Role Admin).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">Microsoft Graph API Query (Role Assignments):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 break-all mb-3 shadow-inner">
                # Fetch all active role assignments<br/>
                GET https://graph.microsoft.com/v1.0/roleManagement/directory/roleAssignments?$expand=principal,roleDefinition<br/><br/>
                # Fetch PIM eligible assignments<br/>
                GET https://graph.microsoft.com/v1.0/roleManagement/directory/roleEligibilitySchedules
              </code>
              <div className="bg-slate-950 p-3 rounded-sm border border-slate-800 text-sm text-slate-400">
                <strong className="text-slate-300">Query Concept:</strong> These endpoints extract the actual active role assignments and the PIM eligibility schedules. By diffing the two datasets, auditors can mathematically prove which users have bypassed PIM to obtain standing privileges.<br/><br/>
                <strong className="text-slate-300">Enterprise Assumptions:</strong> Assumes the auditor's service principal or account has <code>RoleManagement.Read.Directory</code> permissions. Assumes Entra ID P2 licenses are deployed for PIM functionality.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Conditional Access & Legacy Auth */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden hover:border-emerald-500/30 transition-colors">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Shield className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Conditional Access & Legacy Authentication Telemetry</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Audit Objective:</strong> Continuously verify that Conditional Access (CA) policies are actively blocking legacy authentication and enforcing MFA, without overly broad exclusions.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Approach:</strong> Analyze Entra ID Sign-in logs via KQL in Microsoft Sentinel to detect any successful authentications using legacy protocols or bypassing CA policies due to exclusions.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Why this works:</strong> Reviewing CA policy configuration is theoretical; analyzing the actual sign-in telemetry proves whether the policies are effectively blocking threats in reality and highlights misconfigured exclusions.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong className="text-slate-300">Log Aggregation:</strong> Ensure Entra ID Sign-in logs are forwarded to a Log Analytics Workspace / Microsoft Sentinel.</li>
                <li><strong className="text-slate-300">Event Correlation:</strong> Query for successful sign-ins where the <code>clientAppUsed</code> indicates a legacy protocol (e.g., IMAP, POP, Exchange ActiveSync).</li>
                <li><strong className="text-slate-300">Exclusion Analysis:</strong> Query for sign-ins where CA policies were "Not Applied" to identify active exclusions and verify they match approved break-glass accounts.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">KQL Query (Microsoft Sentinel - Legacy Auth Success):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 break-all mb-3 shadow-inner">
                SigninLogs<br/>
                | where ResultType == 0 // Success<br/>
                | where ClientAppUsed in ("Exchange ActiveSync", "IMAP4", "POP3", "SMTP", "Other clients")<br/>
                | summarize Count=count(), Latest=max(TimeGenerated) by UserPrincipalName, ClientAppUsed, IPAddress<br/>
                | sort by Count desc
              </code>
              <div className="bg-slate-950 p-3 rounded-sm border border-slate-800 text-sm text-slate-400">
                <strong className="text-slate-300">Query Concept:</strong> This Kusto Query Language (KQL) script searches the SigninLogs table for successful authentications utilizing legacy protocols that do not support modern MFA. Any results indicate a failure or bypass in the tenant's Conditional Access baseline.<br/><br/>
                <strong className="text-slate-300">Enterprise Assumptions:</strong> Assumes Entra ID diagnostic settings are configured to send SigninLogs to a Log Analytics Workspace.
              </div>
            </div>
          </div>
        </div>

        {/* 3. App Registrations & Service Principals */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden hover:border-rose-500/30 transition-colors">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Target className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. App Registrations & Service Principal Abuse</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Audit Objective:</strong> Detect over-privileged App Registrations and Enterprise Applications (e.g., those with <code>RoleManagement.ReadWrite.Directory</code>) and monitor for credential/secret modifications.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Approach:</strong> Automate the extraction of all service principals and their assigned Microsoft Graph application permissions, flagging any that hold Tier 0 equivalent rights.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Why this works:</strong> Attackers use service principals for persistence because they bypass MFA and are rarely monitored. Automated permission auditing is the only way to track thousands of apps in a large tenant and prevent lateral movement.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong className="text-slate-300">Extraction:</strong> Query the Graph API for all service principals and their <code>appRoleAssignments</code>.</li>
                <li><strong className="text-slate-300">Risk Scoring:</strong> Cross-reference the assigned roles against a list of critical Graph API permissions (e.g., <code>AppRoleAssignment.ReadWrite.All</code>, <code>Directory.ReadWrite.All</code>).</li>
                <li><strong className="text-slate-300">Credential Audit:</strong> Check the <code>keyCredentials</code> and <code>passwordCredentials</code> arrays for secrets nearing expiration or newly added secrets (potential backdoor).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">PowerShell Snippet (High-Privilege App Detection):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 break-all mb-3 shadow-inner">
                # Using Microsoft.Graph module<br/>
                $CriticalRoles = @("RoleManagement.ReadWrite.Directory", "AppRoleAssignment.ReadWrite.All")<br/>
                $ServicePrincipals = Get-MgServicePrincipal -Property Id, DisplayName, AppRoles<br/><br/>
                foreach ($sp in $ServicePrincipals) &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;$assignments = Get-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $sp.Id<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;# Logic to match $assignments against $CriticalRoles and flag the SP<br/>
                &#125;
              </code>
              <div className="bg-slate-950 p-3 rounded-sm border border-slate-800 text-sm text-slate-400">
                <strong className="text-slate-300">Query Concept:</strong> Iterates through all Service Principals in the tenant and retrieves their App Role Assignments. It flags any application that has been granted permissions capable of modifying the directory or assigning roles, which are Tier 0 equivalent privileges.<br/><br/>
                <strong className="text-slate-300">Enterprise Assumptions:</strong> Assumes the auditor has <code>Application.Read.All</code> permissions. In a Fortune 100, this script must handle pagination gracefully due to the massive volume of service principals.
              </div>
            </div>
          </div>
        </div>

        {/* 4. Shadow Tenants & Rogue Devices */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden hover:border-fuchsia-500/30 transition-colors">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <MonitorSmartphone className="h-6 w-6 text-fuchsia-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">4. Shadow Tenants & Rogue Devices</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Audit Objective:</strong> Identify unmanaged Entra ID tenants created by corporate users (Shadow Tenants) and rogue devices bypassing MDM controls.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Approach:</strong> Compare Entra ID device objects against the Intune/MDM device inventory and analyze network proxy logs for <code>Restrict-Access-To-Tenants</code> header absence.
              </p>
              <p className="text-sm text-slate-400">
                <strong className="text-slate-200">Why this works:</strong> Users may create free Entra ID tenants to bypass corporate policies or exfiltrate data. Reconciling device trust and enforcing tenant restrictions at the network layer prevents corporate identities from being used in unauthorized tenants.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong className="text-slate-300">Device Extraction:</strong> Query Entra ID for devices where <code>isManaged == false</code> or <code>trustType == 'AzureAdRegistered'</code> (BYOD) that have recently accessed corporate resources.</li>
                <li><strong className="text-slate-300">MDM Gap Analysis:</strong> Compare Entra ID device objects against the Intune/MDM device inventory. Devices present in Entra ID but missing from MDM are unmanaged endpoints.</li>
                <li><strong className="text-slate-300">Tenant Restriction Check:</strong> Verify that network proxies (SWG/Firewalls) are actively injecting the <code>Restrict-Access-To-Tenants</code> HTTP header.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-200 mb-2 text-sm font-mono">Microsoft Graph API Query (Device Trust):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 break-all mb-3 shadow-inner">
                # Find unmanaged devices accessing the tenant<br/>
                GET https://graph.microsoft.com/v1.0/devices?$filter=isManaged eq false and approximateLastSignInDateTime ge 2024-01-01T00:00:00Z<br/>
                &$select=displayName,operatingSystem,trustType,isManaged,approximateLastSignInDateTime
              </code>
              <div className="bg-slate-950 p-3 rounded-sm border border-slate-800 text-sm text-slate-400">
                <strong className="text-slate-300">Query Concept:</strong> This Graph API call filters the device directory for endpoints that are not managed by MDM (<code>isManaged eq false</code>) but have a recent sign-in timestamp, indicating active rogue devices accessing corporate cloud resources.<br/><br/>
                <strong className="text-slate-300">Enterprise Assumptions:</strong> Assumes Intune or a third-party MDM is integrated with Entra ID for device compliance state syncing.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Corpus of Best Practices */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-2">
          <Shield className="h-6 w-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Corpus of Best Practices</h2>
        </div>
        <p className="text-sm text-slate-400 mb-6">
          The following configurations represent critical security baselines for Entra ID. These settings should be explicitly verified during an audit. Deviations must be formally risk-accepted by leadership.
        </p>

        <div className="grid grid-cols-1 gap-4">
          {/* Practice 1 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Block Legacy Authentication</h3>
              <p className="text-sm text-slate-400 mb-3">
                Legacy authentication protocols (e.g., POP, IMAP, SMTP) do not support modern Multi-Factor Authentication (MFA). They are the primary vector for password spraying and credential stuffing attacks. A Conditional Access policy must be configured to block these protocols tenant-wide.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">Attackers can bypass MFA entirely by authenticating via legacy endpoints, leading to immediate account compromise if a password is guessed or leaked.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1 font-mono"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-300 mt-1">Review Conditional Access policies. Verify a policy exists where "Client apps" includes "Exchange ActiveSync" and "Other clients", and the "Grant" control is set to "Block access". Corroborate by querying <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">SigninLogs</code> in Sentinel for <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">ClientAppUsed</code> matching legacy protocols with a <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">ResultType == 0</code> (Success).</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/entra/identity/conditional-access/block-legacy-authentication" target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Block legacy authentication <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Practice 2 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Maintain Emergency Access (Break-Glass) Accounts</h3>
              <p className="text-sm text-slate-400 mb-3">
                Organizations must maintain two or more emergency access accounts assigned the Global Administrator role. These accounts must be excluded from Conditional Access MFA policies to prevent tenant lockout if the primary MFA provider or network experiences an outage.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">Complete loss of tenant access (tenant lockout) during a Microsoft MFA outage or a misconfigured Conditional Access policy that blocks all administrators.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1 font-mono"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-300 mt-1">Identify designated break-glass accounts. Verify they hold the Global Administrator role. Inspect all Conditional Access policies to ensure these specific accounts are explicitly excluded. Verify Azure Monitor alerts are configured to trigger a high-severity incident if these accounts successfully log in.</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access" target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Manage emergency access accounts <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Practice 3 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Restrict User Consent to Applications</h3>
              <p className="text-sm text-slate-400 mb-3">
                By default, users can grant third-party applications access to their corporate data (e.g., reading emails, accessing files). This must be restricted so that users can only consent to apps from verified publishers or apps requiring low-impact permissions. High-impact apps must require admin consent.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">Illicit consent grants (OAuth Phishing). Attackers trick users into granting a malicious app access to their mailbox, allowing data exfiltration without ever stealing a password or bypassing MFA.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1 font-mono"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-300 mt-1">Navigate to <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">Entra ID &gt; Enterprise applications &gt; Consent and permissions</code>. Verify "User consent for applications" is set to "Do not allow user consent" or restricted to verified publishers. Query Graph API for existing Service Principals with high-impact delegated permissions (e.g., <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">Mail.Read</code>) granted by non-admin users.</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent" target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Configure how users consent to applications <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Practice 4 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4 hover:border-cyan-500/30 transition-colors">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Implement Continuous Access Evaluation (CAE)</h3>
              <p className="text-sm text-slate-400 mb-3">
                CAE allows Entra ID to revoke active access tokens in near real-time based on critical security events (e.g., password reset, user location change, account disablement), rather than waiting for the token to naturally expire (typically 1 hour).
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider font-mono">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">If an employee is terminated or an account is compromised, the attacker or former employee can continue accessing corporate resources for up to an hour until the access token expires.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1 font-mono"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-300 mt-1">Navigate to <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">Entra ID &gt; Security &gt; Continuous access evaluation</code>. Verify CAE is enabled (Strict enforcement preferred). Review Sign-in logs, filtering for <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">IsInteractive == false</code>, and check the <code className="text-emerald-400 bg-black px-1 py-0.5 rounded">ContinuousAccessEvaluation</code> details in the authentication context to confirm token revocation events are actively processing.</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation" target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Continuous access evaluation <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Reporting & Open-Source Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Reporting & Open-Source Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Native Reporting */}
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Platform Reports</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong className="text-slate-200">Entra ID Sign-in & Audit Logs:</strong> The foundational native reports. Can be exported to CSV directly from the portal for point-in-time audits, or streamed to Log Analytics for continuous KQL querying.</li>
              <li><strong className="text-slate-200">Identity Protection Risk Reports:</strong> Native dashboards (requires P2) detailing "Risky Users" and "Risky Sign-ins" based on Microsoft's threat intelligence (e.g., impossible travel, anonymous IP).</li>
              <li><strong className="text-slate-200">Microsoft Secure Score:</strong> Provides a quantifiable posture score for Identity, recommending native actions like enforcing MFA or blocking legacy authentication.</li>
              <li><strong className="text-slate-200">Access Reviews:</strong> Native P2 feature to generate compliance reports proving that managers or resource owners have periodically recertified access for guests and privileged users.</li>
            </ul>
          </div>

          {/* Open-Source Tools */}
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/30 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Open-Source & Free Tools</h3>
            </div>
            <p className="text-xs text-slate-500 mb-3 font-mono">High-impact tools for audit departments with limited budgets:</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong className="text-slate-200">CISA ScubaGear:</strong> An open-source assessment tool developed by CISA that evaluates a Microsoft 365 / Entra ID tenant against CISA's secure configuration baselines, outputting an HTML report.</li>
              <li><strong className="text-slate-200">Maester:</strong> A rapidly growing open-source PowerShell test automation framework specifically built for Microsoft 365 and Entra ID security auditing.</li>
              <li><strong className="text-slate-200">AzureHound:</strong> The cloud counterpart to BloodHound. Collects data from Entra ID and Azure Resource Manager to map out complex, hidden privilege escalation paths in the cloud.</li>
              <li><strong className="text-slate-200">ROADtools:</strong> The Rogue Office 365 and Azure (Active) Directory tools. A framework to dump Entra ID data into a local database for deep-dive offline analysis.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
