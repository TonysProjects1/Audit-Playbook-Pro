import { Hexagon, ShieldAlert, Lock, Server, Info, FileText, Download, CheckCircle2, Target, Network, Code, Activity } from 'lucide-react';

export function KubernetesPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Hexagon className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Kubernetes & Container Security</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Deep-dive continuous auditing procedures for Kubernetes clusters (EKS, AKS, GKE) and containerized environments. Focuses on programmatic extraction of RBAC, Pod Security Admission (PSA), and Network Policies.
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
          <div className="text-lg font-medium text-slate-100">Container Escape, API Abuse</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">kubectl, Manifest Review</div>
        </div>
      </div>

      {/* Platform Overview */}
      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview: Kubernetes (K8s)</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            <strong>What it is:</strong> Kubernetes is the de facto standard for container orchestration. Whether managed (AWS EKS, Azure AKS, Google GKE) or self-hosted, it abstracts the underlying infrastructure to deploy, scale, and manage containerized applications.
          </p>
          <p>
            <strong>Auditor Context:</strong> Kubernetes is essentially a massive, distributed API. Security relies on securing the <strong>Control Plane</strong> (API server, etcd), the <strong>Worker Nodes</strong> (Kubelet), and the <strong>Workloads</strong> (Pods). Because K8s is declarative (infrastructure as code), audits should focus on querying the API state and reviewing YAML manifests rather than logging into servers.
          </p>
          <p>
            <strong>Common Risks:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Exposed API Servers:</strong> The K8s API server exposed to the public internet without IP allowlisting, vulnerable to credential stuffing or unauthenticated access.</li>
            <li><strong>Over-permissive RBAC:</strong> Service Accounts mounted inside pods with `cluster-admin` privileges. If the pod is compromised, the attacker owns the entire cluster.</li>
            <li><strong>Privileged Containers:</strong> Pods running as `root` or with `privileged: true`, allowing attackers to escape the container boundary and compromise the underlying worker node host.</li>
            <li><strong>Flat Networks:</strong> Lack of Network Policies, allowing any pod to communicate with any other pod (East-West traffic), facilitating lateral movement.</li>
          </ul>
        </div>
      </div>

      {/* Deep Dive: Testing Strategy */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        {/* 1. API Server & Control Plane */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Server className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. API Server & Control Plane Security</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure the core Kubernetes API is not exposed to unauthenticated users or the public internet.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Query the API server configuration to verify anonymous authentication is disabled and network access is restricted.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Verify <code>--anonymous-auth=false</code> is set on the API server to prevent unauthenticated requests.</li>
                <li>Ensure the Kubelet API (TCP 10250) requires authentication and authorization (<code>--authorization-mode=Webhook</code>). Disable the read-only port (TCP 10255).</li>
                <li>For managed services (EKS/AKS/GKE), verify the API endpoint is set to "Private" or has strict IP allowlisting (CIDR blocks) applied.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">kubectl Commands:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Check API server pod configuration (if self-hosted/kubeadm)<br/>
                kubectl get pods -n kube-system -l component=kube-apiserver -o yaml | grep anonymous-auth<br/><br/>
                # Attempt an unauthenticated request to the API server (Should return 401/403)<br/>
                curl -k https://&lt;api-server-ip&gt;:6443/api
              </code>
            </div>
          </div>
        </div>

        {/* 2. RBAC & Service Accounts */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. RBAC & Service Accounts</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Identify over-privileged users and Service Accounts (SAs) that could be abused to compromise the cluster.
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Extract and analyze ClusterRoleBindings and RoleBindings to find accounts with `cluster-admin`, `secrets` access, or `pod/exec` permissions.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Extract all subjects bound to the <code>cluster-admin</code> ClusterRole. This is the K8s equivalent of Domain Admin.</li>
                <li>Identify roles that grant verbs like <code>get</code> or <code>list</code> on the <code>secrets</code> resource.</li>
                <li>Identify roles granting the <code>create</code> verb on <code>pods/exec</code>, which allows users to drop into a shell inside a running container.</li>
                <li>Verify that <code>automountServiceAccountToken: false</code> is set on pods that do not need to communicate with the K8s API.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">kubectl Commands:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Find all users/groups/SAs with cluster-admin privileges<br/>
                kubectl get clusterrolebinding -o jsonpath='&#123;range .items[?(@.roleRef.name=="cluster-admin")]&#125;&#123;.subjects[*].name&#125;&#123;"\n"&#125;&#123;end&#125;'<br/><br/>
                # Check if a specific pod automounts the SA token<br/>
                kubectl get pod &lt;pod-name&gt; -o yaml | grep automountServiceAccountToken
              </code>
            </div>
          </div>
        </div>

        {/* 3. Pod Security & Workload Isolation */}
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">3. Pod Security Admission (PSA)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-400">
                <strong>Audit Objective:</strong> Ensure containers cannot escalate privileges to compromise the underlying worker node (Container Escape).
              </p>
              <p className="text-sm text-slate-400">
                <strong>Approach:</strong> Verify that Pod Security Admission (PSA) is enforcing the "Restricted" or "Baseline" profile at the namespace level.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">Technical Test Steps:</h4>
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li>Check namespace labels for <code>pod-security.kubernetes.io/enforce: restricted</code>.</li>
                <li>Review workload YAML manifests (Deployments/Pods) for the <code>securityContext</code> block.</li>
                <li>Verify <code>privileged: false</code>, <code>allowPrivilegeEscalation: false</code>, and <code>runAsNonRoot: true</code>.</li>
                <li>Ensure containers are not mounting the host network (<code>hostNetwork: false</code>) or sensitive host paths (like <code>/var/run/docker.sock</code>).</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-2 text-sm">kubectl Commands:</h4>
              <code className="block p-3 bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner break-all mb-3">
                # Check PSA enforcement labels on all namespaces<br/>
                kubectl get namespaces --show-labels | grep pod-security<br/><br/>
                # Find pods running as privileged<br/>
                kubectl get pods --all-namespaces -o jsonpath='&#123;.items[?(@.spec.containers[*].securityContext.privileged==true)].metadata.name&#125;'
              </code>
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
          The following configurations represent critical security baselines for Kubernetes. Deviations must be formally risk-accepted by leadership.
        </p>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-start gap-4">
            <div className="flex-shrink-0 mt-1">
              <div className="h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30">
                <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Network Policies (Microsegmentation)</h3>
              <p className="text-sm text-slate-400 mb-3">
                By default, Kubernetes allows all pods to communicate with all other pods. A "Default Deny" NetworkPolicy must be applied to every namespace, explicitly allowlisting only required ingress and egress traffic.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Run <code>kubectl get networkpolicies --all-namespaces</code>. Verify that every namespace has a policy that selects all pods (<code>podSelector: &#123;&#125;</code>) and leaves the ingress/egress rules empty, effectively denying all traffic not explicitly allowed by other policies.</p>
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
              <h3 className="text-lg font-semibold text-slate-100 mb-1 font-mono">Immutable Containers & Image Scanning</h3>
              <p className="text-sm text-slate-400 mb-3">
                Containers should be treated as ephemeral and immutable. The root filesystem should be mounted as read-only to prevent attackers from downloading malware or modifying application code at runtime.
              </p>
              <div className="bg-slate-950 border border-slate-800 rounded-sm p-3 mb-3">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1"><Target className="h-3 w-3" /> Audit / Testing Procedure:</span>
                <p className="text-sm text-slate-400 mt-1">Review pod <code>securityContext</code> for <code>readOnlyRootFilesystem: true</code>. Verify that a CI/CD pipeline step exists to scan container images for CVEs (using tools like Trivy or Clair) before they are pushed to the registry, and an admission controller (like OPA Gatekeeper) blocks the deployment of images with critical vulnerabilities.</p>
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
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Native Auditing</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>K8s Audit Logs:</strong> Ensure API server audit logging is enabled. This logs every request to the API server (who did what, when). These logs must be forwarded to a SIEM.</li>
              <li><strong>Cloud Provider Logs:</strong> For managed K8s (EKS/AKS/GKE), ensure control plane logging is enabled in the cloud console (e.g., AWS CloudWatch for EKS).</li>
            </ul>
          </div>

          <div className="bg-slate-900 p-6 rounded-sm border border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30">
                <Download className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 font-mono">Open-Source Tools</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><strong>Kube-bench:</strong> Checks whether Kubernetes is deployed securely by running the checks documented in the CIS Kubernetes Benchmark.</li>
              <li><strong>Trivy:</strong> A comprehensive and versatile security scanner for container images, file systems, and Git repositories.</li>
              <li><strong>Polaris:</strong> Runs a variety of checks to ensure that Kubernetes pods and controllers are configured using best practices (e.g., resource limits, security contexts).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
