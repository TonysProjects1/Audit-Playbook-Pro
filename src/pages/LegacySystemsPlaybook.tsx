import { Archive, ShieldAlert, CheckCircle2, RefreshCw, Target, BookOpen, ExternalLink, Key, Network, FileCode, Activity, Info, FileText, Download, Database } from 'lucide-react';

export function LegacySystemsPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Archive className="h-8 w-8 text-stone-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Legacy Systems & Enterprise Directory</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Audit procedures for legacy infrastructure, unsupported operating systems, and non-AD Enterprise Directories (e.g., OpenLDAP, Oracle Internet Directory, Novell eDirectory). Focuses on raw LDAP querying, protocol isolation, and identity reconciliation.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-100">Critical</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Cleartext Auth, Unpatched CVEs</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">Raw LDAP, Network Sniffing</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Legacy Enterprise Directories</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Before Active Directory became the ubiquitous standard, or in highly heterogeneous environments (UNIX/Linux heavy), organizations relied on generic LDAP v3 directories. Examples include OpenLDAP, Oracle Internet Directory (OID), IBM Tivoli Directory Server, and Novell eDirectory. These systems often still run quietly in the background, supporting legacy ERPs, HR systems, or custom mainframes.
          </p>
          <p>
            <strong>Auditor Context:</strong> Legacy systems are notoriously difficult to audit because they lack modern APIs (like Microsoft Graph) or standardized PowerShell modules. They often run on unsupported OS versions (e.g., Windows Server 2003/2008, RHEL 5) and communicate using cleartext protocols. The lowest common denominator for auditing these identity stores is raw LDAP querying (RFC 4511).
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Cleartext Authentication:</strong> Legacy apps often bind to these directories over unencrypted LDAP (TCP 389) instead of LDAPS (TCP 636), exposing credentials to network sniffers.</li>
            <li><strong>Orphaned Accounts:</strong> Because these directories are rarely integrated with modern Identity Governance (IGA) tools like SailPoint, terminated employees often retain active access.</li>
            <li><strong>Lack of MFA:</strong> Legacy authentication flows rarely support SAML/OIDC, making it impossible to enforce modern Multi-Factor Authentication natively.</li>
            <li><strong>Schema Variations:</strong> Unlike AD's strict schema, generic LDAP directories use flexible schemas (e.g., <code>inetOrgPerson</code>, <code>posixAccount</code>), requiring custom queries to extract meaningful audit data.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>

        {/* 1. Raw LDAP Querying */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-purple-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Enterprise Directory Extraction via Softerra (Raw LDAP)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Extract a complete population of users, groups, and administrative accounts from legacy LDAP directories where modern scripting tools are unavailable.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Utilize an LDAP browser like Softerra LDAP Administrator or LDP.exe to bind to the directory and execute raw RFC-compliant LDAP filters.
              </p>
            </div>
            
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-3 text-sm">Softerra LDAP Queries (Generic LDAP v3 Schema):</h4>
              <p className="text-xs text-slate-500 mb-4">Note: These queries target standard RFC schemas (like inetOrgPerson and posixAccount) commonly used in OpenLDAP, Oracle, and IBM directories, which differ from Microsoft AD's userAccountControl.</p>
              
              <div className="space-y-4">
                <div>
                  <h5 className="text-sm font-semibold text-purple-400 mb-1">A. Extract All Human Users</h5>
                  <p className="text-xs text-slate-400 mb-1">Finds all standard user objects. Export attributes: <code>uid</code>, <code>cn</code>, <code>mail</code>, <code>pwdChangedTime</code>.</p>
                  <div className="bg-black p-3 rounded border border-slate-800 font-mono text-emerald-400 text-xs break-all shadow-inner">
                    (&amp;(objectClass=inetOrgPerson)(uid=*))
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-purple-400 mb-1">B. Extract All Groups and Roles</h5>
                  <p className="text-xs text-slate-400 mb-1">Finds all groups to map out access control lists. Export attributes: <code>cn</code>, <code>member</code>, <code>uniqueMember</code>.</p>
                  <div className="bg-black p-3 rounded border border-slate-800 font-mono text-emerald-400 text-xs break-all shadow-inner">
                    (|(objectClass=groupOfNames)(objectClass=groupOfUniqueNames)(objectClass=posixGroup))
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-purple-400 mb-1">C. Identify Locked or Disabled Accounts (OpenLDAP ppolicy)</h5>
                  <p className="text-xs text-slate-400 mb-1">Finds accounts that are currently locked out due to password policy violations or manual disabling.</p>
                  <div className="bg-black p-3 rounded border border-slate-800 font-mono text-emerald-400 text-xs break-all shadow-inner">
                    (|(pwdAccountLockedTime=*)(nsAccountLock=true))
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-purple-400 mb-1">D. Identify Accounts with "Password Never Expires"</h5>
                  <p className="text-xs text-slate-400 mb-1">Finds service accounts or misconfigured users bypassing password rotation (schema dependent).</p>
                  <div className="bg-black p-3 rounded border border-slate-800 font-mono text-emerald-400 text-xs break-all shadow-inner">
                    (&amp;(objectClass=inetOrgPerson)(|(pwdMaxAge=0)(shadowMax=99999)))
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> The Reconciliation Step (Crucial)
              </h4>
              <p className="text-sm text-amber-300">
                Once the user list is exported from Softerra to a CSV, you <strong>must</strong> perform a VLOOKUP against the active HR roster (e.g., Workday). Because legacy directories are often disconnected from automated offboarding workflows, this test frequently uncovers active accounts belonging to employees who left the company years ago.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Insecure Protocol Auditing */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Network className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Cleartext Protocol & Network Isolation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Verify that legacy systems are not transmitting credentials in cleartext and are strictly isolated from the broader enterprise network.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Use network scanning (Nmap) and packet analysis (Wireshark/Zeek) to detect insecure management and authentication protocols.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Port Scanning:</strong> Execute an Nmap scan against the legacy server subnets to identify cleartext management protocols: <code>Telnet (TCP 23)</code>, <code>FTP (TCP 21)</code>, and <code>HTTP (TCP 80)</code>.</li>
                <li><strong>LDAP Sniffing:</strong> Query the network firewall or NDR (Network Detection and Response) tool for any traffic hitting the legacy directory on <code>TCP 389</code> (Cleartext LDAP). All traffic must be forced to <code>TCP 636</code> (LDAPS).</li>
                <li><strong>Microsegmentation Check:</strong> Verify firewall ACLs. Legacy systems should be in a dedicated VLAN with "Default Deny" inbound and outbound rules. Only specific jump hosts or modern identity bridges should be allowed to communicate with them.</li>
              </ul>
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
          When legacy systems cannot be decommissioned, they must be "wrapped" in modern security controls. The following configurations represent the minimum acceptable baseline for unsupported infrastructure.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Identity Bridging (Modern Auth Wrapper)</h3>
              <p className="text-sm text-slate-400 mb-3">
                Legacy applications that only support basic LDAP or header-based authentication should be placed behind an Identity Aware Proxy (e.g., F5 APM, PingAccess, Entra ID App Proxy). This forces users to authenticate via modern SSO (with MFA) before the proxy passes the legacy token to the backend system.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Attempt to access the legacy application directly via its internal IP or hostname. The network firewall should block direct access. Access should only be possible by routing through the Identity Proxy, which enforces an MFA challenge.</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Compensating Controls for Unsupported OS</h3>
              <p className="text-sm text-slate-400 mb-3">
                If a system is running an end-of-life OS (e.g., Windows Server 2008, CentOS 6) that no longer receives security patches, it must be isolated.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Verify three compensating controls: 1) <strong>Network Isolation:</strong> No internet access (inbound or outbound). 2) <strong>Virtual Patching:</strong> An IPS (Intrusion Prevention System) is actively inspecting traffic to the host for known CVE exploits. 3) <strong>Strict Access:</strong> Only jump servers with MFA are permitted to hit management ports (RDP/SSH).</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
