import { Network, ShieldAlert, Server, Settings, ShieldCheck, Code } from 'lucide-react';

export function CcpaInfrastructurePlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Network className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Infrastructure & Network Security</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          CCPA Section 7123(c)(5), (10), and (11). Automated audit procedures for secure configuration, patch management, network segmentation, and port controls.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Automated Audit Procedures</h2>

        {/* 1. Secure Configuration */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Settings className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Patch Management (Section 7123(c)(5))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure hardware and software are securely configured and updated systematically to protect personal information.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Patch SLAs:</strong> Query vulnerability scanners (e.g., Tenable, Qualys) via API to identify any critical vulnerabilities on systems processing personal information that have remained unpatched beyond the corporate SLA (e.g., 30 days).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (Tenable API SLA Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests<br/><br/>
                # Query Tenable.io for critical vulns older than 30 days<br/>
                payload = &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;"filters": [<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#123;"filter": "severity", "quality": "eq", "value": "Critical"&#125;,<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#123;"filter": "vulnerability_discovered", "quality": "lt", "value": "30"&#125;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;]<br/>
                &#125;<br/>
                response = requests.post('https://cloud.tenable.com/vulns/export', json=payload, headers=headers)<br/>
                # Process export and flag SLA violations
              </code>
            </div>
          </div>
        </div>

        {/* 2. Network Segmentation */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Server className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Network Segmentation (Section 7123(c)(10))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure the information system is segmented to prevent lateral movement of malicious actors.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>VPC Peering Checks:</strong> Query cloud environments (e.g., AWS EC2) to verify that production VPCs containing personal information are not broadly peered with development or testing VPCs.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (AWS VPC Peering Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import boto3<br/><br/>
                ec2 = boto3.client('ec2')<br/>
                peerings = ec2.describe_vpc_peering_connections()['VpcPeeringConnections']<br/><br/>
                for peer in peerings:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if peer['Status']['Code'] == 'active':<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"Review Active Peering: &#123;peer['RequesterVpcInfo']['VpcId']&#125; &lt;-&gt; &#123;peer['AccepterVpcInfo']['VpcId']&#125;")
              </code>
            </div>
          </div>
        </div>

        {/* 3. Ports and Services */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Ports, Services, and Protocols (Section 7123(c)(11))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure only necessary ports, services, and protocols are allowed, and management ports are not exposed to the internet.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>External Exposure:</strong> Use Cloud Security Posture Management (CSPM) queries to continuously monitor Network Security Groups (NSGs) or Security Groups for inbound rules allowing `0.0.0.0/0` on ports 22 (SSH) or 3389 (RDP).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Azure Resource Graph Query (NSG Exposure):
              </h4>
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
                <strong>Query Concept:</strong> Continuously queries the Azure control plane to find any firewall rule that accidentally exposes management ports to the entire internet, a primary vector for ransomware.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
