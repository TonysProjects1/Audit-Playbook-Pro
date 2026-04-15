import { GitBranch, ShieldAlert, Info, FileText, Download } from 'lucide-react';

export function CicdAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <GitBranch className="h-8 w-8 text-slate-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">CI/CD Pipeline & DevSecOps Automation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for source code repositories and deployment pipelines. Focuses on programmatic detection of security bypasses and hardcoded secrets.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-slate-600"></div>
            <span className="text-xl font-semibold text-slate-100">API & Telemetry Driven</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Supply Chain Attacks, Secrets Leakage</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">GitHub, GitLab, Azure DevOps</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: CI/CD Pipelines</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Continuous Integration and Continuous Deployment (CI/CD) platforms automate the building, testing, and deployment of software.
          </p>
          <p>
            <strong>Auditor Context:</strong> The pipeline is the new perimeter. If an attacker compromises a developer's account or a CI/CD pipeline, they can inject malicious code directly into production applications (e.g., SolarWinds).
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Direct Commits to Main:</strong> Lack of branch protection allowing developers to push code without peer review.</li>
            <li><strong>Hardcoded Secrets:</strong> API keys and passwords committed directly to source code.</li>
            <li><strong>Third-Party Actions:</strong> Using unvetted, malicious GitHub Actions or GitLab CI templates.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Branch Protection & Peer Review Enforcement</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Continuously monitor source code repositories to ensure code cannot be pushed to production branches without mandatory peer review.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Use APIs to continuously query repository configurations across the entire organization, flagging any repository where branch protection rules are disabled or bypassed by administrators.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Point-in-time audits of a few repositories are insufficient when developers spin up new repos daily. Automated API checks ensure 100% compliance across thousands of repositories.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Repo Extraction:</strong> Query the GitHub/GitLab API for all repositories in the organization.</li>
                <li><strong>Rule Evaluation:</strong> Check the branch protection rules for the default branch (e.g., `main`, `master`).</li>
                <li><strong>Validation:</strong> Ensure `required_pull_request_reviews` is enabled and `enforce_admins` is set to true.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">GitHub GraphQL API Query (Branch Protection):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                query &#123;<br/>
                &nbsp;&nbsp;repository(owner: "CorpOrg", name: "core-api") &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;branchProtectionRules(first: 10) &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nodes &#123;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;pattern<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;requiresApprovingReviews<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;isAdminEnforced<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#125;<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br/>
                &nbsp;&nbsp;&#125;<br/>
                &#125;
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Uses GraphQL to efficiently extract the exact branch protection settings for repositories, verifying that peer reviews are required and that repository administrators cannot bypass these rules.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes the auditor has an access token with `repo` read permissions across the organization.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reporting & Open-Source Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Reporting & Open-Source Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Platform Reports</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>GitHub Advanced Security (GHAS):</strong> Native dashboards for secret scanning alerts, code scanning (CodeQL), and dependency vulnerabilities (Dependabot).</li>
              <li><strong>GitLab Security Dashboard:</strong> Centralized view of SAST, DAST, and container scanning results across projects.</li>
            </ul>
          </div>
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Open-Source & Free Tools</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>TruffleHog / Gitleaks:</strong> Open-source tools to scan git repositories for hardcoded secrets, API keys, and passwords.</li>
              <li><strong>Checkov:</strong> Static code analysis tool for infrastructure-as-code (Terraform, CloudFormation) to detect security misconfigurations before deployment.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
