import { Server, ShieldAlert, Lock, Info, FileText, Download, CheckCircle2, Target } from 'lucide-react';

export function MainframePlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Server className="h-8 w-8 text-purple-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Mainframe Security (RACF)</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Audit procedures for IBM zSystems. Focuses on RACF/ACF2 access controls, dataset protection, and privileged access.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-100">Critical</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Insider Threat, Privilege Escalation</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">RACF Profile Review</div>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            Mainframes process the core financial and operational transactions for Fortune 100 companies. Security is heavily reliant on the External Security Manager (ESM), primarily RACF, ACF2, or Top Secret.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-purple-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Access Controls & RACF</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>SPECIAL & OPERATIONS:</strong> Audit users with the `SPECIAL` (system-wide admin) or `OPERATIONS` (system-wide file access) attributes. These must be strictly limited and monitored.</li>
                <li><strong>Dataset Protection:</strong> Verify that critical system datasets (e.g., `SYS1.PARMLIB`, `SYS1.LINKLIB`) have strict UACC (Universal Access Authority) of `NONE`.</li>
                <li><strong>Network Access:</strong> Ensure TN3270 emulators connect over encrypted sessions (TN3270E over TLS/TCP 992) rather than cleartext (TCP 23).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
