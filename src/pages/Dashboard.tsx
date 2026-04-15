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
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 mb-4 font-mono">Enterprise IT Audit & Compliance Hub</h1>
        <div className="text-slate-400 space-y-6">
          <p className="text-lg max-w-4xl leading-relaxed">
            Welcome to the centralized hub for enterprise IT audit procedures, risk assessments, and continuous monitoring strategies. This platform is designed to guide auditors through complex technological environments and regulatory requirements.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-100 mb-3 flex items-center gap-2 font-mono">
                <LayoutDashboard className="h-5 w-5 text-cyan-400" />
                Application Layout
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Use the top navigation to switch between our two primary tracks:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-400">
                <li><strong className="text-slate-200">1. General Auditing:</strong> Standard IT infrastructure, security domains, and automation strategies.</li>
                <li><strong className="text-slate-200">2. CCPA Cyber Audit:</strong> Specialized procedures mapped directly to California Privacy Protection Agency (CPPA) Section 7123 requirements.</li>
              </ul>
            </div>
            <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-100 mb-3 flex items-center gap-2 font-mono">
                <BookOpen className="h-5 w-5 text-cyan-400" />
                Playbook Types
              </h3>
              <ul className="space-y-4 text-sm text-slate-400">
                <li>
                  <strong className="text-slate-200 block mb-1">Platform Playbooks:</strong> 
                  Deep-dive audit procedures, risk vectors, and specific queries tailored to individual technologies (e.g., AWS, Entra ID).
                </li>
                <li>
                  <strong className="text-slate-200 block mb-1">Automation Playbooks:</strong> 
                  Strategies for continuous auditing, achieving 100% population coverage, and programmatic SLA enforcement across the enterprise.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Playbooks Table Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-slate-100 mb-6 flex items-center gap-2 border-b border-slate-800 pb-2 font-mono">
          <BookOpen className="h-6 w-6 text-cyan-400" />
          Playbook Directory
        </h2>
        
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-950 border-b border-slate-800 text-slate-300 font-mono">
                <tr>
                  <th className="px-6 py-4 font-semibold">Playbook Name</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Description</th>
                  <th className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {playbooks.map((playbook, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-sm ${playbook.type === 'Platform' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-fuchsia-500/10 text-fuchsia-400'}`}>
                          <playbook.icon className="h-5 w-5" />
                        </div>
                        <span className="font-semibold text-slate-200">{playbook.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-mono font-medium ${
                        playbook.type === 'Platform' 
                          ? 'bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30' 
                          : 'bg-fuchsia-500/10 text-fuchsia-400 ring-1 ring-fuchsia-500/30'
                      }`}>
                        {playbook.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 leading-relaxed max-w-md">
                      {playbook.description}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link to={playbook.path} className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300">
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
        <div className="bg-slate-900 rounded-sm border border-slate-800 p-6 shadow-sm hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300">
          <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2 font-mono">
            <Activity className="h-5 w-5 text-cyan-400" />
            Recent Updates
          </h3>
          <div className="space-y-6">
            <div className="flex gap-4 relative">
              <div className="absolute left-[3px] top-4 bottom-[-24px] w-0.5 bg-slate-800"></div>
              <div className="w-2 h-2 mt-1.5 rounded-full bg-cyan-500 ring-4 ring-cyan-500/20 z-10 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
              <div>
                <p className="text-sm font-semibold text-slate-200">Entra ID Playbook Updated</p>
                <p className="text-sm text-slate-400 mt-1">Added new checks for Continuous Access Evaluation (CAE).</p>
                <p className="text-xs font-mono text-slate-500 mt-2">2 days ago</p>
              </div>
            </div>
            <div className="flex gap-4 relative">
              <div className="w-2 h-2 mt-1.5 rounded-full bg-slate-600 ring-4 ring-slate-800 z-10"></div>
              <div>
                <p className="text-sm font-semibold text-slate-200">AWS S3 Audit Procedures</p>
                <p className="text-sm text-slate-400 mt-1">Updated block public access validation queries.</p>
                <p className="text-xs font-mono text-slate-500 mt-2">1 week ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-sm p-8 text-slate-300 shadow-sm relative overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-100 font-mono">
            <Users className="h-6 w-6 text-cyan-400" />
            Audit Team Resources
          </h3>
          <ul className="space-y-4">
            <li>
              <a href="#" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
                <ArrowRight className="h-4 w-4" /> Download 2026 ITGC Testing Templates (Excel)
              </a>
            </li>
            <li>
              <a href="#" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
                <ArrowRight className="h-4 w-4" /> SOC 2 Mapping Guide
              </a>
            </li>
            <li>
              <a href="#" className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
                <ArrowRight className="h-4 w-4" /> Submit a new playbook request
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
