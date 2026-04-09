import { Server } from 'lucide-react';

export function AwsPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Server className="h-8 w-8 text-orange-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">AWS IAM & Security Playbook</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          Comprehensive audit procedures for Amazon Web Services. Focuses on Identity and Access Management (IAM), S3 bucket security, and VPC configurations.
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
          <Server className="h-8 w-8 text-slate-400" />
        </div>
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Playbook Under Construction</h2>
        <p className="text-slate-500 max-w-md mx-auto">
          The AWS audit procedures are currently being reviewed by the cloud security team. Please check back later.
        </p>
      </div>
    </div>
  );
}
