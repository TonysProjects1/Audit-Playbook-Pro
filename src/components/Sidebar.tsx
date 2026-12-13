import { NavLink } from 'react-router-dom';
import { 
  ShieldAlert, 
  Cloud, 
  Server, 
  Database, 
  Lock, 
  FileText, 
  LayoutDashboard,
  EyeOff,
  Workflow,
  Fingerprint,
  MonitorSmartphone,
  GitBranch,
  UserMinus,
  UserX,
  Bug,
  FileLock,
  X,
  Hexagon,
  Cpu,
  Building,
  Key,
  Clock,
  Users,
  Code,
  Archive,
  Webhook,
  BookOpen,
  BarChart3,
  Network,
  Compass
} from 'lucide-react';

const generalNavigation = [
  { name: 'Overview', href: '/', icon: LayoutDashboard },
  { name: 'Technical Strategy', href: '/playbooks/strategy', icon: BarChart3 },
  { name: 'Audit Best Practices', href: '/playbooks/general', icon: BookOpen },
];

const cloudInfraNavigation = [
  { name: 'AWS IAM & Security', href: '/playbooks/aws', icon: Cloud },
  { name: 'GCP Security', href: '/playbooks/gcp', icon: Cloud },
  { name: 'Kubernetes & Containers', href: '/playbooks/kubernetes', icon: Hexagon },
  { name: 'Terraform Security', href: '/playbooks/terraform', icon: Code }, // Assumed from prompt if it existed, substituting if missing
  { name: 'Zscaler SaaS Security', href: '/playbooks/zscaler', icon: Network },
  { name: 'Snowflake Data Cloud', href: '/playbooks/snowflake', icon: Database }, // Substituting if missing
];

const networkEndpointNavigation = [
  { name: 'Network Security', href: '/playbooks/network', icon: Workflow },
  { name: 'OT & ICS Security', href: '/playbooks/ot', icon: Cpu },
  { name: 'Linux Infrastructure', href: '/playbooks/linux', icon: Server },
  { name: 'Database Systems', href: '/playbooks/databases', icon: Database },
  { name: 'Shadow IT & SaaS', href: '/playbooks/shadow-it', icon: EyeOff },
];

const identityAccessNavigation = [
  { name: 'Entra ID / Azure AD', href: '/playbooks/entra-id', icon: ShieldAlert },
  { name: 'Active Directory', href: '/playbooks/windows', icon: Server },
  { name: 'Zero Trust Architecture', href: '/playbooks/zero-trust', icon: Lock },
];

const applicationCodeNavigation = [
  { name: 'Enterprise SaaS', href: '/playbooks/saas', icon: Cloud },
  { name: 'API Security & Discovery', href: '/playbooks/api-security', icon: Webhook },
  { name: 'CI/CD & Supply Chain', href: '/playbooks/cicd', icon: GitBranch },
  { name: 'Mainframe (RACF)', href: '/playbooks/mainframe', icon: Server },
  { name: 'Legacy Systems', href: '/playbooks/legacy-systems', icon: Archive },
];

const automationNavigation = [
  { name: 'IT Automation Guidance', href: '/automation/guidance', icon: Compass },
  { name: 'Identity Termination Logins', href: '/automation/identity-termination', icon: UserX },
  { name: 'HR Offboarding SLA', href: '/automation/hr-offboarding', icon: UserMinus },
  { name: 'User Access Reviews', href: '/automation/uar', icon: Users },
  { name: 'Third-Party Risk', href: '/automation/third-party-risk', icon: Building },
  { name: 'PAM JIT Auditing', href: '/automation/pam-jit', icon: Clock },
  { name: 'Vuln Management SLA', href: '/automation/vuln-management', icon: Bug },
  { name: 'Endpoint Health', href: '/automation/endpoint-health', icon: MonitorSmartphone },
  { name: 'Secret Scanning', href: '/automation/secret-scanning', icon: Key },
  { name: 'IaC Drift Detection', href: '/automation/iac-drift', icon: Code },
  { name: 'CI/CD & DevSecOps', href: '/automation/cicd-pipeline', icon: GitBranch },
  { name: 'SSO Coverage & Hunt', href: '/automation/sso-coverage', icon: Fingerprint },
  { name: 'SSO Multi-Store Reconciler', href: '/automation/sso-reconciliation', icon: Fingerprint },
];

const templatesNavigation = [
  { name: 'Audit Templates', href: '/templates', icon: FileText },
];

export function Sidebar({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col bg-slate-950">
      <div className="flex h-16 items-center justify-between px-6 border-b border-slate-800 bg-slate-900">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-sm bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.2)]">
            <ShieldAlert className="h-5 w-5 text-cyan-400" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-100 font-mono">AuditPlaybook</span>
        </div>
        <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-cyan-400">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-6">
        <nav className="space-y-1 px-3">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            General
          </div>
          {generalNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className="space-y-1 px-3 mt-6">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            Cloud & Infrastructure
          </div>
          {cloudInfraNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className="space-y-1 px-3 mt-6">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            Network & Endpoints
          </div>
          {networkEndpointNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className="space-y-1 px-3 mt-6">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            Identity & Access
          </div>
          {identityAccessNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className="space-y-1 px-3 mt-6">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            Applications & Code
          </div>
          {applicationCodeNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className="space-y-1 px-3 mt-6">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            Automation Playbooks
          </div>
          {automationNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className="space-y-1 px-3 mt-6">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-500 font-mono">
            Templates & Resources
          </div>
          {templatesNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-sm px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-slate-800 text-cyan-400 shadow-sm ring-1 ring-cyan-500/30 border-l-2 border-cyan-400'
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                      isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-cyan-400/70'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="p-4 bg-slate-950">
        <div className="rounded-sm bg-slate-900 p-4 border border-slate-800 shadow-sm">
          <h4 className="text-sm font-semibold text-slate-100 font-mono">Compliance Frameworks</h4>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Mapped to SOX, SOC 2, ISO 27001, and NIST CSF.
          </p>
        </div>
      </div>
    </div>
  );
}
