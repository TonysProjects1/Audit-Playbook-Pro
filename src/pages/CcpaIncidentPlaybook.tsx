import { AlertTriangle, ShieldAlert, ShieldCheck, Activity } from 'lucide-react';

export function CcpaIncidentPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <AlertTriangle className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Incident Response & Continuity</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(17) and (18). Audit procedures for incident response management, testing capabilities, and disaster recovery plans.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Audit Procedures</h2>

        {/* 1. Incident Response */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Incident Response Management (Section 7123(c)(17))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure the business is prepared to detect, respond to, and recover from security incidents.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Incident Response Plan (IRP):</strong> Review the documented IRP to ensure it includes predetermined instructions or procedures to detect, respond to, limit the consequences of, and recover from malicious attacks.</li>
                <li><strong>Definition of Security Incident:</strong> Verify the IRP defines a security incident consistently with the CCPA (an occurrence that actually or imminently jeopardizes confidentiality, integrity, or availability).</li>
                <li><strong>Testing Capabilities:</strong> Review evidence of recent tabletop exercises or simulated attacks to verify that the business actively tests its incident-response capabilities.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Business Continuity */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Activity className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Business Continuity & Disaster Recovery (Section 7123(c)(18))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure the business can recover personal information and maintain operations following a disruptive event.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>BCDR Plans:</strong> Review Business Continuity and Disaster Recovery plans for completeness.</li>
                <li><strong>Data Backups:</strong> Verify that backups of critical systems containing personal information are performed regularly and stored securely (e.g., immutable, offsite).</li>
                <li><strong>Recovery Testing:</strong> Review evidence of recent disaster recovery tests to ensure data-recovery capabilities function as intended within acceptable Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
