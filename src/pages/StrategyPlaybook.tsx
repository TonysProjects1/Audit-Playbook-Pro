import { 
  BarChart3, 
  Info, 
  CheckCircle2, 
  Target, 
  ClipboardList, 
  ShieldAlert, 
  AlertTriangle, 
  Layers, 
  Zap, 
  TrendingUp,
  FileText
} from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

export function StrategyPlaybook() {
  const ccmNormalEventJson = `{
  "compliance_event_id": "evt_9f83a2c4-7b1e-4c5d-aa3f-82b1c902a714",
  "control_id": "NIST_SP_800_53_R5_AC_2",
  "framework_mappings": [
    "SOC2_CC_6.3",
    "ISO27001_A.9.2.1"
  ],
  "resource_identifier": "arn:aws:iam::123456789012:user/admin-service-account",
  "timestamp": "2026-06-07T12:00:00Z",
  "evaluation_state": "FAIL",
  "technical_details": {
    "variable_evaluated": "mfa_enabled",
    "expected_value": true,
    "observed_value": false,
    "trigger_event": "ConsoleLoginWithoutMFA"
  },
  "control_owner": "secops-team@enterprise.com"
}`;

  return (
    <PlaybookTemplate
      title="Technical Strategy: Continuous Control Monitoring"
      description="The enterprise transition from traditional, retrospective, snapshot-based internal audits to modern Continuous Control Monitoring (CCM) and automated assurance pipelines."
      icon={BarChart3}
      complexity="High"
      tools="NIST SP 800-137, COBIT, CIS Frameworks"
      focus="Continuous Assurance & Risk Remediation"
    >
      {/* Executive Summary Strategy Overview */}
      <div className="bg-slate-900 border border-slate-850 rounded-sm p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-7 w-7 text-emerald-400" />
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-100 font-mono tracking-tight">Executive Strategy Overview</h2>
              <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">Prioritization Roadmap for Low-Automation Environments</p>
            </div>
          </div>
          <span className="self-start md:self-center px-2.5 py-1 text-xs font-mono font-medium rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            C-Suite Blueprint
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-base font-bold text-slate-200 font-mono flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Strategic Business Goal
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              For organizations with minimal automated validation, security audits are often treated as expensive, point-in-time regulatory hurdles. The overarching objective of this strategy is to transition the enterprise from a <strong>"compliance-by-sampling" tax</strong> to a <strong>continuous risk-reduction system</strong> that builds resilient security posture.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              By focusing initial efforts on high-volatility, high-ROI domains, the enterprise establishes rapid assurance metrics that gain immediate executive buy-in while systematically hardening the digital threat boundary. This blueprint serves as the prioritization North Star for modernizing defense-in-depth security workflows.
            </p>
          </div>
          <div className="bg-slate-950 p-4 rounded border border-slate-800 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono mb-2">Key Executive Metrics</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Audit Prep Manual Cycles</span>
                    <span className="text-rose-400 font-semibold font-mono">-92%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-rose-500 h-full w-[92%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Mean Time to Detection (MTTD)</span>
                    <span className="text-emerald-400 font-semibold font-mono">Real-Time</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[100%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Pre-deploy Defect Interception</span>
                    <span className="text-cyan-400 font-semibold font-mono">&gt; 85%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-cyan-500 h-full w-[85%]"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-[10px] text-slate-500 border-t border-slate-900/80 pt-2 mt-4 font-mono text-center">
              Source: CIS Critical Controls Performance Audits
            </div>
          </div>
        </div>

        {/* 3 Step Roadmap for Low Maturity */}
        <div className="pt-4 border-t border-slate-800">
          <h3 className="text-base font-bold text-slate-200 font-mono mb-4 flex items-center gap-2">
            <Zap className="h-4 w-4 text-yellow-400" /> Executive Priority Implementation Checklist
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-4 border border-slate-800 rounded-sm relative">
              <span className="absolute -top-2.5 -right-2 px-1.5 py-0.5 text-[9px] font-bold font-mono tracking-wider uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded">
                Priority 1
              </span>
              <div className="text-emerald-400 font-mono text-xs font-bold mb-1">PHASE I (Months 1-3)</div>
              <h4 className="font-semibold text-slate-200 text-sm mb-2">Central Identity & Access (IAM)</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Connect directory servers directly to HR termination feeds. Establish near real-time automated offboarding alerts and identify access drift or dormant accounts to minimize the largest corporate attacker ingress vectors.
              </p>
            </div>

            <div className="bg-slate-950 p-4 border border-slate-800 rounded-sm relative">
              <span className="absolute -top-2.5 -right-2 px-1.5 py-0.5 text-[9px] font-bold font-mono tracking-wider uppercase bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded">
                Priority 2
              </span>
              <div className="text-cyan-400 font-mono text-xs font-bold mb-1">PHASE II (Months 4-6)</div>
              <h4 className="font-semibold text-slate-200 text-sm mb-2">Cloud Infrastructure Drift</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Deploy API-driven Cloud Security Posture Management (CSPM) to intercept public storage buckets, unencrypted databases, and exposed administration gateways, tracking exact state drifts on change events.
              </p>
            </div>

            <div className="bg-slate-950 p-4 border border-slate-800 rounded-sm relative">
              <span className="absolute -top-2.5 -right-2 px-1.5 py-0.5 text-[9px] font-bold font-mono tracking-wider uppercase bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 rounded">
                Priority 3
              </span>
              <div className="text-indigo-400 font-mono text-xs font-bold mb-1">PHASE III (Months 7+)</div>
              <h4 className="font-semibold text-slate-200 text-sm mb-2">GRC Pipeline & Automated SOAR</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Wire security evaluation telemetry straight to GRC registries and ITSM tickets with SLA enforcing. Activate automated self-healing scripts for clear-cut, low-ambiguity exceptions (e.g., auto-revoke open web buckets).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Static Auditing vs. Continuous Assurance */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <Info className="h-6 w-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">1. Paradigm Shift: Static to Continuous Assurance</h2>
        </div>
        <div className="text-sm text-slate-400 space-y-3 leading-relaxed">
          <p>
            Traditional audit methodologies rely on periodic, retrospective evaluations of an organization's internal controls. These snapshot-based assessments create significant visibility gaps, leaving organizations exposed to configuration drift, unauthorized modifications, and compliance failures that occur between scheduled audit cycles. 
          </p>
          <p>
            To mitigate these operational blind spots, modern enterprise risk management is shifting toward <strong>Continuous Control Monitoring (CCM)</strong> and <strong>Continuous Auditing</strong>—two distinct but complementary paradigms designed to replace manual testing with population-wide real-time evaluations.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><strong>Continuous Auditing</strong> is primarily an internal audit function that leverages technology to gather independent audit evidence. This practice allows audit teams to dynamically assess risk, identify compliance deviations, and perform transaction-level testing against the entire data population, eliminating sampling risk.</li>
            <li><strong>Continuous Control Monitoring (CCM)</strong> is a management-owned responsibility. Operational management and security teams implement CCM to continuously track the operational effectiveness of security, financial, and regulatory controls against defined policies and risk thresholds.</li>
          </ul>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto mt-6 border border-slate-800 rounded-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800">
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Dimension</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Continuous Auditing</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Continuous Control Monitoring (CCM)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm text-slate-300">
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 font-semibold text-slate-100 font-mono">Primary Owner</td>
                <td className="p-3">Internal / External Audit Teams</td>
                <td className="p-3">Operational Management / Security Teams</td>
              </tr>
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 font-semibold text-slate-100 font-mono">Primary Objective</td>
                <td className="p-3">Gather independent, automated evidence to support audit opinions.</td>
                <td className="p-3">Maintain real-time compliance and operational control health.</td>
              </tr>
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 font-semibold text-slate-100 font-mono">Data Scope</td>
                <td className="p-3">Full transaction populations, ledger records, and historic logs.</td>
                <td className="p-3">System configurations, identity attributes, and real-time telemetry.</td>
              </tr>
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 font-semibold text-slate-100 font-mono">Organizational Focus</td>
                <td className="p-3">Assessing risk in real time and validating compliance reports.</td>
                <td className="p-3">Proactive risk mitigation, alerting, and rapid remediation.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm text-slate-400 leading-relaxed mt-4">
          Establishing a robust continuous assurance program requires three core technologies: <strong>comprehensive control inventorying</strong>, <strong>digital attack surface identification</strong>, and <strong>automated control effectiveness assessments</strong>. Organizations must first catalog existing controls to map them to specific organizational objectives, define their digital attack surface (which encompasses all domains, geographical regions, active IP addresses, subsidiaries, and third parties), and deploy automated testing mechanisms.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed">
          According to the Center for Internet Security (CIS), implementing recommended critical security controls prevents the vast majority of annual cyber threats. Shifting from manual compliance walkthroughs to automated validation allows enterprises to proactively identify, track, and close these compliance gaps before they lead to severe, avoidable security incidents or failed compliance audits.
        </p>
      </div>

      {/* 2. Governance Architectures and Regulatory Alignments */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <Layers className="h-6 w-6 text-indigo-400" /> 2. Governance Architectures & Frameworks
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Enterprise continuous monitoring strategies must be grounded in established governance frameworks, such as <strong>NIST SP 800-137</strong> and <strong>COBIT</strong>, ensuring automated activities align with risk tolerance and business objectives.
        </p>

        {/* NIST Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-200 font-mono">NIST SP 800-137: Information Security Continuous Monitoring (ISCM)</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            The National Institute of Standards and Technology (NIST) structures ISCM risk management across three distinct organizational tiers:
          </p>

          <div className="overflow-x-auto border border-slate-800 rounded-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800">
                  <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Tier</th>
                  <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Focus Area</th>
                  <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Core Responsibilities & Activities</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm text-slate-300">
                <tr className="hover:bg-slate-950/50">
                  <td className="p-3 font-semibold text-slate-100 font-mono">Tier 1</td>
                  <td className="p-3">Governance & Organizational Level</td>
                  <td className="p-3">Defines the overarching ISCM strategy, risk tolerance parameters, organizational policies, and high-level performance metrics.</td>
                </tr>
                <tr className="hover:bg-slate-950/50">
                  <td className="p-3 font-semibold text-slate-100 font-mono">Tier 2</td>
                  <td className="p-3">Mission & Business Process Level</td>
                  <td className="p-3">Integrates common and hybrid controls across business functions, tracking operational metrics to support governance-level risk decisions.</td>
                </tr>
                <tr className="hover:bg-slate-950/50">
                  <td className="p-3 font-semibold text-slate-100 font-mono">Tier 3</td>
                  <td className="p-3">Information Systems Level</td>
                  <td className="p-3">Executes technical, automated control testing; monitors logs, configurations, and system-level telemetry to support ongoing authorization.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-2">
            <h4 className="font-semibold text-slate-100 text-sm font-mono">ISCM Roles and Responsibilities:</h4>
            <ul className="list-disc pl-5 text-sm text-slate-400 space-y-1">
              <li><strong>Risk Executive Function (Tier 1):</strong> Oversees global continuous monitoring strategy, evaluates cross-silo risk assessments, and promotes centralized alignment.</li>
              <li><strong>Authorizing Official (AO) (Tier 1/2):</strong> Evaluates system-level information security reports to execute ongoing reauthorizations based on risk metrics.</li>
              <li><strong>Information System Owner (ISO) (Tier 3):</strong> Manages system-specific monitoring plans, inventories, and executes remediation tasks.</li>
              <li><strong>Common Control Provider:</strong> Oversees shared environmental or physical controls, validating their state via impact analyses.</li>
              <li><strong>Security Control Assessor (SCA):</strong> Formulates the technical continuous testing plan, evaluates security controls, and generates formal assessment evidence.</li>
            </ul>
          </div>

          <div className="mt-4 bg-slate-950 p-4 rounded-sm border border-slate-800">
            <h4 className="font-semibold text-slate-100 mb-2 text-sm font-mono">NIST SP 800-137 Implementation Process (6 Sequential Steps):</h4>
            <ol className="list-decimal pl-5 text-sm text-slate-400 space-y-1.5">
              <li><strong>Define the ISCM Strategy:</strong> Establishing thresholds, metrics, reporting models, and assessment procedures.</li>
              <li><strong>Establish the ISCM Program:</strong> Configuring the system architecture, testing metrics, audit scope, and update frequencies.</li>
              <li><strong>Implement the ISCM Program:</strong> Deploying technical ingestion scanners and tools to collect data across standard telemetry channels.</li>
              <li><strong>Analyze and Report Findings:</strong> Transforming raw log data into structured reports indicating deviations and trend vectors.</li>
              <li><strong>Respond to Findings:</strong> Mitigating found vulnerabilities, patching systems, or adapting risk thresholds across organizational tiers.</li>
              <li><strong>Update the ISCM Strategy:</strong> Refining control definitions, policies, metrics, and frequencies to reflect security lessons and threat trends.</li>
            </ol>
          </div>
        </div>

        {/* COBIT Section */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <h3 className="text-lg font-bold text-slate-200 font-mono">COBIT Framework & Business-Control Mapping</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            COBIT structures enterprise IT processes across five primary domains: <strong>Evaluate, Direct, and Monitor (EDM)</strong> for corporate governance, and four management domains: <strong>APO</strong> (Align, Plan, Organize), <strong>BAI</strong> (Build, Acquire, Implement), <strong>DSS</strong> (Deliver, Service, Support), and <strong>MEA</strong> (Monitor, Evaluate, Assess).
          </p>
          <div className="bg-slate-950 p-4 rounded-sm border border-slate-800 text-sm text-slate-400">
            <p className="mb-2">
              Under the COBIT MEA domain, specifically <strong>MEA02 (Review Effectiveness of Business Process Controls)</strong>, organizations must continuously monitor, evaluate, and refine their control environments to ensure regulatory compliance and operational efficiency.
            </p>
            <p>
              This forms an ongoing optimization loop designed to adapt to emerging technologies, such as advanced Artificial Intelligence systems governed under specialized extensions like the <strong>Advanced in AI Audit (AAIA)</strong> and <strong>Advanced in AI Security Management (AAISM)</strong> frameworks.
            </p>
          </div>
        </div>
      </div>

      {/* 3. Key Control Domains Mapped for Automation */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <Target className="h-6 w-6 text-emerald-400" /> 3. Key Control Domains Mapped for Automation
        </h2>

        {/* Priority Matrix Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-sm bg-slate-900">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800">
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Priority Domain</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Control Objective</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Primary Telemetry Sources</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Monitoring Frequency</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Key Automation Metrics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs text-slate-300">
              <tr className="hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-100 font-mono">Identity & Access Management (IAM)</td>
                <td className="p-3">Prevent privilege escalation, enforce multi-factor authentication (MFA), and eliminate access drift.</td>
                <td className="p-3">Identity Provider (IdP) logs, Active Directory/LDAP, Cloud IAM APIs.</td>
                <td className="p-3">Near Real-Time / Event-Driven</td>
                <td className="p-3">Active admin accounts, MFA bypasses, dormant accounts.</td>
              </tr>
              <tr className="hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-100 font-mono">Infrastructure Configuration</td>
                <td className="p-3">Maintain compliance with secure baselines and prevent configuration drift.</td>
                <td className="p-3">Cloud APIs, CSPM engines, Container runtime agents, CMDB records.</td>
                <td className="p-3">Continuous / Change-Triggered</td>
                <td className="p-3">Non-compliant VM setups, public storage buckets, unencrypted databases.</td>
              </tr>
              <tr className="hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-100 font-mono">Vulnerability & Patch Management</td>
                <td className="p-3">Ensure vulnerabilities are scanned and remediated inside compliance SLAs.</td>
                <td className="p-3">Vulnerability scanners, endpoint EDR agents, pipeline registries.</td>
                <td className="p-3">Scheduled (Daily / Weekly)</td>
                <td className="p-3">Mean Time to Remediation (MTTR), SLA compliance rate, open ports.</td>
              </tr>
              <tr className="hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-100 font-mono">Third-Party Risk Management</td>
                <td className="p-3">Monitor vendor security postures continuously via real-time telemetry.</td>
                <td className="p-3">Vendor API hooks, continuous domain scanners, Vendor SIEM telemetry.</td>
                <td className="p-3">Continuous / Automated Pull</td>
                <td className="p-3">Expired SSL keys, newly disclosed CVEs, backup status.</td>
              </tr>
              <tr className="hover:bg-slate-950/40">
                <td className="p-3 font-semibold text-slate-100 font-mono">Transaction & Financial Integrity</td>
                <td className="p-3">Enforce Segregation of Duties (SoD) and intercept unauthorized financial actions.</td>
                <td className="p-3">ERP application transactional databases, system event logs.</td>
                <td className="p-3">Batch-Scheduled / Transactional Trigger</td>
                <td className="p-3">Double-signer violations, anomalous dollar values, SoD bypasses.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Detailed breakdown items */}
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-950 p-5 rounded-sm border border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-200 font-mono text-sm uppercase">A. Identity and Access Management (IAM)</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Access control environments are inherently dynamic. This makes them highly susceptible to <strong>access drift</strong>, where personnel accumulate elevated roles over time without business justification.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              CCM pipelines interface with IdP APIs, active directories, and HR termination feeds. If an employee is marked "Terminated" in HR but retains Active Directory authentication, or if administrator privileges are granted out-of-band without an associated, approved work ticket, CCM flags the mismatch in minutes, sparking automated revocation or PagerDuty paging.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-sm border border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-200 font-mono text-sm uppercase">B. Infrastructure Configuration Baseline Monitoring</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Uncontrolled ClickOps modifies servers, databases, and microservices manually. Under a CCM model, this is replaced by continuous API-driven state checks (using CSPMs or custom checking rules).
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              The pipeline evaluates live settings against secure standards (like CIS-benchmarks). If public buckets, open SSH ports, or privileged container manifests are detected, the system immediately quarantines the environment or rolls back the manual variation safely.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-sm border border-slate-800 space-y-2">
            <h3 className="font-bold text-slate-200 font-mono text-sm uppercase">C. Vulnerability and Patch Management Execution</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Traditional sampling verifies a dozen servers twice a year. Automated CCM continuous auditing pools telemetry from scanners (Qualys, Tenable) and verifies patching status against defined SLA constraints (e.g., Critical vulnerabilities on public systems resolved within 7 days).
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              The engine automatically correlates open CVE data with patch deployment timestamps, compiling real-time compliance dashboards and trend lines that serve as immutable, audit-ready compliance proof.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-sm border border-slate-800 space-y-3">
            <h3 className="font-bold text-slate-200 font-mono text-sm uppercase">D. API-Driven Third-Party Risk Management</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Collecting annual SOC 2 PDFs fails to reflect a vendor's immediate state. CCM replaces this static procedure with API-driven connections, monitoring vendor domains for expired certificates, exposed ports, domain anomalies, and failed backup status, generating automatic alert cases on down-turns.
            </p>
            <div className="pt-2">
              <h4 className="font-semibold text-slate-300 mb-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                Vendor Attack Surface Evaluation (Python Network Telemetry Check):
              </h4>
              <CodeBlock
                language="python"
                code={`import socket\nimport ssl\nfrom datetime import datetime\n\ndef check_vendor_ssl_and_exposed_ports(host):\n    # 1. Inspect common critical administration ports\n    exposed_ports = []\n    for port in [22, 139, 445, 3389]:\n        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\n        s.settimeout(1.5)\n        if s.connect_ex((host, port)) == 0:\n            exposed_ports.append(port)\n        s.close()\n        \n    # 2. Extract and assess SSL Certificate Expiry\n    ctx = ssl.create_default_context()\n    with ctx.wrap_socket(socket.socket(), server_hostname=host) as s:\n        s.settimeout(2.0)\n        s.connect((host, 443))\n        cert = s.getpeercert()\n        exp_date_str = cert['notAfter']\n        exp_date = datetime.strptime(exp_date_str, '%b %d %H:%M:%S %Y %Z')\n        days_remaining = (exp_date - datetime.utcnow()).days\n        \n    return {\n        "host": host,\n        "unsecured_exposed_ports": exposed_ports,\n        "ssl_days_remaining": days_remaining,\n        "audit_passed": len(exposed_ports) == 0 and days_remaining > 30\n    }`}
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-1 bg-slate-900/50 p-2 border border-slate-800 rounded">
              <strong>Audit Pitfall:</strong> Third-party scanning tools often flag false positives on non-production test domains. Scanners must be explicitly scoped to target primary vendor endpoints to preserve signal integrity.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-sm border border-slate-800 space-y-3">
            <h3 className="font-bold text-slate-200 font-mono text-sm uppercase">E. Segregation of Duties and Transaction Integrity</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Financial frameworks (like Sarbanes-Oxley / SOX) mandate segregation of duties (e.g., a person who compiles a vendor profile cannot authorise payments). CCM parses entire populations of ERP transaction tables, analyzing permissions, matching IDs, and flagging policy-bypassing transactions dynamically.
            </p>
            <div className="pt-2">
              <h4 className="font-semibold text-slate-300 mb-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                ERP Journal Segregation of Duties (SoD) Reconciler (PostgreSQL Query):
              </h4>
              <CodeBlock
                language="sql"
                code={`-- Query identifying transactions where the same user ID created a Purchase Order and approved the corresponding receipt\nSELECT \n    po.po_number,\n    po.created_by AS po_creator,\n    rcpt.approved_by AS receipt_approver,\n    trans.amount_usd,\n    po.created_at AS po_timestamp,\n    rcpt.approved_at AS receipt_timestamp\nFROM purchase_orders po\nINNER JOIN goods_receipts rcpt \n    ON po.po_id = rcpt.purchase_order_id\nINNER JOIN transactions trans \n    ON po.po_id = trans.purchase_order_id\nWHERE po.created_by = rcpt.approved_by\n  AND po.status = 'ACTIVE'\n  AND trans.status = 'EXECUTED'\n  AND po.created_at >= NOW() - INTERVAL '24 hours'\nORDER BY trans.amount_usd DESC;`}
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-1 bg-slate-900/50 p-2 border border-slate-800 rounded">
              <strong>Audit Pitfall:</strong> Multi-ERP landscapes (e.g., SAP alongside Oracle) often employ different username mappings for the same employee, producing coverage gaps unless reconciled against a central HR Master Data/IAM system mapping table.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Technical Architecture of a CCM Pipeline */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <Layers className="h-6 w-6 text-rose-400" /> 4. Technical Architecture of a CCM Pipeline
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          A robust Continuous Control Monitoring pipeline requires a resilient, highly integrated technical stack to ingest telemetry, normalize schemas, evaluate compliance logic, and coordinate remediation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-200 font-mono flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-400" /> Data Ingestion & ETL Layer
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Telemetry streams are derived from across the enterprise stack:
              </p>
              <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                <li><strong>REST & Webhooks:</strong> Captures state from cloud infrastructure and IdPs.</li>
                <li><strong>SIEM Streams:</strong> Subscribes to log pipelines (Splunk, Sentinel) to intercept security logs.</li>
                <li><strong>Database ETL:</strong> Runs scheduled queries against historical operational database tables.</li>
              </ul>
              <p className="text-xs text-slate-400 leading-relaxed pt-2">
                The ETL engine normalizes distinct vendor logs into a unified, compliance-focused JSON model, attaching tracking IDs, timestamps, and target controls.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-200 font-mono flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-emerald-400" /> Analytics & Logic Rule Engine
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Rules test target configuration states against the corporate security baseline:
              </p>
              <div className="bg-slate-950 p-3 rounded-sm border border-slate-800 font-mono text-cyan-400 text-center text-sm">
                Control Safety = f(Integrity, Authenticity, Confidentiality)
              </div>
              <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                <li><strong>Integrity:</strong> Discovers out-of-band mutations or system tampering.</li>
                <li><strong>Authenticity:</strong> Evaluates tokens, signatures, and identity policies.</li>
                <li><strong>Confidentiality:</strong> Verifies access lists, scopes, and target data encryption.</li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-slate-100 text-sm font-mono flex items-center gap-2">
            <FileText className="h-4 w-4 text-slate-500" /> Standardized Compliance Event Payload (JSON):
          </h4>
          <CodeBlock
            language="json"
            code={ccmNormalEventJson}
          />
        </div>

        <div className="pt-4 border-t border-slate-800 space-y-2">
          <h3 className="text-lg font-bold text-slate-200 font-mono">Remediation and GRC Orchestration</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            When the logic engine detects a deviation (reaches a FAIL state), the event triggers a closed-loop mitigation response. The system packages context-rich warnings containing resource details, framework mappings, and resolution steps, transmitting cases straight into the GRC tool (LogicGate, Sprinto, etc.) and registering ITSM tickets (Jira, ServiceNow) detailing clear resolution deadlines.
          </p>
          <p className="text-sm text-slate-400 leading-relaxed">
            For critical configuration drift (e.g., public cloud storage), SOAR orchestration playbooks execute API-driven rollback remedies without requiring physical operator configuration.
          </p>
        </div>
      </div>

      {/* 5. Tactical Noise Reduction and False Positive Mitigation */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <AlertTriangle className="h-6 w-6 text-amber-500" /> 5. Tactical Noise Reduction & False Positive Tuning
        </h2>
        
        <p className="text-sm text-slate-400 leading-relaxed">
          While continuous monitoring yields deep insights, the principal barrier to implementation is <strong>alert fatigue</strong>. Untuned compliance rules spark an excessive volume of false alerts, desensitizing security responses and leading teams to overlook genuine threats.
        </p>

        <div className="space-y-4">
          <p className="text-sm text-slate-400 leading-relaxed">
            To combat noise, teams must mathematically analyze and minimize target <strong>False Positive Rates (FPR)</strong>:
          </p>
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-sm text-center font-mono text-amber-400 text-sm max-w-sm mx-auto">
            {"FPR = FP / (FP + TP)"}
          </div>
          <p className="text-xs text-slate-500 text-center">
            Where <strong>FP</strong> is False Positives and <strong>TP</strong> is True Positives.
          </p>
        </div>

        {/* Diagnostic Ranges Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800">
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">False Positive Rate Range</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Operational Status</th>
                <th className="p-3 text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">Recommended Strategic Triage Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm text-slate-300">
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 text-rose-400 font-semibold font-mono">Above 40%</td>
                <td className="p-3">Doing more harm than good.</td>
                <td className="p-3">Stop alerting pipelines. Disable non-critical checking rules and concentrate triage on critical and high alerts.</td>
              </tr>
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 text-amber-400 font-semibold font-mono">20% to 40%</td>
                <td className="p-3">Needs optimization.</td>
                <td className="p-3">Incorporate path criteria exclusions, map custom sanitization logic, and filter rulesets.</td>
              </tr>
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 text-cyan-400 font-semibold font-mono">10% to 20%</td>
                <td className="p-3">Good / Acceptable</td>
                <td className="p-3">Typical target for enterprise operations. Incorporate code change alerts and refine metrics.</td>
              </tr>
              <tr className="hover:bg-slate-900/50">
                <td className="p-3 text-emerald-400 font-semibold font-mono">Below 10%</td>
                <td className="p-3">Excellent / Best Practice</td>
                <td className="p-3">Integrate advanced automated gates, real-time ML-assisted anomalies, and IAST correlations.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 5 Tuning Phases */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-lg font-bold text-slate-200 font-mono">Practical Noise Reduction Framework (5 Key Phases)</h3>
          
          <div className="space-y-4 text-sm text-slate-400">
            <div>
              <strong className="text-slate-200 block font-mono">Phase 1: Scanner Configuration and Path Tuning</strong>
              Strip irrelevant checks that don't fit your systems (e.g., running container rules on plain hypervisors). Add path exclusions to ignore dev mock data libraries, testing artifacts, and external folders (excludes `/test/`, `/vendor/`, `/node_modules/`). Gate compilation pipelines based solely on High or Critical classifications.
            </div>

            <div>
              <strong className="text-slate-200 block font-mono">Phase 2: Contextual GRC Policies</strong>
              Align the scanner to understand custom protection logic. Register internal validation code blocks as trusted sinks to bypass generic input-validation false alarms, and scale threat ratings depending on network contexts (VPN vs. open web resources).
            </div>

            <div>
              <strong className="text-slate-200 block font-mono">Phase 3: Correlating Static Analysis with Runtime Evidence</strong>
              Link Static Application Security Testing (SAST) with Interactive Application Testing (IAST). When static engines detect potential issues in the codebase, the IAST system validates whether active framework-level safeguards render the vulnerability null at runtime, dropping safe findings automatically.
            </div>

            <div>
              <strong className="text-slate-200 block font-mono">Phase 4: Baseline Management for Legacy Code</strong>
              Avoid throwing thousands of historic legacy alerts onto active development pipelines. Establish a baseline for pre-existing system flaws, setting them aside for specialized legacy work, while centering active real-time gates on newly introduced features.
            </div>

            <div>
              <strong className="text-slate-200 block font-mono">Phase 5: Feedback Loops and Secret Scanner Tuning</strong>
              Gather feedback whenever developers decline warning tickets to reveal faulty patterns. For secret scanning, enforce verified credentials testing, entropy-based searches, and exclude certificates stored for tests to prevent team circumvention.
            </div>
          </div>
        </div>
      </div>

      {/* 6. Actionable Implementation Roadmap */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-emerald-400" /> 6. Actionable Implementation Roadmap
        </h2>

        <div className="space-y-6">
          <div className="relative pl-6 border-l-2 border-slate-800 space-y-2">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-cyan-400"></div>
            <h4 className="font-semibold text-slate-100 font-mono">Phase 1: Pilot & Policy Baseline (Months 1 - 2)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Define core compliance goals cross-mapped to framework standards (SOX, SOC 2, ISO 27001). Evaluate system API limits, designate control owners, and establish technical baselines. Construct a tightly focused, high-visibility pilot (e.g., Cloud Identity & Access).
            </p>
          </div>

          <div className="relative pl-6 border-l-2 border-slate-800 space-y-2">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-indigo-400"></div>
            <h4 className="font-semibold text-slate-100 font-mono">Phase 2: Ingestion & Tool Integration (Months 3 - 4)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Integrate APIs to connect directory databases, security scanners, and cloud providers with the evaluation engine. Deploy discovery agents to map the digital attack surface, establishing tests verifying <strong>integrity</strong>, <strong>authenticity</strong>, and <strong>confidentiality</strong> keys.
            </p>
          </div>

          <div className="relative pl-6 border-l-2 border-slate-800 space-y-2">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-yellow-400"></div>
            <h4 className="font-semibold text-slate-100 font-mono">Phase 3: Scanner Tuning & Noise Reduction (Months 5 - 6)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Exempt non-production paths, refine scanner configurations, and compile language-tailored rulesets. Collect feedback on rejected issues, optimizing engines to recognize trusted internal sanitizing code to bring True Positive ratios into target bounds.
            </p>
          </div>

          <div className="relative pl-6 border-l-2 border-slate-800 space-y-2">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-orange-400"></div>
            <h4 className="font-semibold text-slate-100 font-mono">Phase 4: GRC Ecosystem & SLA Alignment (Months 7 - 8)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Cross-map telemetry straight into dynamic GRC platforms, eliminating duplicate compliance tests. Set up automated alerting into ITSM ticketing systems, assigning findings directly to asset owners with enforceable SLA resolving timers.
            </p>
          </div>

          <div className="relative pl-6 space-y-2">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-emerald-400"></div>
            <h4 className="font-semibold text-slate-100 font-mono">Phase 5: Self-Healing & Program Expansion (Months 9+)</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Scale continuous checks over financial transaction tables and legacy ERP environments. Deploy SOAR scripting to automatically roll back unauthorized mutations (such as public objects) without staff intervention. Regularly evaluate rule criteria.
            </p>
          </div>
        </div>
      </div>
    </PlaybookTemplate>
  );
}
