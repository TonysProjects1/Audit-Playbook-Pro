import { Database, ShieldAlert, Key, Lock, FileCode, Info, FileText, Download } from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

export function DatabasePlaybook() {
  return (
    <PlaybookTemplate
      title="Database Systems Playbook"
      description="Comprehensive audit procedures for relational and NoSQL databases (SQL Server, PostgreSQL, MongoDB). Focuses on access control, encryption, and auditing."
      icon={Database}
      complexity="Critical"
      tools="SQL Queries & Config Review"
      focus="SQL Injection, Data Exfiltration"
    >
      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Database Systems</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Databases are the crown jewels of any organization, storing PII, PCI, intellectual property, and financial records.
          </p>
          <p>
            <strong>Auditor Context:</strong> Database security requires defense-in-depth. Network controls (firewalls) are not enough; authentication, authorization (least privilege), encryption at rest/transit, and robust auditing are required.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Default Accounts:</strong> Failure to disable or change passwords for default administrative accounts (e.g., `sa` in SQL Server, `postgres` in PostgreSQL).</li>
            <li><strong>Over-privileged Users:</strong> Application service accounts granted `db_owner` or `sysadmin` roles.</li>
            <li><strong>Lack of Encryption:</strong> Sensitive data stored in plaintext, or connections allowed without TLS.</li>
            <li><strong>Insufficient Auditing:</strong> Failure to log failed login attempts or queries against sensitive tables.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>

        {/* 1. Access Control */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Access Control & Authentication</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure only authorized users and applications have access, and least privilege is enforced.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Review the list of users with administrative privileges (e.g., `sysadmin` in SQL Server).</li>
                <li>Verify that application service accounts only have DML (Data Manipulation Language) access to specific tables, not DDL (Data Definition Language) access.</li>
                <li>Check if Active Directory / Entra ID authentication is enforced over local SQL authentication.</li>
              </ul>
            </div>
            <div>
              <div className="text-slate-500 mb-2 text-sm font-mono"># SQL Server Query (Sysadmins)</div>
              <CodeBlock 
                language="sql" 
                code={`SELECT name, type_desc, is_disabled \nFROM sys.server_principals \nWHERE IS_SRVROLEMEMBER('sysadmin', name) = 1;`}
              />
            </div>
          </div>
        </div>

        {/* 2. Encryption & Auditing */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Encryption & Auditing</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Protect data at rest and ensure a forensic trail exists for unauthorized access attempts.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Verify Transparent Data Encryption (TDE) is enabled for databases containing sensitive data.</li>
                <li>Ensure the database is configured to force encrypted connections (TLS).</li>
                <li>Review database audit specifications to ensure failed logins and access to sensitive tables are logged.</li>
              </ul>
            </div>
            <div>
              <div className="text-slate-500 mb-2 text-sm font-mono"># SQL Server Query (TDE Status)</div>
              <CodeBlock 
                language="sql" 
                code={`SELECT db.name, dek.encryption_state \nFROM sys.databases db \nLEFT JOIN sys.dm_database_encryption_keys dek ON db.database_id = dek.database_id;`}
              />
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
              <li><strong>SQL Server Management Studio (SSMS) Standard Reports:</strong> Reports like "Schema Changes History" or "Server Logins".</li>
              <li><strong>Oracle Enterprise Manager:</strong> Provides comprehensive security and compliance reporting for Oracle databases.</li>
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
              <li><strong>DBATools (PowerShell):</strong> An open-source PowerShell module with hundreds of commands to manage and audit SQL Server.</li>
              <li><strong>SQLmap:</strong> While primarily a penetration testing tool for SQL injection, it can be used to validate if applications are properly sanitizing inputs to the database.</li>
            </ul>
          </div>
        </div>
      </div>

    </PlaybookTemplate>
  );
}
