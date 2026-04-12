import { ShieldAlert, Key, Database, Network, Activity, AlertTriangle, GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CcpaDashboard() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">CCPA Cybersecurity Audit Dashboard</h1>
        <p className="mt-2 text-lg text-slate-600 max-w-3xl">
          California Privacy Protection Agency (CPPA) Section 7123 compliance. This dashboard tracks the required components of the annual cybersecurity audit for businesses processing significant amounts of personal information.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Authentication & Access */}
        <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
              <Key className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              <Link to="/ccpa/access" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Authentication & Access
              </Link>
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Section 7123(c)(1) & (3). Multi-factor authentication, password policies, and privileged account management.
            </p>
          </div>
          <div className="flex items-center text-sm font-medium text-indigo-600">
            View Playbook <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Data Protection & Inventory */}
        <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              <Link to="/ccpa/data-protection" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Data Protection & Inventory
              </Link>
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Section 7123(c)(2), (4) & (16). Encryption, data mapping, hardware/software inventories, and retention schedules.
            </p>
          </div>
          <div className="flex items-center text-sm font-medium text-indigo-600">
            View Playbook <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Infrastructure & Network */}
        <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
              <Network className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              <Link to="/ccpa/infrastructure" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Infrastructure & Network
              </Link>
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Section 7123(c)(5), (10) & (11). Secure configuration, patch management, network segmentation, and port controls.
            </p>
          </div>
          <div className="flex items-center text-sm font-medium text-indigo-600">
            View Playbook <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Monitoring & Defenses */}
        <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              <Link to="/ccpa/monitoring" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Monitoring & Defenses
              </Link>
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Section 7123(c)(6), (7), (8) & (9). Vulnerability scans, audit-log management, DLP, and antimalware protections.
            </p>
          </div>
          <div className="flex items-center text-sm font-medium text-indigo-600">
            View Playbook <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Incident & Continuity */}
        <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              <Link to="/ccpa/incident-response" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Incident & Continuity
              </Link>
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Section 7123(c)(17) & (18). Incident response management, testing capabilities, and disaster recovery plans.
            </p>
          </div>
          <div className="flex items-center text-sm font-medium text-indigo-600">
            View Playbook <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Training & Vendor Mgmt */}
        <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 mb-4">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              <Link to="/ccpa/training-vendors" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Training & Vendor Mgmt
              </Link>
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Section 7123(c)(12), (13), (14) & (15). Cybersecurity awareness, secure coding, and third-party oversight.
            </p>
          </div>
          <div className="flex items-center text-sm font-medium text-indigo-600">
            View Playbook <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
