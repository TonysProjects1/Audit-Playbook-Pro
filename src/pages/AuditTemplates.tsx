import { FileText, Download, FileSpreadsheet, FileCode } from 'lucide-react';

export function AuditTemplates() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <FileText className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Audit Templates & Resources</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Standardized workpapers, testing matrices, and reporting templates mapped to industry frameworks (SOC 2, ISO 27001, NIST CSF).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Template Card 1 */}
        <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100 font-mono">ITGC Testing Matrix (Excel)</h3>
          </div>
          <p className="text-sm text-slate-400 flex-1 mb-4">
            A comprehensive Excel workbook containing standard IT General Controls (ITGC) test steps for Logical Access, Change Management, and IT Operations.
          </p>
          <button className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-slate-900 text-white rounded-sm hover:bg-slate-800 transition-colors text-sm font-medium">
            <Download className="h-4 w-4" /> Download Template
          </button>
        </div>

        {/* Template Card 2 */}
        <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100 font-mono">Audit Report Template (Word)</h3>
          </div>
          <p className="text-sm text-slate-400 flex-1 mb-4">
            Executive summary and detailed finding templates designed for Fortune 100 Audit Committees and executive leadership.
          </p>
          <button className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-slate-900 text-white rounded-sm hover:bg-slate-800 transition-colors text-sm font-medium">
            <Download className="h-4 w-4" /> Download Template
          </button>
        </div>

        {/* Template Card 3 */}
        <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-fuchsia-100 rounded-sm text-fuchsia-600">
              <FileCode className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-100 font-mono">Automation Script Library</h3>
          </div>
          <p className="text-sm text-slate-400 flex-1 mb-4">
            A repository of Python, PowerShell, and KQL scripts used in the Automation Playbooks for continuous auditing.
          </p>
          <button className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-slate-900 text-white rounded-sm hover:bg-slate-800 transition-colors text-sm font-medium">
            <ExternalLinkIcon className="h-4 w-4" /> View GitHub Repo
          </button>
        </div>
      </div>
    </div>
  );
}

function ExternalLinkIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
