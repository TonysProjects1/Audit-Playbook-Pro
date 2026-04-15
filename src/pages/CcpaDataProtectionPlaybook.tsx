import { Database, ShieldAlert, FileText, HardDrive, Lock, Code } from 'lucide-react';

export function CcpaDataProtectionPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Database className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Data Protection & Inventory</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          CCPA Section 7123(c)(2), (4), and (16). Automated audit procedures for encryption, data mapping, hardware/software inventories, and retention schedules.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Automated Audit Procedures</h2>

        {/* 1. Encryption */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Encryption (Section 7123(c)(2))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure personal information is encrypted both at rest and in transit across all cloud storage buckets and databases.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Data at Rest:</strong> Iterate through all AWS S3 buckets or Azure Blob Storage containers via API to verify that default encryption (AES-256 or KMS) is enabled.</li>
                <li><strong>Data in Transit:</strong> Verify that bucket policies explicitly deny HTTP (non-TLS) requests.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (AWS S3 Encryption Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import boto3<br/>
                from botocore.exceptions import ClientError<br/><br/>
                s3 = boto3.client('s3')<br/>
                buckets = s3.list_buckets()['Buckets']<br/><br/>
                for bucket in buckets:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;bucket_name = bucket['Name']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;try:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;enc = s3.get_bucket_encryption(Bucket=bucket_name)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;rules = enc['ServerSideEncryptionConfiguration']['Rules']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if not rules:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA VIOLATION: Bucket &#123;bucket_name&#125; lacks default encryption.")<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;except ClientError as e:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if e.response['Error']['Code'] == 'ServerSideEncryptionConfigurationNotFoundError':<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA VIOLATION: Bucket &#123;bucket_name&#125; lacks default encryption.")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Programmatically verifies that every single S3 bucket in the AWS account has Server-Side Encryption enabled, replacing manual sampling with 100% population testing.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Inventory and Management */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <HardDrive className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Inventory & Management (Section 7123(c)(4))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure personal information, hardware, and software are inventoried, and unauthorized devices are prevented from connecting.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Asset Inventory Reconciliation:</strong> Compare the Mobile Device Management (MDM) inventory (e.g., Jamf, Intune) against the active directory to identify unmanaged devices accessing corporate resources.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (MDM vs IdP Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Assume 'idp_devices' is a set of device IDs authenticating via IdP<br/>
                # Assume 'mdm_devices' is a set of managed device IDs from MDM<br/><br/>
                unmanaged_devices = idp_devices - mdm_devices<br/><br/>
                if unmanaged_devices:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: Found &#123;len(unmanaged_devices)&#125; unmanaged devices accessing the network.")
              </code>
            </div>
          </div>
        </div>

        {/* 3. Retention and Disposal */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <FileText className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Retention Schedules & Disposal (Section 7123(c)(16))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure personal information is not retained longer than necessary and is disposed of securely using automated lifecycle policies.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Retention Policies:</strong> Query storage buckets tagged with `DataClassification=PII` to ensure they have an active Lifecycle Configuration rule that expires/deletes objects after the approved retention period (e.g., 7 years).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (S3 Lifecycle Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import boto3<br/><br/>
                s3 = boto3.client('s3')<br/>
                # Assuming 'pii_buckets' is a list of buckets tagged with PII<br/>
                for bucket in pii_buckets:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;try:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lifecycle = s3.get_bucket_lifecycle_configuration(Bucket=bucket)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;has_expiration = any('Expiration' in rule for rule in lifecycle['Rules'])<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if not has_expiration:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: PII Bucket &#123;bucket&#125; has no automated deletion/expiration rule.")<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;except Exception:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: PII Bucket &#123;bucket&#125; has no lifecycle policy configured.")
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
