import { UserX, RefreshCw, Database, AlertTriangle, Workflow, FileText, CheckCircle2, ShieldAlert } from 'lucide-react';

export function IdentityTerminationAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <UserX className="h-8 w-8 text-cyan-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">
            Identity Login vs. Termination Automation
          </h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Automated reconciliation comparing the full Workday HR directory (active and terminated) against Entra ID 
          interactive sign-in logs. Detects post-termination logins and identifies rogue/ghost accounts missing from HR.
        </p>
      </div>

      {/* Quick Stats / Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Architecture Complexity</div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5 mt-1">
              <div className="w-2.5 h-6 bg-cyan-500 rounded-sm shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
              <div className="w-2.5 h-6 bg-cyan-500 rounded-sm shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
              <div className="w-2.5 h-6 bg-slate-700 rounded-sm"></div>
            </div>
            <span className="text-sm font-semibold text-slate-100 ml-2 mt-1">Moderate</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Tools</div>
          <div className="text-lg font-medium text-slate-100">Workday (RaaS), Entra ID, Node/Python</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Alerting Focus</div>
          <div className="text-lg font-medium text-slate-100 text-rose-400">Post-Term Auth Events</div>
        </div>
      </div>

      {/* Architecture Concepts */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Workflow className="h-6 w-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Architecture & Concept Model</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>The Problem:</strong> When an employee separates from the company, their Active Directory / Entra ID 
            account should be immediately disabled. If offboarding automation fails or is delayed, former employees retain access to critical SaaS applications or internal networks.
          </p>
          <p>
            <strong>The Solution Architecture:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <span className="text-slate-200 font-semibold">Source 1 (Workday):</span> Pull a daily or hourly feed of 
              <em>all</em> workers (active, on-leave, and terminated). Crucially, extract their canonical UPN, alongside alternate emails and Employee IDs to reduce join misses.
            </li>
            <li>
              <span className="text-slate-200 font-semibold">Source 2 (Entra ID):</span> Extract successful interactive sign-in events. For high-scale enterprise environments, stream logs via Entra Diagnostic Settings to an Event Hub instead of polling the Graph API to avoid paging latency.
            </li>
            <li>
              <span className="text-slate-200 font-semibold">Data Synchronization (Upsert):</span> The automation pipeline strictly stores 
              the <em>most recent</em> login datetime. Any new login fetched from Entra ID overwrites the prior stored login for that user 
              in the central database (e.g., Snowflake, SQL, or local datastore).
            </li>
            <li>
              <span className="text-slate-200 font-semibold">Evaluation Logic:</span> Calculate the time delta between 
              the termination date and the latest login date. Additionally, actively compare the Entra ID active users against the Workday active worker list to find rogue accounts.
            </li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Data Pipeline & Queries */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Data Pipeline & Queries</h2>
        
        {/* 1. Extract Workday Terminations */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-pink-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. HR IS / Workday Extraction</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              Set up a Custom Report in Workday exposed as a Service (RaaS) or use Workday Query Language (WQL) to pull the complete enterprise directory. Do not filter solely by Terminated.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800 font-mono text-sm">
              <div className="text-slate-500 mb-2"># Conceptual WQL / Report Filter (All Identities)</div>
              <div className="text-pink-300">
                SELECT Worker_ID, Primary_Work_Email, Alternate_Emails, Worker_Status, Termination_Date<br/>
                FROM allWorkers<br/>
                WHERE (Worker_Status = 'Active' OR Worker_Status = 'On Leave')<br/>
                &nbsp;&nbsp;OR (Worker_Status = 'Terminated' AND Termination_Date &gt;= '2025-01-01')
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" /> Pulling canonical keys (Worker_ID + all known emails) handles name changes or domains seamlessly.
            </p>
          </div>
        </div>

        {/* 2. Extract Entra ID Logins */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Entra ID Authentication Extraction</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              Query the Microsoft Graph API for sign-in logs, or stream them via <strong>Entra Diagnostic Settings</strong> to an Event Hub to avoid API pagination limits. <strong>Crucially</strong>, filter out Service Principals 
              and Managed Identities to focus strictly on human interactive logins.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800 font-mono text-sm">
              <div className="text-slate-500 mb-2"># Graph API Endpoint</div>
              <div className="text-blue-300">
                GET https://graph.microsoft.com/v1.0/auditLogs/signIns<br/>
                ?$filter=createdDateTime ge 2026-04-20T00:00:00Z <br/>
                &nbsp;&nbsp;and status/errorCode eq 0 <br/>
                &nbsp;&nbsp;and isInteractive eq true<br/>
                &$select=userPrincipalName,createdDateTime,appDisplayName
              </div>
            </div>
          </div>
        </div>

        {/* 3. Upsert & Evaluate */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <RefreshCw className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Upsert & Delta Verification</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              As Entra ID logs stream in, perform an UPSERT (Update if exists, Insert if new) based on UPN. 
              This ensures the database always holds the most recent sign-in per user.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800 font-mono text-sm">
              <div className="text-slate-500 mb-2"># T-SQL Conceptual Upsert & Join</div>
              <div className="text-emerald-300">
                -- Proper T-SQL MERGE (Upsert) for streaming sign-in logs<br/>
                MERGE IdentityWarehouse AS target<br/>
                USING IncomingSignIns AS source<br/>
                ON target.UPN = source.userPrincipalName<br/>
                WHEN MATCHED AND source.createdDateTime &gt; target.LastLogin THEN<br/>
                &nbsp;&nbsp;UPDATE SET target.LastLogin = source.createdDateTime<br/>
                WHEN NOT MATCHED BY TARGET THEN<br/>
                &nbsp;&nbsp;INSERT (UPN, LastLogin)<br/>
                &nbsp;&nbsp;VALUES (source.userPrincipalName, source.createdDateTime);<br/><br/>
                -- Violation 1: Post-Term Access<br/>
                SELECT u.UPN, u.LastLogin, hr.Termination_Date<br/>
                FROM IdentityWarehouse u<br/>
                JOIN WorkdayDirectory hr ON u.UPN = hr.Primary_Work_Email<br/>
                WHERE hr.Worker_Status = 'Terminated'<br/>
                AND u.LastLogin &gt; DATEADD(day, 1, CAST(hr.Termination_Date AS DATETIME));<br/><br/>
                -- Violation 2: Rogue/Ghost Account (Active in Entra, Missing in HR)<br/>
                SELECT entra.UPN, entra.AccountEnabled, login.LastLogin<br/>
                FROM EntraDirectory entra<br/>
                LEFT JOIN WorkdayDirectory hr ON entra.UPN = hr.Primary_Work_Email<br/>
                LEFT JOIN IdentityWarehouse login ON entra.UPN = login.UPN<br/>
                WHERE entra.AccountEnabled = 1 AND hr.Worker_ID IS NULL;
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Note: A generic buffer of +1 day is typically added to account for timezone differences or individuals finishing tasks on their official last day. Bringing in active users guarantees you can also spot active directory accounts that have no matching HR profile.
            </p>
          </div>
        </div>
      </div>

      {/* Enterprise Operational Controls */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-2">
          <ShieldAlert className="h-6 w-6 text-indigo-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Enterprise Operational Controls</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-sm">
            <h3 className="text-indigo-400 font-semibold mb-2">Time-Zone Aware Term Windows</h3>
            <p className="text-sm text-slate-400">
              Implement a 24-hour Workday termination lookahead, paired with time-zone normalization. This prevents false positives when a termination hasn't propagated across global AD forests yet.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-sm">
            <h3 className="text-indigo-400 font-semibold mb-2">Idempotent Ingestion & Dedupe</h3>
            <p className="text-sm text-slate-400">
              Integrate Event IDs and processing watermarks in your logs. When streaming millions of events, late arrivals happen. Only update <code>LastLogin</code> when the incoming <code>createdDateTime</code> is strictly newer.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-sm">
            <h3 className="text-indigo-400 font-semibold mb-2">False-Positive Filters</h3>
            <p className="text-sm text-slate-400">
              Actively exclude known shared accounts, break-glass accounts, and service accounts using an explicit exclusion list. Apply a 24-72 hour human review window before auto-disabling.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-sm">
            <h3 className="text-indigo-400 font-semibold mb-2">Rehire Edge Cases</h3>
            <p className="text-sm text-slate-400">
              If an employee is rehired, their old termination record might persist. Canonicalize identities by <code>Worker_ID</code> to ensure newer "Active" status effectively overlaps the old "Terminated" event.
            </p>
          </div>
        </div>
      </div>

      {/* Reporting Constraints */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-2">
          <FileText className="h-6 w-6 text-amber-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Actionable Reporting</h2>
        </div>
        <p className="text-sm text-slate-400 mb-6">
          The output should be human-readable and instantly verifiable. Cluttered reports are ignored. Keep it simple and focused strictly on humans.
        </p>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm p-6 overflow-x-auto">
          <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
            Priority Alert format
          </h3>
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950 border-b border-slate-800 text-slate-400 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 font-semibold w-1/5">User Principal Name</th>
                <th className="px-4 py-3 font-semibold">HR Status</th>
                <th className="px-4 py-3 font-semibold">Term Date</th>
                <th className="px-4 py-3 font-semibold">Last Sign-In</th>
                <th className="px-4 py-3 font-semibold">Alert Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="px-4 py-4 font-mono text-cyan-400">jsmith@company.com</td>
                <td className="px-4 py-4">Terminated</td>
                <td className="px-4 py-4">2026-04-18</td>
                <td className="px-4 py-4 text-rose-400 font-bold">2026-04-20 09:12Z</td>
                <td className="px-4 py-4">
                  <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-1 rounded-sm text-xs font-semibold">Post-Term Auth</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="px-4 py-4 font-mono text-cyan-400">wjones@company.com</td>
                <td className="px-4 py-4">Terminated</td>
                <td className="px-4 py-4">2026-04-19</td>
                <td className="px-4 py-4 text-rose-400 font-bold">2026-04-21 11:45Z</td>
                <td className="px-4 py-4">
                  <span className="bg-rose-500/20 text-rose-400 border border-rose-500/30 px-2 py-1 rounded-sm text-xs font-semibold">Post-Term Auth</span>
                </td>
              </tr>
              <tr className="hover:bg-slate-800/30 transition-colors">
                <td className="px-4 py-4 font-mono text-amber-400">contractor_bob@company.com</td>
                <td className="px-4 py-4 text-slate-500">Not Found (Null)</td>
                <td className="px-4 py-4 text-slate-500">-</td>
                <td className="px-4 py-4 text-slate-300 font-bold">2026-04-21 08:30Z</td>
                <td className="px-4 py-4">
                  <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-1 rounded-sm text-xs font-semibold">Ghost/Rogue Account</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
