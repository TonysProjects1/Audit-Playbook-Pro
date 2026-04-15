import { Hexagon, ShieldAlert, Lock, Server, Info, FileText, Download, CheckCircle2, Target } from 'lucide-react';

export function KubernetesPlaybook() {
  return (
    <div className="space-y-8 pb-12">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Hexagon className="h-8 w-8 text-blue-500" />
          <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">Kubernetes & Container Security</h1>
        </div>
        <p className="text-lg text-slate-400 max-w-3xl">
          Audit procedures for Kubernetes clusters (EKS, AKS, GKE) and containerized environments. Focuses on RBAC, Pod Security, and Network Policies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Inherent Risk Rating</div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-red-500"></div>
            <span className="text-xl font-semibold text-slate-100">High</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Threat Vectors</div>
          <div className="text-lg font-medium text-slate-100">Container Escape, API Abuse</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Testing Methodology</div>
          <div className="text-lg font-medium text-slate-100">API Query & Manifest Review</div>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <Info className="h-6 w-6 text-slate-400" />
          <h2 className="text-xl font-bold text-slate-100 font-mono">Platform Overview</h2>
        </div>
        <div className="space-y-4 text-sm text-slate-400">
          <p>
            Kubernetes (K8s) is the de facto standard for container orchestration. Security relies on securing the control plane (API server), the worker nodes (Kubelet), and the workloads (Pods).
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-100 border-b border-slate-800 pb-2 font-mono">Deep Dive Testing Procedures</h2>
        
        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <ShieldAlert className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">1. API Server & Control Plane</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>API Server Access:</strong> Ensure the K8s API server (TCP 443 or TCP 6443) is not exposed to the public internet (0.0.0.0/0). It should be restricted to internal management subnets or accessed via VPN/Bastion.</li>
                <li><strong>Anonymous Auth:</strong> Verify `--anonymous-auth=false` is set on the API server to prevent unauthenticated requests.</li>
                <li><strong>Kubelet Security:</strong> Ensure the Kubelet API (TCP 10250) requires authentication and authorization (`--authorization-mode=Webhook`). Disable the read-only port (TCP 10255).</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-sm border border-slate-800 shadow-sm overflow-hidden">
          <div className="border-b border-slate-800 bg-slate-950 px-6 py-4 flex items-center gap-3">
            <Lock className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold text-slate-100 font-mono">2. Pod Security & RBAC</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-slate-950 p-4 rounded-sm border border-slate-800">
              <ul className="space-y-2 text-sm text-slate-400 list-disc pl-5">
                <li><strong>Pod Security Admission (PSA):</strong> Verify PSA is enforcing the "Restricted" profile to prevent privileged containers, hostNetwork access, and root user execution.</li>
                <li><strong>RBAC Review:</strong> Audit `ClusterRoleBindings`. Ensure `cluster-admin` is strictly limited. Look for overly permissive roles granting `secrets` access or `pod/exec` permissions.</li>
                <li><strong>Network Policies:</strong> Verify default-deny NetworkPolicies are applied to all namespaces to restrict East-West pod-to-pod communication.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
