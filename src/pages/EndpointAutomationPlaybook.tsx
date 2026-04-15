import { MonitorSmartphone, ShieldAlert, Info, FileText, Download } from 'lucide-react';

export function EndpointAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <MonitorSmartphone className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Endpoint Security & Agent Health Reconciliation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for endpoint security coverage. Focuses on programmatic reconciliation between directory services, asset inventory, and EDR consoles.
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
          <div className="text-lg font-medium text-slate-100">Unmonitored Endpoints, Ransomware</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">CrowdStrike, Intune, ServiceNow</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Endpoint Security</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Endpoint Detection and Response (EDR) and Mobile Device Management (MDM) agents are the last line of defense on corporate laptops, servers, and mobile devices.
          </p>
          <p>
            <strong>Auditor Context:</strong> Deploying an EDR tool is not a one-and-done activity. Agents break, get uninstalled by rogue admins, or fail to deploy on newly provisioned machines. If the SOC cannot see the endpoint, they cannot defend it.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Coverage Gaps:</strong> Devices joined to the domain but missing the EDR sensor.</li>
            <li><strong>Stale Agents:</strong> Sensors that haven't checked in for 30+ days due to network issues or tampering.</li>
            <li><strong>CMDB Inaccuracies:</strong> The IT asset inventory not reflecting the reality of deployed hardware.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Multi-Way Agent Health Reconciliation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of corporate assets have active, healthy, and communicating security agents.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Automate a daily multi-way reconciliation. Pull the active device list from Entra ID / Active Directory, the hardware inventory from the CMDB (ServiceNow), and the active sensor list from the EDR console (e.g., CrowdStrike Falcon).
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Relying solely on the EDR console for coverage metrics is a logical fallacy (it only knows what it knows). By diffing against the directory service and CMDB, auditors can mathematically prove the existence of unmonitored endpoints.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Data Extraction:</strong> Pull all active computer objects from AD/Entra ID (excluding disabled/stale accounts).</li>
                <li><strong>EDR Extraction:</strong> Pull all active hostnames from the EDR API.</li>
                <li><strong>Set Difference:</strong> Identify hostnames present in AD but missing from EDR.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Python Automation Snippet (Conceptual Reconciliation):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests<br/><br/>
                # 1. Get Active AD Computers (Mocked)<br/>
                ad_hosts = get_active_ad_computers()<br/><br/>
                # 2. Get CrowdStrike Hosts<br/>
                headers = &#123;'Authorization': f'Bearer &#123;cs_token&#125;'&#125;<br/>
                cs_response = requests.get('https://api.crowdstrike.com/devices/queries/devices/v1', headers=headers)<br/>
                cs_hosts = cs_response.json()['resources']<br/><br/>
                # 3. Reconcile<br/>
                unmonitored_hosts = set(ad_hosts) - set(cs_hosts)<br/>
                if unmonitored_hosts:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;trigger_alert(f"Found &#123;len(unmonitored_hosts)&#125; active AD hosts missing EDR sensor.")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> This script acts as a reconciliation engine, pulling the "source of truth" for active devices from the directory and subtracting the devices known to the EDR platform. The remainder represents the coverage gap.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes AD computer objects are actively lifecycle-managed (e.g., stale computers are disabled after 90 days), otherwise the reconciliation will produce massive false positives.
              </div>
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
              <li><strong>CrowdStrike Sensor Health:</strong> Native dashboards showing sensors in Reduced Functionality Mode (RFM) or offline for &gt; 30 days.</li>
              <li><strong>Intune Compliance Reports:</strong> Reports highlighting devices failing compliance policies (e.g., missing BitLocker, outdated OS).</li>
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
              <li><strong>FleetDM (Osquery):</strong> Open-source endpoint telemetry platform that can be used to query endpoint state (installed software, running processes) across the fleet without expensive commercial EDR licenses.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
