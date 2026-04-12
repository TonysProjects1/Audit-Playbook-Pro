import { Key, ShieldAlert, CheckCircle2, UserCheck, Lock } from 'lucide-react';

export function CcpaAccessPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Key className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Authentication & Access Controls</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(1) and (c)(3). Audit procedures for multi-factor authentication, password policies, and privileged account management.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Audit Procedures</h2>

        {/* 1. Authentication */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Authentication (Section 7123(c)(1))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure multi-factor authentication (MFA) is implemented and resistant to phishing, and that strong password policies are enforced.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>MFA Verification:</strong> Verify that MFA is enforced for all employees, independent contractors, and third-party service providers accessing the information system.</li>
                <li><strong>Phishing Resistance:</strong> Assess whether the MFA implementation uses phishing-resistant factors (e.g., FIDO2/WebAuthn security keys) rather than SMS or voice calls.</li>
                <li><strong>Password Policies:</strong> If passwords are used, verify they require at least eight characters, are checked against a disallowed list of commonly used passwords, and prevent reuse.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Account Management */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <UserCheck className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Account Management & Access Controls (Section 7123(c)(3))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure access to personal information is restricted to what is necessary (least privilege) and that privileged accounts are strictly managed.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Least Privilege:</strong> Review access control matrices to ensure personnel and service providers only have access to personal information required for their specific job functions or contracted purposes.</li>
                <li><strong>Privileged Accounts:</strong> Verify that the number of privileged accounts is restricted, their use is limited to necessary functions, and a privileged-access management (PAM) solution is used (e.g., just-in-time access).</li>
                <li><strong>Lifecycle Management:</strong> Test the onboarding and offboarding processes to ensure accounts are created securely and privileges are revoked immediately upon termination.</li>
                <li><strong>Physical Access:</strong> Verify physical access to personal information is restricted and monitored (e.g., badges, clean-desk policies).</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
