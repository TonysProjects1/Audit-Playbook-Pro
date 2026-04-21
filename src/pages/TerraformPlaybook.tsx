import { Code } from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

export function TerraformPlaybook() {
  return (
    <PlaybookTemplate
      title="Terraform & IaC Security"
      description="Audit procedures for Terraform state management, CI/CD deployment pipelines, code scanning (tfsec/checkov), and infrastructure immutability."
      icon={Code}
      complexity="High"
      tools="Terraform, tfsec, Checkov"
      focus="State Security & Security as Code"
    >
      <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden mt-8">
        <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
          <Code className="h-6 w-6 text-purple-400" />
          <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Remote State Security</h3>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-400">
            Terraform state files often contain plaintext secrets. Verify the state backend requires strong IAM authentication and enforces encryption at rest.
          </p>
          <div className="mt-4">
            <div className="text-slate-500 mb-2 text-sm font-mono"># Verify S3 Backend Security</div>
            <CodeBlock 
              language="hcl" 
              code={`terraform {\n  backend "s3" {\n    bucket         = "corp-terraform-state"\n    key            = "prod/terraform.tfstate"\n    region         = "us-east-1"\n    encrypt        = true\n    dynamodb_table = "terraform-locks"\n  }\n}`}
            />
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
        <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
          <Code className="h-6 w-6 text-purple-400" />
          <h3 className="text-lg font-semibold text-slate-100 font-mono">2. IaC Static Analysis</h3>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-slate-400">
            Verify that security scanning tools like Checkov or tfsec are integrated into the pipeline to block non-compliant resources (e.g., public S3 buckets) from being deployed.
          </p>
          <div className="mt-4">
            <div className="text-slate-500 mb-2 text-sm font-mono"># Checkov CI Execution</div>
            <CodeBlock 
              language="bash" 
              code={`checkov -d . --framework terraform --soft-fail`}
            />
          </div>
        </div>
      </div>
    </PlaybookTemplate>
  );
}
