import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { Code, Workflow, ShieldCheck, Activity, CheckCircle2, AlertTriangle, FileText, Download } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export function IaCDriftAutomationPlaybook() {
  return (
    <PlaybookTemplate
      title="IaC Drift Detection & Remediation"
      description="Continuous auditing strategies for Cloud Infrastructure. Detecting and automatically alerting or reverting manual, unauthorized infrastructure state modifications."
      icon={Workflow}
      complexity="High"
      tools="Terraform CLI, AWS Config, OpenTofu, GitHub Actions"
      focus="SLA Enforcement & Infrastructure Integrity"
    >
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions</h2>

        {/* Section 1 */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Code className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Automated CLI Drift Auditing</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure 100% of deployed cloud resources align strictly with defined Infrastructure as Code (IaC) models, identifying out-of-band "ClickOps" and manual revisions.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Establish daily or event-driven pipeline runs that fetch live state against saved configurations using `terraform plan -detailed-exitcode`.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800 text-sm text-slate-400">
              <h4 className="font-semibold text-slate-100 mb-2">Automation Code Logic:</h4>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Exit Code 0:</strong> Succeeded, zero drift detected.</li>
                <li><strong>Exit Code 2:</strong> Succeeded, but live state has drifted from current declaration.</li>
                <li><strong>Exit Code 1 / Other:</strong> Script failed or errored.</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Shell/CI Script (Terraform Drift Evaluation):
              </h4>
              <CodeBlock
                language="bash"
                code={`#!/usr/bin/env bash\nset -euo pipefail\n\necho "[*] Initializing Terraform in workspace..."\nterraform init -input=false -no-color\n\necho "[*] Running Plan with detailed-exitcode..."\n# -detailed-exitcode returns 0 on empty plan, 2 on changes, 1 on error\nif terraform plan -detailed-exitcode -input=false -no-color > drift_plan.txt 2>&1; then\n  echo "[+] SUCCESS: No cloud infrastructure drift identified."\n  exit 0\nelif [ $? -eq 2 ]; then\n  echo "[!] DRIFT DETECTED: Manual changes were made to cloud resources."\n  cat drift_plan.txt\n  # Stream alert webhook to Security / Audit SIEM\n  curl -X POST -H "Content-Type: application/json" \\\n    -d "{\\"text\\":\\"CRITICAL DRIFT: Manual cloud modifications identified on Production!\\"}" \\\n    https://hooks.slack.com/services/T00/B00/X00\n  exit 2\nelse\n  echo "[-] ERROR: Terraform execution failed during verification."\n  exit 1\nfi`}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" /> Standard audits only check configs at sampling intervals. Automating this daily exposes configuration mutations before attackers can exploit them.
            </p>
          </div>
        </div>

        {/* Platform Reporting & Open-Source Tools */}
        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Platform Reporting & Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Platform Reports</h3>
              </div>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><strong>AWS Config Drift Detection:</strong> Native console dashboard highlighting resources violating template constraints.</li>
                <li><strong>HCP Terraform (formerly Terraform Cloud):</strong> Continuous Drift Detection notifications on managed enterprise state files.</li>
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
                <li><strong>Driftctl:</strong> Exceptional open-source CLI specifically designed to measure drift on AWS, GCP, and Azure accounts.</li>
                <li><strong>OpenTofu CLI:</strong> Forked community edition of IaC allowing easy implementation of automated drift pipelines.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </PlaybookTemplate>
  );
}
