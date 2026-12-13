import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Workflow,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Database,
  Code,
  UserX,
  Clock,
  Users,
  GitBranch,
  Cloud,
  Bug,
  MonitorSmartphone,
  Fingerprint,
  HardDrive,
  AlertTriangle,
  Layers,
  ExternalLink
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

type AuditDomain =
  | 'All'
  | 'Identity & Access'
  | 'Cloud & Infrastructure'
  | 'Change & DevSecOps'
  | 'Endpoints & Data';

interface AuditAutomationArea {
  id: string;
  number: string;
  title: string;
  domain: Exclude<AuditDomain, 'All'>;
  priority: 'Critical' | 'High' | 'Medium';
  effort: 'Quick Win' | 'Moderate' | 'Complex';
  frameworks: string;
  cadence: string;
  icon: LucideIcon;
  objective: string;
  manualPainPoint: string;
  dataSources: string[];
  joinKey: string;
  implementationSteps: string[];
  auditRigorControls: string;
  codeLanguage: string;
  codeTitle: string;
  codeSnippet: string;
  relatedPlaybookPath?: string;
  relatedPlaybookLabel?: string;
}

const AUDIT_AREAS: AuditAutomationArea[] = [
  {
    id: 'area-1',
    number: '01',
    title: 'Terminated Employee Access & Post-Termination Logins',
    domain: 'Identity & Access',
    priority: 'Critical',
    effort: 'Quick Win',
    frameworks: 'SOX ITGC · SOC 2 CC6.2 · ISO 27001 A.5.18 · CCPA',
    cadence: 'Hourly / Near Real-Time',
    icon: UserX,
    objective:
      'Prove 100% of separated employees and contractors have active sessions revoked and authentication disabled within SLA, and detect any post-termination sign-ins.',
    manualPainPoint:
      'Auditors manually sample 25 terminations per quarter, leaving 90%+ of separations untested and missing delayed HR-to-AD sync failures.',
    dataSources: [
      'Workday / HRIS Worker Feed (Active & Terminated)',
      'Entra ID / Okta Interactive & Non-Interactive Sign-In Logs',
      'Active Directory / IdP Account Status'
    ],
    joinKey: 'Canonical UPN / Work Email + Employee ID fallback',
    implementationSteps: [
      'Ingest the full HR roster (not only recent terminations) into a staging table using idempotent MERGE logic so rehires and ghost accounts are also tracked.',
      'Stream IdP sign-in events via Diagnostic Settings or Event Hub and watermark LastLogin timestamps so late-arriving logs never overwrite newer timestamps.',
      'Apply a timezone-aware termination cutoff (e.g., end-of-day local time + 24h grace window) to flag active accounts or logins occurring post-termination.',
      'Exclude documented service/shared accounts via an approved allowlist table and route exceptions to SecOps and IAM within 24 hours.'
    ],
    auditRigorControls:
      'Validate HR extract row counts against Workday totals daily (IPE completeness) and retain immutable query snapshots for external auditors.',
    codeLanguage: 'sql',
    codeTitle: 'SQL Reconciliation: Post-Termination Logins & Ghost Accounts',
    codeSnippet: `-- Reconcile canonical HR roster against Entra ID sign-in warehouse
WITH latest_logins AS (
  SELECT
    LOWER(TRIM(user_principal_name)) AS canonical_upn,
    MAX(signin_timestamp_utc) AS last_successful_login
  FROM iam_telemetry.entra_signin_logs
  WHERE status_error_code = 0
  GROUP BY 1
)
SELECT
  COALESCE(hr.employee_id, 'MISSING_HR') AS employee_id,
  COALESCE(hr.canonical_upn, l.canonical_upn) AS upn,
  hr.worker_status,
  hr.termination_utc,
  l.last_successful_login,
  CASE
    WHEN hr.canonical_upn IS NULL THEN 'GHOST_ACCOUNT_NOT_IN_HR'
    WHEN hr.worker_status = 'Terminated'
     AND l.last_successful_login > hr.termination_utc + INTERVAL '24 hours'
      THEN 'POST_TERMINATION_LOGIN'
    WHEN hr.worker_status = 'Terminated' AND idp.account_enabled = TRUE
      THEN 'ACTIVE_ACCOUNT_POST_TERM'
    ELSE 'COMPLIANT'
  END AS audit_finding
FROM hr_master.workday_workers hr
FULL OUTER JOIN iam_telemetry.idp_users idp
  ON hr.canonical_upn = LOWER(TRIM(idp.user_principal_name))
LEFT JOIN latest_logins l
  ON COALESCE(hr.canonical_upn, LOWER(TRIM(idp.user_principal_name))) = l.canonical_upn
WHERE hr.canonical_upn IS NULL
   OR (hr.worker_status = 'Terminated' AND (
        idp.account_enabled = TRUE
        OR l.last_successful_login > hr.termination_utc + INTERVAL '24 hours'
      ));`,
    relatedPlaybookPath: '/automation/identity-termination',
    relatedPlaybookLabel: 'Identity Termination Playbook'
  },
  {
    id: 'area-2',
    number: '02',
    title: 'Privileged Access (PAM) & Break-Glass Ticket Correlation',
    domain: 'Identity & Access',
    priority: 'Critical',
    effort: 'Moderate',
    frameworks: 'SOX ITGC · SOC 2 CC6.3 · PCI-DSS 7.2 · NIST AC-2',
    cadence: 'Daily / Event-Driven',
    icon: Clock,
    objective:
      'Verify every privileged elevation, vault credential checkout, and emergency break-glass login correlates to an approved change or incident ticket.',
    manualPainPoint:
      'Reviewing hundreds of admin sessions by hand against ServiceNow tickets is error-prone and misses off-hours emergency account abuse.',
    dataSources: [
      'CyberArk / Delinea / AWS IAM Identity Center Session Logs',
      'ServiceNow / Jira Change & Incident Management APIs',
      'CloudTrail / Entra PIM Role Activation Events'
    ],
    joinKey: 'Ticket ID extracted from checkout reason + Actor UPN + Timestamp Window',
    implementationSteps: [
      'Require a structured ticket reference (e.g., CHG0012345 or INC0098765) in the PAM / PIM elevation justification prompt.',
      'Extract all privileged sessions over the last 24 hours via the PAM/SIEM API.',
      'Query the ITSM API to confirm the referenced ticket exists, is in an Approved/In-Progress state, and matches the actor and scheduled maintenance window.',
      'Trigger an immediate high-severity alert for any unlinked elevation, standing admin role, or break-glass login.'
    ],
    auditRigorControls:
      'Verify that the PAM session log cannot be modified by the privileged user executing the session (log write-once shipping to SIEM).',
    codeLanguage: 'python',
    codeTitle: 'Python: Correlate Privileged Elevations Against ITSM Change Windows',
    codeSnippet: `import re
import requests
from datetime import datetime

TICKET_PATTERN = re.compile(r"(CHG|INC)\\d{7}")

def audit_pam_sessions(pam_sessions, snow_headers, snow_base_url):
    exceptions = []
    for session in pam_sessions:
        match = TICKET_PATTERN.search(session.get("justification", ""))
        if not match:
            exceptions.append({**session, "reason": "MISSING_TICKET_ID"})
            continue

        ticket_num = match.group(0)
        resp = requests.get(
            f"{snow_base_url}/api/now/table/task",
            params={"sysparm_query": f"number={ticket_num}", "sysparm_limit": 1},
            headers=snow_headers,
            timeout=10,
        )
        records = resp.json().get("result", [])
        if not records:
            exceptions.append({**session, "reason": "INVALID_TICKET"})
            continue

        ticket = records[0]
        if ticket.get("approval") != "approved":
            exceptions.append({**session, "reason": f"TICKET_NOT_APPROVED ({ticket.get('approval')})"})
    return exceptions`,
    relatedPlaybookPath: '/automation/pam-jit',
    relatedPlaybookLabel: 'PAM JIT Auditing Playbook'
  },
  {
    id: 'area-3',
    number: '03',
    title: 'Continuous User Access Reviews (UAR) & Mover Drift',
    domain: 'Identity & Access',
    priority: 'High',
    effort: 'Moderate',
    frameworks: 'SOX ITGC · SOC 2 CC6.1 · ISO 27001 A.5.18',
    cadence: 'Weekly / Event-Driven on Department Transfer',
    icon: Users,
    objective:
      'Detect role accumulation ("privilege creep") when employees transfer departments and automate completeness checks on quarterly access certifications.',
    manualPainPoint:
      'Managers rubber-stamp 500-row Excel access spreadsheets once a quarter without noticing toxic combinations or department-transfer leftovers.',
    dataSources: [
      'SailPoint / Saviynt IGA Entitlement Snapshot',
      'HRIS Job History & Department Transfer Events',
      'In-Scope ERP / Financial Application Role Definitions'
    ],
    joinKey: 'Employee ID + Entitlement ID + HR Effective Transfer Date',
    implementationSteps: [
      'Snapshot user entitlements and HR department/title mappings daily in an analytical store.',
      'Detect "Mover" events where an employee changes cost center or manager, then trigger an automatic micro-certification within 7 days.',
      'Verify that certification reviewers are active managers and never self-approving their own elevated access.',
      'Track revoked-decision SLA completion by confirming the target application actually removed the entitlement after the reviewer clicked Revoke.'
    ],
    auditRigorControls:
      'Include self-certification checks (approver_id == target_user_id) and orphaned-reviewer checks (approver status != Active) in every UAR run.',
    codeLanguage: 'sql',
    codeTitle: 'SQL: Identify Mover Access Drift & Self-Approval Violations',
    codeSnippet: `-- Flag users holding legacy-department entitlements > 14 days after HR transfer
SELECT
  u.employee_id,
  u.email,
  u.previous_department,
  u.current_department,
  u.transfer_date,
  e.application_name,
  e.entitlement_name,
  e.granted_date
FROM hr_master.employee_transfers u
JOIN iga_warehouse.current_entitlements e
  ON u.employee_id = e.employee_id
WHERE u.transfer_date >= CURRENT_DATE - INTERVAL '90 days'
  AND e.granted_date < u.transfer_date
  AND e.owning_department = u.previous_department
  AND CURRENT_DATE > u.transfer_date + INTERVAL '14 days'
ORDER BY u.transfer_date ASC;`,
    relatedPlaybookPath: '/automation/uar',
    relatedPlaybookLabel: 'Automated UAR Playbook'
  },
  {
    id: 'area-4',
    number: '04',
    title: 'CI/CD Change Management & Peer Review Enforcement',
    domain: 'Change & DevSecOps',
    priority: 'Critical',
    effort: 'Quick Win',
    frameworks: 'SOX Change Management · SOC 2 CC8.1 · NIST CM-3',
    cadence: 'Continuous / Per Production Deployment',
    icon: GitBranch,
    objective:
      'Guarantee 100% of production code deployments pass peer review (developer != approver), branch protection rules, and change ticket linkage.',
    manualPainPoint:
      'Auditors manually trace 25 release tickets back to GitHub pull requests and screenshots, easily missing force-pushes or temporary branch-rule bypasses.',
    dataSources: [
      'GitHub / GitLab GraphQL & Audit Log APIs',
      'CI/CD Deployment Pipelines (GitHub Actions / Jenkins / ArgoCD)',
      'ServiceNow Normal & Emergency Change Logs'
    ],
    joinKey: 'Commit SHA + Pull Request ID + Pipeline Run ID',
    implementationSteps: [
      'Poll repository branch protection settings daily across all in-scope production repositories to confirm required reviews >= 1 and admin bypass is disabled.',
      'For every production deployment event, query the VCS API for the deployed commit SHA and trace it to its merged Pull Request.',
      'Programmatically assert that the PR author is distinct from every approving reviewer and that CI status checks passed before merge.',
      'Flag direct commits to main, self-merged PRs, or deployments lacking a valid change reference.'
    ],
    auditRigorControls:
      'Monitor VCS organization audit logs for temporary branch protection rule toggling (disable -> merge -> re-enable within minutes).',
    codeLanguage: 'python',
    codeTitle: 'Python: Verify PR Segregation of Duties & Branch Protection',
    codeSnippet: `import requests

def verify_production_pr(owner, repo, pr_number, github_token):
    headers = {
        "Authorization": f"Bearer {github_token}",
        "Accept": "application/vnd.github+json",
    }
    base = f"https://api.github.com/repos/{owner}/{repo}"

    pr = requests.get(f"{base}/pulls/{pr_number}", headers=headers, timeout=10).json()
    reviews = requests.get(f"{base}/pulls/{pr_number}/reviews", headers=headers, timeout=10).json()
    protection = requests.get(f"{base}/branches/{pr['base']['ref']}/protection", headers=headers, timeout=10)

    author = pr["user"]["login"]
    independent_approvers = {
        r["user"]["login"]
        for r in reviews
        if r.get("state") == "APPROVED" and r["user"]["login"] != author
    }

    return {
        "pr_number": pr_number,
        "merged_by": pr.get("merged_by", {}).get("login"),
        "author": author,
        "independent_approvers": sorted(independent_approvers),
        "branch_protected": protection.status_code == 200,
        "sod_compliant": len(independent_approvers) >= 1 and protection.status_code == 200,
    }`,
    relatedPlaybookPath: '/automation/cicd-pipeline',
    relatedPlaybookLabel: 'CI/CD & DevSecOps Playbook'
  },
  {
    id: 'area-5',
    number: '05',
    title: 'Cloud Infrastructure Baseline & IaC Drift Detection',
    domain: 'Cloud & Infrastructure',
    priority: 'High',
    effort: 'Moderate',
    frameworks: 'SOC 2 CC6.6 · CIS Cloud Benchmarks · ISO 27001 A.8.9',
    cadence: 'Daily / Change-Triggered',
    icon: Cloud,
    objective:
      'Continuously verify cloud storage encryption, network ingress restrictions, and detect out-of-band console modifications ("ClickOps") against Terraform state.',
    manualPainPoint:
      'Point-in-time console screenshots only prove configuration at 2:00 PM on audit day and fail to detect temporary security group openings.',
    dataSources: [
      'AWS Config / Azure Resource Graph / GCP Asset Inventory',
      'Terraform / OpenTofu State & CI Plan Outputs',
      'CloudTrail / Azure Activity Logs'
    ],
    joinKey: 'Cloud Resource ARN / Resource ID + Terraform Resource Address',
    implementationSteps: [
      'Run scheduled read-only `terraform plan -detailed-exitcode` jobs across production workspaces; exit code 2 immediately signals live drift from approved code.',
      'Query cloud inventory APIs (e.g., Azure Resource Graph or AWS Config) across all accounts/subscriptions for critical misconfigurations (0.0.0.0/0 SSH/RDP, public buckets, unencrypted RDS).',
      'Correlate drift events with CloudTrail/Activity Log actor identities to distinguish automated pipelines from manual human console edits.',
      'Route findings to platform owners with automated Jira creation and optional auto-remediation for low-ambiguity controls.'
    ],
    auditRigorControls:
      'Ensure scanner service principals have organization-wide read access across newly provisioned cloud accounts so new accounts cannot hide outside audit scope.',
    codeLanguage: 'kql',
    codeTitle: 'Azure Resource Graph (KQL): Detect Unencrypted Storage & Public Blob Access',
    codeSnippet: `// Cross-subscription audit for public blob exposure and insecure transport
resources
| where type =~ "microsoft.storage/storageaccounts"
| extend allowBlobPublic = tostring(properties.allowBlobPublicAccess),
         httpsOnly = tobool(properties.supportsHttpsTrafficOnly),
         minTls = tostring(properties.minimumTlsVersion)
| where allowBlobPublic == "true" or httpsOnly == false or minTls != "TLS1_2"
| project
    subscriptionId,
    resourceGroup,
    storageAccount = name,
    location,
    allowBlobPublic,
    httpsOnly,
    minTls`,
    relatedPlaybookPath: '/automation/iac-drift',
    relatedPlaybookLabel: 'IaC Drift Detection Playbook'
  },
  {
    id: 'area-6',
    number: '06',
    title: 'Vulnerability Management SLA & Exception Validation',
    domain: 'Endpoints & Data',
    priority: 'Critical',
    effort: 'Moderate',
    frameworks: 'SOC 2 CC7.1 · PCI-DSS 11.3 · CCPA 7123 · NIST RA-5',
    cadence: 'Daily',
    icon: Bug,
    objective:
      'Track 100% of Critical and High CVEs against policy remediation SLAs (e.g., 15/30 days) and verify every overdue finding has an unexpired, CISO-approved exception.',
    manualPainPoint:
      'Vuln teams send summary PDF charts showing average remediation time while silently hiding hundreds of aging exceptions or unscanned subnets.',
    dataSources: [
      'Tenable / Qualys / Wiz Vulnerability Findings API',
      'Asset CMDB (Exposure Tier: Internet-Facing vs. Internal)',
      'Jira / GRC Risk Exception Registry'
    ],
    joinKey: 'Asset Hostname / Instance ID + CVE ID',
    implementationSteps: [
      'Export active vulnerability findings with `first_found` timestamps and asset criticality tags.',
      'Calculate exact finding age in days and compare against SLA thresholds by severity and internet exposure.',
      'Join overdue CVEs against the GRC/Jira exception registry, verifying status == Approved and expiration_date > TODAY.',
      'Cross-check scan agent check-in dates separately to catch assets that stopped scanning rather than actually being patched.'
    ],
    auditRigorControls:
      'Verify scanner completeness by reconciling scanned asset counts against cloud/CMDB active inventory counts so unscanned hosts are flagged as SLA failures.',
    codeLanguage: 'python',
    codeTitle: 'Python: Evaluate Vulnerability SLA Compliance & Unexpired Exceptions',
    codeSnippet: `from datetime import datetime, timezone

SLA_DAYS = {"CRITICAL": 15, "HIGH": 30}

def evaluate_vuln_slas(findings, approved_exceptions):
    now = datetime.now(timezone.utc)
    sla_breaches = []

    for f in findings:
        sev = f["severity"].upper()
        if sev not in SLA_DAYS:
            continue

        first_found = datetime.fromisoformat(f["first_found"].replace("Z", "+00:00"))
        age_days = (now - first_found).days
        if age_days <= SLA_DAYS[sev]:
            continue

        key = (f["asset_id"], f["cve_id"])
        exc = approved_exceptions.get(key)
        has_valid_exception = bool(exc and exc["expires_at"] > now and exc["status"] == "Approved")

        if not has_valid_exception:
            sla_breaches.append({
                "asset_id": f["asset_id"],
                "cve_id": f["cve_id"],
                "severity": sev,
                "age_days": age_days,
                "sla_limit": SLA_DAYS[sev],
            })
    return sla_breaches`,
    relatedPlaybookPath: '/automation/vuln-management',
    relatedPlaybookLabel: 'Vuln Management SLA Playbook'
  },
  {
    id: 'area-7',
    number: '07',
    title: 'Endpoint Inventory & EDR Agent Health (3-Way Reconciliation)',
    domain: 'Endpoints & Data',
    priority: 'Critical',
    effort: 'Moderate',
    frameworks: 'SOC 2 CC6.8 · CIS Controls 1 & 10 · CCPA · NIST SI-3',
    cadence: 'Daily',
    icon: MonitorSmartphone,
    objective:
      'Eliminate blind spots by reconciling Active Directory/MDM, CMDB, and EDR (CrowdStrike/Defender) to prove every active workstation and server has a healthy sensor.',
    manualPainPoint:
      'Relying on the EDR console alone only proves coverage on machines that already have the agent installed—never the ones missing it.',
    dataSources: [
      'Active Directory / Intune / Jamf Device Directory',
      'ServiceNow CMDB Server & Workstation CIs',
      'CrowdStrike Falcon / Microsoft Defender for Endpoint API'
    ],
    joinKey: 'Normalized Short Hostname + Serial Number / Hardware UUID',
    implementationSteps: [
      'Pull active corporate machines (filtering out stale devices whose AD `lastLogonTimestamp` > 60 days) as the denominator of truth.',
      'Pull all registered EDR sensors along with their `last_seen` heartbeat and prevention policy status.',
      'Normalize hostnames (lowercase, strip FQDN domain suffixes) and perform a 3-way set difference.',
      'Flag devices active on the network/directory within 14 days that are missing from EDR or have a stale EDR heartbeat (> 7 days).'
    ],
    auditRigorControls:
      'Normalize casing and FQDN suffixes before joining; verify the EDR sensor is in Prevention/Blocking mode rather than Audit-only mode.',
    codeLanguage: 'python',
    codeTitle: 'Python: 3-Way Hostname Normalization & EDR Coverage Gap Check',
    codeSnippet: `def normalize_host(hostname: str) -> str:
    return hostname.strip().lower().split(".")[0]

def find_edr_coverage_gaps(ad_devices, edr_sensors, max_stale_days=7):
    edr_map = {normalize_host(s["hostname"]): s for s in edr_sensors}
    gaps = []

    for dev in ad_devices:
        if dev["days_since_ad_logon"] > 30:
            continue  # Exclude retired/offline AD records
        host = normalize_host(dev["hostname"])
        sensor = edr_map.get(host)

        if not sensor:
            gaps.append({"hostname": host, "issue": "MISSING_EDR_SENSOR"})
        elif sensor["days_since_seen"] > max_stale_days:
            gaps.append({"hostname": host, "issue": "STALE_EDR_HEARTBEAT"})
        elif sensor["policy_mode"] != "prevention":
            gaps.append({"hostname": host, "issue": "NON_BLOCKING_POLICY"})
    return gaps`,
    relatedPlaybookPath: '/automation/endpoint-health',
    relatedPlaybookLabel: 'Endpoint Health Playbook'
  },
  {
    id: 'area-8',
    number: '08',
    title: 'SSO Coverage, MFA Enforcement & Shadow SaaS Reconciliation',
    domain: 'Identity & Access',
    priority: 'High',
    effort: 'Complex',
    frameworks: 'SOC 2 CC6.1 · NIST IA-2 · CCPA 7123 · Zero Trust',
    cadence: 'Weekly / Continuous Proxy Streaming',
    icon: Fingerprint,
    objective:
      'Cross-reference CMDB business applications, Zscaler/SWG proxy usage, and IdP/Git SSO configurations to uncover Shadow IT and non-SSO local logins.',
    manualPainPoint:
      'Auditing only the Okta/Entra app catalog misses high-traffic SaaS tools bought on corporate credit cards that bypass SSO completely.',
    dataSources: [
      'ServiceNow Application CMDB',
      'Zscaler ZIA / SWG Egress URL & App Telemetry',
      'Okta / Entra ID Enterprise Apps + Git IaC Configs'
    ],
    joinKey: 'Canonical App Domain + Fuzzy Token-Set Name Similarity',
    implementationSteps: [
      'Extract active outbound SaaS domains and session counts from Zscaler / SWG logs.',
      'Use deterministic domain matching followed by fuzzy string matching (e.g., RapidFuzz Token-Set Ratio) to link proxy apps against CMDB records and IdP SSO apps.',
      'Flag high-usage apps absent from CMDB as Shadow IT, and flag CMDB-sanctioned apps lacking active SAML/OIDC enforcement or phishing-resistant MFA.',
      'Review Git/Terraform IdP configs to verify `local_auth_enabled = false` except for approved break-glass accounts.'
    ],
    auditRigorControls:
      'Isolate multi-tenant URLs (e.g., corporate tenant subdomain vs. personal free tier) so traffic is accurately attributed.',
    codeLanguage: 'spl',
    codeTitle: 'Splunk SPL: Detect High-Volume SaaS Apps Missing Corporate IdP SSO',
    codeSnippet: `index=zscaler_web appcat IN ("Collaboration", "File Sharing", "Generative AI", "CRM")
| stats dc(user) as unique_users, sum(reqsize) as bytes_uploaded, count as sessions by appname, ehost
| where unique_users >= 10
| lookup okta_sanctioned_apps.csv domain AS ehost OUTPUT sso_enforced, app_owner
| where isnull(sso_enforced) OR sso_enforced!="true"
| eval gb_uploaded = round(bytes_uploaded / 1073741824, 2)
| sort - unique_users
| table appname, ehost, unique_users, sessions, gb_uploaded, sso_enforced, app_owner`,
    relatedPlaybookPath: '/automation/sso-reconciliation',
    relatedPlaybookLabel: 'SSO Multi-Store Reconciler'
  },
  {
    id: 'area-9',
    number: '09',
    title: 'Database Direct-Access, DDL Changes & ERP SoD Testing',
    domain: 'Endpoints & Data',
    priority: 'Critical',
    effort: 'Complex',
    frameworks: 'SOX ITGC · SOX Business Cycles · PCI-DSS 10.2',
    cadence: 'Daily',
    icon: Database,
    objective:
      'Monitor 100% of production database schema/data modifications (DDL/DML) outside approved CI migration roles and test full-population ERP Segregation of Duties.',
    manualPainPoint:
      'Testing 25 financial journal entries misses systemic toxic role conflicts and ad-hoc DBA updates made directly on production tables.',
    dataSources: [
      'Snowflake / PostgreSQL / Oracle Unified Audit Trail',
      'ERP User-Role & Transaction Tables (SAP / NetSuite / Oracle)',
      'Approved CI/CD Database Migration Service Accounts'
    ],
    joinKey: 'DB Actor Username -> Canonical Employee ID',
    implementationSteps: [
      'Stream database audit logs (`CREATE`, `ALTER`, `DROP`, `GRANT`, `UPDATE` on financial tables) into a centralized immutable log store.',
      'Filter out automated CI/CD migration service accounts (e.g., Flyway/Liquibase) to surface direct human interactive modifications.',
      'Join human changes against approved emergency change tickets.',
      'Run automated full-population SoD SQL queries checking whether the same canonical employee created a vendor/PO and approved payment within the period.'
    ],
    auditRigorControls:
      'Map disparate ERP usernames back to a single HR Employee ID before running SoD comparisons so dual-account conflicts cannot hide.',
    codeLanguage: 'sql',
    codeTitle: 'PostgreSQL / Warehouse: Detect Direct Production DDL & SoD Conflicts',
    codeSnippet: `-- 1. Flag human interactive DDL outside approved CI/CD migration roles
SELECT
  event_timestamp_utc,
  db_user,
  client_ip,
  command_tag,
  object_identity,
  query_text
FROM db_audit.pgaudit_logs
WHERE command_tag IN ('ALTER TABLE', 'DROP TABLE', 'CREATE ROLE', 'GRANT')
  AND db_user NOT IN ('svc_flyway_deploy', 'svc_terraform_db')
  AND event_timestamp_utc >= NOW() - INTERVAL '24 hours'
ORDER BY event_timestamp_utc DESC;`,
    relatedPlaybookPath: '/playbooks/databases',
    relatedPlaybookLabel: 'Database Systems Playbook'
  },
  {
    id: 'area-10',
    number: '10',
    title: 'Backup Immutability, Encryption & Restore Drill Verification',
    domain: 'Cloud & Infrastructure',
    priority: 'High',
    effort: 'Quick Win',
    frameworks: 'SOC 2 A1.2 · ISO 27001 A.8.13 · NIST CP-9 · DORA',
    cadence: 'Daily Job Check + Quarterly Restore Proof',
    icon: HardDrive,
    objective:
      'Verify daily backup completion across critical databases, confirm ransomware-resistant Vault Lock immutability, and validate periodic restore test evidence.',
    manualPainPoint:
      'Teams assume backups work because green checkmarks appear in console dashboards, only discovering during an outage that Vault Lock or restore tests failed.',
    dataSources: [
      'AWS Backup / Azure Recovery Services / Veeam API',
      'KMS Key Policies & Vault Lock Compliance Configuration',
      'ITSM Disaster Recovery / Restore Drill Tickets'
    ],
    joinKey: 'Production Database Resource ID + Backup Vault ARN',
    implementationSteps: [
      'List all production databases/volumes tagged `Tier=Critical` or `SOX=True` from cloud inventory.',
      'Query the backup service API for completed recovery points within the last 24 hours and check KMS encryption status.',
      'Verify Vault Lock / WORM immutability mode is `LOCKED` (not merely Governance/Unlocked) so even compromised root admins cannot delete backups.',
      'Verify automated or documented restore-test execution timestamps against the quarterly DR testing SLA.'
    ],
    auditRigorControls:
      'Confirm that failed backup notifications route to an actively monitored PagerDuty/Opsgenie queue rather than an unmonitored mailbox.',
    codeLanguage: 'python',
    codeTitle: 'Python (Boto3): Audit AWS Backup Immutability & 24h Recovery Points',
    codeSnippet: `import boto3
from datetime import datetime, timezone, timedelta

def audit_backup_vaults_and_jobs():
    backup = boto3.client("backup")
    cutoff = datetime.now(timezone.utc) - timedelta(hours=24)

    vaults = backup.list_backup_vaults()["BackupVaultList"]
    unlocked_vaults = [
        v["BackupVaultName"] for v in vaults if not v.get("Locked", False)
    ]

    failed_jobs = backup.list_backup_jobs(
        ByCreatedAfter=cutoff,
        ByState="FAILED",
    )["BackupJobs"]

    return {
        "unlocked_vaults": unlocked_vaults,
        "failed_jobs_last_24h": [
            {"job_id": j["BackupJobId"], "resource": j["ResourceArn"]}
            for j in failed_jobs
        ],
        "compliant": len(unlocked_vaults) == 0 and len(failed_jobs) == 0,
    }`,
    relatedPlaybookPath: '/playbooks/aws',
    relatedPlaybookLabel: 'AWS Security Playbook'
  }
];

