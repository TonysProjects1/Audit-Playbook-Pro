import { Key, ShieldAlert, Database, Network, Activity, AlertTriangle, GraduationCap, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const regulations = [
  { section: '7123(c)(1)', desc: 'Authentication (Multi-factor authentication, strong passwords)', link: '/ccpa/access', linkText: 'Authentication & Access Controls' },
  { section: '7123(c)(2)', desc: 'Encryption of personal information, at rest and in transit', link: '/ccpa/data-protection', linkText: 'Data Protection & Inventory' },
  { section: '7123(c)(3)', desc: 'Account management and access controls (Least Privilege, PAM)', link: '/ccpa/access', linkText: 'Authentication & Access Controls' },
  { section: '7123(c)(4)', desc: 'Inventory and management of personal information, hardware, and software', link: '/ccpa/data-protection', linkText: 'Data Protection & Inventory' },
  { section: '7123(c)(5)', desc: 'Secure configuration of hardware and software (Patching, Masking)', link: '/ccpa/infrastructure', linkText: 'Infrastructure & Network Security' },
  { section: '7123(c)(6)', desc: 'Internal and external vulnerability scans, penetration testing', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(7)', desc: 'Audit-log management', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(8)', desc: 'Network monitoring and defenses (IDS/IPS, DLP)', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(9)', desc: 'Antivirus and antimalware protections', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(10)', desc: 'Segmentation of an information system', link: '/ccpa/infrastructure', linkText: 'Infrastructure & Network Security' },
  { section: '7123(c)(11)', desc: 'Limitation and control of ports, services, and protocols', link: '/ccpa/infrastructure', linkText: 'Infrastructure & Network Security' },
  { section: '7123(c)(12)', desc: 'Cybersecurity awareness', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(13)', desc: 'Cybersecurity education and training', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(14)', desc: 'Secure development and coding best practices', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(15)', desc: 'Oversight of service providers, contractors, and third parties', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(16)', desc: 'Retention schedules and proper disposal of personal information', link: '/ccpa/data-protection', linkText: 'Data Protection & Inventory' },
  { section: '7123(c)(17)', desc: 'Incident response management', link: '/ccpa/incident-response', linkText: 'Incident Response & Continuity' },
  { section: '7123(c)(18)', desc: 'Business-continuity and disaster-recovery plans', link: '/ccpa/incident-response', linkText: 'Incident Response & Continuity' },
];

export function CcpaDashboard() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">CCPA Cybersecurity Audit Dashboard</h1>
        <p className="mt-2 text-lg text-slate-600 max-w-3xl">
          California Privacy Protection Agency (CPPA) Section 7123 compliance. This dashboard tracks the required components of the annual cybersecurity audit for businesses processing significant amounts of personal information.
        </p>
      </div>

      {/* High-Level Domains Grid */}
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

      {/* Detailed Regulatory Mapping Table */}
      <div className="mt-12">
        <div className="flex items-center gap-3 mb-6">
          <ShieldAlert className="h-6 w-6 text-slate-700" />
          <h2 className="text-2xl font-bold text-slate-900">Section 7123(c) Regulatory Mapping</h2>
        </div>
        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-xl">
          <table className="min-w-full divide-y divide-slate-300">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-900 sm:pl-6 w-1/5">
                  CCPA Regulation
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 w-2/5">
                  Requirement Description
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 w-2/5">
                  Audit Approach & Automation Playbook
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {regulations.map((reg) => (
                <tr key={reg.section} className="hover:bg-slate-50 transition-colors">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-900 sm:pl-6">
                    Section {reg.section}
                  </td>
                  <td className="py-4 px-3 text-sm text-slate-600">
                    {reg.desc}
                  </td>
                  <td className="whitespace-nowrap py-4 px-3 text-sm">
                    <Link 
                      to={reg.link} 
                      className="inline-flex items-center font-medium text-indigo-600 hover:text-indigo-900"
                    >
                      {reg.linkText}
                      <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
