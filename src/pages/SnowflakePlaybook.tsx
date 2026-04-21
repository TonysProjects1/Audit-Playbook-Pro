import { Database } from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

export function SnowflakePlaybook() {
  return (
    <PlaybookTemplate
      title="Snowflake Data Cloud Security"
      description="Audit procedures for securing Snowflake data warehouses. Covers role-based access control (RBAC), network policies, data masking, and authentication controls."
      icon={Database}
      complexity="High"
      tools="Snowflake SQL, SnowSQL"
      focus="RBAC & Network Policies"
    >
      <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden mt-8">
        <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
          <Database className="h-6 w-6 text-cyan-400" />
          <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Network Policy Configuration</h3>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-400">
            Verify that network policies are applied at the account hierarchy to restrict inbound connections to trusted corporate IPs or VPC endpoints.
          </p>
          <div className="mt-4">
            <div className="text-slate-500 mb-2 text-sm font-mono"># Validate Active Network Policies</div>
            <CodeBlock 
              language="sql" 
              code={`SHOW NETWORK POLICIES;\nDESC NETWORK POLICY <policy_name>;`}
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
        <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
          <Database className="h-6 w-6 text-cyan-400" />
          <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Access Control (RBAC)</h3>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-400">
            Review user-to-role assignments and verify that PUBLIC privileges are restricted. Ensure ACCOUNTADMIN is highly guarded.
          </p>
          <div className="mt-4">
            <div className="text-slate-500 mb-2 text-sm font-mono"># Audit Users with ACCOUNTADMIN</div>
            <CodeBlock 
              language="sql" 
              code={`SHOW GRANTS OF ROLE ACCOUNTADMIN;\nSELECT * FROM SNOWFLAKE.ACCOUNT_USAGE.GRANTS_TO_USERS\nWHERE ROLE = 'ACCOUNTADMIN' AND DELETED_ON IS NULL;`}
            />
          </div>
        </div>
      </div>
    </PlaybookTemplate>
  );
}
