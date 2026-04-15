import { Workflow, ShieldCheck, Code, Globe, Activity, CheckCircle2, AlertTriangle, Server, Database } from 'lucide-react';

export function NetworkAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Workflow className="h-8 w-8 text-fuchsia-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Network Security Automation Playbook</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Continuous auditing strategies for network security. Transitioning from point-in-time sampling to 100% population coverage using API integrations, CSPM, and automated reconciliation for Fortune 100 environments.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-fuchsia-500"></div>
            <span className="text-xl font-semibold text-slate-100">Continuous / API-Driven</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Population Coverage</div>
          <div className="text-lg font-medium text-slate-100">100% Automated Testing</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">Tufin, CSPM, Tenable, Python</div>
        </div>
      </div>

      {/* Deep Dive: Automation Strategies */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        {/* 1. Firewall Rule Lifecycle Automation */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Firewall Rule Lifecycle & Policy Violation (Tufin / AlgoSec / FireMon)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Replace manual sampling of 25 firewall rules with a 100% automated daily check of all firewall rules across the global perimeter to detect unauthorized "ANY/ANY" rules or insecure protocols.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Transition from sample-based testing to deterministic, API-driven programmatic evaluation of the entire rule base against a defined secure configuration matrix.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Manual sampling of 25-50 rules out of thousands leaves massive blind spots. Programmatic evaluation ensures 100% coverage, eliminating human error and identifying temporary "any/any" rules that were forgotten after troubleshooting.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>API Extraction:</strong> Run a daily cron job to pull the unified rule base from the Network Security Policy Management (NSPM) tool via REST API.</li>
                <li><strong>Rule Evaluation:</strong> Script evaluates 100% of rules against the corporate baseline (e.g., Source=ANY, Destination=ANY, Action=ALLOW, Port=22/23/3389).</li>
                <li><strong>Ticket Generation:</strong> Automatically generate a ServiceNow incident for any rule violating the baseline that lacks an approved exception ID in the rule comment.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Python Automation Snippet (Conceptual API Check):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests<br/><br/>
                # Fetch all rules from NSPM tool<br/>
                response = requests.get('https://nspm.corp.local/api/v1/rules', headers=auth_headers)<br/>
                rules = response.json()<br/><br/>
                for rule in rules:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if rule['source'] == 'ANY' and rule['destination'] == 'ANY' and rule['action'] == 'ALLOW':<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if not check_servicenow_exception(rule['comment_ticket_id']):<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;trigger_alert(f"CRITICAL: Unauthorized ANY/ANY rule detected: &#123;rule['id']&#125;")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> This script acts as a middleware client, authenticating to the NSPM API, pulling the normalized rule base across all vendor firewalls, and iterating through each rule to flag overly permissive configurations missing a valid exception ticket.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes a centralized NSPM tool (like Tufin or AlgoSec) is fully deployed and successfully ingesting configs from all underlying firewalls (Palo Alto, Check Point, etc.). Also assumes exception tracking is standardized (e.g., engineers consistently put ServiceNow ticket IDs in the rule comments).
              </div>
            </div>
          </div>
        </div>

        {/* 2. Cloud Network Security Groups (CSPM) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Globe className="h-6 w-6 text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Cloud Perimeter Exposure (CSPM / Wiz / Prisma Cloud)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of cloud network perimeters (AWS Security Groups, Azure NSGs, GCP Firewalls) are continuously monitored for public exposure of management ports.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Utilize Cloud Security Posture Management (CSPM) tools paired with serverless auto-remediation functions to enforce immutable infrastructure principles.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Cloud environments change too rapidly for periodic audits. Event-driven remediation ensures that even if an engineer temporarily opens a port for troubleshooting, the control environment self-heals within minutes, drastically reducing the window of exposure.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Continuous Scanning:</strong> Leverage CSPM to continuously evaluate cloud configurations against CIS Benchmarks.</li>
                <li><strong>Auto-Remediation:</strong> Implement serverless functions (e.g., AWS Lambda, Azure Functions) triggered by CSPM alerts to automatically revoke <code>0.0.0.0/0</code> access to ports 22 (SSH) and 3389 (RDP).</li>
                <li><strong>Audit Verification:</strong> The audit tests the <em>effectiveness of the automation</em> by deploying a test NSG with an open port and verifying the auto-remediation function closes it within 5 minutes.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Azure Resource Graph Query (Continuous Audit):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                Resources<br/>
                | where type =~ "microsoft.network/networksecuritygroups"<br/>
                | mv-expand rule = properties.securityRules<br/>
                | where rule.properties.access == "Allow" and rule.properties.direction == "Inbound"<br/>
                | where rule.properties.sourceAddressPrefix == "*" or rule.properties.sourceAddressPrefix == "0.0.0.0/0"<br/>
                | where rule.properties.destinationPortRange in ("22", "3389")<br/>
                | project name, resourceGroup, subscriptionId, ruleName = rule.name
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> ARG queries the Azure control plane directly across all subscriptions in a tenant, filtering for Network Security Groups (NSGs) that have inbound allow rules from the internet (`0.0.0.0/0`) on management ports (22, 3389).<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes the auditor or service principal running the query has at least `Reader` access at the Root Management Group level to see all subscriptions. Assumes standard port numbers are used (if engineers obfuscate SSH to port 2222, this specific query would miss it, requiring deeper CSPM inspection).
              </div>
            </div>
          </div>
        </div>

        {/* 3. Asset Coverage Reconciliation */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Asset Coverage Reconciliation (CMDB vs. Scanners)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Achieve 100% certainty that all active network subnets and IP addresses are being actively scanned by the enterprise vulnerability management tool (e.g., Tenable, Qualys).
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Perform a continuous set-difference operation between the absolute truth of network routing (BGP/IPAM) and the configured scope of the vulnerability scanner.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Scanners only scan what they are told to scan. By reconciling against the actual routing tables, auditors can definitively prove the absence of "dark space" or unmonitored shadow networks, which are prime targets for attackers.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Data Ingestion:</strong> Extract all active IP subnets from the core routing tables (via Cisco ACI / BGP route reflectors) or IPAM (InfoBlox).</li>
                <li><strong>Scanner Reconciliation:</strong> Extract the configured scan zones/ranges from the vulnerability scanner via API.</li>
                <li><strong>Gap Analysis:</strong> A Python script performs a daily set difference operation (<code>Active_Subnets - Scanned_Subnets</code>) to identify "dark space" on the network that is unmonitored.</li>
              </ul>
            </div>
            <div className="bg-fuchsia-50 p-4 rounded-sm border border-fuchsia-200">
              <h4 className="font-semibold text-fuchsia-900 mb-2 text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> Why 100% Coverage Matters
              </h4>
              <p className="text-sm text-fuchsia-800">
                A vulnerability scanner is only as good as its scope. Fortune 100 breaches frequently occur in "forgotten" subnets (e.g., legacy acquisitions, shadow IT labs) that were never added to the scanning schedule. Automating this reconciliation is a mandatory continuous control.
              </p>
            </div>
          </div>
        </div>

        {/* 4. Microsegmentation & Lateral Movement */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Activity className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">4. Microsegmentation & Lateral Movement (Illumio / Guardicore)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Continuously verify that Zero Trust network boundaries are enforced and that lateral movement between critical environments (e.g., Dev to Prod, IT to OT) is blocked.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Analyze network flow telemetry and policy enforcement states via API to validate that logical boundaries are actively dropping unauthorized cross-environment traffic.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Traditional VLANs are often porous. By auditing the actual dropped flow logs at the workload level, auditors can prove that Zero Trust policies are functioning as designed, rather than relying on static firewall configurations.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Policy Enforcement Audit:</strong> Query the microsegmentation controller API to ensure 100% of production workloads are in "Enforcement" mode, not just "Visibility/Build" mode.</li>
                <li><strong>Flow Log Analysis:</strong> Automate SIEM queries to detect any dropped traffic between explicitly isolated environments (e.g., PCI CDE to Non-PCI). High volumes of dropped traffic indicate active lateral movement attempts or misconfigured applications.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Splunk SPL Query (Network Flow Drops):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                index=network_flows action=blocked src_environment="Development" dest_environment="Production" <br/>
                | stats count by src_ip, dest_ip, dest_port <br/>
                | where count &gt; 100 <br/>
                | sort - count
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> This query searches the SIEM for network flow logs where the action was explicitly `blocked` by the microsegmentation tool, grouping them by source and destination to find high-volume lateral movement attempts across environment boundaries.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes flow logs from the microsegmentation platform (e.g., Illumio, Guardicore) are actively forwarded to Splunk. Crucially, it assumes asset tagging/labeling (e.g., `src_environment="Development"`) is accurate, consistently applied in the telemetry, and parsed correctly by Splunk.
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
