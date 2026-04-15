import { UserMinus, ShieldAlert, Info, FileText, Download } from 'lucide-react';

export function OffboardingAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <UserMinus className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">HR Offboarding & Access Revocation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for identity lifecycle management. Focuses on mathematically proving that terminated employees have all access revoked within SLA.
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
          <div className="text-lg font-medium text-slate-100">Insider Threats, Orphaned Accounts</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">Workday, AD, Splunk</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Identity Lifecycle</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> The process of provisioning, modifying, and de-provisioning user access based on HR events (hiring, transferring, terminating).
          </p>
          <p>
            <strong>Auditor Context:</strong> Offboarding is historically the highest-risk area in IT General Controls (ITGC). Manual offboarding processes are prone to human error, leaving active accounts for disgruntled former employees.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Orphaned Accounts:</strong> Accounts that remain active long after the user has left the company.</li>
            <li><strong>Post-Termination Access:</strong> Former employees logging in to download sensitive data or sabotage systems.</li>
            <li><strong>Disconnected Systems:</strong> Applications not integrated with SSO that require manual, often forgotten, de-provisioning.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Post-Termination Authentication Detection</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Mathematically prove that 100% of terminated employees and contractors have all access revoked within 24 hours of their termination date.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Automate a daily pull of the termination report from the HRIS (e.g., Workday). Script a cross-reference against Active Directory, Entra ID, and local application databases to identify any active accounts or successful logins post-termination.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Instead of sampling 25 random terminations, this approach evaluates every single termination against actual authentication logs, providing absolute assurance that no post-termination access occurred.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>HR Data Ingestion:</strong> Ingest the daily termination list from Workday into the SIEM.</li>
                <li><strong>Log Correlation:</strong> Search authentication logs (AD, Entra ID, VPN, SaaS apps) for successful logins by users on the termination list, where the login time is &gt; 24 hours after the termination timestamp.</li>
                <li><strong>Alerting:</strong> Trigger an immediate critical incident if post-termination access is detected.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Splunk SPL Query (Post-Termination Logins):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                index=auth action=success<br/>
                | lookup workday_terminations.csv email as user OUTPUT termination_date<br/>
                | where isnotnull(termination_date)<br/>
                | eval term_epoch = strptime(termination_date, "%Y-%m-%d")<br/>
                | eval login_epoch = _time<br/>
                | where login_epoch &gt; (term_epoch + 86400) // 24 hours post-term<br/>
                | table _time, user, app, termination_date
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Joins authentication logs with an HR termination lookup table. It calculates the time difference between the login event and the termination date, flagging any successful login that occurred more than 24 hours after the employee left.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes HR data is accurately and securely exported to the SIEM daily, and that usernames/emails match consistently between HR and IT systems.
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
              <li><strong>IGA Dashboards (SailPoint / Saviynt):</strong> Native reports showing orphaned accounts, failed de-provisioning tasks, and access review completion rates.</li>
              <li><strong>Workday Custom Reports:</strong> Scheduled reports exporting daily terminations, transfers, and leave-of-absence events.</li>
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
              <li><strong>Python/Pandas:</strong> The most common "free" tool for this is writing Python scripts using Pandas to merge CSV exports from HR and IT systems to find discrepancies.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
