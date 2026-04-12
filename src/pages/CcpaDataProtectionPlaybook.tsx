import { Database, ShieldAlert, FileText, HardDrive, Lock } from 'lucide-react';

export function CcpaDataProtectionPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Database className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Data Protection & Inventory</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(2), (4), and (16). Audit procedures for encryption, data mapping, hardware/software inventories, and retention schedules.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Audit Procedures</h2>

        {/* 1. Encryption */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Encryption (Section 7123(c)(2))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure personal information is encrypted both at rest and in transit.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Data at Rest:</strong> Verify that databases, file shares, and cloud storage buckets containing personal information use strong encryption (e.g., AES-256).</li>
                <li><strong>Data in Transit:</strong> Verify that all network traffic transmitting personal information uses secure protocols (e.g., TLS 1.2 or higher).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Inventory and Management */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <HardDrive className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Inventory and Management (Section 7123(c)(4))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure the business maintains accurate inventories of personal information, hardware, and software.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Data Mapping:</strong> Review personal information inventories (maps and flows) to identify where data is stored, how it is accessed, and how it is classified and tagged.</li>
                <li><strong>Hardware/Software Inventories:</strong> Verify the existence of comprehensive hardware and software inventories.</li>
                <li><strong>Allowlisting:</strong> Check for the use of allowlisting (discrete lists of authorized hardware and software) to control what is permitted to connect and execute.</li>
                <li><strong>Approval Processes:</strong> Review the processes for approving new hardware and software, and test controls preventing unauthorized devices from connecting.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Retention and Disposal */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <FileText className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">3. Retention Schedules & Disposal (Section 7123(c)(16))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure personal information is not retained longer than necessary and is disposed of securely.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Retention Policies:</strong> Review data retention schedules to ensure they align with business needs and legal requirements.</li>
                <li><strong>Secure Disposal:</strong> Verify that personal information no longer required is properly disposed of by shredding, erasing, or modifying the records to make them unreadable or undecipherable.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
