import { GraduationCap, ShieldAlert, BookOpen, Code, Users } from 'lucide-react';

export function CcpaTrainingPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap className="h-8 w-8 text-cyan-400" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Training & Vendor Management</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          CCPA Section 7123(c)(12), (13), (14), and (15). Automated audit procedures for cybersecurity awareness, secure coding, and third-party oversight.
        </p>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Automated Audit Procedures</h2>

        {/* 1. Awareness and Training */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Cybersecurity Awareness & Education (Section 7123(c)(12) & (13))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure 100% of active personnel have completed mandatory cybersecurity education annually.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>HR vs. LMS Reconciliation:</strong> Extract the list of all active employees from the HRIS (e.g., Workday) and perform a set-difference against the completion records in the Learning Management System (e.g., KnowBe4) to find active users who missed the training deadline.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (Workday vs KnowBe4):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Assume 'active_hr_users' is a set of emails from Workday API<br/>
                # Assume 'trained_users' is a set of emails from KnowBe4 API who completed the module<br/><br/>
                untrained_active_users = active_hr_users - trained_users<br/><br/>
                if untrained_active_users:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA VIOLATION: Found &#123;len(untrained_active_users)&#125; active employees missing training.")<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;for user in untrained_active_users:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f" - &#123;user&#125;")
              </code>
            </div>
          </div>
        </div>

        {/* 2. Secure Development */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Code className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Secure Development & Coding (Section 7123(c)(14))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure software developed by the business incorporates security best practices and prevents unauthorized code changes.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Branch Protection:</strong> Query the version control system API (e.g., GitHub) to ensure all production repositories have branch protection rules enabled (requiring pull request reviews and passing status checks like SAST/DAST before merging).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (GitHub Branch Protection):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests<br/><br/>
                repos = requests.get('https://api.github.com/orgs/my-org/repos', headers=auth).json()<br/><br/>
                for repo in repos:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;repo_name = repo['name']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;default_branch = repo['default_branch']<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;url = f'https://api.github.com/repos/my-org/&#123;repo_name&#125;/branches/&#123;default_branch&#125;/protection'<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;response = requests.get(url, headers=auth)<br/><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if response.status_code == 404:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: Repo &#123;repo_name&#125; lacks branch protection on &#123;default_branch&#125;.")
              </code>
            </div>
          </div>
        </div>
        {/* 3. Vendor Management */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Users className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Oversight of Service Providers (Section 7123(c)(15))</h3>
          </div>
          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-400">
              <strong>Audit Objective:</strong> Ensure service providers, contractors, and third parties comply with cybersecurity requirements.
            </p>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Vendor Assessment Tracking:</strong> Query the Vendor Risk Management (VRM) platform (e.g., OneTrust) to identify any active high-risk vendors whose security assessments are expired or missing.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm flex items-center gap-2">
                <Code className="h-4 w-4 text-slate-500" /> Python Automation Snippet (Vendor Assessment Check):
              </h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Assume 'vendors' is a list of active vendors from the VRM API<br/>
                import datetime<br/><br/>
                for vendor in vendors:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if vendor['risk_tier'] == 'High':<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;last_assessment = datetime.datetime.strptime(vendor['last_assessment_date'], '%Y-%m-%d')<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;if (datetime.datetime.now() - last_assessment).days &gt; 365:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"CCPA RISK: High-risk vendor &#123;vendor['name']&#125; has an expired security assessment.")
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
