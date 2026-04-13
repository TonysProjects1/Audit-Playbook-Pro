import { ShieldAlert, ArrowRight, Activity, Users, Lock, Server, EyeOff, Workflow, Fingerprint, MonitorSmartphone, GitBranch, UserMinus, Bug, Cloud, FileLock, LayoutDashboard, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const playbooks = [
  {
    name: "Entra ID (Azure AD)",
    description: "Identity & Access Management, Conditional Access, PIM, and Enterprise Applications.",
    type: "Platform",
    path: "/playbooks/entra-id",
    icon: ShieldAlert,
  },
  {
    name: "AWS IAM & Security",
    description: "IAM Policies, S3 Bucket Security, Security Groups, and CloudTrail monitoring.",
    type: "Platform",
    path: "/playbooks/aws",
    icon: Server,
  },
  {
    name: "Zero Trust Architecture",
    description: "Micro-segmentation, continuous verification, and device posture checks.",
    type: "Platform",
    path: "/playbooks/zero-trust",
    icon: Lock,
  },
  {
    name: "Shadow IT & SaaS",
    description: "Deep-dive testing strategy across SWG, EDR, CASB, and Identity.",
    type: "Platform",
    path: "/playbooks/shadow-it",
    icon: EyeOff,
  },
  {
    name: "Network Security",
    description: "100% Population Coverage & Continuous Auditing",
    type: "Automation",
    path: "/automation/network-security",
    icon: Workflow,
  },
  {
    name: "SSO & Identity Coverage",
    description: "Reconcile IdP data with network telemetry to detect Shadow Auth.",
    type: "Automation",
    path: "/automation/sso-coverage",
    icon: Fingerprint,
  },
  {
    name: "Endpoint & Agent Health",
    description: "Multi-way reconciliation between AD, CMDB, and EDR consoles.",
    type: "Automation",
    path: "/automation/endpoint-health",
    icon: MonitorSmartphone,
  },
  {
    name: "CI/CD & DevSecOps",
    description: "Monitor source code repos for security bypasses and secrets.",
    type: "Automation",
    path: "/automation/cicd-pipeline",
    icon: GitBranch,
  },
  {
    name: "HR Offboarding SLA",
    description: "Mathematically prove terminated employees have access revoked.",
    type: "Automation",
    path: "/automation/hr-offboarding",
    icon: UserMinus,
  },
  {
    name: "Vuln Management SLA",
    description: "Programmatic verification of scanning coverage and SLA enforcement.",
    type: "Automation",
    path: "/automation/vuln-management",
    icon: Bug,
  },
  {
    name: "Cloud IAM Entitlements",
    description: "Detect over-privileged cloud identities and unused roles.",
    type: "Automation",
    path: "/automation/cloud-iam",
    icon: Cloud,
  },
  {
    name: "SaaS DLP & Exposure",
    description: "Programmatic detection of sensitive data shared publicly via SaaS.",
    type: "Automation",
    path: "/automation/saas-dlp",
    icon: FileLock,
  }
];

export function Dashboard() {
  return (
    <div className="space-y-8 pb-12">
      {/* Intro Section */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Enterprise IT Audit & Compliance Hub</h1>
        <div className="text-slate-600 space-y-6">
          <p className="text-lg max-w-4xl leading-relaxed">
            Welcome to the centralized hub for enterprise IT audit procedures, risk assessments, and continuous monitoring strategies. This platform is designed to guide auditors through complex technological environments and regulatory requirements.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <LayoutDashboard className="h-5 w-5 text-indigo-600" />
                Application Layout
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Use the top navigation to switch between our two primary tracks:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li><strong className="text-slate-900">1. General Auditing:</strong> Standard IT infrastructure, security domains, and automation strategies.</li>
                <li><strong className="text-slate-900">2. CCPA Cyber Audit:</strong> Specialized procedures mapped directly to California Privacy Protection Agency (CPPA) Section 7123 requirements.</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-indigo-600" />
                Playbook Types
              </h3>
              <ul className="space-y-4 text-sm text-slate-600">
                <li>
                  <strong className="text-slate-900 block mb-1">Platform Playbooks:</strong> 
                  Deep-dive audit procedures, risk vectors, and specific queries tailored to individual technologies (e.g., AWS, Entra ID).
                </li>
                <li>
                  <strong className="text-slate-900 block mb-1">Automation Playbooks:</strong> 
                  Strategies for continuous auditing, achieving 100% population coverage, and programmatic SLA enforcement across the enterprise.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Playbooks Table Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2 border-b border-slate-200 pb-2">
          <BookOpen className="h-6 w-6 text-indigo-600" />
          Playbook Directory
        </h2>
        
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
                <tr>
                  <th className="px-6 py-4 font-semibold">Playbook Name</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Description</th>
                  <th className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {playbooks.map((playbook, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${playbook.type === 'Platform' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-700'}`}>
                          <playbook.icon className="h-5 w-5" />
                        </div>
                        <span className="font-semibold text-slate-900">{playbook.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        playbook.type === 'Platform' 
                          ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20' 
                          : 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20'
                      }`}>
                        {playbook.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 leading-relaxed max-w-md">
                      {playbook.description}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link to={playbook.path} className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                        View <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Activity className="h-5 w-5 text-indigo-600" />
            Recent Updates
          </h3>
          <div className="space-y-6">
            <div className="flex gap-4 relative">
              <div className="absolute left-[3px] top-4 bottom-[-24px] w-0.5 bg-slate-100"></div>
              <div className="w-2 h-2 mt-1.5 rounded-full bg-indigo-500 ring-4 ring-indigo-50 z-10"></div>
              <div>
                <p className="text-sm font-semibold text-slate-900">Entra ID Playbook Updated</p>
                <p className="text-sm text-slate-600 mt-1">Added new checks for Continuous Access Evaluation (CAE).</p>
                <p className="text-xs font-medium text-slate-400 mt-2">2 days ago</p>
              </div>
            </div>
            <div className="flex gap-4 relative">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-slate-300 ring-4 ring-slate-50 z-10"></div>
              <div>
                <p className="text-sm font-semibold text-slate-900">AWS S3 Audit Procedures</p>
                <p className="text-sm text-slate-600 mt-1">Updated block public access validation queries.</p>
                <p className="text-xs font-medium text-slate-400 mt-2">1 week ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <Users className="h-6 w-6 text-indigo-400" />
            Audit Team Resources
          </h3>
          <ul className="space-y-4">
            <li>
              <a href="#" className="text-sm font-medium text-indigo-200 hover:text-white transition-colors flex items-center gap-2">
                <ArrowRight className="h-4 w-4" /> Download 2026 ITGC Testing Templates (Excel)
              </a>
            </li>
            <li>
              <a href="#" className="text-sm font-medium text-indigo-200 hover:text-white transition-colors flex items-center gap-2">
                <ArrowRight className="h-4 w-4" /> SOC 2 Mapping Guide
              </a>
            </li>
            <li>
              <a href="#" className="text-sm font-medium text-indigo-200 hover:text-white transition-colors flex items-center gap-2">
                <ArrowRight className="h-4 w-4" /> Submit a new playbook request
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
