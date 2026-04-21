import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { GitBranch, ShieldAlert, Lock, Info, FileText, Download, CheckCircle2, Target } from 'lucide-react';

export function CICDPlaybook() {
  return (
    <PlaybookTemplate
      title="CI/CD & Software Supply Chain"
      description="Audit procedures for GitHub, GitLab, and Jenkins. Focuses on pipeline security, branch protection, and secret management."
      icon={GitBranch}
      complexity="Critical"
      tools="Pipeline & Repo Config Review"
      focus="Supply Chain Attack, Malicious Code"
    >

      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            The CI/CD pipeline is the engine of modern software delivery. Compromising the pipeline allows attackers to inject malicious code directly into production applications, bypassing traditional perimeter defenses.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-orange-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Repository & Branch Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Branch Protection:</strong> Verify that `main` and `release` branches require at least one approved pull request review before merging. Direct pushes must be disabled.</li>
                <li><strong>Commit Signing:</strong> Ensure commits are cryptographically signed (GPG/SSH) to verify developer identity.</li>
                <li><strong>Access Control:</strong> Audit repository permissions. Ensure "Admin" access is tightly restricted and developers use least-privilege roles.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-orange-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Pipeline & Runner Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Secret Management:</strong> Verify pipelines do not hardcode secrets. They should retrieve credentials dynamically from a vault (e.g., HashiCorp Vault, AWS Secrets Manager) or use OIDC federation.</li>
                <li><strong>Runner Isolation:</strong> Ensure self-hosted runners (e.g., Jenkins agents, GitHub Actions runners) are ephemeral and isolated. They should not have broad network access (e.g., unrestricted outbound TCP 443/80).</li>
                <li><strong>Dependency Scanning (SCA):</strong> Verify Software Composition Analysis tools are integrated to block builds containing critical CVEs in third-party libraries.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PlaybookTemplate>
  );
}
