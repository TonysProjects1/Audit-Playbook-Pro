import { Cpu, ShieldAlert, Lock, Info, FileText, Download, CheckCircle2, Target } from 'lucide-react';

export function OTPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Cpu className="h-8 w-8 text-yellow-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Operational Technology (OT) & ICS</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Audit procedures for Industrial Control Systems (ICS), SCADA, and manufacturing environments. Focuses on the Purdue Model and network isolation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-100">Critical (Safety)</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Ransomware, Physical Sabotage</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">Architecture Review</div>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            OT environments control physical processes (power grids, assembly lines). Security prioritizes Availability and Safety over Confidentiality. Legacy systems (Windows XP) and insecure protocols are common.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-yellow-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Network Segmentation (Purdue Model)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>IT/OT Convergence:</strong> Verify strict firewall rules between the IT Enterprise Network (Level 4/5) and the OT Operations Network (Level 3). Direct internet access from OT must be blocked.</li>
                <li><strong>Industrial Protocols:</strong> Ensure insecure protocols like Modbus (TCP 502), DNP3 (TCP 20000), or Ethernet/IP (TCP 44818) do not cross the IT/OT boundary.</li>
                <li><strong>Remote Access:</strong> Audit remote vendor access to OT. It must terminate at a DMZ jump host with MFA, and RDP (TCP 3389) or VNC (TCP 5900) should be heavily monitored.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
