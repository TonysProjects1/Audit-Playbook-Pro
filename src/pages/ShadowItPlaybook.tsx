import { EyeOff, CheckCircle2, Shield, ShieldAlert, Network, MonitorSmartphone, Key, Cloud, Database, RefreshCw, Server, Info, FileText, Download } from 'lucide-react';

export function ShadowItPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <EyeOff className="h-8 w-8 text-rose-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Shadow IT & Unsanctioned Apps Playbook</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive audit procedures for detecting, monitoring, and remediating Shadow IT. Focuses on Fortune 100 enterprise platforms including Secure Web Gateways (Zscaler), EDR (CrowdStrike), CASB (MDA/Netskope), and Identity (Okta/Entra ID).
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
          <div className="text-lg font-medium text-slate-100">Data Exfiltration, OAuth Abuse</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">100% Log Analytics / Query Based</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Shadow IT</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Shadow IT refers to IT systems, devices, software, applications, and services used without explicit IT department approval.
          </p>
          <p>
            <strong>Auditor Context:</strong> The explosion of SaaS and Generative AI has made Shadow IT the primary vector for accidental data leakage. Traditional network perimeters cannot stop a user from uploading sensitive data to a personal Dropbox or pasting source code into an unsanctioned AI tool.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Data Exfiltration:</strong> Sensitive data uploaded to unmanaged cloud storage.</li>
            <li><strong>OAuth Abuse:</strong> Users granting malicious or overly permissive third-party apps access to their corporate email or files.</li>
            <li><strong>Compliance Violations:</strong> Regulated data (PII, PHI) stored in systems that lack required security controls or data processing agreements.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy by Platform */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Platform-Specific Testing Strategies</h2>
        
        {/* 1. Secure Web Gateway (Zscaler / Palo Alto) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Network className="h-6 w-6 text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Secure Web Gateway (Zscaler ZIA / Palo Alto Prisma)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Identify high-volume data exfiltration to unsanctioned cloud storage or generative AI platforms bypassing corporate DLP controls.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Extract SWG logs for the past 90 days focusing on categories: <code>Online Storage</code>, <code>Generative AI</code>, and <code>Freeware</code>.</li>
                <li>Filter out sanctioned corporate applications (e.g., OneDrive, corporate ChatGPT Enterprise).</li>
                <li>Analyze for "low and slow" exfiltration (e.g., consistent daily drip uploads of 5-10MB) in addition to massive one-time spikes.</li>
              </ul>
            </div>
            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-300 list-disc pl-5">
                <li><strong>Coverage Gap Analysis:</strong> Compare SWG active user/device counts against Active Directory or MDM active counts. Devices missing from SWG logs are bypassing the proxy (e.g., broken PAC files, disabled agents) and represent a massive Shadow IT blind spot.</li>
                <li><strong>Log Interpretation:</strong> Ensure the audit differentiates between <code>action=allowed</code> and <code>action=blocked</code>. High volumes of blocked traffic indicate controls are working, but may highlight a need for user education.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Splunk SPL Query (Zscaler NSS Logs):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all">
                index=zscaler sourcetype=zscalernss action=allowed urlcategory IN ("Online Storage", "File Sharing") url!="*sharepoint.com" url!="*onedrive.live.com" <br/>
                | stats sum(bytes_out) as total_upload_bytes by user, urlclass, url <br/>
                | where total_upload_bytes &gt; 104857600 <br/>
                | sort - total_upload_bytes
              </code>
            </div>
          </div>
        </div>

        {/* 2. Endpoint Detection & Response (CrowdStrike / MDE) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <MonitorSmartphone className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. EDR & Endpoint (CrowdStrike Falcon / MS Defender)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Detect execution of unauthorized portable executables, unapproved VPN clients, and rogue sync agents that bypass network controls.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Query EDR telemetry for process executions running from <code>%AppData%</code>, <code>%Temp%</code>, or USB drives (common for portable apps).</li>
                <li>Cross-reference executed file hashes against known Shadow IT tools (e.g., NordVPN, WhatsApp Desktop, unauthorized password managers).</li>
                <li>Verify that EDR Application Control / AppLocker policies are actively blocking known bad hashes rather than just alerting.</li>
              </ul>
            </div>
            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-300 list-disc pl-5">
                <li><strong>Agent Health Reconciliation:</strong> Export active computer objects from Active Directory/Entra ID and cross-reference them against the EDR console. Devices without a healthy EDR sensor are unmonitored and high-risk for Shadow IT execution.</li>
                <li><strong>Browser Extensions:</strong> EDRs often miss malicious or unsanctioned browser extensions (e.g., grammar checkers, unauthorized AI summarizers) which can read all page data. Audit browser management policies (Chrome Enterprise/Edge) to ensure extension allowlisting is enforced.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">CrowdStrike Falcon LogScale Query:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all">
                #event_simpleName=ProcessRollup2 <br/>
                | FileName IN ("nordvpn.exe", "dropbox.exe", "telegram.exe", "tor.exe") <br/>
                | FilePath="*\\AppData\\Local\\*" OR FilePath="*\\Temp\\*" <br/>
                | groupBy([ComputerName, UserName, FileName], function=count()) <br/>
                | sort(count, order=desc)
              </code>
            </div>
          </div>
        </div>

        {/* 3. Identity & OAuth (Entra ID / Okta) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-amber-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Identity & OAuth (Entra ID / Okta)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Identify "Shadow Identity" where users grant third-party SaaS applications access to corporate data (email, files) via OAuth without security review.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Extract all active OAuth consent grants across the tenant.</li>
                <li>Filter for high-risk scopes: <code>Mail.ReadWrite</code>, <code>Files.ReadWrite.All</code>, <code>Directory.AccessAsUser.All</code>.</li>
                <li>Identify applications published by unverified publishers or lacking admin consent workflow approvals.</li>
                <li><strong>100% Testing:</strong> Verify tenant settings restrict users from consenting to apps accessing company data on their behalf.</li>
              </ul>
            </div>
            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-300 list-disc pl-5">
                <li><strong>TPRM Reconciliation:</strong> Export all Enterprise Apps and OAuth grants from Entra ID and perform a VLOOKUP/join against the official Third-Party Risk Management (TPRM) database. Any app with active tokens that lacks a TPRM vendor profile is unvetted Shadow IT.</li>
                <li><strong>Delegated vs. Application Permissions:</strong> Ensure the audit differentiates between <em>Delegated</em> permissions (acting as the user) and <em>Application</em> permissions (background service acting on the whole tenant). Application permissions like <code>Mail.Read</code> are significantly higher risk.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Microsoft Graph API Query (KQL via Sentinel):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all">
                AuditLogs <br/>
                | where OperationName == "Consent to application" <br/>
                | extend AppName = tostring(TargetResources[0].displayName) <br/>
                | extend Scopes = tostring(parse_json(tostring(TargetResources[0].modifiedProperties))[0].newValue) <br/>
                | where Scopes has_any ("Files.ReadWrite.All", "Mail.Read", "offline_access") <br/>
                | project TimeGenerated, InitiatedBy.user.userPrincipalName, AppName, Scopes
              </code>
            </div>
          </div>
        </div>

        {/* 4. CASB (Defender for Cloud Apps / Netskope) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Cloud className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">4. CASB (Defender for Cloud Apps / Netskope)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Validate that the Cloud Access Security Broker (CASB) is actively discovering, scoring, and blocking high-risk Shadow IT applications.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Review the CASB Cloud Discovery dashboard. Verify log ingestion from all primary firewalls/SWGs is active and parsing correctly.</li>
                <li>Audit automated App Control Policies. Ensure apps with a risk score &lt; 4 (out of 10) are automatically tagged as "Unsanctioned".</li>
                <li>Verify the integration between CASB and EDR (e.g., MDA to MDE integration) to ensure "Unsanctioned" tags automatically propagate to endpoint blocklists.</li>
              </ul>
            </div>
            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-300 list-disc pl-5">
                <li><strong>CMDB / SAM Reconciliation:</strong> Export the top 100 most-used cloud apps from the CASB Discovery dashboard and cross-reference them against the Configuration Management Database (CMDB) or Software Asset Management (SAM) tool. High-usage apps without formal IT ownership indicate decentralized, unmanaged procurement.</li>
                <li><strong>Risk Score Overrides:</strong> Audit the CASB for custom risk score overrides. IT teams sometimes manually inflate a vendor's risk score to bypass automated blocking policies without formally remediating the underlying security gaps.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Audit Verification Check (MDA):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all">
                1. Navigate to Microsoft Defender XDR &gt; Cloud Apps &gt; Policies &gt; Policy management.<br/>
                2. Locate policy: "Block apps with risk score &lt; 4".<br/>
                3. Verify Action is set to: "Tag app as unsanctioned".<br/>
                4. Navigate to Settings &gt; Cloud Apps &gt; Cloud Discovery &gt; Microsoft Defender for Endpoint.<br/>
                5. Verify "Enforce app access" is ENABLED.
              </code>
            </div>
          </div>
        </div>

      </div>

      {/* Remediation Best Practices */}
      <div className="bg-slate-900 rounded-sm p-6 text-white shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Shield className="h-6 w-6 text-rose-400" />
          <h2 className="text-xl font-bold font-mono">Shadow IT Remediation & Governance</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-rose-400 font-semibold mb-2 font-mono">The "Carrot and Stick" Approach</h3>
            <p className="text-slate-300 text-sm">
              Blocking alone drives users to find new workarounds. When blocking a high-risk file-sharing app, the block page must explicitly link to the corporate-approved alternative (e.g., "Dropbox is blocked. Please use corporate OneDrive. Click here for instructions.").
            </p>
          </div>
          <div>
            <h3 className="text-rose-400 font-semibold mb-2 font-mono">Admin Consent Workflow</h3>
            <p className="text-slate-300 text-sm">
              Disable user consent for enterprise applications. Implement an Admin Consent Workflow where users can request access to an OAuth app, triggering a ServiceNow ticket for InfoSec to review the app's requested permissions before approval.
            </p>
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
              <li><strong>Microsoft Defender for Cloud Apps (MDA):</strong> The Cloud Discovery dashboard provides a comprehensive view of Shadow IT usage, categorized by risk score.</li>
              <li><strong>Zscaler Shadow IT Report:</strong> Native reporting within ZIA that highlights unsanctioned application usage and data uploaded.</li>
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
              <li><strong>ROADtools:</strong> Useful for extracting and analyzing OAuth applications in Entra ID to identify Shadow Identity.</li>
              <li><strong>Splunk (Free Tier):</strong> Can be used to ingest SWG logs and run the SPL queries provided in this playbook for organizations without a commercial SIEM.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
