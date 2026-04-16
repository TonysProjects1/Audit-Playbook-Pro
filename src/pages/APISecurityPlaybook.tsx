import { Webhook, ShieldAlert, Lock, Info, FileText, Download, CheckCircle2, Target, Search, Database, Activity, Code } from 'lucide-react';

export function APISecurityPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Webhook className="h-8 w-8 text-pink-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">API Security & Discovery</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for discovering, inventorying, and securing APIs (REST, GraphQL, gRPC). Focuses on shadow APIs, BOLA/IDOR vulnerabilities, and schema validation.
        </p>
      </div>

      {/* Quick Stats / Risk Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-100">Critical</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Shadow APIs, BOLA (IDOR)</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">Traffic Analysis, Fuzzing</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: API Ecosystems</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Modern applications have shifted from monolithic architectures to microservices and API-first designs. APIs (Application Programming Interfaces) are the connective tissue of the internet, powering web apps, mobile apps, and B2B integrations via REST, GraphQL, and gRPC.
          </p>
          <p>
            <strong>Auditor Context:</strong> You cannot secure what you do not know exists. API security audits must start with <strong>Discovery</strong>. Developers frequently spin up undocumented APIs ("Shadow APIs") or leave deprecated versions running ("Zombie APIs"). Once discovered, testing must focus on business logic flaws (like BOLA) which automated scanners frequently miss.
          </p>
          <p>
            <strong>Common Risks (OWASP API Top 10):</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Broken Object Level Authorization (BOLA):</strong> Also known as IDOR. An attacker substitutes the ID of their own resource in the API call with the ID of a resource belonging to another user.</li>
            <li><strong>Shadow & Zombie APIs:</strong> Undocumented endpoints (e.g., <code>/api/v1/users</code> left active after migrating to <code>v2</code>) that lack modern security controls.</li>
            <li><strong>Excessive Data Exposure:</strong> APIs returning full database objects to the client, relying on the frontend to filter out sensitive data (e.g., returning password hashes or PII in a profile fetch).</li>
            <li><strong>Mass Assignment:</strong> APIs blindly binding client-provided JSON payloads to internal data models, allowing attackers to update fields they shouldn't (e.g., <code>"isAdmin": true</code>).</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        {/* 1. API Discovery & Inventory */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Search className="h-6 w-6 text-pink-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. API Discovery & Inventory (Shadow APIs)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Map the entire attack surface by discovering undocumented, deprecated, or hidden API endpoints that bypass the official API Gateway.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Combine passive traffic analysis, OSINT, and active fuzzing to build a comprehensive API inventory.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Passive Discovery:</strong> Proxy web application traffic through Burp Suite or OWASP ZAP. Map all endpoints called by the frontend (SPAs heavily rely on APIs).</li>
                <li><strong>Mobile App Decompilation:</strong> Download the company's Android APK, decompile it using <code>apktool</code>, and grep for hardcoded API endpoints and staging URLs.</li>
                <li><strong>Active Fuzzing:</strong> Use tools like <code>ffuf</code> or <code>kiterunner</code> to brute-force common API paths (e.g., <code>/api/v1</code>, <code>/api/v2</code>, <code>/graphql</code>, <code>/swagger.json</code>).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Discovery Commands:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Fuzz for hidden API directories using ffuf<br/>
                ffuf -w /path/to/api-wordlist.txt -u https://api.target.com/FUZZ -mc 200,401,403<br/><br/>
                # Extract endpoints from a decompiled APK<br/>
                grep -roE "https?://[a-zA-Z0-9./?=_-]*" /path/to/decompiled/apk | grep "api"<br/><br/>
                # Search for exposed OpenAPI/Swagger definitions<br/>
                ffuf -w swagger-paths.txt -u https://target.com/FUZZ
              </code>
            </div>
          </div>
        </div>

        {/* 2. Broken Object Level Authorization (BOLA) */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Broken Object Level Authorization (BOLA/IDOR)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Verify that the API strictly enforces authorization checks at the object level, ensuring users can only access data they own.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Create two distinct test accounts (User A and User B). Capture API requests from User A and replay them using User B's authentication token, but targeting User A's resource IDs.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Identify API endpoints that take an ID in the path or query string (e.g., <code>GET /api/v1/users/12345/financials</code>).</li>
                <li>Authenticate as User A (ID: 12345) and capture the valid request.</li>
                <li>Authenticate as User B (ID: 67890) and obtain User B's JWT or session token.</li>
                <li>Replay the request for <code>/api/v1/users/12345/financials</code>, but inject <strong>User B's</strong> token in the Authorization header.</li>
                <li>If the API returns a <code>200 OK</code> with User A's data, the API is vulnerable to BOLA. It should return a <code>403 Forbidden</code> or <code>404 Not Found</code>.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Testing Example (cURL):</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Attempting to access User A's data (ID: 1001) using User B's Token<br/>
                curl -X GET https://api.target.com/v1/accounts/1001/statements \<br/>
                &nbsp;&nbsp;-H "Authorization: Bearer &lt;USER_B_JWT_TOKEN&gt;" \<br/>
                &nbsp;&nbsp;-H "Accept: application/json"
              </code>
            </div>
          </div>
        </div>

        {/* 3. Mass Assignment & Data Exposure */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Database className="h-6 w-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Mass Assignment & Excessive Data Exposure</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure APIs only accept expected fields during updates (preventing Mass Assignment) and only return necessary fields to the client (preventing Data Exposure).
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Inspect JSON responses for sensitive hidden fields. Inject unexpected fields into PUT/POST/PATCH requests to see if the backend blindly accepts them.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Data Exposure:</strong> Call a <code>GET /profile</code> endpoint. Check the raw JSON response. Does it include fields like <code>passwordHash</code>, <code>ssn</code>, or <code>internalRole</code> that are simply hidden by the frontend UI?</li>
                <li><strong>Mass Assignment:</strong> Capture a <code>PUT /profile</code> request used to update a user's name.</li>
                <li>Inject additional, unauthorized fields into the JSON payload, such as <code>"role": "admin"</code>, <code>"isAdmin": true</code>, or <code>"balance": 99999</code>.</li>
                <li>Send the request. If the backend framework automatically binds the entire JSON payload to the database model without a strict allowlist, the privilege escalation will succeed.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Corpus of Best Practices */}
      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-3 mb-4 border-b border-slate-800 pb-2">
          <ShieldAlert className="h-6 w-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-slate-100 font-mono">Corpus of Best Practices</h2>
        </div>
        <p className="text-sm text-slate-400 mb-6">
          The following configurations represent critical security baselines for API ecosystems. Deviations must be formally risk-accepted by leadership.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">API Gateway & Centralized Inventory</h3>
              <p className="text-sm text-slate-400 mb-3">
                All APIs must be routed through a centralized API Gateway (e.g., Kong, Apigee, AWS API Gateway). Direct access to backend microservices must be blocked at the network level. The Gateway serves as the single source of truth for the API inventory.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Review the API Gateway configuration. Verify that it enforces authentication (e.g., validating JWT signatures), rate limiting, and logging for all registered routes. Attempt to bypass the gateway by accessing the backend service IPs directly.</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Strict Schema Validation</h3>
              <p className="text-sm text-slate-400 mb-3">
                APIs must enforce strict schema validation based on an OpenAPI/Swagger specification. The API should reject any request containing unexpected parameters, headers, or JSON fields (mitigating Mass Assignment).
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Send a POST request with an invalid data type (e.g., a string where an integer is expected) or an extra, undefined field. The API Gateway or application framework must reject the request with a <code>400 Bad Request</code> before it reaches business logic.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reporting & Tools */}
      <div className="mt-12 space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Reporting & Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Dynamic Testing (DAST)</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>Burp Suite Professional:</strong> The industry standard for manual API testing. Use the "Autorize" extension to automate BOLA/IDOR testing across different privilege levels.</li>
              <li><strong>Postman:</strong> Essential for interacting with APIs. Auditors should request a Postman Collection from developers to establish a baseline of "known good" requests before fuzzing.</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <Code className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Discovery & Fuzzing</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>Kiterunner:</strong> An API discovery tool that excels at finding endpoints by using Swagger specifications and large datasets of common API routes.</li>
              <li><strong>ffuf (Fuzz Faster U Fool):</strong> A fast web fuzzer written in Go, perfect for brute-forcing hidden API directories and parameters.</li>
              <li><strong>OWASP ZAP:</strong> Includes an OpenAPI add-on that can automatically spider and active-scan an API if provided with a Swagger definition file.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
