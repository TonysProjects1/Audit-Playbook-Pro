import { Activity, ShieldAlert, Search, FileText, ShieldCheck, Code } from 'lucide-react';

export function CcpaMonitoringPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Activity className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Monitoring & Defenses</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(6), (7), (8), and (9). Automated audit procedures for vulnerability scans, audit-log management, network monitoring, and antimalware protections.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Automated Audit Procedures</h2>

        {/* 2. Audit-log Management */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <FileText className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Audit-log Management (Section 7123(c)(7))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure comprehensive logging is enabled, centralized, and actively monitored without interruption.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Log Ingestion Health:</strong> Query the SIEM (e.g., Splunk) to verify that all expected critical log sources (firewalls, IdP, servers) have sent logs within the last 24 hours. Silence indicates a broken log pipeline.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Splunk SPL (Log Source Health Check):
              </h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                | tstats latest(_time) as latest_time by index, sourcetype<br/>
                | eval delay_hours = round((now() - latest_time) / 3600, 2)<br/>
                | where delay_hours &gt; 24<br/>
                | sort - delay_hours
              </code>
              <div className="bg-slate-50 p-3 rounded border border-slate-200 text-sm text-slate-700">
                <strong>Query Concept:</strong> Calculates the time since the last log event was received for every index and sourcetype. Flags any critical log source that has stopped reporting for more than 24 hours, which would blind incident responders during an attack.
              </div>
            </div>
          </div>
        </div>

        {/* 4. Antivirus */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Antivirus and Antimalware (Section 7123(c)(9))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure endpoints and servers are protected against malicious software with active, up-to-date agents.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Agent Health:</strong> Query the EDR API (e.g., CrowdStrike) to identify endpoints where the sensor is installed but in a "Reduced Functionality" or "Offline" state for an extended period.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (CrowdStrike Agent Health):
              </h4>
              <code className="block p-3 bg-slate-900 rounded-lg text-xs font-mono text-emerald-400 break-all mb-3">
                import requests<br/><br/>
                # Query CrowdStrike API for devices<br/>
                response = requests.get('https://api.crowdstrike.com/devices/queries/devices/v1', headers=auth)<br/>
                device_ids = response.json()['resources']<br/><br/>
                # Get detailed status for devices<br/>
                details = requests.post('https://api.crowdstrike.com/devices/entities/devices/v1', json=&#123;"ids": device_ids&#125;, headers=auth).json()<br/><br/>
                for device in details['resources']:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if device.get('status') != 'normal':<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: Endpoint &#123;device.get('hostname')&#125; has EDR status: &#123;device.get('status')&#125;")
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
