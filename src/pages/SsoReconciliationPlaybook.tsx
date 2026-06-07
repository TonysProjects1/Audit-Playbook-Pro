import { useState } from 'react';
import { 
  Fingerprint, 
  Database, 
  Network, 
  Code, 
  GitBranch, 
  ShieldAlert, 
  CheckCircle2, 
  Zap, 
  AlertCircle, 
  EyeOff, 
  RefreshCw, 
  Play, 
  ArrowRight, 
  FileCode, 
  Binary,
  HelpCircle,
  Activity,
  Layers,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

interface AppInventoryNode {
  id: string;
  displayName: string;
  cmdb: {
    name: string | null;
    owner: string | null;
    declaredSso: boolean;
    status: string;
  };
  zscaler: {
    domain: string | null;
    dailySessions: number;
    activityStatus: string;
  };
  git: {
    repo: string | null;
    configFile: string | null;
    samlEnabled: boolean | null;
    localAuthPermitted: boolean | null;
    method: string | null;
  };
  reconciliation: {
    aiMatchScore: number;
    matchMethod: string;
    resolvedName: string;
    status: 'Verified' | 'Defect' | 'ShadowIT' | 'Zombie';
    statusTitle: string;
    explanation: string;
    remediation: string;
  };
}

export function SsoReconciliationPlaybook() {
  const [selectedAppId, setSelectedAppId] = useState<string>('salesforce');
  const [isReconciling, setIsReconciling] = useState<boolean>(false);
  const [matchThreshold, setMatchThreshold] = useState<number>(75);
  const [reconciledState, setReconciledState] = useState<string>('idle'); // idle | running | done

  const appsDataset: Record<string, AppInventoryNode> = {
    salesforce: {
      id: 'salesforce',
      displayName: 'Salesforce CRM',
      cmdb: {
        name: 'Salesforce Production US',
        owner: 'sales-ops-lead@enterprise.com',
        declaredSso: true,
        status: 'Active',
      },
      zscaler: {
        domain: 'enterprise-sfdc.my.salesforce.com',
        dailySessions: 24510,
        activityStatus: 'High Traffic',
      },
      git: {
        repo: 'git@github.com:enterprise/okta-iac-deploy',
        configFile: 'terraform/okta/apps/salesforce_app.tf',
        samlEnabled: true,
        localAuthPermitted: false,
        method: 'SAML 2.0 / Okta Integration',
      },
      reconciliation: {
        aiMatchScore: 94,
        matchMethod: 'NLP Embedding & Abbreviation Acronym Resolution (SFDC -> Salesforce)',
        resolvedName: 'Salesforce Core Suite',
        status: 'Verified',
        statusTitle: 'Fully Verified & Compliant',
        explanation: 'App is mapped correctly in the CMDB, displays high network utilization in Zscaler proxy streams, and possess an authoritative Git IaC configuration enforcing SAML authentication via Okta.',
        remediation: 'No immediate action required. Maintain continuous polling on access configuration files to capture out-of-band drifts.',
      }
    },
    slack: {
      id: 'slack',
      displayName: 'Slack Grid',
      cmdb: {
        name: 'Slack Enterprise Grid',
        owner: 'collaboration-team@enterprise.com',
        declaredSso: true,
        status: 'Active',
      },
      zscaler: {
        domain: 'enterprise-workspace.slack.com',
        dailySessions: 185200,
        activityStatus: 'Critical Utilization',
      },
      git: {
        repo: 'git@github.com:enterprise/slack-provisioning',
        configFile: 'configs/sso/slack_org_policy.json',
        samlEnabled: false,
        localAuthPermitted: true,
        method: 'Form-based Auth (Local Passwords Permitted)',
      },
      reconciliation: {
        aiMatchScore: 89,
        matchMethod: 'Token-based String Overlap (Slack Enterprise vs slack.com)',
        resolvedName: 'Slack Enterprise Grid Workspace',
        status: 'Defect',
        statusTitle: 'Configuration Drifting Defect',
        explanation: 'The CMDB declares Slack as a regulated, SSO-enforced system. However, parsed Git configurations demonstrate that SAML enforcement is disabled and local passwords remain active in production, violating policy.',
        remediation: 'Initiate an automated Pull Request in the slack-provisioning repository to set sso_enforced = true, and alert the collaboration-team owner via Slack/Jira.',
      }
    },
    miro: {
      id: 'miro',
      displayName: 'Miro Workspace',
      cmdb: {
        name: null,
        owner: null,
        declaredSso: false,
        status: 'Unregistered',
      },
      zscaler: {
        domain: 'miro.com/teams/internal-designers',
        dailySessions: 3480,
        activityStatus: 'Moderate Traffic',
      },
      git: {
        repo: null,
        configFile: null,
        samlEnabled: null,
        localAuthPermitted: null,
        method: 'None Discovered',
      },
      reconciliation: {
        aiMatchScore: 12,
        matchMethod: 'No matching records in corporate repositories or metadata',
        resolvedName: 'Miro.com Target Subdomain',
        status: 'ShadowIT',
        statusTitle: 'Shadow IT Hazard Discovered',
        explanation: 'Active user activity is detected going to a team workspace on Miro, but the application is entirely silent in ServiceNow GRC and contains no corporate Single Sign-On provisioning code. High threat of corporate credential stuffing.',
        remediation: 'Route this application cluster to Zscaler CASB to block administrative access and display a customized splash screen requesting the users to submit a SaaS governance questionnaire.',
      }
    },
    mercury: {
      id: 'mercury',
      displayName: 'Mercury Financials',
      cmdb: {
        name: 'Mercury Financials Core',
        owner: 'erp-operations@enterprise.com',
        declaredSso: true,
        status: 'Active',
      },
      zscaler: {
        domain: null,
        dailySessions: 0,
        activityStatus: 'Zero Traffic',
      },
      git: {
        repo: 'git@gitlab.com:finance-engineering/mercury-sso-metadata',
        configFile: 'saml/shibboleth/mercury_metadata.xml',
        samlEnabled: true,
        localAuthPermitted: false,
        method: 'SAML / Shibboleth Federated Federated SAML IDP',
      },
      reconciliation: {
        aiMatchScore: 91,
        matchMethod: 'Exact token matching across financials metadata',
        resolvedName: 'Mercury ERP Financial Portal',
        status: 'Zombie',
        statusTitle: 'Zombie Integration / Orphaned App',
        explanation: 'Active Single Sign-On trust is configured in Shibboleth repos and active in the CMDB, but network logging shows exactly zero sessions over Zscaler for 30 consecutive days. This represents an inactive trust that should be pruned.',
        remediation: 'Open a ticket with GRC to confirm decommissioning. Disable active SAML signature certificate trust keys to prevent backdoor abuse of dormant authentication links.',
      }
    }
  };

  const handleRunReconciliation = () => {
    setIsReconciling(true);
    setReconciledState('running');
    setTimeout(() => {
      setIsReconciling(false);
      setReconciledState('done');
    }, 1200);
  };

  const activeApp = appsDataset[selectedAppId];

  // Code Generation for Levenshtein/Fuzzy Resolving
  const pythonFuzzyReconcilerScript = `import re
from rapidfuzz import fuzz, process
import pandas as pd

def clean_app_name(name):
    """Normalize system naming conventions to optimize matches."""
    if not name:
        return ""
    name = name.lower()
    # Strip common administrative terms
    name = re.sub(r'\\b(production|prod|saas|corp|us|eu|workspace|enterprise|suite|app|core)\\b', '', name)
    # Strip URLs and domains if they crept into names
    name = re.sub(r'(https?:\\/\\/)?(www\\.)?([a-zA-Z0-9-]+)\\.[a-z]+.*', r'\\3', name)
    return re.sub(r'[^a-zA-Z0-9 ]', '', name).strip()

def run_reconciliation(cmdb_df, zscaler_df, git_df, match_threshold=75):
    """
    Reconciles CMDB assets, Zscaler flow telemetry, and Git SSO configuration metadata.
    Uses Token-Set-Ratio fuzzy matching to bypass acronyms and inconsistent naming.
    """
    reconciliation_results = []
    
    # Pre-clean dictionaries
    git_apps = []
    for _, row in git_df.iterrows():
        git_apps.append({
            "original_name": row["git_app_id"],
            "cleaned": clean_app_name(row["git_app_id"]),
            "saml_enabled": row["saml_enabled"],
            "config_file": row["config_file_path"]
        })
        
    for _, z_row in zscaler_df.iterrows():
        z_raw = z_row["target_domain"]
        z_clean = clean_app_name(z_row["target_domain"])
        
        # 1. Cross-reference to CMDB
        cmdb_matches = process.extract(
            z_clean, 
            cmdb_df["cmdb_name"].apply(clean_app_name), 
            scorer=fuzz.token_set_ratio, 
            limit=1
        )
        
        cmdb_match = None
        cmdb_score = 0
        if cmdb_matches:
            best_idx = cmdb_matches[0][2]
            cmdb_score = cmdb_matches[0][1]
            if cmdb_score >= match_threshold:
                cmdb_match = cmdb_df.iloc[best_idx]
                
        # 2. Cross-reference to Git Repository Config
        git_best_match = None
        git_best_score = 0
        for g_app in git_apps:
            score = fuzz.token_set_ratio(z_clean, g_app["cleaned"])
            if score > git_best_score:
                git_best_score = score
                git_best_match = g_app
                
        # 3. Determine Reconciled Security State
        cmdb_declared = cmdb_match["sso_mandated"] if cmdb_match is not None else False
        git_active = git_best_match["saml_enabled"] if (git_best_match and git_best_score >= match_threshold) else False
        
        status = "VERIFIED"
        if cmdb_match is None:
            status = "SHADOW_IT" # In network telemetry, but missing from GRC CMDB
        elif cmdb_declared and not git_active:
            status = "CONFIG_DEFECT" # Documented as SSO, but code files are bypassed
        elif z_row["monthly_hits"] == 0 and git_active:
            status = "ZOMBIE" # Integrated trust, but dormant
            
        reconciliation_results.append({
            "target_domain": z_raw,
            "resolved_cmdb": cmdb_match["cmdb_name"] if cmdb_match is not None else "UNREGISTERED",
            "cmdb_score": cmdb_score,
            "git_config_file": git_best_match["config_file"] if git_best_match and git_best_score >= match_threshold else "NOT FOUND",
            "git_score": git_best_score,
            "audit_state": status,
            "monthly_sessions": z_row["monthly_hits"]
        })
        
    return pd.DataFrame(reconciliation_results)`;

  const gitAstScannerScript = `# Python script to parse structural configuration syntax in Git repos
import yaml
import json
import os
import re

def parse_sso_config(file_path):
    """Parses individual YAML/JSON config files looking for SSO parameters."""
    _, ext = os.path.splitext(file_path.lower())
    
    # Pattern to search for common IAM and SSO declarations
    sso_indicators = {
        "saml_enabled": False,
        "sso_enforced": False,
        "allow_local_login": True,
        "identity_provider": None
    }
    
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            
            if ext in ['.yaml', '.yml']:
                data = yaml.safe_load(content)
                if isinstance(data, dict):
                    # Flat search in dictionaries
                    sso_indicators["saml_enabled"] = data.get("saml_enabled", data.get("sso", {}).get("enabled", False))
                    sso_indicators["sso_enforced"] = data.get("sso_enforced", False)
                    sso_indicators["allow_local_login"] = data.get("allow_local_login", True)
            elif ext == '.json':
                data = json.loads(content)
                if isinstance(data, dict):
                    sso_indicators["saml_enabled"] = data.get("saml_enabled", False)
                    sso_indicators["sso_enforced"] = data.get("sso_enforced", False)
                    
            # Fallback regex scanning for custom Config formats (e.g. Terraform configs)
            if not sso_indicators["saml_enabled"]:
                if re.search(r'saml_enabled\\s*=\\s*true', content, re.IGNORECASE):
                    sso_indicators["saml_enabled"] = True
                if re.search(r'sso_enforced\\s*=\\s*true', content, re.IGNORECASE):
                    sso_indicators["sso_enforced"] = True
                if re.search(r'allow_local_login\\s*=\\s*false', content, re.IGNORECASE):
                    sso_indicators["allow_local_login"] = False
                    
    except Exception as e:
        print(f"Error reading {file_path}: {e}")
        
    return sso_indicators`;

  const sqlFuzzySimilarityQuery = `-- SQL Query implementing custom Jaro-Winkler string similarity
-- Runs in modernized Analytical warehouses like Snowflake or BigQuery
WITH RawReconciliation AS (
  SELECT 
    cmdb.app_id AS cmdb_app_id,
    cmdb.app_name AS cmdb_name,
    telemetry.destination_domain AS zscaler_domain,
    telemetry.total_requests,
    git.repo_path AS repo_source,
    git.sso_method,
    -- Compute Levenshtein distance on cleaned names
    JAROWINKLER_SIMILARITY(
      LOWER(REGEXP_REPLACE(cmdb.app_name, '[^a-zA-Z0-9]', '')),
      LOWER(REGEXP_REPLACE(telemetry.destination_domain, '\\\\.[a-z]+$', ''))
    ) AS name_similarity_score
  FROM prod_grc_audit.cmdb_inventory cmdb
  FULL OUTER JOIN telemetry_dw.zscaler_active_traffic telemetry
    ON telemetry.destination_domain LIKE '%' || LOWER(cmdb.app_name) || '%'
  LEFT JOIN repository_ast.iam_git_configs git
    ON LOWER(git.application_identity_key) = LOWER(cmdb.app_id)
)
SELECT 
  cmdb_name,
  zscaler_domain,
  total_requests,
  repo_source,
  name_similarity_score,
  CASE 
    WHEN cmdb_name IS NULL THEN 'SHADOW_IT_CRITICAL'
    WHEN name_similarity_score < 75 THEN 'NAME_MISMATCH_SUSPECT'
    WHEN sso_method = 'local_auth' AND total_requests > 10000 THEN 'MFA_BYPASS_DEFECT'
    WHEN total_requests = 0 THEN 'ZOMBIE_ORPHAN_SAML'
    ELSE 'FULLY_ALIGNED'
  END AS reconciliation_status
FROM RawReconciliation
ORDER BY total_requests DESC;`;

  return (
    <PlaybookTemplate
      title="Multi-Source SSO Coverage Audit Reconciler"
      description="The programmatic orchestration to cross-analyze CMDB assets, active Zscaler secure channel traffic, and Git repositories (GitHub/GitLab) configuration code to prove real-world SSO deployment."
      icon={Fingerprint}
      complexity="High"
      tools="ServiceNow CMDB API, Zscaler NSS, GitHub GraphQL APIs, RapidFuzz"
      focus="SaaS Governance & SSO Enforcement Assurance"
    >
      
      {/* Introduction */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Layers className="h-6 w-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">1. The Multi-Store Governance Challenge</h2>
        </div>
        <div className="text-sm text-slate-400 leading-relaxed space-y-3">
          <p>
            Large organizations typically contain severe discrepancies when auditing identity governance. The <strong>CMDB application inventory</strong> represents GRC intentions; the <strong>Zscaler and proxy telemetry</strong> shows real-world behavior; and the <strong>GitHub or GitLab technical codebase configuration repositories</strong> declare the concrete implementation parameters.
          </p>
          <p>
            Crucially, these logs are characterized by <strong>highly inconsistent naming schemas</strong>. An organizational application might be documented as <em>"Salesforce Corporate Portal"</em> in GRC sheets, log requests to <em>"enterprise-sfdc.my.salesforce.com"</em> on endpoints, and configure authentication using the identifier <em>"sfdc_saml_auth"</em> inside Terraform scripts. Traditional exact-match Lookups fail to bridge these gaps, rendering manual audits slow and inaccurate.
          </p>
        </div>
      </div>

      {/* Strategic Prioritization Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-sm">
          <span className="text-xs font-mono text-emerald-400 uppercase font-semibold">Verification Node 1</span>
          <h4 className="text-sm font-bold text-slate-100 mt-1 font-mono">CMDB Registry</h4>
          <p className="text-xs text-slate-400 mt-1">Contains regulatory definitions, assigned business owners, and mandated authentication policies.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-sm">
          <span className="text-xs font-mono text-cyan-400 uppercase font-semibold">Verification Node 2</span>
          <h4 className="text-sm font-bold text-slate-100 mt-1 font-mono">Zscaler Proxy Telemetry</h4>
          <p className="text-xs text-slate-400 mt-1">Identifies active transaction volumes, daily sessions, and endpoints routing to target addresses.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-sm">
          <span className="text-xs font-mono text-indigo-400 uppercase font-semibold">Verification Node 3</span>
          <h4 className="text-sm font-bold text-slate-100 mt-1 font-mono">Git Infrastructure Code</h4>
          <p className="text-xs text-slate-400 mt-1">Parses underlying SAML/OIDC properties, certificate trusts, and active endpoint enforcement vectors.</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-sm">
          <span className="text-xs font-mono text-purple-400 uppercase font-semibold">Verification Node 4</span>
          <h4 className="text-sm font-bold text-slate-100 mt-1 font-mono">AI Fuzzy Similarity Engine</h4>
          <p className="text-xs text-slate-400 mt-1">Resolves disjoint strings and acronyms using token metric ratios and Levenshtein scoring layers.</p>
        </div>
      </div>

      {/* 2. Interactive App Reconciliation Sandbox */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 font-mono flex items-center gap-2">
            <Activity className="h-5 w-5 text-cyan-400 animate-pulse" /> 2. Interactive Multi-Inventory Reconciliation Sandbox
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Toggle through live cross-mapped enterprise entities. Click <strong>"Execute AI Fuzzy Reconciliation Run"</strong> to simulate how NLP token mapping identifies compliance states.
          </p>
        </div>

        {/* Simulator Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950 p-5 rounded-sm border border-slate-800">
          
          {/* App Selector Column */}
          <div className="lg:col-span-4 space-y-3 border-r border-slate-800/60 pr-0 lg:pr-5">
            <h3 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">Select Discovered Entity</h3>
            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-2 lg:pb-0">
              {Object.keys(appsDataset).map((appId) => {
                const item = appsDataset[appId];
                let borderCol = 'border-slate-800';
                if (selectedAppId === appId) borderCol = 'border-cyan-400 ring-1 ring-cyan-500/20';

                return (
                  <button
                    key={appId}
                    id={`btn-select-app-${appId}`}
                    onClick={() => {
                      setSelectedAppId(appId);
                      setReconciledState('idle');
                    }}
                    className={`flex items-center justify-between text-left p-3 rounded bg-slate-900 hover:bg-slate-800/80 transition-all border ${borderCol} shrink-0 w-[180px] lg:w-full`}
                  >
                    <div>
                      <h4 className="font-semibold text-slate-200 text-sm font-mono">{item.displayName}</h4>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5 truncate max-w-[150px]">
                        {item.zscaler.domain || 'No proxy logs'}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-500 hidden lg:block" />
                  </button>
                );
              })}
            </div>

            {/* Slider to adjust Threshold */}
            <div className="pt-4 border-t border-slate-900">
              <div className="flex justify-between items-center text-xs mb-1 font-mono">
                <span className="text-slate-400">Fuzzy Match Threshold</span>
                <span className="text-cyan-400 font-bold">{matchThreshold}%</span>
              </div>
              <input 
                id="threshold-slider"
                type="range" 
                min="50" 
                max="95" 
                value={matchThreshold}
                onChange={(e) => {
                  setMatchThreshold(Number(e.target.value));
                  setReconciledState('idle');
                }}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <span className="text-[9px] text-slate-500 italic">Adjusting down matches more variations but risks high false positives.</span>
            </div>

            <button
              id="btn-run-reconciliation"
              onClick={handleRunReconciliation}
              disabled={isReconciling}
              className="w-full mt-4 flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 font-bold text-sm py-2.5 px-4 rounded-sm shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all font-mono"
            >
              {isReconciling ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>ALIGNED MAPPING...</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>RUN RECONCILIATION</span>
                </>
              )}
            </button>
          </div>

          {/* Reconciliation Workstation */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            
            {/* The 3 Input Sources */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Store 1: CMDB */}
              <div className="bg-slate-900 border border-slate-850 p-3 rounded flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Database className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest">GRC CMDB Record</span>
                  </div>
                  {activeApp.cmdb.name ? (
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-slate-100 font-mono">{activeApp.cmdb.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">Owner: {activeApp.cmdb.owner}</div>
                    </div>
                  ) : (
                    <div className="text-xs text-rose-400 font-mono italic">Record Missing from GRC Inventory</div>
                  )}
                </div>
                <div className="text-[10px] border-t border-slate-950 mt-3 pt-2 text-slate-500 font-mono uppercase">
                  Declared SSO: {activeApp.cmdb.declaredSso ? 'Mandated' : 'None'}
                </div>
              </div>

              {/* Store 2: Zscaler */}
              <div className="bg-slate-900 border border-slate-850 p-3 rounded flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Network className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">Proxy Egress Log</span>
                  </div>
                  {activeApp.zscaler.domain ? (
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-slate-100 font-mono truncate">{activeApp.zscaler.domain}</div>
                      <div className="text-[10px] text-slate-400 font-mono">Sessions: {activeApp.zscaler.dailySessions.toLocaleString()}/day</div>
                    </div>
                  ) : (
                    <div className="text-xs text-slate-500 font-mono italic">No Network Flows Detected</div>
                  )}
                </div>
                <div className="text-[10px] border-t border-slate-950 mt-3 pt-2 text-slate-500 font-mono uppercase flex justify-between">
                  <span>Status:</span>
                  <span className={activeApp.zscaler.dailySessions > 0 ? 'text-cyan-400 font-bold' : 'text-slate-600'}>
                    {activeApp.zscaler.activityStatus}
                  </span>
                </div>
              </div>

              {/* Store 3: Git Config */}
              <div className="bg-slate-900 border border-slate-850 p-3 rounded flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <Code className="h-3.5 w-3.5 text-indigo-400" />
                    <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest">Git Config File</span>
                  </div>
                  {activeApp.git.repo ? (
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-slate-100 font-mono truncate" title={activeApp.git.configFile || ''}>
                        {activeApp.git.configFile?.split('/').pop()}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono truncate" title={activeApp.git.repo}>
                        Repo: {activeApp.git.repo.split(':').pop()}
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-rose-400 font-mono italic">No IaC SSO configuration found</div>
                  )}
                </div>
                <div className="text-[10px] border-t border-slate-950 mt-3 pt-2 text-slate-500 font-mono uppercase flex justify-between">
                  <span>SAML Status:</span>
                  <span className={activeApp.git.samlEnabled ? 'text-indigo-400 font-bold' : 'text-slate-600'}>
                    {activeApp.git.samlEnabled === null ? 'UNKNOWN' : activeApp.git.samlEnabled ? 'ENABLED' : 'DISABLED'}
                  </span>
                </div>
              </div>
            </div>

            {/* Reconciliation State Output Card */}
            <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded p-4 relative min-h-[160px] flex flex-col justify-between">
              
              {reconciledState === 'idle' && (
                <div className="flex flex-col items-center justify-center text-center h-full space-y-2 py-6">
                  <RefreshCw className="h-8 w-8 text-slate-600" />
                  <h4 className="text-sm font-semibold text-slate-300 font-mono">Awaiting Local Execution</h4>
                  <p className="text-xs text-slate-500 max-w-sm">
                    Select a target discovered entity above and click <strong>Run Reconciliation</strong> to execute string similarity metrics.
                  </p>
                </div>
              )}

              {reconciledState === 'running' && (
                <div className="flex flex-col items-center justify-center text-center h-full space-y-3 py-6">
                  <RefreshCw className="h-8 w-8 text-cyan-400 animate-spin" />
                  <h4 className="text-sm font-semibold text-cyan-400 font-mono">Running Token Metric Calculations...</h4>
                  <p className="text-xs text-slate-500 font-mono">
                    Measuring Jaro-Winkler distance and running Token-Set Ratio algorithm...
                  </p>
                </div>
              )}

              {reconciledState === 'done' && (
                <div className="space-y-4">
                  {/* Result Status Indicator */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      {activeApp.reconciliation.status === 'Verified' && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                      {activeApp.reconciliation.status === 'Defect' && <AlertCircle className="h-5 w-5 text-orange-400" />}
                      {activeApp.reconciliation.status === 'ShadowIT' && <EyeOff className="h-5 w-5 text-rose-500" />}
                      {activeApp.reconciliation.status === 'Zombie' && <AlertCircle className="h-5 w-5 text-purple-400" />}
                      <span className={`text-base font-bold font-mono ${
                        activeApp.reconciliation.status === 'Verified' ? 'text-emerald-400' :
                        activeApp.reconciliation.status === 'Defect' ? 'text-orange-400' :
                        activeApp.reconciliation.status === 'ShadowIT' ? 'text-rose-400' : 'text-purple-400'
                      }`}>
                        {activeApp.reconciliation.statusTitle}
                      </span>
                    </div>

                    <div className="text-xs font-mono bg-slate-950 px-2 py-1 border border-slate-800 rounded">
                      <span>Similarity Score: </span>
                      <span className={activeApp.reconciliation.aiMatchScore >= matchThreshold ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                        {activeApp.reconciliation.aiMatchScore}%
                      </span>
                      <span className="text-slate-500 text-[10px]"> (Req: {matchThreshold}%)</span>
                    </div>
                  </div>

                  {/* Similarity analysis breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                    <div className="md:col-span-3 space-y-2">
                      <div>
                        <span className="text-slate-500 block font-mono text-[10px] uppercase">Fuzzy Resolution Logic:</span>
                        <p className="text-slate-300 font-medium">{activeApp.reconciliation.matchMethod}</p>
                      </div>
                      <div>
                        <span className="text-slate-500 block font-mono text-[10px] uppercase">Compliance Assessment:</span>
                        <p className="text-slate-400 leading-relaxed text-xs">{activeApp.reconciliation.explanation}</p>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex flex-col justify-between">
                      <div>
                        <span className="text-slate-500 block font-mono text-[10px] uppercase mb-1">Owner Action plan:</span>
                        <p className="text-[11px] text-slate-300 font-sans leading-snug">{activeApp.reconciliation.remediation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Operational Logic & Verification Blueprint */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 space-y-4">
        <h2 className="text-xl font-bold text-slate-100 font-mono flex items-center gap-2">
          <Binary className="h-5 w-5 text-indigo-400" /> 3. Architectural Design of a Reconciliation Pipeline
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Relying solely on directory exports introduces blind spots. To establish comprehensive governance over corporate identities, systems architects must build an ongoing, multi-node ingestion and fuzzy resolution pipeline.
        </p>

        {/* Workflow Diagram Representation */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase mb-1">1. GRC Polling</div>
            <p className="text-[11px] text-slate-400">Pulls sanctioned SaaS arrays, metadata registers, and owner structures from ServiceNow CMDB APIs.</p>
          </div>
          <div className="flex items-center justify-center text-slate-600 hidden md:flex">
            <ArrowRight className="h-6 w-6" />
          </div>
          <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
            <div className="text-xs font-mono font-bold text-cyan-400 uppercase mb-1">2. Traffic Profiling</div>
            <p className="text-[11px] text-slate-400">Harvests live secure channel destination logs from Zscaler NSS egress lines over HTTP event collectors.</p>
          </div>
          <div className="flex items-center justify-center text-slate-600 hidden md:flex">
            <ArrowRight className="h-6 w-6" />
          </div>
          <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
            <div className="text-xs font-mono font-bold text-indigo-400 uppercase mb-1">3. Git Extraction</div>
            <p className="text-[11px] text-slate-400">Crawls deployment repositories using GraphQL APIs to evaluate actual technical SSO code properties.</p>
          </div>
        </div>

        <p className="text-sm text-slate-400 leading-relaxed pt-2">
          This data consolidates inside an analytical warehouse (e.g. Snowflake or a secure Python microservice) where a <strong>Similarity Engine</strong> cleans inputs, handles domain suffixes (e.g., stripping <code>.com</code> or <code>.slack.com</code>), and resolves abbreviations. Discovered anomalies automatically trigger ServiceNow GRC risk tickets, SIEM dashboards, and Slack alerts.
        </p>
      </div>

      {/* 4. Actionable Production Code Templates */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <FileCode className="h-6 w-6 text-emerald-400" /> 4. Actionable Production Code Templates
        </h2>

        {/* Code Block 1: Fuzzy Name Similarity */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-3">
          <h3 className="text-lg font-bold text-slate-200 font-mono">A. Multi-Store Fuzzy Name Similarity Matcher (Python/RapidFuzz)</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            This production script normalize application variables and runs a <strong>Token-Set-Ratio</strong> comparison. This successfully maps disparate strings (like SFDC vs Salesforce) without generating false negatives often caused by positional changes or corporate suffixes.
          </p>
          <CodeBlock
            language="python"
            code={pythonFuzzyReconcilerScript}
          />
        </div>

        {/* Code Block 2: GitHub/GitLab SSO Parser */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-3">
          <h3 className="text-lg font-bold text-slate-200 font-mono">B. Infrastructure Code Configuration SSO Parser (Python)</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Use this code compiler to traverse Git repositories (e.g., Terraform directories or YAML application configs) to extract the actual structural SSO parameters in use.
          </p>
          <CodeBlock
            language="python"
            code={gitAstScannerScript}
          />
        </div>

        {/* Code Block 3: SQL Similarity */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-3">
          <h3 className="text-lg font-bold text-slate-200 font-mono">C. Cross-Schema Jaro-Winkler Analytical Query (SQL)</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            For teams utilizing Cloud Data Lakes, this SQL script operates at warehouse scale to map disjoint domains from proxy endpoints to the target CMDB inventories.
          </p>
          <CodeBlock
            language="sql"
            code={sqlFuzzySimilarityQuery}
          />
        </div>
      </div>

      {/* Audit Pitfalls and Governance Recommendations */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 space-y-4">
        <h2 className="text-base font-mono font-bold text-amber-400 uppercase flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-amber-500" /> Audit Pitfalls & Tuning Best Practices
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-400 leading-relaxed">
          <div className="bg-slate-900/40 p-4 border border-slate-800 rounded">
            <strong className="text-slate-200 block font-mono mb-1">1. SSO Bypasses for Service Accounts</strong>
            Many SaaS applications preserve a handful of "local-only" breakout accounts to bypass SSO in emergency glass-breaker situations. If these are configured in code, specify custom filter patterns in your parser to ignore known secure breakout patterns while alerting on standard user exceptions.
          </div>
          <div className="bg-slate-900/40 p-4 border border-slate-800 rounded">
            <strong className="text-slate-200 block font-mono mb-1">2. Domain-Level vs Application-Level Routing</strong>
            Zscaler proxy traffic captures root domains (e.g., <code>slack.com</code> or <code>github.com</code>). However, enterprise SSO configurations are often tied to specific organizational paths (e.g., <code>github.com/orgs/my-corp</code>). Ensure your proxy filters isolate multi-tenant URLs from dedicated enterprise landing zones.
          </div>
        </div>
      </div>

    </PlaybookTemplate>
  );
}
