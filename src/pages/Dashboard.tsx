import { ShieldAlert, ArrowRight, Activity, Users, Lock, Server, EyeOff, Workflow, Fingerprint, MonitorSmartphone, GitBranch, UserMinus, Bug, Cloud, FileLock } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">IT Audit Dashboard</h1>
        <p className="mt-2 text-lg text-slate-600">
          Welcome to the Fortune 100 IT Audit Playbook. Select a platform below to view detailed audit procedures, risks, and queries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Entra ID Card */}
        <Link to="/playbooks/entra-id" className="group block h-full">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                High Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Entra ID (Azure AD)</h3>
            <p className="text-sm text-slate-600 flex-1">
              Identity & Access Management, Conditional Access, PIM, and Enterprise Applications.
            </p>
            <div className="mt-4 flex items-center text-sm font-medium text-sky-600">
              View Playbook <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* AWS Card */}
        <Link to="/playbooks/aws" className="group block h-full">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Server className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                High Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">AWS IAM & Security</h3>
            <p className="text-sm text-slate-600 flex-1">
              IAM Policies, S3 Bucket Security, Security Groups, and CloudTrail monitoring.
            </p>
            <div className="mt-4 flex items-center text-sm font-medium text-orange-600">
              View Playbook <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* Zero Trust Card */}
        <Link to="/playbooks/zero-trust" className="group block h-full">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Lock className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                Medium Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Zero Trust Architecture</h3>
            <p className="text-sm text-slate-600 flex-1">
              Micro-segmentation, continuous verification, and device posture checks.
            </p>
            <div className="mt-4 flex items-center text-sm font-medium text-emerald-600">
              View Playbook <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* Shadow IT Card */}
        <Link to="/playbooks/shadow-it" className="group block h-full">
          <div className="bg-white rounded-xl border border-rose-200 p-6 shadow-sm hover:shadow-md transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                <EyeOff className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                Critical Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Shadow IT & SaaS</h3>
            <p className="text-sm text-slate-600 flex-1">
              Deep-dive testing strategy across SWG, EDR, CASB, and Identity.
            </p>
            <div className="mt-4 flex items-center text-sm font-medium text-rose-600">
              View Playbook <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>
        
        {/* Automation Card */}
        <Link to="/automation/network-security" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 group-hover:bg-fuchsia-500 group-hover:text-white transition-colors">
                  <Workflow className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30">
                New Playbook
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Network Security Automation</h3>
            <p className="text-sm text-slate-400 flex-1">100% Population Coverage & Continuous Auditing</p>
            <div className="mt-4 flex items-center text-sm font-medium text-fuchsia-400 group-hover:text-fuchsia-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* SSO Automation Card */}
        <Link to="/automation/sso-coverage" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <Fingerprint className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                New Playbook
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">SSO & Identity Coverage</h3>
            <p className="text-sm text-slate-400 flex-1">Reconcile IdP data with network telemetry to detect Shadow Auth.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-indigo-400 group-hover:text-indigo-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* Endpoint Health Card */}
        <Link to="/automation/endpoint-health" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <MonitorSmartphone className="h-6 w-6" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Endpoint & Agent Health</h3>
            <p className="text-sm text-slate-400 flex-1">Multi-way reconciliation between AD, CMDB, and EDR consoles.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-emerald-400 group-hover:text-emerald-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* CI/CD Pipeline Card */}
        <Link to="/automation/cicd-pipeline" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <GitBranch className="h-6 w-6" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">CI/CD & DevSecOps</h3>
            <p className="text-sm text-slate-400 flex-1">Monitor source code repos for security bypasses and secrets.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-blue-400 group-hover:text-blue-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* HR Offboarding Card */}
        <Link to="/automation/hr-offboarding" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                  <UserMinus className="h-6 w-6" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">HR Offboarding SLA</h3>
            <p className="text-sm text-slate-400 flex-1">Mathematically prove terminated employees have access revoked.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-rose-400 group-hover:text-rose-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* Vuln Management Card */}
        <Link to="/automation/vuln-management" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-amber-500/20 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <Bug className="h-6 w-6" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Vuln Management SLA</h3>
            <p className="text-sm text-slate-400 flex-1">Programmatic verification of scanning coverage and SLA enforcement.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-amber-400 group-hover:text-amber-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* Cloud IAM Card */}
        <Link to="/automation/cloud-iam" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                  <Cloud className="h-6 w-6" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Cloud IAM Entitlements</h3>
            <p className="text-sm text-slate-400 flex-1">Detect over-privileged cloud identities and unused roles.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-cyan-400 group-hover:text-cyan-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>

        {/* SaaS DLP Card */}
        <Link to="/automation/saas-dlp" className="group block h-full">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-lg hover:shadow-xl transition-all h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-900/30 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                  <FileLock className="h-6 w-6" />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">SaaS DLP & Exposure</h3>
            <p className="text-sm text-slate-400 flex-1">Programmatic detection of sensitive data shared publicly via SaaS.</p>
            <div className="mt-4 flex items-center text-sm font-medium text-teal-400 group-hover:text-teal-300">
              View Automation Strategy <ArrowRight className="ml-1 h-4 w-4" />
            </div>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-slate-400" />
            Recent Updates
          </h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-sky-500"></div>
              <div>
                <p className="text-sm font-medium text-slate-900">Entra ID Playbook Updated</p>
                <p className="text-xs text-slate-500">Added new checks for Continuous Access Evaluation (CAE).</p>
                <p className="text-xs text-slate-400 mt-1">2 days ago</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-2 h-2 mt-2 rounded-full bg-orange-500"></div>
              <div>
                <p className="text-sm font-medium text-slate-900">AWS S3 Audit Procedures</p>
                <p className="text-xs text-slate-500">Updated block public access validation queries.</p>
                <p className="text-xs text-slate-400 mt-1">1 week ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 text-white">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-slate-400" />
            Audit Team Resources
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="#" className="text-sm text-sky-400 hover:text-sky-300 underline underline-offset-2">
                Download 2026 ITGC Testing Templates (Excel)
              </a>
            </li>
            <li>
              <a href="#" className="text-sm text-sky-400 hover:text-sky-300 underline underline-offset-2">
                SOC 2 Mapping Guide
              </a>
            </li>
            <li>
              <a href="#" className="text-sm text-sky-400 hover:text-sky-300 underline underline-offset-2">
                Submit a new playbook request
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
