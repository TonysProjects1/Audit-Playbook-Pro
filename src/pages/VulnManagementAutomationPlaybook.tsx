import { Bug, ShieldAlert, Info, FileText, Download } from 'lucide-react';

export function VulnManagementAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Bug className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Vulnerability Management SLA & Coverage</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for vulnerability management. Focuses on programmatic verification of scanning coverage and SLA enforcement.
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
          <div className="text-lg font-medium text-slate-100">Exploitation of Known CVEs</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">Tenable, Qualys, Jira</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Vulnerability Management</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> The continuous process of identifying, classifying, prioritizing, remediating, and mitigating software vulnerabilities.
          </p>
          <p>
            <strong>Auditor Context:</strong> Most breaches exploit known vulnerabilities for which patches have been available for months. Auditors must verify not just that a scanner exists, but that it covers the entire network and that remediation SLAs are strictly enforced.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Blind Spots:</strong> Network segments or cloud accounts that are not being scanned.</li>
            <li><strong>SLA Violations:</strong> Critical vulnerabilities remaining unpatched past the 30-day policy window.</li>
            <li><strong>Exception Abuse:</strong> Indefinite risk acceptance without compensating controls.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. SLA Enforcement & Exception Reconciliation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Verify that critical vulnerabilities are patched within policy SLAs (e.g., 30 days) and that any overdue vulnerabilities have a formally approved exception ticket.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Query the vulnerability management API for all "Critical" CVEs older than 30 days, then query the ticketing system (Jira/ServiceNow) to see if an exception was formally approved.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Auditors spend hundreds of hours manually matching Excel spreadsheets of vulnerabilities to IT tickets. Automating this highlights the exact assets being neglected and proves mathematical compliance with the patching policy.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Vuln Extraction:</strong> Pull all open vulnerabilities with severity "Critical" and age &gt; 30 days from Tenable/Qualys.</li>
                <li><strong>Ticket Reconciliation:</strong> For each overdue vulnerability, query Jira/ServiceNow for an active, approved exception ticket linked to that asset/CVE.</li>
                <li><strong>Violation Flagging:</strong> Any overdue vulnerability without an approved exception is an SLA violation.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Python Automation Snippet (SLA Check):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # 1. Get overdue criticals from Tenable<br/>
                overdue_vulns = tenable.exports.vulns(severity='critical', first_found='&lt;30d')<br/><br/>
                # 2. Check Jira for exceptions<br/>
                for vuln in overdue_vulns:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;jql = f'project = SEC_EXC AND status = Approved AND "CVE" ~ "&#123;vuln.cve&#125;" AND "Asset" ~ "&#123;vuln.asset&#125;"'<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;tickets = jira.search_issues(jql)<br/><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if not tickets:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"SLA VIOLATION: &#123;vuln.asset&#125; - &#123;vuln.cve&#125; is &#123;vuln.age&#125; days old with no exception.")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Automates the manual tie-out process between the security scanner and the IT ticketing system, instantly identifying unmitigated risks.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes a mature ticketing process where CVEs and Asset IDs are consistently recorded in exception tickets.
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
              <li><strong>Tenable/Qualys SLA Dashboards:</strong> Native widgets showing vulnerability age and mitigation trends.</li>
              <li><strong>ServiceNow Vulnerability Response:</strong> If integrated, provides native reporting on patch SLAs and exception workflows.</li>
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
              <li><strong>OpenVAS (Greenbone):</strong> A full-featured open-source vulnerability scanner for environments without commercial tools.</li>
              <li><strong>Nuclei:</strong> Fast, template-based vulnerability scanner focused on web applications and modern misconfigurations.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
