import { ShieldAlert, ArrowRight, Activity, Users, Lock, Server, EyeOff, Workflow, Fingerprint, MonitorSmartphone, GitBranch, UserMinus, UserX, Bug, Cloud, FileLock, LayoutDashboard, BookOpen, Hexagon, Cpu, Building, Key, Clock, Code, Database, Archive, Webhook, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ExportButtons } from '../components/ExportButtons';

const playbooks = [
  // General Playbooks
  {
    name: "Audit Best Practices",
    description: "Core methodologies, evidence reliability, and sampling.",
    type: "General",
    path: "/playbooks/general",
    icon: BookOpen,
    priority: "Foundation",
    maturity: "High"
  },
  // Platform Playbooks
  {
    name: "Network Security",
    description: "Firewalls, VPNs, SDN, and NAC configuration reviews.",
    type: "Platform",
    path: "/playbooks/network",
    icon: Workflow,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "API Security & Discovery",
    description: "Shadow APIs, BOLA/IDOR, and schema validation.",
    type: "Platform",
    path: "/playbooks/api-security",
    icon: Webhook,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "Entra ID (Azure AD)",
    description: "Identity & Access Management, Conditional Access, PIM.",
    type: "Platform",
    path: "/playbooks/entra-id",
    icon: ShieldAlert,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "AWS IAM & Security",
    description: "IAM Policies, S3 Bucket Security, Security Groups.",
    type: "Platform",
    path: "/playbooks/aws",
    icon: Cloud,
    priority: "Critical",
    maturity: "Complex"
  },
  {
    name: "GCP Security",
    description: "Google Cloud IAM, VPC Service Controls, and Storage.",
    type: "Platform",
    path: "/playbooks/gcp",
    icon: Cloud,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "Kubernetes & Containers",
    description: "RBAC, Pod Security Admission, and Network Policies.",
    type: "Platform",
    path: "/playbooks/kubernetes",
    icon: Hexagon,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "Enterprise SaaS",
    description: "M365, Google Workspace, external sharing, and OAuth.",
    type: "Platform",
    path: "/playbooks/saas",
    icon: Cloud,
    priority: "High",
    maturity: "Quick Win"
  },
  {
    name: "CI/CD & Supply Chain",
    description: "Pipeline security, branch protection, and runner isolation.",
    type: "Platform",
    path: "/playbooks/cicd",
    icon: GitBranch,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "Mainframe (RACF)",
    description: "IBM zSystems RACF access controls and dataset protection.",
    type: "Platform",
    path: "/playbooks/mainframe",
    icon: Server,
    priority: "Critical",
    maturity: "Complex"
  },
  {
    name: "Legacy Systems",
    description: "Non-AD LDAP directories, cleartext protocols, and unsupported OS.",
    type: "Platform",
    path: "/playbooks/legacy-systems",
    icon: Archive,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "OT & ICS Security",
    description: "Purdue Model, network isolation, and industrial protocols.",
    type: "Platform",
    path: "/playbooks/ot",
    icon: Cpu,
    priority: "Critical",
    maturity: "Transformational"
  },
  {
    name: "Active Directory",
    description: "On-prem AD, Group Policy, Kerberos, and Domain Controllers.",
    type: "Platform",
    path: "/playbooks/windows",
    icon: Server,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "Linux Infrastructure",
    description: "SSH configurations, sudoers, and OS hardening.",
    type: "Platform",
    path: "/playbooks/linux",
    icon: Server,
    priority: "High",
    maturity: "Moderate"
  },
  {
    name: "Database Systems",
    description: "SQL/NoSQL access controls, encryption, and auditing.",
    type: "Platform",
    path: "/playbooks/databases",
    icon: Database,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "Zero Trust Architecture",
    description: "Micro-segmentation, continuous verification, and posture.",
    type: "Platform",
    path: "/playbooks/zero-trust",
    icon: Lock,
    priority: "High",
    maturity: "Transformational"
  },
  {
    name: "Shadow IT & SaaS",
    description: "Deep-dive testing across SWG, EDR, CASB, and Identity.",
    type: "Platform",
    path: "/playbooks/shadow-it",
    icon: EyeOff,
    priority: "Medium",
    maturity: "Moderate"
  },

  // Automation Playbooks
  {
    name: "IT Automation Guidance",
    description: "10 high-ROI audit areas to automate with architecture and code.",
    type: "Automation",
    path: "/automation/guidance",
    icon: Compass,
    priority: "Critical",
    maturity: "Quick Win"
  },
  {
    name: "Network Security Auto",
    description: "100% Population Coverage & Continuous Auditing.",
    type: "Automation",
    path: "/automation/network-security",
    icon: Workflow,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "User Access Reviews (UAR)",
    description: "Automated HR-to-IGA reconciliation for terminations.",
    type: "Automation",
    path: "/automation/uar",
    icon: Users,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "IaC Drift Detection",
    description: "Auto-revert manual cloud console changes via AWS Config.",
    type: "Automation",
    path: "/automation/iac-drift",
    icon: Code,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "Third-Party Risk",
    description: "Continuous API monitoring of vendor security posture.",
    type: "Automation",
    path: "/automation/third-party-risk",
    icon: Building,
    priority: "Medium",
    maturity: "Quick Win"
  },
  {
    name: "Secret Scanning",
    description: "Auto-revoke hardcoded secrets in code repositories.",
    type: "Automation",
    path: "/automation/secret-scanning",
    icon: Key,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "PAM JIT Auditing",
    description: "Reconcile privileged sessions against change tickets.",
    type: "Automation",
    path: "/automation/pam-jit",
    icon: Clock,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "SSO & Identity Coverage",
    description: "Reconcile IdP data with network telemetry to detect Shadow Auth.",
    type: "Automation",
    path: "/automation/sso-coverage",
    icon: Fingerprint,
    priority: "High",
    maturity: "Moderate"
  },
  {
    name: "Endpoint & Agent Health",
    description: "Multi-way reconciliation between AD, CMDB, and EDR.",
    type: "Automation",
    path: "/automation/endpoint-health",
    icon: MonitorSmartphone,
    priority: "Critical",
    maturity: "Complex"
  },
  {
    name: "CI/CD & DevSecOps",
    description: "Monitor source code repos for security bypasses.",
    type: "Automation",
    path: "/automation/cicd-pipeline",
    icon: GitBranch,
    priority: "High",
    maturity: "Moderate"
  },
  {
    name: "HR Offboarding SLA",
    description: "Mathematically prove terminated employees have access revoked.",
    type: "Automation",
    path: "/automation/hr-offboarding",
    icon: UserMinus,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "Identity Login vs Termination",
    description: "Compare Workday terms against Entra ID recent sign-ins.",
    type: "Automation",
    path: "/automation/identity-termination",
    icon: UserX,
    priority: "Critical",
    maturity: "Moderate"
  },
  {
    name: "Vuln Management SLA",
    description: "Programmatic verification of scanning coverage and SLA.",
    type: "Automation",
    path: "/automation/vuln-management",
    icon: Bug,
    priority: "Critical",
    maturity: "Complex"
  },
  {
    name: "Cloud IAM Entitlements",
    description: "Detect over-privileged cloud identities and unused roles.",
    type: "Automation",
    path: "/automation/cloud-iam",
    icon: Cloud,
    priority: "High",
    maturity: "Complex"
  },
  {
    name: "SaaS DLP & Exposure",
    description: "Programmatic detection of sensitive data shared publicly.",
    type: "Automation",
    path: "/automation/saas-dlp",
    icon: FileLock,
    priority: "Medium",
    maturity: "Moderate"
  }
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'Critical': return 'bg-red-500/10 text-red-400 ring-red-500/30';
    case 'High': return 'bg-orange-500/10 text-orange-400 ring-orange-500/30';
    case 'Medium': return 'bg-yellow-500/10 text-yellow-400 ring-yellow-500/30';
    default: return 'bg-slate-500/10 text-slate-400 ring-slate-500/30';
  }
};

