import { Network, ShieldAlert, Lock, Server, Activity, Info, FileText, Download, CheckCircle2, Target, Wifi } from 'lucide-react';
import { ExportButtons } from '../components/ExportButtons';

export function NetworkPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Network className="h-8 w-8 text-indigo-400" />
            <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Network Security Playbook</h1>
          </div>
          <p className="text-lg text-slate-400 max-w-3xl">
            Comprehensive audit procedures for enterprise network infrastructure. Focuses on firewalls, VPNs, virtualization (SDN), network access control (NAC), and wireless security.
          </p>
        </div>
        <div className="shrink-0">
          <ExportButtons title="Network Security Playbook" />
        </div>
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
          <div className="text-lg font-medium text-slate-100">Lateral Movement, Initial Access</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">Config Review & Architecture</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Enterprise Networks</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> The enterprise network is the foundational infrastructure that connects users, devices, applications, and data centers. It encompasses physical hardware (routers, switches, firewalls) and logical constructs (VLANs, VPNs, SD-WAN, SDN).
          </p>
          <p>
            <strong>Auditor Context:</strong> Network security has evolved from a simple "hard perimeter" (castle-and-moat) to a complex, hybrid model involving cloud edges, microsegmentation, and Zero Trust principles. Auditors must evaluate not just edge firewalls, but internal segmentation, remote access controls, and the security of the network control plane itself.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Permissive Firewall Rules:</strong> "Any/Any" rules or overly broad subnets allowing unnecessary traffic, facilitating lateral movement.</li>
            <li><strong>Weak Remote Access:</strong> VPNs lacking Multi-Factor Authentication (MFA) or failing to perform endpoint posture checks before granting access.</li>
            <li><strong>Flat Networks:</strong> Lack of internal segmentation (VLANs/VRFs) allowing an attacker who compromises a low-level workstation to easily reach critical servers.</li>
            <li><strong>Insecure Management Planes:</strong> Network devices accessible via unencrypted protocols (Telnet, HTTP) or using default/weak credentials.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>

        {/* 1. Firewall Rule Base Review */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-indigo-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Firewall & IPS Configuration</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure edge and internal firewalls enforce the principle of least privilege, drop unauthorized traffic, and actively inspect for malicious payloads.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Rule Base Analysis:</strong> Export the firewall rule base (e.g., Palo Alto, Check Point, Fortinet) and identify rules with `Source: ANY`, `Destination: ANY`, or `Service: ANY`.</li>
                <li><strong>Insecure Protocols:</strong> Check for rules explicitly allowing cleartext protocols (Telnet/TCP 23, FTP/TCP 21, HTTP/TCP 80) or high-risk management protocols (RDP/TCP 3389, SSH/TCP 22, SMB/TCP 445, WinRM/TCP 5985/5986) across security zones.</li>
                <li><strong>Implicit Deny:</strong> Verify that the final rule in every policy is an explicit "Deny All" (Cleanup Rule) and that it logs all dropped traffic.</li>
                <li><strong>IPS/IDS Profiles:</strong> Ensure Intrusion Prevention System (IPS) profiles are attached to rules permitting inbound traffic from untrusted zones, and that signatures are set to "Drop" or "Block" for high-severity threats.</li>
              </ul>
            </div>
            <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-sm p-3">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider font-mono">Pro Tip:</span>
              <p className="text-sm text-indigo-200 mt-1">Instead of manually reviewing thousands of rules, request output from the organization's Network Security Policy Management (NSPM) tool (like Tufin, AlgoSec, or FireMon) which automatically identifies risky rules and unused policies.</p>
            </div>
          </div>
        </div>

        {/* 2. VPN & Remote Access */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-indigo-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. VPN & Remote Access Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Validate that remote access to the corporate network is strongly authenticated, encrypted, and restricted to compliant devices.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>MFA Enforcement:</strong> Verify that Multi-Factor Authentication is strictly enforced for all VPN profiles (IPsec and SSL/TLS VPNs). Check for legacy bypasses.</li>
                <li><strong>Endpoint Posture (NAC):</strong> Check if the VPN gateway performs a posture assessment (e.g., checking for active antivirus, latest OS patches, corporate domain join) before granting network access.</li>
                <li><strong>Split Tunneling:</strong> Review split tunneling configurations. If enabled, ensure endpoint security controls (like cloud proxies/CASB) are sufficient to protect the device when routing internet traffic outside the VPN.</li>
                <li><strong>Cryptography:</strong> Review the VPN cryptographic profiles. Ensure deprecated protocols like PPTP (TCP 1723 / GRE Protocol 47) are disabled. Verify IPsec (IKE UDP 500/4500, ESP Protocol 50) and SSL/TLS VPNs (TCP 443) enforce strong cipher suites (e.g., AES-256-GCM) and disable weak ciphers (DES, 3DES, RC4).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Network Segmentation & Virtualization (SDN) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Server className="h-6 w-6 text-indigo-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Segmentation & Software-Defined Networking (SDN)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure the network is logically segmented to contain breaches, and that SDN controllers are securely managed.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Zone Isolation:</strong> Verify that distinct environments (e.g., Development, Production, PCI CDE, Guest Wi-Fi) are separated by firewalls or Access Control Lists (ACLs), not just VLANs.</li>
                <li><strong>SDN Controller Security:</strong> For environments using VMware NSX or Cisco ACI, audit the management plane. Ensure access to the SDN controller is restricted via RBAC, MFA, and dedicated management jump hosts.</li>
                <li><strong>Microsegmentation:</strong> If implemented, review policies to ensure East-West traffic between workloads in the same data center is restricted based on application identity, not just IP addresses. Specifically hunt for overly permissive lateral rules allowing RPC (TCP 135), SMB (TCP 445), or database ports (SQL/TCP 1433, Oracle/TCP 1521) across unrelated application tiers.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 4. Wireless & NAC */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Wifi className="h-6 w-6 text-indigo-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">4. Wireless Security & Network Access Control (NAC)</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Prevent unauthorized devices from connecting to the physical or wireless corporate network.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>WPA2/WPA3 Enterprise:</strong> Verify corporate Wi-Fi uses 802.1X authentication (EAP-TLS preferred) tied to the identity provider, rather than Pre-Shared Keys (PSK). Ensure the backend RADIUS communication (UDP 1812 for auth, UDP 1813 for accounting) between the Wireless LAN Controller (WLC) and the NAC server is encrypted (e.g., RadSec over TCP 2083).</li>
                <li><strong>Wired NAC:</strong> Check if Network Access Control (e.g., Cisco ISE, Aruba ClearPass) is deployed on wired switch ports to block rogue devices from plugging into the network.</li>
                <li><strong>Guest Network Isolation:</strong> Ensure guest wireless networks are completely isolated from the corporate LAN and only provide direct internet access.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Corpus of Best Practices */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-2">
          <Target className="h-6 w-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Corpus of Best Practices</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Secure Device Management</h3>
              <p className="text-sm text-slate-400 mb-3">
                Network devices (routers, switches, firewalls) must only be manageable via secure protocols (SSHv2/TCP 22, HTTPS/TCP 443) from dedicated, restricted management networks (Out-of-Band management or Jump Servers). Cleartext protocols like Telnet (TCP 23) and HTTP (TCP 80), as well as insecure SNMPv1/v2c (UDP 161/162), must be disabled globally.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Centralized Authentication (TACACS+/RADIUS)</h3>
              <p className="text-sm text-slate-400 mb-3">
                Administrators logging into network devices should be authenticated against a central directory (like Active Directory) using TACACS+ (TCP 49) or RADIUS (UDP 1812). TACACS+ is preferred for device administration as it encrypts the entire payload, whereas standard RADIUS only encrypts the password.
              </p>
            </div>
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
              <li><strong>Firewall Traffic Logs:</strong> Reviewing dropped vs. accepted traffic to validate rule effectiveness.</li>
              <li><strong>VPN Session Logs:</strong> Analyzing concurrent connections, failed login attempts, and geographic anomalies.</li>
              <li><strong>Device Configuration Dumps:</strong> Exporting `running-config` from Cisco/Juniper devices for offline analysis.</li>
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
              <li><strong>Nmap:</strong> The industry standard for network discovery and port scanning to validate firewall rules from the outside in.</li>
              <li><strong>Nipper (Open Source version):</strong> A tool to parse network device configurations (routers, switches, firewalls) and generate security reports.</li>
              <li><strong>Wireshark:</strong> Essential for deep packet inspection and analyzing network protocols during targeted testing.</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
