import { Key, ShieldAlert, Database, Network, Activity, AlertTriangle, GraduationCap, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const regulations = [
  { section: '7123(c)(1)', text: 'Authentication, including: (A) Multi-factor authentication (including multi-factor authentication that is resistant to phishing attacks for employees, independent contractors, and any other personnel, service providers, and contractors); and (B) If the business uses passwords or passphrases, strong unique passwords or passphrases (e.g., passwords that are at least eight characters in length, not on the business’s disallowed list of commonly used passwords, and not reused).', desc: 'Authentication (Multi-factor authentication, strong passwords)', link: '/ccpa/access', linkText: 'Authentication & Access Controls' },
  { section: '7123(c)(2)', text: 'Encryption of personal information, at rest and in transit.', desc: 'Encryption of personal information, at rest and in transit', link: '/ccpa/data-protection', linkText: 'Data Protection & Inventory' },
  { section: '7123(c)(3)', text: 'Account management and access controls, including: (A) Restricting each person’s, account’s, or application’s privileges and access to personal information to what is necessary for that person, account, or application to perform their duties. For example: (i) If the person is an employee, independent contractor, or any other personnel, restricting their privileges and access to personal information to what is necessary to perform the respective job functions of each individual, and revoking their privileges and access when their job functions no longer require them, including when their employment or contract is terminated; (ii) If the person is a service provider or contractor, restricting their privileges and access to personal information to what is necessary for the specific business purpose(s) set forth in, and in compliance with, the written contract between the business and the service provider or contractor required by the CCPA and section 7051; and (iii) Restricting the privileges and access of third parties to whom the business sells or shares personal information to the personal information that is necessary for the limited and specified purpose(s) set forth within the contract between the business and the third party required by the CCPA and section 7053. (B) Restricting the number of privileged accounts, restricting those privileged accounts’ access functions to only those necessary to perform the accountholder’s job, restricting the use of privileged accounts to when they are necessary to perform functions, and using a privileged-access management solution (e.g., to ensure just-in-time temporary assignment of privileged access). (C) Restricting and monitoring the creation of new accounts for employees, independent contractors, or other personnel; service providers or contractors; and privileged accounts, and ensuring that the accounts’ access and privileges are limited as set forth in subsections (c)(3)(A) and (B). (D) Restricting and monitoring physical access to personal information (e.g., through the use of badges, secure physical file locations, and enforcement of clean-desk policies).', desc: 'Account management and access controls (Least Privilege, PAM)', link: '/ccpa/access', linkText: 'Authentication & Access Controls' },
  { section: '7123(c)(4)', text: 'Inventory and management of personal information and the business’s information system, including: (A) Personal information inventories (e.g., maps and flows identifying where personal information is stored, and how it can be accessed) and the classification and tagging of personal information (e.g., how personal information is tagged and how those tags are used to control the use and disclosure of personal information); (B) Hardware and software inventories, and the use of allowlisting (i.e., discrete lists of authorized hardware and software to control what is permitted to connect to and execute on the business’s information system); and (C) Hardware and software approval processes, and preventing the connection of unauthorized hardware and devices to the business’s information system.', desc: 'Inventory and management of personal information, hardware, and software', link: '/ccpa/data-protection', linkText: 'Data Protection & Inventory' },
  { section: '7123(c)(5)', text: 'Secure configuration of hardware and software, including: (A) Software updates and upgrades; (B) Securing on-premises and cloud-based environments; (C) Masking (i.e., systematically removing or replacing with symbols such as asterisks or bullets) the sensitive personal information set forth in Civil Code section 1798.145, subdivisions (ae)(1)(A) and (B) and other personal information as appropriate by default in applications; (D) Security patch management (e.g., receiving systematic notifications of securityrelated software updates and upgrades; and identifying, deploying, and verifying their implementation); and (E) Change management (i.e., processes and procedures to ensure that changes to information system(s) do not undermine existing safeguards).', desc: 'Secure configuration of hardware and software (Patching, Masking)', link: '/ccpa/infrastructure', linkText: 'Infrastructure & Network Security' },
  { section: '7123(c)(6)', text: 'Internal and external vulnerability scans, penetration testing, and vulnerability disclosure and reporting (e.g., bug bounty and ethical hacking programs).', desc: 'Internal and external vulnerability scans, penetration testing', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(7)', text: 'Audit-log management, including the centralized storage, retention, and monitoring of logs.', desc: 'Audit-log management', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(8)', text: 'Network monitoring and defenses, including the deployment of: (A) Technologies, such as bot-detection, intrusion-detection, and intrusionprevention, which a business may use to detect unsuccessful login attempts, monitor the activity of authorized users, and detect and prevent unauthorized access, destruction, use, modification, or disclosure of personal information; or unauthorized activity resulting in the loss of availability of personal information; and (B) Data-loss-prevention systems (e.g., software to detect and prevent unauthorized access, use, or disclosure of personal information).', desc: 'Network monitoring and defenses (IDS/IPS, DLP)', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(9)', text: 'Antivirus and antimalware protections.', desc: 'Antivirus and antimalware protections', link: '/ccpa/monitoring', linkText: 'Monitoring & Defenses' },
  { section: '7123(c)(10)', text: 'Segmentation of an information system (e.g., via properly configured firewalls, routers, switches).', desc: 'Segmentation of an information system', link: '/ccpa/infrastructure', linkText: 'Infrastructure & Network Security' },
  { section: '7123(c)(11)', text: 'Limitation and control of ports, services, and protocols.', desc: 'Limitation and control of ports, services, and protocols', link: '/ccpa/infrastructure', linkText: 'Infrastructure & Network Security' },
  { section: '7123(c)(12)', text: 'Cybersecurity awareness, including how the business maintains current knowledge of changing cybersecurity threats and countermeasures.', desc: 'Cybersecurity awareness', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(13)', text: 'Cybersecurity education and training, including training for each employee, independent contractor, and any other personnel to whom the business provides access to its information system (e.g., when their employment or contract begins, annually thereafter, and after a personal information security breach, as described in Civil Code section 1798.150).', desc: 'Cybersecurity education and training', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(14)', text: 'Secure development and coding best practices, including code-reviews and testing.', desc: 'Secure development and coding best practices', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(15)', text: 'Oversight of service providers, contractors, and third parties to ensure compliance with sections 7051 and 7053.', desc: 'Oversight of service providers, contractors, and third parties', link: '/ccpa/training-vendors', linkText: 'Training & Vendor Management' },
  { section: '7123(c)(16)', text: 'Retention schedules and proper disposal of personal information no longer required to be retained, by (A) shredding, (B) erasing, or (C) otherwise modifying the personal information in those records to make it unreadable or undecipherable through any means.', desc: 'Retention schedules and proper disposal of personal information', link: '/ccpa/data-protection', linkText: 'Data Protection & Inventory' },
  { section: '7123(c)(17)', text: 'How the business manages its responses to security incidents (i.e., its incident response management). (A) For the purposes of subsection (17), “security incident” means an occurrence that actually or imminently jeopardizes the confidentiality, integrity, or availability of the business’s information system or the personal information the system processes, stores, or transmits, or that constitutes a violation or imminent threat of violation of the business’s cybersecurity program; unauthorized access, destruction, use, modification, or disclosure of personal information; or unauthorized activity resulting in the loss of availability of personal information is a security incident. (B) The business’s incident response management includes: (i) The business’s documentation of predetermined instructions or procedures to detect, respond to, limit the consequences of, and recover from malicious attacks against its information system (i.e., the business’s incident response plan); and (ii) How the business tests its incident-response capabilities; and', desc: 'Incident response management', link: '/ccpa/incident-response', linkText: 'Incident Response & Continuity' },
  { section: '7123(c)(18)', text: 'Business-continuity and disaster-recovery plans, including data-recovery capabilities and backups.', desc: 'Business-continuity and disaster-recovery plans', link: '/ccpa/incident-response', linkText: 'Incident Response & Continuity' },
];

export function CcpaDashboard() {
  return (
    <div className="space-y-10 pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">CCPA Cybersecurity Audit Dashboard</h1>
        <p className="mt-2 text-lg text-slate-400 max-w-3xl">
          California Privacy Protection Agency (CPPA) Section 7123 compliance. This dashboard tracks the required components of the annual cybersecurity audit for businesses processing significant amounts of personal information.
        </p>
      </div>

      {/* High-Level Domains Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Authentication & Access */}
        <div className="group relative flex flex-col justify-between rounded-sm border border-slate-800 bg-slate-900 p-6 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300 h-full">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300 border border-cyan-500/30">
              <Key className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 font-mono">
              <Link to="/ccpa/access" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Authentication & Access
              </Link>
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Section 7123(c)(1) & (3). Multi-factor authentication, password policies, and privileged account management.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
            View Playbook <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Data Protection & Inventory */}
        <div className="group relative flex flex-col justify-between rounded-sm border border-slate-800 bg-slate-900 p-6 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300 h-full">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300 border border-cyan-500/30">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 font-mono">
              <Link to="/ccpa/data-protection" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Data Protection & Inventory
              </Link>
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Section 7123(c)(2), (4) & (16). Encryption, data mapping, hardware/software inventories, and retention schedules.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
            View Playbook <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Infrastructure & Network */}
        <div className="group relative flex flex-col justify-between rounded-sm border border-slate-800 bg-slate-900 p-6 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300 h-full">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300 border border-cyan-500/30">
              <Network className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 font-mono">
              <Link to="/ccpa/infrastructure" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Infrastructure & Network
              </Link>
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Section 7123(c)(5), (10) & (11). Secure configuration, patch management, network segmentation, and port controls.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
            View Playbook <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Monitoring & Defenses */}
        <div className="group relative flex flex-col justify-between rounded-sm border border-slate-800 bg-slate-900 p-6 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300 h-full">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300 border border-cyan-500/30">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 font-mono">
              <Link to="/ccpa/monitoring" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Monitoring & Defenses
              </Link>
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Section 7123(c)(6), (7), (8) & (9). Vulnerability scans, audit-log management, DLP, and antimalware protections.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
            View Playbook <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Incident & Continuity */}
        <div className="group relative flex flex-col justify-between rounded-sm border border-slate-800 bg-slate-900 p-6 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300 h-full">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300 border border-cyan-500/30">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 font-mono">
              <Link to="/ccpa/incident-response" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Incident & Continuity
              </Link>
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Section 7123(c)(17) & (18). Incident response management, testing capabilities, and disaster recovery plans.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
            View Playbook <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>

        {/* Training & Vendor Mgmt */}
        <div className="group relative flex flex-col justify-between rounded-sm border border-slate-800 bg-slate-900 p-6 shadow-sm hover:shadow-lg hover:border-cyan-500/30 transition-all duration-300 h-full">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-cyan-500/10 text-cyan-400 mb-4 group-hover:bg-cyan-500/20 group-hover:text-white transition-colors duration-300 border border-cyan-500/30">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-2 font-mono">
              <Link to="/ccpa/training-vendors" className="focus:outline-none">
                <span className="absolute inset-0" aria-hidden="true" />
                Training & Vendor Mgmt
              </Link>
            </h3>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Section 7123(c)(12), (13), (14) & (15). Cybersecurity awareness, secure coding, and third-party oversight.
            </p>
          </div>
          <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:text-cyan-300">
            View Playbook <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* Detailed Regulatory Mapping Table */}
      <div className="mt-12">
        <div className="flex items-center gap-3 mb-6">
          <ShieldAlert className="h-6 w-6 text-slate-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Section 7123(c) Regulatory Mapping</h2>
        </div>
        <div className="overflow-hidden shadow ring-1 ring-slate-800 sm:rounded-sm">
          <table className="min-w-full divide-y divide-slate-800">
            <thead className="bg-slate-950">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-slate-100 sm:pl-6 w-[15%]">
                  CCPA Regulation
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-100 w-[30%]">
                  Explicit Regulation Text
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-100 w-[25%]">
                  Requirement Description
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-slate-100 w-[30%]">
                  Audit Approach & Automation Playbook
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900">
              {regulations.map((reg) => (
                <tr key={reg.section} className="hover:bg-slate-950 transition-colors">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-slate-100 sm:pl-6 align-top">
                    Section {reg.section}
                  </td>
                  <td className="py-4 px-3 text-sm text-slate-400 italic align-top">
                    "{reg.text}"
                  </td>
                  <td className="py-4 px-3 text-sm text-slate-400 align-top">
                    {reg.desc}
                  </td>
                  <td className="whitespace-nowrap py-4 px-3 text-sm align-top">
                    <Link 
                      to={reg.link} 
                      className="inline-flex items-center font-medium text-cyan-400 hover:text-cyan-300"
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
