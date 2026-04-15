import { Fingerprint, Network, Key, Database, AlertTriangle, RefreshCw, SplitSquareHorizontal, ShieldCheck } from 'lucide-react';

export function SsoAutomationPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Fingerprint className="h-8 w-8 text-fuchsia-600" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">SSO & Identity Coverage Automation</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Continuous auditing strategies to reconcile Single Sign-On (SSO) coverage across environments. Focuses on leveraging network telemetry, CASB, and IdP APIs to detect local-auth applications and Shadow IT.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Audit Methodology</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-fuchsia-500"></div>
            <span className="text-xl font-semibold text-slate-100">Data Reconciliation</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vector</div>
          <div className="text-lg font-medium text-slate-100">Local Auth / Credential Theft</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Key Technologies</div>
          <div className="text-lg font-medium text-slate-100">Splunk, Okta/Entra, SWG</div>
        </div>
      </div>

      {/* Deep Dive: Automation Strategies */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Continuous Auditing Solutions (100% Coverage)</h2>

        {/* 1. Network Telemetry vs. IdP Reconciliation */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Network className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. Network Telemetry vs. IdP Reconciliation (The "Shadow Auth" Hunt)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Identify active SaaS applications being accessed by employees that are <em>not</em> routed through the corporate Identity Provider (IdP), indicating the use of local usernames/passwords (Shadow Auth).
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Correlate egress web traffic (SWG) against the authoritative list of configured SAML/OIDC applications to find high-traffic outliers.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Users will always find the path of least resistance. By comparing actual destination traffic against sanctioned IdP routes, auditors can mathematically identify applications where users are bypassing SSO and creating local credentials.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>IdP Baseline Extraction:</strong> Run a daily script to extract all configured SAML/OIDC application URLs (Assertion Consumer Service URLs) from the corporate IdPs (e.g., Okta, Entra ID, Ping). Store this as a lookup table in the SIEM.</li>
                <li><strong>Network Telemetry Ingestion:</strong> Aggregate Secure Web Gateway (SWG) and Firewall logs in the SIEM (e.g., Splunk) to identify the top 1,000 most frequently accessed external SaaS domains.</li>
                <li><strong>Automated Reconciliation:</strong> Perform a continuous set difference (<code>Active_Network_SaaS - Configured_IdP_Apps</code>). Applications with high active user counts that are missing from the IdP lookup table are flagged as high-risk local-auth apps.</li>
              </ul>
            </div>
            <div className="bg-amber-500/10 p-4 rounded-sm border border-amber-500/30">
              <h4 className="font-semibold text-amber-400 mb-2 text-sm flex items-center gap-2">
                <RefreshCw className="h-4 w-4" /> Environment Context & Tuning
              </h4>
              <ul className="space-y-2 text-sm text-amber-300 list-disc pl-5">
                <li><strong>Filtering Noise:</strong> Exclude known non-SaaS domains (e.g., CDNs, ad trackers, news sites) using URL categorization tags from the SWG. Focus strictly on categories like <code>Business</code>, <code>Cloud Storage</code>, <code>Collaboration</code>, and <code>Generative AI</code>.</li>
                <li><strong>B2B / Guest Access:</strong> Employees may be logging into a partner's or client's SaaS instance (e.g., a client's Jira). This will show up as local auth. Establish a workflow to tag and accept these B2B exceptions.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Splunk SPL Query (Network vs. IdP Reconciliation):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                index=proxy sourcetype=zscalernss urlcategory IN ("Business", "Cloud Storage", "Collaboration")<br/>
                | stats dc(user) as unique_users, count as total_requests by url_domain<br/>
                | where unique_users &gt; 10 <br/>
                | lookup sanctioned_idp_apps.csv domain as url_domain OUTPUT is_sso_enabled, app_owner<br/>
                | where isnull(is_sso_enabled) OR is_sso_enabled="false"<br/>
                | sort - unique_users
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> This query aggregates web proxy logs to find the most visited domains, then performs a `lookup` against a static CSV of approved SSO apps. It filters out domains that are either not in the list or explicitly marked as not having SSO enabled, bubbling up the highest-risk Shadow Auth targets.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes Secure Web Gateway logs (e.g., Zscaler, Netskope) are fully ingested into Splunk with SSL inspection enabled (otherwise the exact domain/URL path is invisible). Crucially, it assumes the Identity/IAM team maintains an accurate, machine-readable export of sanctioned apps (`sanctioned_idp_apps.csv`) that is regularly updated in Splunk.
              </div>
            </div>
          </div>
        </div>

        {/* 2. Password Manager & Credential Vault Analysis */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Key className="h-6 w-6 text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Password Manager Telemetry (Local Auth Detection)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Leverage enterprise password manager telemetry to definitively prove which corporate applications are relying on local credentials instead of SSO.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Ingest metadata from enterprise password vaults to aggregate the domains where users are actively saving new credentials.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Password managers are the ultimate source of truth for local authentication. If multiple users are saving passwords for a specific corporate domain, it is definitive proof that the application lacks SSO enforcement, bypassing traditional network-based guessing.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Vault Analytics:</strong> If the enterprise uses a managed password vault (e.g., 1Password Business, Keeper, CyberArk), ingest the vault metadata logs (NOT the passwords) into the SIEM.</li>
                <li><strong>Domain Aggregation:</strong> Aggregate the domains where users are saving new credentials. If 50 employees have saved a credential for <code>app.smartsheet.com</code>, it is a definitive indicator that Smartsheet is not fully integrated with SSO.</li>
                <li><strong>Browser Credential Events:</strong> If using managed browsers (Chrome Enterprise / Edge), ingest events for "Password Saved". Correlate these events with corporate SaaS domains.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3. Multi-IdP Consolidation (M&A / Legacy Environments) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <SplitSquareHorizontal className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Multi-IdP Consolidation & Orphaned App Detection</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> In complex environments (e.g., post-M&A) with multiple IdPs (Entra ID, Okta, Ping, legacy ADFS), reconcile application routing to identify apps tied to deprecated or unmonitored identity providers.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Programmatically extract and compare application inventories across all active identity providers, cross-referencing against authentication logs to find stale or duplicate trusts.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Post-M&A environments often leave legacy IdPs running indefinitely. Automating this reconciliation highlights stalled migrations and orphaned applications that retain valid SAML certificates, closing a major backdoor for attackers.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Global App Inventory:</strong> Use API scripts to extract the application inventory from <em>every</em> active IdP in the environment.</li>
                <li><strong>Duplicate Detection:</strong> Identify applications that have active SAML trusts in multiple IdPs (e.g., an app integrated with both Okta and legacy ADFS). This often indicates a stalled migration where legacy, less-secure auth paths remain open.</li>
                <li><strong>Stale Trust Analysis:</strong> Identify SSO applications in the IdP that have had zero successful authentications in the last 90 days. These stale trusts should be disabled to reduce the attack surface (e.g., preventing SAML certificate abuse).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Python Automation Snippet (Okta Stale App Check):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                import requests, datetime<br/><br/>
                # Fetch all active apps<br/>
                apps = requests.get('https://corp.okta.com/api/v1/apps', headers=auth).json()<br/><br/>
                for app in apps:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;# Query system log for successful logins to this app in last 90 days<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;query = f'eventType eq "user.authentication.sso" and target.id eq "&#123;app["id"]&#125;"'<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;logs = requests.get(f'https://corp.okta.com/api/v1/logs?filter=&#123;query&#125;&since=&#123;ninety_days_ago&#125;', headers=auth).json()<br/><br/>
                &nbsp;&nbsp;&nbsp;&nbsp;if len(logs) == 0:<br/>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;print(f"STALE APP DETECTED: &#123;app['label']&#125; has no logins in 90 days. Recommend disabling SAML trust.")
              </code>
              <div className="bg-slate-950 p-3 rounded border border-slate-800 text-sm text-slate-400">
                <strong>Query Concept:</strong> The script fetches the list of all configured applications from the Okta API, then iterates through each app ID to query the Okta System Log for successful SSO authentication events over the last 90 days. Apps with zero hits are flagged for deprecation.<br/><br/>
                <strong>Enterprise Assumptions:</strong> Assumes Okta API rate limits are handled gracefully (pagination and backoff logic are omitted here for brevity). Assumes 90 days of log retention is available natively via the API (Okta standard is 90 days, but if a longer lookback is required, this query would need to be run against the SIEM instead of the Okta API).
              </div>
            </div>
          </div>
        </div>

        {/* 4. CASB & OAuth Shadow Identity */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">4. CASB & OAuth Shadow Identity Reconciliation</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Reconcile third-party OAuth grants against the official SSO catalog to detect "Shadow Identity" integrations.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Extract all OAuth consent grants from the IdP and reconcile the application publishers against the official TPRM/SSO catalog.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Why this works:</strong> Modern Shadow IT doesn't just bypass the network; it bypasses authentication entirely via OAuth. Reconciling these grants ensures that third-party API access is subjected to the same rigorous vetting as traditional SSO applications.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Automation Logic & Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>OAuth Extraction:</strong> Extract all active OAuth consent grants from Google Workspace or Microsoft Entra ID.</li>
                <li><strong>SSO Catalog Comparison:</strong> Compare the publishers of these OAuth apps against the official sanctioned SSO catalog.</li>
                <li><strong>Risk Flagging:</strong> If an application is not formally integrated via SSO, but 500 users have granted it <code>Files.ReadWrite.All</code> via OAuth, it is functioning as a Shadow IT application using corporate identity as the bypass. Automate the revocation of high-risk scopes for unvetted apps.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
