import { useState } from 'react';
import { 
  Network, 
  Search, 
  ShieldAlert, 
  CheckCircle2, 
  SlidersHorizontal, 
  FileCode, 
  Code, 
  Settings, 
  Database,
  Terminal,
  Download,
  AlertTriangle,
  ArrowRight,
  Filter,
  BarChart4,
  ExternalLink,
  Lock,
  Globe,
  Radio,
  FileJson
} from 'lucide-react';
import { PlaybookTemplate } from '../components/PlaybookTemplate';
import { CodeBlock } from '../components/CodeBlock';

interface SaaSDiscoveryItem {
  name: string;
  category: string;
  riskScore: number; // 1 to 100 (100 is high risk)
  usageSessions: number;
  dataUploadedGb: number;
  identifiedUrls: string[];
  classification: 'Sanctioned' | 'Unsanctioned' | 'Under Review';
  nssLogSample: string;
}

export function ZscalerPlaybook() {
  const [selectedApp, setSelectedApp] = useState<string>('chatgpt');
  const [riskFilter, setRiskFilter] = useState<number>(0);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [classificationFilter, setClassificationFilter] = useState<string>('All');

  // Custom Query Tool State
  const [queryCategory, setQueryCategory] = useState<string>('Generative AI');
  const [queryMinRisk, setQueryMinRisk] = useState<number>(70);
  const [queryLimit, setQueryLimit] = useState<number>(20);

  const saasData: Record<string, SaaSDiscoveryItem> = {
    chatgpt: {
      name: 'OpenAI ChatGPT',
      category: 'Generative AI',
      riskScore: 82,
      usageSessions: 142050,
      dataUploadedGb: 462.4,
      identifiedUrls: [
        'chatgpt.com/backend-api/conversation',
        'api.openai.com/v1/chat/completions',
        'chat.openai.com/auth/login'
      ],
      classification: 'Under Review',
      nssLogSample: `%s{timestamp} | ClientIP: 10.180.44.89 | User: john.doe@enterprise.com | App: OpenAI ChatGPT | Category: Generative AI | URL: chatgpt.com/backend-api/conversation | Method: POST | SentBytes: 1048293 | RecvBytes: 40582`
    },
    wetransfer: {
      name: 'WeTransfer',
      category: 'File Sharing',
      riskScore: 90,
      usageSessions: 12410,
      dataUploadedGb: 1250.7,
      identifiedUrls: [
        'wetransfer.com/api/v3/transfers',
        'wetransfer.com/download',
        'aws-us-east-1.wetransfer.net'
      ],
      classification: 'Unsanctioned',
      nssLogSample: `%s{timestamp} | ClientIP: 10.180.22.101 | User: contractor.mark@contractors.com | App: WeTransfer | Category: File Sharing | URL: wetransfer.com/api/v3/transfers | Method: POST | SentBytes: 250482932 | RecvBytes: 154032`
    },
    notion: {
      name: 'Notion Workspace',
      category: 'Collaboration',
      riskScore: 35,
      usageSessions: 295400,
      dataUploadedGb: 890.1,
      identifiedUrls: [
        'notion.so/api/v3/getSpaces',
        'company-notes.notion.so',
        'api.notion.com/v1/blocks'
      ],
      classification: 'Sanctioned',
      nssLogSample: `%s{timestamp} | ClientIP: 10.190.12.5 | User: sarah.smith@enterprise.com | App: Notion Workspace | Category: Collaboration | URL: company-notes.notion.so | Method: GET | SentBytes: 24810 | RecvBytes: 182904`
    },
    gmail_personal: {
      name: 'Personal Gmail Access',
      category: 'Email & Communication',
      riskScore: 65,
      usageSessions: 89400,
      dataUploadedGb: 198.5,
      identifiedUrls: [
        'mail.google.com/mail/mu/',
        'accounts.google.com/signin/v2/challenge',
        'mail-attachment.googleusercontent.com'
      ],
      classification: 'Unsanctioned',
      nssLogSample: `%s{timestamp} | ClientIP: 10.180.44.112 | User: worker.bob@enterprise.com | App: Personal Gmail Access | Category: Email & Communication | URL: mail-attachment.googleusercontent.com | Method: POST | SentBytes: 12890123 | RecvBytes: 51203`
    },
    slack_unauthorized: {
      name: 'Slack Guest Workspaces',
      category: 'Collaboration',
      riskScore: 78,
      usageSessions: 34100,
      dataUploadedGb: 312.8,
      identifiedUrls: [
        'slack.com/api/rtm.connect',
        'guest-external.slack.com',
        'files.slack.com/files-pri/'
      ],
      classification: 'Unsanctioned',
      nssLogSample: `%s{timestamp} | ClientIP: 10.180.9.43 | User: developer.alice@enterprise.com | App: Slack Guest Workspaces | Category: Collaboration | URL: files.slack.com/files-pri/ | Method: POST | SentBytes: 3482092 | RecvBytes: 45012`
    },
    salesforce_core: {
      name: 'Salesforce Enterprise',
      category: 'CRM & ERP',
      riskScore: 20,
      usageSessions: 420800,
      dataUploadedGb: 3420.5,
      identifiedUrls: [
        'enterprise-sfdc.my.salesforce.com',
        'api.salesforce.com/services/data/',
        'login.salesforce.com'
      ],
      classification: 'Sanctioned',
      nssLogSample: `%s{timestamp} | ClientIP: 10.190.2.14 | User: ops.chief@enterprise.com | App: Salesforce Enterprise | Category: CRM & ERP | URL: enterprise-sfdc.my.salesforce.com | Method: GET | SentBytes: 9481 | RecvBytes: 320958`
    }
  };

  const getRiskBadgeColor = (score: number) => {
    if (score >= 80) return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
    if (score >= 50) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
  };

  const getClassificationBadgeColor = (cls: string) => {
    switch (cls) {
      case 'Sanctioned': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Unsanctioned': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      default: return 'text-sky-400 bg-sky-500/10 border-sky-500/20';
    }
  };

  // API Scripts
  const pythonApiScript = `import requests
import json
import time

def get_zscaler_auth_token(api_url, api_key, username, password):
    """Obtain session token from Zscaler ZIA API."""
    url = f"{api_url}/api/v1/authenticatedSession"
    payload = {
        "username": username,
        "password": password,
        "apiKey": api_key
    }
    headers = {'Content-Type': 'application/json'}
    response = requests.post(url, json=payload, headers=headers)
    
    if response.status_code == 200:
        # Save session Cookie or token
        return response.cookies, response.headers.get('content-type')
    raise Exception(f"Authentication failed: {response.text}")

def fetch_shadow_it_applications(api_url, cookies, min_risk=70, category="All", limit=50):
    """
    Fetch discovered SaaS applications with high-risk attributes 
    representing unapproved/shadow IT usage.
    """
    endpoint = f"{api_url}/api/v1/cloudApplications"
    params = {
        "riskScoreMin": min_risk,
        "limit": limit
    }
    if category != "All":
        params["category"] = category
        
    headers = {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
    
    response = requests.get(endpoint, params=params, cookies=cookies, headers=headers)
    if response.status_code == 200:
        return response.json()
    else:
        print(f"Error calling Zscaler API: {response.status_code} - {response.text}")
        return []

# Execution Example
if __name__ == "__main__":
    ZIA_URL = "https://admin.zscalerthree.net"
    API_KEY = "Z_API_KEY_SECURE_VAULT_DECLARED"
    USER = "api-saas-auditor@enterprise.com"
    PASS = "ComplexNonsensePassword2026!"
    
    print("[*] Contacting Zscaler Cloud Security portal...")
    cookies, _ = get_zscaler_auth_token(ZIA_URL, API_KEY, USER, PASS)
    
    print("[*] Ingesting high-risk shadow applications...")
    violations = fetch_shadow_it_applications(
        api_url=ZIA_URL, 
        cookies=cookies, 
        min_risk=${queryMinRisk}, 
        category="${queryCategory}", 
        limit=${queryLimit}
    )
    
    print(f"[+] Discovered {len(violations)} applications matching risk filters.")
    for app in violations:
        print(f" -> App: {app.get('name')} | Risk: {app.get('riskScore')} | Users: {app.get('activeUsers')}")`;

  const webEgressNssConfig = `# Zscaler NSS (Nanolog Streaming Service) Format Definition
# Paste this string into your SIEM/Syslog Integration Setup
# This captures full URLs, HTTP methods, and transaction payloads to verify exfiltration paths.

%s{time} | user=%s{login} | client_ip=%s{cip} | category=%s{appcat} | app_name=%s{appname} | ext_domain=%s{ehost} | full_url=%s{url} | http_method=%s{reqmethod} | risk_score=%s{app_risk_score} | payload_up_bytes=%s{reqsize} | payload_down_bytes=%s{respsize} | threat_name=%s{threatname} | decision=%s{action}`;

  const alertIntegrationWorkflow = `import os
import requests

def evaluate_and_alert_shadow_it(zscaler_app_payload):
    """
    Evaluates discovered SaaS application data from Zscaler API.
    Fires automatic vendor assessments in ServiceNow if unmanaged exfiltration occurs.
    """
    app_name = zscaler_app_payload.get("name")
    risk_score = zscaler_app_payload.get("riskScore")
    uploaded_gb = zscaler_app_payload.get("uploadedGb", 0)
    
    # 1. Flag Critical Conditions
    if risk_score >= 80 and uploaded_gb > 1.0:
        print(f"[ALERT] Critical Shadow IT Data Exposure via: {app_name}")
        
        # 2. Trigger automated ServiceNow Vendor Risk Trigger
        sn_url = "https://enterprise.service-now.com/api/now/table/sn_vdr_risk_asmt_vdr_tiering"
        payload = {
            "vendor_name": app_name,
            "tier": "Tier 1 - High Risk Shadow IT",
            "justification": f"Automated Zscaler CASB Detection: {app_name} processed {uploaded_gb} GB with security threat score of {risk_score}/100.",
            "assignment_group": "Corporate SaaS Governance & IAM Team",
            "workflow_state": "Trigger Assessment"
        }
        
        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
        
        # Retrieve ServiceNow Basic Auth Secrets safely via host environment
        auth = (os.environ.get("SNOW_API_USER"), os.environ.get("SNOW_API_PASS"))
        
        if not auth[0] or not auth[1]:
            print("[-] Error: ServiceNow API credentials missing from execution runtime.")
            return False
            
        res = requests.post(sn_url, json=payload, headers=headers, auth=auth)
        if res.status_code == 201:
            print(f"[+] Escalation ticket initiated in CMDB inventory: {res.json().get('result', {}).get('sys_id')}")
            return True
    return False`;

  // Filter apps
  const filteredApps = Object.values(saasData).filter(app => {
    if (app.riskScore < riskFilter) return false;
    if (categoryFilter !== 'All' && app.category !== categoryFilter) return false;
    if (classificationFilter !== 'All' && app.classification !== classificationFilter) return false;
    return true;
  });

  const activeAppData = saasData[selectedApp] || saasData['chatgpt'];

  return (
    <PlaybookTemplate
      title="Zscaler SaaS Security & Application Inventory"
      description="Deep technical procedures for Zscaler Internet Access (ZIA) SaaS Cloud App Control, shadow IT identification, advanced NSS URL diagnostics, and automated API-driven third-party risk analysis."
      icon={Network}
      complexity="High"
      tools="Zscaler Internet Access (ZIA), NSS, Cloud App Control, ZIA Admin REST API"
      focus="SaaS Exfiltration Defense & CASB Audit Assurance"
    >
      
      {/* 1. Introduction - Platform Relevance */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Globe className="h-6 w-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">1. Zscaler Cloud Access Broker (CASB) & App Discovery</h2>
        </div>
        <div className="text-sm text-slate-400 leading-relaxed space-y-3">
          <p>
            Traditional firewalls inspect traffic at layer 3 and 4 or offer basic host domain categorization. However, modern corporate data exfiltration shifts entirely to <strong>legitimate cloud services (SaaS)</strong>. Critical assets escape when users leverage unauthorized file transfers, upload code to public artificial intelligence workspaces, or write corporate strategies inside unsanctioned project management systems.
          </p>
          <p>
            <strong>Zscaler Internet Access (ZIA)</strong> operates as an inline Security Service Edge (SSE) proxy, performing full TLS decapsulation/interception. It detects not just the target IP or domain, but the <strong>underlying in-use URL, HTTP method, and transaction payload</strong>. This allows auditors to construct a granular, dynamic, real-time inventory of all cloud applications in use across millions of remote endpoints.
          </p>
        </div>
      </div>

      {/* 2. Interactive Discovery & CASB Log Visualizer Sandbox */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 font-mono flex items-center gap-2">
            <Radio className="h-5 w-5 text-cyan-400 animate-pulse" /> 2. Zscaler CASB Application Visibility Analyzer
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Simulate real inline traffic analysis collected from enterprise proxy agents. Filter by risk thresholds, categories, and governance states. Select an application to review detailed URL endpoints and its raw Nanolog format.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950 p-5 rounded-sm border border-slate-800">
          
          {/* Sidebar - App List and Controls */}
          <div className="lg:col-span-5 space-y-4 border-r border-slate-800/60 pr-0 lg:pr-5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">
              <SlidersHorizontal className="h-4 w-4 text-cyan-400" />
              <span>Proxy Filter Controls</span>
            </div>

            {/* Filter 1: Slack Category */}
            <div>
              <label className="block text-[11px] text-slate-500 font-mono uppercase mb-1">Filter SaaS Category</label>
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-300 text-xs py-1.5 px-2.5 rounded focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <option value="All">All Categories</option>
                <option value="Generative AI">Generative AI</option>
                <option value="File Sharing">File Sharing</option>
                <option value="Collaboration">Collaboration</option>
                <option value="Email & Communication">Email & Communication</option>
                <option value="CRM & ERP">CRM & ERP</option>
              </select>
            </div>

            {/* Filter 2: Governance State */}
            <div>
              <label className="block text-[11px] text-slate-500 font-mono uppercase mb-1">Governance Status</label>
              <select 
                value={classificationFilter}
                onChange={(e) => setClassificationFilter(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-300 text-xs py-1.5 px-2.5 rounded focus:outline-none focus:ring-1 focus:ring-cyan-500"
              >
                <option value="All">All Classifications</option>
                <option value="Sanctioned">Sanctioned</option>
                <option value="Unsanctioned">Unsanctioned</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>

            {/* Filter 3: Min Risk Range */}
            <div>
              <div className="flex justify-between items-center text-[11px] text-slate-500 font-mono uppercase mb-1">
                <span>Min Risk Level</span>
                <span className="text-yellow-400 font-bold">{riskFilter} / 100</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="90" 
                value={riskFilter}
                onChange={(e) => setRiskFilter(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Micro List */}
            <div className="pt-2">
              <label className="block text-[11px] text-slate-500 font-mono uppercase mb-1.5">Monitored Apps ({filteredApps.length})</label>
              <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                {filteredApps.map((app) => {
                  const key = Object.keys(saasData).find(k => saasData[k].name === app.name) || '';
                  return (
                    <button
                      key={app.name}
                      onClick={() => setSelectedApp(key)}
                      className={`w-full flex items-center justify-between p-2 rounded text-left transition-all text-xs border ${
                        selectedApp === key 
                          ? 'bg-slate-900 border-cyan-400 text-cyan-400' 
                          : 'bg-slate-900/40 hover:bg-slate-900 border-slate-850 text-slate-300'
                      }`}
                    >
                      <span className="font-medium truncate">{app.name}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${getRiskBadgeColor(app.riskScore)}`}>
                          Risk {app.riskScore}
                        </span>
                      </div>
                    </button>
                  );
                })}
                {filteredApps.length === 0 && (
                  <div className="text-center text-xs text-slate-600 italic py-4">No systems match parameters.</div>
                )}
              </div>
            </div>
          </div>

          {/* Visualization & Deep Inspection Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            
            {/* Header Identity CARD */}
            <div className="bg-slate-900 border border-slate-850 p-4 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-100 font-mono">{activeAppData.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">Category: <span className="text-slate-300">{activeAppData.category}</span></p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`px-2 py-1 rounded text-xs font-mono border ${getClassificationBadgeColor(activeAppData.classification)}`}>
                  {activeAppData.classification}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-mono border ${getRiskBadgeColor(activeAppData.riskScore)}`}>
                  Threat Level: {activeAppData.riskScore} / 100
                </span>
              </div>
            </div>

            {/* Payload Statistics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/50 p-3 rounded border border-slate-850">
                <span className="text-[10px] uppercase font-mono text-slate-500 block">Endpoint Session Count</span>
                <span className="text-lg font-bold text-cyan-400 font-mono">{activeAppData.usageSessions.toLocaleString()}</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Rolling 30 days requests</span>
              </div>
              <div className="bg-slate-900/50 p-3 rounded border border-slate-850">
                <span className="text-[10px] uppercase font-mono text-slate-500 block">Enterprise Data Transferred</span>
                <span className="text-lg font-bold text-rose-400 font-mono">{activeAppData.dataUploadedGb} GB</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Analyzed outbound headers</span>
              </div>
            </div>

            {/* Captured Target URLs */}
            <div className="bg-slate-900 p-4 rounded border border-slate-850 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300 font-mono uppercase">
                <Globe className="h-4 w-4 text-emerald-400" />
                <span>Deep In-Use URLs Scanned:</span>
              </div>
              <div className="space-y-1.5">
                {activeAppData.identifiedUrls.map((url, idx) => (
                  <div key={idx} className="bg-slate-950 px-2.5 py-1.5 rounded text-[11px] font-mono text-emerald-300 border border-slate-900 flex items-center justify-between">
                    <span className="truncate max-w-[90%]">{url}</span>
                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1 rounded uppercase">INSPECTED</span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 italic mt-1 leading-snug">
                *Paths captured via Secure TLS Decryption Profiles, detailing active API nodes and subdirectories.
              </p>
            </div>

            {/* Generated NSS Syslog sample */}
            <div className="bg-slate-900/40 p-3.5 rounded border border-slate-850">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Live NSS Syslog Log Stream Sample</span>
                <span className="text-[9px] text-cyan-400 font-mono bg-cyan-900/20 border border-cyan-500/20 px-1 rounded">STREAM RAW</span>
              </div>
              <div className="bg-slate-950 p-2 border border-slate-850 rounded text-[10px] font-mono text-slate-300 overflow-x-auto whitespace-pre leading-relaxed">
                {activeAppData.nssLogSample}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. Deep-Dive Strategy Strategy Guide */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <BarChart4 className="h-6 w-6 text-cyan-400" /> 3. Deep-Dive: Zscaler SaaS Reporting Techniques
        </h2>

        {/* Custom Reports Models */}
        <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 space-y-4">
          <h3 className="text-lg font-bold text-slate-200 font-mono flex items-center gap-2">
            <Lock className="h-4 w-4 text-cyan-400" /> A. Multi-Tenant Custom Reporting Models
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Standard out-of-the-box CASB reports tell you what services exist but rarely isolate the critical governance details. To build a defense-grade <strong>Third Party SaaS Inventory</strong>, audit architects should construct <strong>Custom Web Analytics Fields</strong> linking the following dimensions:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs text-slate-400 pt-2">
            <div className="bg-slate-900 p-4 border border-slate-800 rounded">
              <strong className="text-cyan-400 block mb-1">Corporate Tenant Isolation</strong>
              Isolate enterprise domains (e.g., <code>corp.slack.com</code>) from guest domains (e.g., <code>guest.slack.com</code>). If Zscaler registers high uploads to an untrusted domain path on a sanctioned app, it indicates data exfiltration.
            </div>
            <div className="bg-slate-900 p-4 border border-slate-800 rounded">
              <strong className="text-emerald-400 block mb-1">HTTP Methods Auditing</strong>
              Examine the ratio of <code>GET</code> transactions to <code>POST</code>/<code>PUT</code> transactions. A sudden uptick in <code>POST</code> methods on consumer tools (e.g., ChatGPT) represents direct intellectual property leakage.
            </div>
            <div className="bg-slate-900 p-4 border border-slate-800 rounded">
              <strong className="text-rose-400 block mb-1">Exfiltration Triggers</strong>
              Define thresholds on custom charts to flag any single endpoint uploading more than <strong>1.5 GB</strong> of data inside any 24-hour window to unregistered applications scoring <strong>&gt; 70</strong> in risk indicators.
            </div>
          </div>
        </div>

        {/* API-driven SaaS Inventory Enrichment */}
        <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 space-y-4 font-sans">
          <h3 className="text-lg font-bold text-slate-200 font-mono flex items-center gap-2">
            <Settings className="h-4 w-4 text-emerald-400" /> B. API-Driven Enterprise SaaS Catalog Integration
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Manual inventory checking is a critical audit failure because vendors and domains shift daily. Continuous verification requires querying <strong>Zscaler's REST API</strong> directly to ingest newly discovered endpoints. This lists unsanctioned applications with high-risk elements and reconciles them against a CMDB or custom registry (e.g., ServiceNow, Archer, or a secure databases store).
          </p>

          <div className="flex items-center gap-3 bg-indigo-500/10 border border-indigo-500/20 p-4 rounded text-xs text-indigo-300 leading-relaxed">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <div>
              <strong>Auditor Safety Margin:</strong> The Zscaler Admin Portal enforces strict API rate limits (normally 100 API calls per hour depending on contract level). Automated scripts must implement smart cookie caching and retry logics rather than bombarding endpoints on simple cron loops.
            </div>
          </div>
        </div>
      </div>

      {/* 4. Actionable Interactive Custom API Query Tool */}
      <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-100 font-mono flex items-center gap-2">
            <Terminal className="h-5 w-5 text-indigo-400" /> 4. Custom API Query Builder & Payload Simulator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Build your organization's custom query using Zscaler ZIA REST parameters. See the exact HTTP requests generated and the expected clean shadow JSON data returned to feed into your CMDB scanners.
          </p>
        </div>

        {/* Builder Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 bg-slate-950 p-5 rounded border border-slate-800 text-xs">
          {/* Controls Column */}
          <div className="space-y-4 lg:col-span-1">
            <h4 className="font-bold text-slate-300 uppercase tracking-widest font-mono border-b border-slate-950 pb-2">Query Parameters</h4>
            
            <div>
              <label className="block text-[10px] text-slate-500 font-mono mb-1">Target Category</label>
              <select 
                value={queryCategory}
                onChange={(e) => setQueryCategory(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-300 text-xs py-1 px-2 rounded"
              >
                <option value="Generative AI">Generative AI</option>
                <option value="File Sharing">File Sharing</option>
                <option value="Collaboration">Collaboration</option>
                <option value="All">All Categories</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mb-1">
                <span>Minimum Risk</span>
                <span className="text-emerald-400 font-bold">&gt;={queryMinRisk}</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="90" 
                value={queryMinRisk} 
                onChange={(e) => setQueryMinRisk(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-500 font-mono mb-1">Record Ingestion Limit</label>
              <input 
                type="number" 
                value={queryLimit} 
                onChange={(e) => setQueryLimit(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 text-slate-300 text-xs py-1 px-2 rounded font-mono"
              />
            </div>
          </div>

          {/* Code API representation and Expected Response */}
          <div className="lg:col-span-3 space-y-4">
            
            {/* HTTP Command */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Generated REST Endpoint Link:</span>
              <div className="bg-slate-900 border border-slate-850 rounded p-2.5 font-mono text-cyan-300 overflow-x-auto whitespace-pre">
                <span className="text-rose-400 font-semibold">GET</span> https://admin.zscalerthree.net/api/v1/cloudApplications?riskScoreMin={queryMinRisk}&limit={queryLimit}{queryCategory !== 'All' ? `&category=${encodeURIComponent(queryCategory)}` : ''}
              </div>
            </div>

            {/* Expected JSON payload */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono text-slate-500 font-bold block">Expected REST API Response (JSON Array of Objects):</span>
                <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1 py-0.5 rounded border border-emerald-500/20 font-mono uppercase">200 OK</span>
              </div>
              <div className="bg-slate-900 border border-slate-855 rounded p-3 font-mono text-slate-300 text-[11px] overflow-x-auto leading-relaxed max-h-[160px]">
                {`[\n`}
                {`  {\n`}
                {`    "name": "Unsanctioned SaaS Endpoint",\n`}
                {`    "category": "${queryCategory}",\n`}
                {`    "riskScore": ${queryMinRisk + 8 > 100 ? 100 : queryMinRisk + 8},\n`}
                {`    "activeUsers": 124,\n`}
                {`    "uploadedGb": 142.6,\n`}
                {`    "detectedDomains": ["unsecure-downloads-sharing.io"],\n`}
                {`    "slaStatus": "VIOLATION_TRIGGERED"\n`}
                {`  }\n`}
                {`]`}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 5. Production Blueprints & Code Templates */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono flex items-center gap-2">
          <FileCode className="h-6 w-6 text-emerald-400" /> 5. Technical Production Blueprints
        </h2>

        {/* Script 1: Polling */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-3">
          <h3 className="text-lg font-bold text-slate-200 font-mono">A. SaaS app Ingestion Cron Engine (Python)</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Construct this service script inside your monitoring pipeline to automate token exchange and ingest shadow applications continuously.
          </p>
          <CodeBlock
            language="python"
            code={pythonApiScript}
          />
        </div>

        {/* Script 2: NSS Syslog Mapping */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-3">
          <h3 className="text-lg font-bold text-slate-200 font-mono">B. Zscaler NSS Syslog Custom Mapping Definition</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Audit standard logs frequently lack full URLs and HTTP methods because they occupy heavy storage. Apply the following raw configurations format to your Zscaler streaming profile to force endpoint URL mapping.
          </p>
          <CodeBlock
            language="bash"
            code={webEgressNssConfig}
          />
        </div>

        {/* Script 3: ServiceNow Ticket Generation */}
        <div className="bg-slate-900 border border-slate-800 rounded-sm p-6 shadow-sm space-y-3">
          <h3 className="text-lg font-bold text-slate-200 font-mono">C. Autonomous Shadow-IT Incident Escalator (Python / ServiceNow App)</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Automatically bridge discovery telemetry with corporate governance boards. If exfiltration volumes cross limits, this script triggers ServiceNow vendor tier evaluations.
          </p>
          <CodeBlock
            language="python"
            code={alertIntegrationWorkflow}
          />
        </div>
      </div>

    </PlaybookTemplate>
  );
}
