import { GraduationCap, ShieldAlert, BookOpen, Code, Users } from 'lucide-react';

export function CcpaTrainingPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap className="h-8 w-8 text-indigo-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Training & Vendor Management</h1>
        </div>
        <p className="text-lg text-slate-600 max-w-3xl">
          CCPA Section 7123(c)(12), (13), (14), and (15). Audit procedures for cybersecurity awareness, secure coding, and third-party oversight.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">Audit Procedures</h2>

        {/* 1. Awareness and Training */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">1. Cybersecurity Awareness & Education (Section 7123(c)(12) & (13))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure personnel are trained to recognize and respond to cybersecurity threats.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Current Knowledge:</strong> Verify how the business maintains current knowledge of changing cybersecurity threats and countermeasures.</li>
                <li><strong>Training Requirements:</strong> Review training records to ensure all employees, independent contractors, and other personnel receive cybersecurity education when their employment begins, annually thereafter, and after a personal information security breach.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Secure Development */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Code className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">2. Secure Development & Coding (Section 7123(c)(14))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure software developed by the business incorporates security best practices.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Coding Standards:</strong> Review the secure development lifecycle (SDLC) documentation to verify the use of secure coding best practices (e.g., OWASP Top 10).</li>
                <li><strong>Code Reviews & Testing:</strong> Verify that code reviews and security testing (e.g., SAST, DAST) are integrated into the development pipeline before code is deployed to production.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Vendor Management */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 flex items-center gap-3">
            <Users className="h-6 w-6 text-indigo-600" />
            <h3 className="text-lg font-semibold text-slate-900">3. Oversight of Service Providers (Section 7123(c)(15))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-600">
              <strong>Audit Objective:</strong> Ensure third parties handling personal information comply with CCPA requirements.
            </p>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                <li><strong>Contractual Compliance:</strong> Review a sample of contracts with service providers, contractors, and third parties to ensure they include the mandatory CCPA clauses (Sections 7051 and 7053).</li>
                <li><strong>Due Diligence & Audits:</strong> Verify that the business conducts due diligence before onboarding vendors and exercises its right to audit or assess their security posture periodically.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
