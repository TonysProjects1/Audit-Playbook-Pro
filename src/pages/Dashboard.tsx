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
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 ring-1 ring-rose-600/10">
                High Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Entra ID (Azure AD)</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">
              Identity & Access Management, Conditional Access, PIM, and Enterprise Applications.
            </p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Playbook <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* AWS Card */}
        <Link to="/playbooks/aws" className="group block h-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Server className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 ring-1 ring-rose-600/10">
                High Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">AWS IAM & Security</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">
              IAM Policies, S3 Bucket Security, Security Groups, and CloudTrail monitoring.
            </p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Playbook <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* Zero Trust Card */}
        <Link to="/playbooks/zero-trust" className="group block h-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <Lock className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 ring-1 ring-amber-600/20">
                Medium Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Zero Trust Architecture</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">
              Micro-segmentation, continuous verification, and device posture checks.
            </p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Playbook <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* Shadow IT Card */}
        <Link to="/playbooks/shadow-it" className="group block h-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50/50 rounded-bl-full -z-10"></div>
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                <EyeOff className="h-6 w-6" />
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 ring-1 ring-rose-600/20">
                Critical Risk
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Shadow IT & SaaS</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">
              Deep-dive testing strategy across SWG, EDR, CASB, and Identity.
            </p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Playbook <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
        
        {/* Automation Card */}
        <Link to="/automation/network-security" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Workflow className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Network Security</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">100% Population Coverage & Continuous Auditing</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* SSO Automation Card */}
        <Link to="/automation/sso-coverage" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Fingerprint className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">SSO & Identity Coverage</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Reconcile IdP data with network telemetry to detect Shadow Auth.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* Endpoint Health Card */}
        <Link to="/automation/endpoint-health" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <MonitorSmartphone className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Endpoint & Agent Health</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Multi-way reconciliation between AD, CMDB, and EDR consoles.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* CI/CD Pipeline Card */}
        <Link to="/automation/cicd-pipeline" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <GitBranch className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">CI/CD & DevSecOps</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Monitor source code repos for security bypasses and secrets.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* HR Offboarding Card */}
        <Link to="/automation/hr-offboarding" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <UserMinus className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">HR Offboarding SLA</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Mathematically prove terminated employees have access revoked.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* Vuln Management Card */}
        <Link to="/automation/vuln-management" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Bug className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Vuln Management SLA</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Programmatic verification of scanning coverage and SLA enforcement.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* Cloud IAM Card */}
        <Link to="/automation/cloud-iam" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Cloud className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Cloud IAM Entitlements</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Detect over-privileged cloud identities and unused roles.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        {/* SaaS DLP Card */}
        <Link to="/automation/saas-dlp" className="group block h-full">
          <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:border-indigo-300 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <FileLock className="h-6 w-6" />
                </div>
              </div>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20">
                Automation
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">SaaS DLP & Exposure</h3>
            <p className="text-sm text-slate-600 flex-1 leading-relaxed">Programmatic detection of sensitive data shared publicly via SaaS.</p>
            <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              View Strategy <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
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