const DOMAINS: AuditDomain[] = [
  'All',
  'Identity & Access',
  'Cloud & Infrastructure',
  'Change & DevSecOps',
  'Endpoints & Data'
];

export function AutomationGuidancePlaybook() {
  const [selectedDomain, setSelectedDomain] = useState<AuditDomain>('All');

  const filteredAreas =
    selectedDomain === 'All'
      ? AUDIT_AREAS
      : AUDIT_AREAS.filter((area) => area.domain === selectedDomain);

  const getPriorityStyle = (priority: AuditAutomationArea['priority']) => {
    switch (priority) {
      case 'Critical':
        return 'text-rose-400';
      case 'High':
        return 'text-amber-400';
      default:
        return 'text-cyan-400';
    }
  };

  const getEffortStyle = (effort: AuditAutomationArea['effort']) => {
    switch (effort) {
      case 'Quick Win':
        return 'text-emerald-400';
      case 'Moderate':
        return 'text-cyan-400';
      default:
        return 'text-indigo-400';
    }
  };

  const scrollToArea = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PlaybookTemplate
      title="IT Audit Automation Guidance"
      description="Practical engineering blueprint and 10 high-ROI audit areas for replacing manual sampling with 100% population continuous control testing."
      icon={Compass}
      complexity="Moderate"
      tools="Python, SQL, REST/GraphQL APIs, SIEM, GRC"
      focus="100% Population Coverage & IPE Rigor"
    >
      {/* Section 1: Reference Architecture */}
      <section className="bg-slate-900 border border-slate-800 rounded-sm p-6 space-y-6">
        <div className="flex items-start gap-3">
          <Workflow className="h-6 w-6 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold text-slate-100 font-mono">
              01. Standard Audit Automation Architecture
            </h2>
            <p className="text-sm text-slate-400 mt-1 leading-relaxed">
              Every reliable audit automation follows the same four-stage data pipeline. Separating extraction, normalization, rule evaluation, and exception routing prevents brittle scripts and satisfies external auditor IPE standards.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-cyan-400 font-semibold">Stage 1 · Extract</div>
            <h3 className="text-sm font-semibold text-slate-100">Read-Only API Ingestion</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pull full populations via scoped read-only service principals. Handle cursor pagination and log total record counts to prove IPE completeness.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-cyan-400 font-semibold">Stage 2 · Normalize</div>
            <h3 className="text-sm font-semibold text-slate-100">Canonical Keys & UTC</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Standardize timestamps to UTC, lowercase emails/hostnames, strip domain suffixes, and preserve alternate IDs (Employee ID, Serial) before joining.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-cyan-400 font-semibold">Stage 3 · Evaluate</div>
            <h3 className="text-sm font-semibold text-slate-100">Deterministic Rule Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Join authoritative sources (HR vs. IdP, CMDB vs. EDR, Code vs. Ticket) in SQL or Python. Apply grace windows and approved exception allowlists.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-cyan-400 font-semibold">Stage 4 · Act & Prove</div>
            <h3 className="text-sm font-semibold text-slate-100">Evidence & Alert Routing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Store immutable run logs (query hash, run time, row counts) for audit workpapers and route true exceptions to Jira, ServiceNow, or Slack.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-start gap-3 text-sm text-slate-400">
          <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-slate-200">Auditor IPE Rule of Thumb:</strong> Automated tests still produce Information Produced by Entity (IPE). Commit evaluation scripts to version-controlled Git, require peer review on query changes, and log source API row counts on every run so external auditors can rely on zero-sampling conclusions.
          </p>
        </div>
      </section>

      {/* Section 2: Prioritization Matrix */}
      <section className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-100 font-mono">
              02. Ten High-Impact Audit Areas to Automate
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Filter by domain or select any audit area to jump directly to its architecture and code implementation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-sm">
            {DOMAINS.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`px-3 py-1.5 text-xs font-mono rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  selectedDomain === domain
                    ? 'bg-slate-800 text-cyan-400 ring-1 ring-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-950 border-b border-slate-800 text-xs font-mono uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Audit Area</th>
                  <th className="px-4 py-3 font-semibold">Domain</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Effort</th>
                  <th className="px-4 py-3 font-semibold">Cadence</th>
                  <th className="px-4 py-3 font-semibold text-right">Blueprint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filteredAreas.map((area) => (
                  <tr key={area.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-4 py-3 font-mono tabular-nums text-slate-500">
                      {area.number}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-100">
                      {area.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">
                      {area.domain}
                    </td>
                    <td className={`px-4 py-3 text-xs font-mono font-semibold whitespace-nowrap ${getPriorityStyle(area.priority)}`}>
                      {area.priority}
                    </td>
                    <td className={`px-4 py-3 text-xs font-mono whitespace-nowrap ${getEffortStyle(area.effort)}`}>
                      {area.effort}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400 whitespace-nowrap">
                      {area.cadence}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => scrollToArea(area.id)}
                        className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
                      >
                        Jump <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Detailed Implementation Blueprints */}
      <section className="space-y-8">
        <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-100 font-mono">
              03. Detailed Implementation Blueprints & Code Examples
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Showing {filteredAreas.length} of {AUDIT_AREAS.length} audit automation blueprints.
            </p>
          </div>
          {selectedDomain !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedDomain('All')}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              Show all 10 areas
            </button>
          )}
        </div>

        <div className="space-y-8">
          {filteredAreas.map((area) => {
            const AreaIcon = area.icon;
            return (
              <article
                key={area.id}
                id={area.id}
                className="bg-slate-900 border border-slate-800 rounded-sm overflow-hidden scroll-mt-24"
              >
                {/* Header */}
                <div className="bg-slate-950 border-b border-slate-800 px-6 py-5 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <span className="text-cyan-400 font-semibold tabular-nums">Area {area.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{area.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className={getPriorityStyle(area.priority)}>Priority: {area.priority}</span>
                      <span aria-hidden="true">·</span>
                      <span className={getEffortStyle(area.effort)}>Effort: {area.effort}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-100 font-mono flex items-center gap-2.5">
                      <AreaIcon className="h-5 w-5 text-cyan-400 shrink-0" />
                      <span>{area.title}</span>
                    </h3>
                    <div className="text-xs text-slate-500 font-mono">
                      {area.frameworks} · Cadence: {area.cadence}
                    </div>
                  </div>

                  {area.relatedPlaybookPath && (
                    <Link
                      to={area.relatedPlaybookPath}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-xs font-mono text-cyan-400 hover:text-cyan-300 rounded-sm transition-colors whitespace-nowrap shrink-0 self-start"
                    >
                      <span>{area.relatedPlaybookLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">
                  {/* Objective vs Pain Point */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                        Control Objective
                      </h4>
                      <p className="text-slate-300 leading-relaxed">{area.objective}</p>
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                        Why Manual Auditing Fails
                      </h4>
                      <p className="text-slate-400 leading-relaxed">{area.manualPainPoint}</p>
                    </div>
                  </div>

                  {/* Data Sources & Steps */}
                  <div className="pt-5 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 space-y-4">
                      <div>
                        <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                          <Layers className="h-3.5 w-3.5 text-cyan-400" /> Authoritative Data Sources
                        </h4>
                        <ul className="space-y-1.5 text-sm text-slate-300 list-disc pl-5">
                          {area.dataSources.map((src, idx) => (
                            <li key={idx}>{src}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-800/80">
                        <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-1">
                          Primary Join Key
                        </h4>
                        <p className="text-xs font-mono text-emerald-300">{area.joinKey}</p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 space-y-2">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Implementation Pipeline
                      </h4>
                      <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5 leading-relaxed">
                        {area.implementationSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Audit Rigor / Edge Cases */}
                  <div className="pt-4 border-t border-slate-800 flex items-start gap-2.5 text-xs text-slate-400">
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong className="text-slate-200">Audit Rigor & Edge Cases:</strong> {area.auditRigorControls}
                    </p>
                  </div>

                  {/* Implementation Code Example */}
                  <div className="pt-2">
                    <h4 className="text-xs font-mono font-semibold text-slate-300 flex items-center gap-2">
                      <Code className="h-4 w-4 text-cyan-400" />
                      <span>{area.codeTitle}</span>
                    </h4>
                    <CodeBlock language={area.codeLanguage} code={area.codeSnippet} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 4: Rollout Sequence */}
      <section className="bg-slate-900 border border-slate-800 rounded-sm p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-100 font-mono">
          04. Recommended 90-Day Sequencing
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Do not automate all 10 domains simultaneously. Start with high-impact, deterministic joins where authoritative sources already have clean APIs, then expand to fuzzy multi-source reconciliations.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-emerald-400 font-semibold">Days 1–30 · Quick Wins</div>
            <p className="text-sm font-semibold text-slate-100">Areas 01, 04, and 10</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Terminated access vs. sign-ins, CI/CD PR peer-review validation, and cloud backup vault locks rely on single-vendor APIs and immediately retire high-risk SOX/SOC 2 sample testing.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-cyan-400 font-semibold">Days 31–60 · Core Reconciliation</div>
            <p className="text-sm font-semibold text-slate-100">Areas 02, 05, 06, and 07</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Connect ITSM ticketing and CMDB inventories to PAM elevations, IaC drift checks, vulnerability SLAs, and 3-way EDR endpoint health.
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 rounded-sm p-4 space-y-2">
            <div className="text-xs font-mono text-indigo-400 font-semibold">Days 61–90 · Enterprise Scale</div>
            <p className="text-sm font-semibold text-slate-100">Areas 03, 08, and 09</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Deploy UAR mover-drift workflows, fuzzy Zscaler-to-CMDB-to-IdP SSO reconciliation, and full-population database DDL and ERP SoD analytics.
            </p>
          </div>
        </div>
      </section>
    </PlaybookTemplate>
  );
}
