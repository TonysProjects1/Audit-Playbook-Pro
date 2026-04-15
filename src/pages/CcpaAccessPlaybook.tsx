import { Key, ShieldAlert, CheckCircle2, UserCheck, Lock, Code } from 'lucide-react';

export function CcpaAccessPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Key className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Authentication & Access Controls</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          CCPA Section 7123(c)(1) and (c)(3). Automated audit procedures for multi-factor authentication, password policies, and privileged account management.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Automated Audit Procedures</h2>

        {/* 1. Authentication */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Authentication (Section 7123(c)(1))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure multi-factor authentication (MFA) is implemented and resistant to phishing, and that strong password policies are enforced across 100% of the population.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>MFA Verification:</strong> Query the Identity Provider (IdP) API (e.g., Okta, Entra ID) to extract all active users and their enrolled MFA factors.</li>
                <li><strong>Phishing Resistance:</strong> Filter the enrolled factors to identify users relying solely on SMS or Voice (non-phishing resistant) instead of FIDO2/WebAuthn or push notifications with number matching.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (Okta MFA Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests<br/><br/>
                # Fetch all active users from Okta<br/>
                users = requests.get('https://corp.okta.com/api/v1/users?filter=status eq "ACTIVE"', headers=auth).json()<br/><br/>
                for user in users:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;user_id = user['id']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;factors = requests.get(f'https://corp.okta.com/api/v1/users/&#123;user_id&#125;/factors', headers=auth).json()<br/><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;has_strong_mfa = any(f['factorType'] in ['webauthn', 'push'] for f in factors)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if not has_strong_mfa:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA VIOLATION: User &#123;user['profile']['email']&#125; lacks phishing-resistant MFA.")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Iterates through all active employees and checks their enrolled MFA factors, flagging anyone who hasn't enrolled in a strong, phishing-resistant factor like WebAuthn (YubiKey) or Okta Verify Push.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Account Management */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <UserCheck className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Account Management & Access Controls (Section 7123(c)(3))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure access to personal information is restricted to what is necessary (least privilege) and that privileged accounts are strictly managed and actively used.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Privileged Accounts:</strong> Query cloud environments (e.g., AWS IAM) to identify users with administrative privileges (e.g., `AdministratorAccess`).</li>
                <li><strong>Stale Access:</strong> Cross-reference these privileged accounts against their last login date. Flag any privileged account that hasn't been used in over 30 days as a violation of least privilege and lifecycle management.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (AWS IAM Stale Admin Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import boto3, datetime<br/><br/>
                iam = boto3.client('iam')<br/>
                report = iam.get_credential_report()['Content'].decode('utf-8').split('\n')<br/><br/>
                for row in report[1:]:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;cols = row.split(',')<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;user, last_login = cols[0], cols[4]<br/><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;# Check if user is in an Admin group (logic simplified)<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if is_admin(user) and last_login != 'no_information':<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;login_date = datetime.datetime.strptime(last_login[:10], '%Y-%m-%d')<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;days_since = (datetime.datetime.now() - login_date).days<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if days_since &gt; 30:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: Privileged user &#123;user&#125; inactive for &#123;days_since&#125; days.")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> Uses the AWS IAM Credential Report to programmatically find users with administrative access who have not logged in recently, indicating over-provisioned access that should be revoked.
              </div>
            </div>
          </div>
        </div>
        {/* 3. Physical Access */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Physical Access Controls (Section 7123(c)(3)(D))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure physical access to personal information is restricted and monitored (e.g., badges, clean-desk policies).
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Badge Access Reconciliation:</strong> Extract physical badge access logs (e.g., Lenel, Brivo) and compare against the HRIS termination list to identify active badges for terminated employees.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (Terminated User Badge Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Assume 'terminated_users' is a list of recently terminated employee IDs from HRIS<br/>
                # Assume 'active_badges' is a list of active badge assignments from the physical security system<br/><br/>
                for user in terminated_users:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if user['id'] in active_badges:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA VIOLATION: Terminated user &#123;user['name']&#125; still has an active physical badge.")
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