const getMaturityColor = (maturity: string) => {
  switch (maturity) {
    case 'Quick Win': return 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/30';
    case 'Moderate': return 'bg-blue-500/10 text-blue-400 ring-blue-500/30';
    case 'Complex': return 'bg-indigo-500/10 text-indigo-400 ring-indigo-500/30';
    case 'Transformational': return 'bg-purple-500/10 text-purple-400 ring-purple-500/30';
    default: return 'bg-slate-500/10 text-slate-400 ring-slate-500/30';
  }
};

export function Overview() {
  return (
    <div id="playbook-content" className="space-y-8 pb-12">
      {/* Intro Section */}
      <div className="mb-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-4">
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Enterprise IT Audit & Compliance Hub</h1>
          <div className="shrink-0">
            <ExportButtons title="Complete Enterprise Catalog" targetId="playbook-content" />
          </div>
        </div>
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
                  <th className="px-6 py-4 font-semibold">Priority</th>
                  <th className="px-6 py-4 font-semibold">Maturity (Effort)</th>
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
                        <span className="font-semibold text-slate-200 whitespace-nowrap">{playbook.name}</span>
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
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-mono font-medium ring-1 ${getPriorityColor(playbook.priority)}`}>
                        {playbook.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-mono font-medium ring-1 whitespace-nowrap ${getMaturityColor(playbook.maturity)}`}>
                        {playbook.maturity}
                      </span>
                    </td>
                    <td className="px-6 py-4 leading-relaxed min-w-[250px]">
                      {playbook.description}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link to={playbook.path} className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300 whitespace-nowrap">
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

      {/* Recent Updates & Resources */}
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
