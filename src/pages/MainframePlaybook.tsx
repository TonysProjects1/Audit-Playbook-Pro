import { Server, ShieldAlert, Lock, Info, FileText, Download, CheckCircle2, Target, Terminal, Database, Activity } from 'lucide-react';

export function MainframePlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Server className="h-8 w-8 text-purple-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Mainframe Security (RACF)</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for IBM zSystems (z/OS). Focuses on programmatic extraction of RACF access controls, APF-authorized dataset protection, and privileged access reconciliation.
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
          <div className="text-lg font-medium text-slate-100">Insider Threat, Privilege Escalation</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">RACF Commands, SMF Log Analysis</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: IBM z/OS & RACF</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Mainframes (IBM zSystems) process the core financial, operational, and transactional data for the majority of Fortune 100 companies. Security on z/OS is heavily reliant on the External Security Manager (ESM). The most common ESM is IBM's Resource Access Control Facility (RACF), though Broadcom's ACF2 and Top Secret are also used.
          </p>
          <p>
            <strong>Auditor Context:</strong> Mainframe auditing requires a shift in mindset. Instead of "Domain Admins" and "Root", you are looking for users with system-wide RACF attributes (`SPECIAL`, `OPERATIONS`) or users who have update access to critical system datasets (like `SYS1.PARMLIB`). Furthermore, modern mainframes run UNIX System Services (USS), meaning traditional UNIX vulnerabilities (like UID 0) exist alongside legacy mainframe risks.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Over-privileged Users:</strong> Too many users holding the `SPECIAL` (full admin) or `OPERATIONS` (full data access) attributes.</li>
            <li><strong>Dataset Vulnerabilities:</strong> APF-authorized libraries or system parameter libraries (`PARMLIB`) with `UACC(UPDATE)` or `UACC(ALTER)`, allowing standard users to inject malicious code into privileged system processes.</li>
            <li><strong>Cleartext Emulation:</strong> TN3270 emulators connecting over TCP port 23 without AT-TLS encryption, exposing credentials to network sniffers.</li>
            <li><strong>USS UID 0:</strong> Users mapped to UNIX User ID 0 (superuser) bypassing RACF dataset protections.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        {/* 1. RACF System-Wide Privileges */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-purple-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. RACF System-Wide Privileges (Shadow Admins)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Identify all users with system-wide administrative capabilities and reconcile them against the approved Privileged Access Management (PAM) roster.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Execute RACF `SEARCH` commands to extract users with `SPECIAL`, `OPERATIONS`, `AUDITOR`, or `ROAUDIT` attributes at the system level.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Extract users with the <code>SPECIAL</code> attribute (equivalent to Domain Admin/Root). They can issue any RACF command and alter any profile.</li>
                <li>Extract users with the <code>OPERATIONS</code> attribute. They have full access to all RACF-protected datasets, bypassing standard access lists.</li>
                <li>Verify that these attributes are not assigned to generic or batch service accounts unless strictly required and monitored.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">RACF Commands (TSO/ISPF):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                /* Find all users with the SPECIAL attribute */<br/>
                SEARCH CLASS(USER) SPECIAL<br/><br/>
                /* Find all users with the OPERATIONS attribute */<br/>
                SEARCH CLASS(USER) OPERATIONS<br/><br/>
                /* Find all users with the AUDITOR attribute */<br/>
                SEARCH CLASS(USER) AUDITOR
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Reconciliation:</strong> Export the output of these commands. Perform a VLOOKUP against the HR/PAM roster. Any user with <code>SPECIAL</code> who is not an authorized Mainframe Security Administrator is a critical finding.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Critical Dataset Protection */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Critical Dataset Protection (APF & PARMLIB)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure that system-critical datasets cannot be altered by standard users, preventing malicious code execution in a privileged state.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Review the RACF dataset profiles protecting Authorized Program Facility (APF) libraries and system parameter libraries (`SYS1.PARMLIB`).
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Identify the list of APF-authorized libraries using the z/OS command <code>D PROG,APF</code>.</li>
                <li>For each library, extract the RACF dataset profile protecting it.</li>
                <li>Verify the Universal Access Authority (<code>UACC</code>) is set to <code>NONE</code> or <code>READ</code>. It must never be <code>UPDATE</code> or <code>ALTER</code>.</li>
                <li>Review the Access List (ACL) to ensure only authorized system programmers have <code>UPDATE</code> access.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">RACF Commands:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                /* List the RACF profile protecting SYS1.PARMLIB */<br/>
                RLIST DATASET SYS1.PARMLIB ALL<br/><br/>
                /* Search for any dataset profiles with a dangerous UACC */<br/>
                SEARCH CLASS(DATASET) UACC(UPDATE)<br/>
                SEARCH CLASS(DATASET) UACC(ALTER)
              </code>
            </div>
          </div>
        </div>

        {/* 3. UNIX System Services (USS) Security */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Terminal className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. UNIX System Services (USS) Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Identify users who have been granted UNIX superuser (root) privileges on the mainframe, which can be used to bypass RACF dataset protections.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Query the RACF OMVS segment for users mapped to UID 0, and check the <code>UNIXPRIV</code> class profiles.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Extract all users whose OMVS segment assigns them a UID of 0.</li>
                <li>Review the <code>BPX.SUPERUSER</code> profile in the <code>FACILITY</code> class. Users with <code>READ</code> access to this profile can switch to superuser mode (su).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">RACF Commands:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                /* Find users with UID 0 in their OMVS segment */<br/>
                SEARCH CLASS(USER) OMVS(UID(0))<br/><br/>
                /* Check who can use the 'su' command to become root */<br/>
                RLIST FACILITY BPX.SUPERUSER AUTHUSER
              </code>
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
          The following configurations represent critical security baselines for z/OS and RACF. Deviations must be formally risk-accepted by leadership.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Multi-Factor Authentication (MFA)</h3>
              <p className="text-sm text-slate-400 mb-3">
                All interactive logons to the mainframe (TSO, CICS, IMS) must require MFA. IBM z/OS MFA or third-party solutions (like RSA SecurID) must be integrated directly into the RACF logon process.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Review the RACF MFA configuration. Verify that the <code>MFA</code> segment is active for all human users. Ensure bypass policies (e.g., fallback to password) are strictly controlled and alerted upon via SMF logs.</p>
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
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Encrypted TN3270 Sessions (AT-TLS)</h3>
              <p className="text-sm text-slate-400 mb-3">
                Cleartext Telnet (TCP 23) must be disabled. All terminal emulator connections must use TN3270E over TLS (typically TCP 992) using Application Transparent Transport Layer Security (AT-TLS).
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Review the TCP/IP profile (<code>PROFILE.TCPIP</code>). Verify that the Telnet server is configured to require <code>SECUREPORT</code>. Use Nmap from a jump host to verify TCP 23 is closed and TCP 992 presents a valid TLS certificate.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reporting & Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Reporting & Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">SMF Log Analysis</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>System Management Facilities (SMF):</strong> The mainframe's native logging mechanism. Security events are typically recorded in SMF Type 80 (RACF processing) and Type 83 (RACF dataset auditing) records.</li>
              <li><strong>SIEM Integration:</strong> SMF records must be forwarded to the enterprise SIEM (e.g., Splunk) using tools like IBM zSecure Alert or Syncsort Ironstream for real-time alerting on `SPECIAL` user logons or dataset access violations.</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Commercial Audit Tools</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>IBM zSecure Audit:</strong> The industry standard for auditing RACF. Allows auditors to run complex queries against the RACF database (unloading it to a flat file) without impacting production performance.</li>
              <li><strong>Vanguard Administrator / Advisor:</strong> Popular third-party suite for RACF administration and compliance reporting, providing GUI-based access to complex RACF relationships.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
