import { AlertTriangle, ShieldAlert, ShieldCheck, Activity, Code } from 'lucide-react';

export function CcpaIncidentPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <AlertTriangle className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Incident Response & Continuity</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          CCPA Section 7123(c)(17) and (18). Automated audit procedures for incident response management, testing capabilities, and disaster recovery plans.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Automated Audit Procedures</h2>

        {/* 1. Incident Response */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Incident Response Management (Section 7123(c)(17))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure the business has a documented incident response plan and tests its capabilities.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Tabletop Exercise Tracking:</strong> Check the compliance management system (e.g., Jira, GRC tool) to ensure an incident response tabletop exercise ticket was completed within the last 12 months.</li>
                <li><strong>Incident SLA Monitoring:</strong> Query the ticketing system (e.g., PagerDuty, Jira Service Desk) to measure the Mean Time to Respond (MTTR) for critical security incidents against the documented SLA.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (Jira Incident SLA Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests<br/><br/>
                # Query Jira for critical security incidents in the last 30 days<br/>
                jql = 'project = SEC AND priority = Critical AND created &gt;= -30d'<br/>
                issues = requests.get(f'https://jira.corp.com/rest/api/2/search?jql=&#123;jql&#125;', headers=auth).json()['issues']<br/><br/>
                for issue in issues:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;created = parse_date(issue['fields']['created'])<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;resolved = parse_date(issue['fields']['resolutiondate'])<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if resolved and (resolved - created).total_seconds() &gt; 3600: # 1 hour SLA<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: Incident &#123;issue['key']&#125; breached the 1-hour resolution SLA.")
              </code>
            </div>
          </div>
        </div>

        {/* 2. Business Continuity */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Activity className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Business Continuity & Disaster Recovery (Section 7123(c)(18))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure the business can recover personal information and maintain operations following a disruptive event or ransomware attack via immutable backups.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Backup Verification:</strong> Query the enterprise backup solution API (e.g., AWS Backup, Rubrik) to verify that all critical databases containing personal information are assigned to an active backup plan.</li>
                <li><strong>Job Success Rate:</strong> Automate the daily checking of backup job statuses to flag any critical databases where backups have failed for consecutive days.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (AWS Backup Compliance):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import boto3<br/><br/>
                backup = boto3.client('backup')<br/>
                jobs = backup.list_backup_jobs(ByState='FAILED')['BackupJobs']<br/><br/>
                for job in jobs:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;resource_arn = job['ResourceArn']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;job_id = job['BackupJobId']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: Backup failed for resource &#123;resource_arn&#125;. Job ID: &#123;job_id&#125;")<br/><br/>
                # Additionally, check if critical DynamoDB/RDS instances lack a backup plan<br/>
                # using backup.get_supported_resource_types() and comparing against active plans.
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Instead of manually sampling 10 servers to see if they backed up successfully, this script queries the central backup orchestrator to identify 100% of failed backup jobs across the environment, ensuring data availability requirements under CCPA are met.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
