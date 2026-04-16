import { Server, ShieldAlert, CheckCircle2, RefreshCw, Target, BookOpen, ExternalLink, Key, Network, FileCode, Activity, Info, FileText, Download, Database } from 'lucide-react';

export function WindowsPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Server className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Active Directory Playbook</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for on-premises Active Directory Domain Services (AD DS). Focuses on programmatic detection of privilege escalation paths, AD CS vulnerabilities, and legacy protocol risks.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-slate-600"></div>
            <span className="text-xl font-semibold text-slate-100">API & Telemetry Driven</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Lateral Movement, Kerberoasting</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">PowerShell, Splunk, AD CS</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Active Directory Domain Services (AD DS)</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Active Directory Domain Services (AD DS) is the traditional, on-premises directory service used by the vast majority of enterprises to manage Windows domains, authenticate users, and enforce security policies via Group Policy Objects (GPOs).
          </p>
          <p>
            <strong>Auditor Context:</strong> AD DS was designed in an era where the internal network was considered trusted. It relies on legacy protocols like Kerberos, NTLM, and LDAP. Because of its complex, hierarchical nature, permissions (ACLs) often become tangled over decades, creating hidden paths for attackers to escalate privileges from a standard user to Domain Admin without triggering standard alerts.
          </p>
          <p>
            <strong>Application Integration Architectures:</strong> Applications typically integrate with AD DS using one of three primary methods:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>LDAP/LDAPS (Direct Directory Access):</strong> Applications directly query the directory to verify credentials or retrieve user attributes. This usually requires a dedicated "bind" service account with read access to the directory.</li>
            <li><strong>Kerberos / NTLM (Windows Integrated Authentication):</strong> Applications (like IIS web servers or SQL databases) rely on the underlying Windows OS to negotiate authentication via Kerberos tickets. This relies heavily on Service Principal Names (SPNs) mapped to service accounts.</li>
            <li><strong>Federation (AD FS):</strong> Modern web applications use SAML or OIDC to redirect authentication to an Active Directory Federation Services (AD FS) server, which acts as a bridge between the legacy AD environment and modern claims-based authentication.</li>
          </ul>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Lateral Movement & Privilege Escalation:</strong> Attackers mapping out complex, hidden permission chains (using tools like BloodHound) to find the shortest path to Domain Admin.</li>
            <li><strong>Kerberoasting & AS-REP Roasting:</strong> Extracting service account ticket hashes from Active Directory and cracking them offline to obtain plaintext passwords.</li>
            <li><strong>AD CS Misconfigurations:</strong> Active Directory Certificate Services (AD CS) is frequently misconfigured, allowing attackers to request certificates that impersonate highly privileged users (e.g., ESC1-ESC8 vulnerabilities).</li>
            <li><strong>Legacy Protocol Abuse:</strong> Attackers relaying insecure NTLM authentication or capturing cleartext credentials via unsigned LDAP binds.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        {/* 1. On-Premises Active Directory */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Active Directory (Shadow Admins & Infrastructure)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Detect unauthorized privilege escalation paths ("Shadow Admins"), rogue infrastructure, and unmanaged devices joined to the legacy domain.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Programmatically extract domain ACLs and object attributes to identify hidden privilege escalation paths, moving beyond standard group membership checks (like "Domain Admins").
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Advanced attackers don't add themselves to the Domain Admins group; they grant themselves stealthy rights like <code>WriteDacl</code> or <code>DCSync</code>. Automated ACL analysis catches these backdoors that manual group reviews miss.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Audit the <code>AdminSDHolder</code> object and domain root ACLs for accounts with <code>GenericAll</code>, <code>WriteDacl</code>, or <code>Replicating Directory Changes All</code> (DCSync) rights.</li>
                <li>Verify the <code>ms-DS-MachineAccountQuota</code> attribute is set to <code>0</code> to prevent standard users from joining rogue devices to the domain.</li>
                <li>Extract all accounts with Service Principal Names (SPNs) to identify unapproved services running in the environment (Shadow IT infrastructure).</li>
              </ul>
            </div>
            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Reconciliation & Environment Context
              </h4>
              <ul className="space-y-2 text-sm text-amber-300 list-disc pl-5">
                <li><strong>PAM Roster Reconciliation:</strong> Export the effective permissions against the domain root and cross-reference every account with DCSync rights against the official Privileged Access Management (PAM) roster. Any undocumented account is a Shadow Admin.</li>
                <li><strong>Service Account CMDB Check:</strong> Perform a VLOOKUP of all accounts with SPNs against the CMDB. Unmanaged service accounts are prime targets for Kerberoasting and often represent forgotten or unsanctioned applications.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">PowerShell Query (Active Directory Module):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Check Machine Account Quota (Should be 0)<br/>
                Get-ADObject -Identity (Get-ADDomain).DistinguishedName -Properties ms-DS-MachineAccountQuota<br/><br/>
                # Find users with SPNs (Potential Shadow Infrastructure)<br/>
                Get-ADUser -Filter &#123;ServicePrincipalNames -like "*"&#125; -Properties ServicePrincipalNames | Select-Object Name, ServicePrincipalNames
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> The script queries the domain root for the <code>ms-DS-MachineAccountQuota</code> attribute (which allows standard users to add up to 10 machines to the domain by default) and extracts all user accounts with Service Principal Names (SPNs) which are vulnerable to Kerberoasting.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes the auditor has a standard domain user account (read access to AD is usually sufficient for these queries) and the ActiveDirectory PowerShell module is available on the jump host.
              </div>
            </div>
          </div>
        </div>

        {/* 2. AD CS Vulnerabilities */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Active Directory Certificate Services (AD CS) Misconfigurations</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Continuously monitor AD CS certificate templates for misconfigurations that allow low-privileged users to request certificates for highly privileged accounts (e.g., ESC1, ESC8).
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Automate the extraction of certificate template ACLs and enrollment flags (e.g., <code>Enrollee Supplies Subject</code>, <code>Client Authentication</code> EKU) to flag vulnerable configurations.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> AD CS is notoriously complex. A single misconfigured template can lead to instant Domain Admin compromise. Continuous monitoring prevents administrators from temporarily opening a template for troubleshooting and forgetting to secure it.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Template Extraction:</strong> Query the AD Configuration partition to extract all published certificate templates.</li>
                <li><strong>Vulnerability Evaluation:</strong> Check if the template allows <code>Client Authentication</code> AND has the <code>CT_FLAG_ENROLLEE_SUPPLIES_SUBJECT</code> flag enabled, while allowing standard Domain Users to enroll.</li>
                <li><strong>Alerting:</strong> Trigger a critical alert if an ESC1-vulnerable template is published to an active Enterprise CA.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">PowerShell Query (Conceptual ESC1 Check):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                $ConfigNC = (Get-ADRootDSE).ConfigurationNamingContext<br/>
                $Templates = Get-ADObject -SearchBase "CN=Certificate Templates,CN=Public Key Services,CN=Services,$ConfigNC" -Filter * -Properties mspki-certificate-name-flag, pKIExtendedKeyUsage<br/><br/>
                foreach ($Template in $Templates) &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if (($Template.'mspki-certificate-name-flag' -band 1) -and ($Template.pKIExtendedKeyUsage -contains "1.3.6.1.5.5.7.3.2")) &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Write-Host "VULNERABLE TEMPLATE (ESC1): $($Template.Name)" -ForegroundColor Red<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br/>
                &#125;
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> This script queries the AD configuration partition for certificate templates, checking if the template allows client authentication (OID `1.3.6.1.5.5.7.3.2`) AND allows the requester to specify the Subject Alternative Name (SAN) via the bitwise flag check.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes an Enterprise CA is deployed and integrated with Active Directory. Assumes the auditor has read access to the Configuration Naming Context (standard for authenticated users).
              </div>
            </div>
          </div>
        </div>

        {/* 3. Legacy Protocol Telemetry */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Activity className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Legacy Protocol Telemetry (Insecure LDAP & NTLMv1)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Definitively prove that legacy, easily relayable protocols (NTLMv1, Cleartext LDAP) are eradicated from the network.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Instead of just checking registry keys or GPO settings, analyze Domain Controller security event logs in the SIEM to detect actual legacy authentication attempts.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> GPOs can fail to apply, or exceptions might be made locally. Analyzing the actual telemetry proves 100% eradication and identifies the exact legacy appliances (e.g., old printers, NAS) still attempting insecure auth.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Log Aggregation:</strong> Ensure Domain Controllers are forwarding Directory Service Access and LDAP Interface events to the SIEM.</li>
                <li><strong>Event Correlation:</strong> Search for Event ID 2889 (Insecure LDAP Bind) and Event ID 4624 with NTLMv1 specified.</li>
                <li><strong>Reconciliation:</strong> Aggregate the source IPs of the offending clients and cross-reference with the CMDB to identify the system owners for remediation.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Splunk SPL Query (Insecure LDAP Detection):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                index=windows sourcetype=wineventlog:security EventCode=2889<br/>
                | stats count min(_time) as first_seen max(_time) as last_seen by Client_IP, Account_Name<br/>
                | eval first_seen=strftime(first_seen, "%Y-%m-%d %H:%M:%S")<br/>
                | eval last_seen=strftime(last_seen, "%Y-%m-%d %H:%M:%S")<br/>
                | sort - count
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Searches DC event logs for Event ID 2889, which triggers when a client performs an LDAP bind without signing or encryption. Aggregates by client IP and Account Name to create a prioritized remediation hit list.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes Domain Controllers have the "LDAP Interface Events" diagnostic logging level increased to at least 2 (Basic) in the registry, and that these logs are actively forwarded to Splunk.
              </div>
            </div>
          </div>
        </div>
        {/* 4. Validating On-Premises AD Integrations */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Network className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">4. Validating On-Premises AD Integrations (Shadow IT)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Programmatically identify all systems and applications integrated with on-premises Active Directory to detect Shadow IT and unmanaged service accounts.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Combine directory configuration queries, authentication telemetry, LDAP inspection, and network flow analysis to build a comprehensive inventory of AD-integrated applications.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Unlike cloud identity providers (like Entra ID) that have a centralized "App Registrations" pane, on-prem AD integrations are decentralized. Relying on multiple telemetry sources ensures 100% population coverage of integrated apps.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Continuous Auditing Methods:</h4>
              <ul className="space-y-3 text-sm text-slate-400 list-disc pl-5">
                <li>
                  <strong>Directory Configuration (Static):</strong> Query AD for Service Principal Names (SPNs) and accounts with Kerberos Delegation (<code>TrustedForDelegation</code> or <code>TrustedToAuthForDelegation</code>). Any new SPN indicates a newly integrated application.
                </li>
                <li>
                  <strong>Authentication Telemetry (Behavioral):</strong> Analyze Domain Controller event logs via SIEM. Look for <code>Event ID 4624</code> (Logon Type 3) spikes from specific IPs, and <code>Event ID 4769</code> (Kerberos Service Ticket Requested) to generate a dynamic inventory of Kerberos-integrated apps.
                </li>
                <li>
                  <strong>LDAP Query Logging (Deep Inspection):</strong> Enable Field Engineering Diagnostic Logging to capture <code>Event ID 1644</code> (LDAP Search). This reveals legacy apps doing LDAP binds, showing the Client IP, Starting Node, and LDAP Filter.
                </li>
                <li>
                  <strong>Network Telemetry:</strong> Query network flow logs (firewalls, NDR tools) for internal IPs communicating with Domain Controllers over TCP/UDP 389 (LDAP), TCP 636 (LDAPS), TCP/UDP 88 (Kerberos), and TCP 3268/3269 (Global Catalog).
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Splunk SPL Query (Kerberos Service Ticket Requests):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                index=windows sourcetype=wineventlog:security EventCode=4769<br/>
                | stats count min(_time) as first_seen max(_time) as last_seen by Client_Address, Service_Name<br/>
                | eval first_seen=strftime(first_seen, "%Y-%m-%d %H:%M:%S")<br/>
                | eval last_seen=strftime(last_seen, "%Y-%m-%d %H:%M:%S")<br/>
                | sort - count
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Groups Kerberos service ticket requests by the client IP and the requested service. This programmatically builds an inventory of which applications are actively authenticating against AD services.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes Domain Controllers are forwarding Security Event Logs to the SIEM and that Kerberos Service Ticket Operations auditing is enabled.
              </div>
            </div>
          </div>
        </div>

        {/* 5. Asset Inventory Completeness (Application Integrations) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-fuchsia-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">5. Asset Inventory Completeness (Application Integrations)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure all applications relying on Active Directory for authentication and authorization are identified, inventoried, and securely configured.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Discover integration methods (LDAP, Kerberos, AD FS) through directory queries and telemetry, then corroborate these findings against the central Configuration Management Database (CMDB) or Application Inventory.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Applications integrated with AD represent significant risk surfaces. If an application is not in the inventory, it bypasses vulnerability management, access reviews, and incident response planning.
              </p>
            </div>
            
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-3 text-sm">Integration Methods & Testing Approaches:</h4>
              
              <div className="space-y-4">
                {/* LDAP */}
                <div className="border-l-2 border-cyan-500/50 pl-4">
                  <h5 className="text-sm font-semibold text-cyan-400 mb-1">Method A: LDAP / LDAPS Bindings</h5>
                  <p className="text-xs text-slate-400 mb-2">Applications performing direct directory lookups or authentication via LDAP.</p>
                  <ul className="text-xs text-slate-400 list-disc pl-5 space-y-1">
                    <li><strong>Discovery:</strong> Review Domain Controller event logs for Event ID 2889 (Insecure LDAP bind) or analyze network traffic targeting ports 389/636. Query AD for service accounts specifically provisioned for LDAP binds.</li>
                    <li><strong>Testing Approach:</strong> Extract the list of service accounts and source IPs performing LDAP binds. Corroborate these accounts and IPs against the CMDB to ensure the corresponding applications are documented and owned.</li>
                  </ul>
                </div>

                {/* Kerberos/NTLM */}
                <div className="border-l-2 border-emerald-500/50 pl-4">
                  <h5 className="text-sm font-semibold text-emerald-400 mb-1">Method B: Kerberos / NTLM (WIA)</h5>
                  <p className="text-xs text-slate-400 mb-2">Applications using Windows Integrated Authentication, relying on Service Principal Names (SPNs).</p>
                  <ul className="text-xs text-slate-400 list-disc pl-5 space-y-1">
                    <li><strong>Discovery:</strong> Query AD for all user and computer objects with configured <code>ServicePrincipalName</code> attributes. SPNs map a service instance (e.g., a web app or SQL database) to a service logon account.</li>
                    <li><strong>Testing Approach:</strong> Export all SPNs using PowerShell. Parse the SPN strings (e.g., <code>HTTP/webapp.domain.com</code>) to identify the service type and host. Cross-reference these extracted services with the application inventory to identify undocumented shadow IT.</li>
                  </ul>
                </div>

                {/* AD FS */}
                <div className="border-l-2 border-rose-500/50 pl-4">
                  <h5 className="text-sm font-semibold text-rose-400 mb-1">Method C: Active Directory Federation Services (AD FS)</h5>
                  <p className="text-xs text-slate-400 mb-2">Modern applications using SAML or OAuth/OIDC federated through on-prem AD FS.</p>
                  <ul className="text-xs text-slate-400 list-disc pl-5 space-y-1">
                    <li><strong>Discovery:</strong> Review "Relying Party Trusts" within the AD FS Management Console or via the <code>Get-AdfsRelyingPartyTrust</code> PowerShell cmdlet.</li>
                    <li><strong>Testing Approach:</strong> Export the complete list of Relying Party Trusts. Each trust represents a distinct integrated application (often SaaS or third-party). Reconcile this list with the central application inventory to ensure all federated apps are tracked.</li>
                  </ul>
                </div>

                {/* Raw LDAP Querying */}
                <div className="border-l-2 border-purple-500/50 pl-4 mt-4">
                  <h5 className="text-sm font-semibold text-purple-400 mb-1">Method D: Raw LDAP Querying (Softerra / LDP.exe)</h5>
                  <p className="text-xs text-slate-400 mb-2">Using direct LDAP browsers like Softerra to extract service accounts without relying on PowerShell modules.</p>
                  <ul className="text-xs text-slate-400 list-disc pl-5 space-y-2">
                    <li><strong>Discovery:</strong> Connect to the Domain Controller (TCP 389 or 636) using an LDAP browser. This is highly effective for auditors who may not have PowerShell remoting access but can bind via LDAP.</li>
                    <li>
                      <strong>Testing Approach:</strong> Execute raw LDAP filters against the domain root to extract vulnerable configurations and service accounts. Export the results to CSV for CMDB reconciliation.
                      <div className="mt-2 space-y-2">
                        <div className="bg-slate-900 p-2 rounded border border-slate-800 font-mono text-emerald-400 text-[11px] break-all">
                          <span className="text-slate-500 block mb-1">// 1. Find all User objects with an SPN (Kerberoasting targets)</span>
                          (&amp;(objectCategory=person)(objectClass=user)(servicePrincipalName=*))
                        </div>
                        <div className="bg-slate-900 p-2 rounded border border-slate-800 font-mono text-emerald-400 text-[11px] break-all">
                          <span className="text-slate-500 block mb-1">// 2. Find accounts with Unconstrained Delegation (TrustedForDelegation)</span>
                          (userAccountControl:1.2.840.113556.1.4.803:=524288)
                        </div>
                        <div className="bg-slate-900 p-2 rounded border border-slate-800 font-mono text-emerald-400 text-[11px] break-all">
                          <span className="text-slate-500 block mb-1">// 3. Find generic/service accounts where "Password Never Expires" is set</span>
                          (&amp;(objectCategory=person)(objectClass=user)(userAccountControl:1.2.840.113556.1.4.803:=65536))
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Inventory Reconciliation Strategy
              </h4>
              <p className="text-sm text-amber-300">
                The ultimate goal is a bi-directional reconciliation:
                <br/>1. <strong>AD to CMDB:</strong> Take the discovered integrations (SPNs, LDAP binds, AD FS Trusts) and verify they exist in the CMDB. (Finds Shadow IT).
                <br/>2. <strong>CMDB to AD:</strong> Take applications in the CMDB claiming to use AD authentication and verify their integration method is secure (e.g., using LDAPS instead of LDAP, or SAML instead of NTLM).
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Corpus of Best Practices */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-2">
          <ShieldAlert className="h-6 w-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Corpus of Best Practices</h2>
        </div>
        <p className="text-sm text-slate-400 mb-6">
          The following configurations represent critical security baselines for On-Premises Active Directory. These settings should be explicitly verified during an audit. Deviations must be formally risk-accepted by leadership.
        </p>

        <div className="grid grid-cols-1 gap-4">
          {/* Practice 1 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Local Administrator Password Solution (LAPS)</h3>
              <p className="text-sm text-slate-400 mb-3">
                Windows LAPS automatically manages and backs up the password of a local administrator account on your Azure Active Directory-joined or Windows Server Active Directory-joined devices. Passwords must be unique, randomly generated, and rotated regularly.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">If local admin passwords are shared across workstations (e.g., deployed via a golden image), an attacker compromising one machine can use Pass-the-Hash to move laterally across the entire network.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Query AD computer objects for the <code>ms-Mcs-AdmPwd</code> (Legacy LAPS) or <code>msLAPS-Password</code> (Windows LAPS) attribute. Verify the attribute is populated and the expiration time is within the required rotation window. Use tools like <code>Find-LAPSDelegatedGroups</code> to ensure only authorized Tier 1/Tier 2 admins have read access to these password attributes.</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Windows LAPS overview <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Practice 2 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Enterprise Access Model (Tiered Administration)</h3>
              <p className="text-sm text-slate-400 mb-3">
                Administrative access must be segmented into tiers (e.g., Tier 0 for Domain Controllers, Tier 1 for Servers, Tier 2 for Workstations). A Tier 0 administrator must never log into a lower-tier asset, as their credentials could be cached and stolen.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">A Domain Admin logging into a compromised workstation leaves behind credential artifacts (e.g., in LSASS). Attackers can harvest these to instantly escalate to full domain compromise.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Review Group Policy Objects (GPOs) applied to Workstations and Servers. Verify "Deny log on locally" and "Deny access to this computer from the network" User Rights Assignments explicitly include Tier 0 (Domain Admin) groups. Use BloodHound to mathematically verify no path exists from a Tier 2 asset to a Tier 0 account.</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/security/compass/privileged-access-access-model" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Enterprise access model <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Practice 3 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Secure AD CS Certificate Templates (Prevent ESC1-8)</h3>
              <p className="text-sm text-slate-400 mb-3">
                Active Directory Certificate Services (AD CS) templates must be strictly controlled. Templates that allow Client Authentication and permit the enrollee to supply the Subject Alternative Name (SAN) must require manager approval or be restricted to highly privileged groups.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">Any standard domain user can request a certificate masquerading as a Domain Admin (e.g., ESC1 vulnerability), leading to instant, unauthenticated domain takeover.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Use tools like <code>Certipy</code> or <code>Certify</code> to enumerate published templates. Look for templates where <code>Client Authentication</code> is enabled, <code>Enrollee Supplies Subject</code> is true, and enrollment rights are granted to <code>Domain Users</code> or <code>Authenticated Users</code>. Verify these templates require manager approval or are restricted to Tier 0 admins.</p>
              </div>
              <a href="https://specterops.io/wp-content/uploads/sites/3/2022/06/Certified_Pre-Owned.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                SpecterOps: Certified Pre-Owned (AD CS Whitepaper) <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Practice 4 */}
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Disable NTLMv1 and Enforce LDAP Signing</h3>
              <p className="text-sm text-slate-400 mb-3">
                Legacy authentication protocols must be disabled. NTLMv1 must be disabled via Group Policy (Network Security: Restrict NTLM). LDAP signing and channel binding must be enforced on Domain Controllers to prevent cleartext credential transmission.
              </p>
              <div className="bg-rose-500/10 border border-rose-500/30 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Risk if not set:</span>
                <p className="text-sm text-rose-300 mt-1">Attackers can easily intercept and relay NTLMv1 or cleartext LDAP authentication traffic (e.g., using Responder or NTLMRelayx) to impersonate users and compromise systems.</p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Review the Default Domain Controllers Policy GPO. Verify "Domain controller: LDAP server signing requirements" is set to "Require signing". Verify "Network security: Restrict NTLM: NTLM authentication in this domain" is configured to deny. Corroborate by checking DC Event Logs for Event ID 2889 (Insecure LDAP bind) and Event ID 4624 (NTLMv1).</p>
              </div>
              <a href="https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/enable-ldap-signing-in-windows-server" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 w-fit">
                Microsoft Docs: Enable LDAP signing in Windows Server <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Reporting & Open-Source Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Native Reporting */}
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Platform Reports</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>Group Policy Results (gpresult / GPMC):</strong> Generate HTML reports of applied GPOs to verify security baselines (e.g., LAPS deployment, NTLM restrictions) are actually applying to endpoints.</li>
              <li><strong>Active Directory Administrative Center (ADAC):</strong> Use global search and filtering to export lists of users with password non-expiring flags or specific Password Settings Objects (PSOs).</li>
              <li><strong>Windows Event Forwarding (WEF):</strong> Native capability to aggregate Security Event Logs (e.g., Event ID 4624 for logons, 4720 for user creation) into a central collector for SIEM ingestion.</li>
            </ul>
          </div>

          {/* Open-Source Tools */}
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Open-Source & Free Tools</h3>
            </div>
            <p className="text-xs text-slate-500 mb-3">High-impact tools for audit departments with limited budgets:</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>PingCastle:</strong> A fast, free tool that evaluates AD security posture and generates a highly readable, management-ready HTML report highlighting risks like stale trusts and privileged anomalies.</li>
              <li><strong>BloodHound (Community Edition):</strong> Uses graph theory to reveal hidden, unintended privilege escalation paths in AD. Essential for finding "Shadow Admins" that traditional scripts miss.</li>
              <li><strong>Certipy / Certify:</strong> Open-source tools specifically designed to enumerate and report on Active Directory Certificate Services (AD CS) misconfigurations (ESC1-ESC8).</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
