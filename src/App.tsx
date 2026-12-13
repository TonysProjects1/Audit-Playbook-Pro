/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { NetworkPlaybook } from './pages/NetworkPlaybook';
import { EntraIdPlaybook } from './pages/EntraIdPlaybook';
import { AwsPlaybook } from './pages/AwsPlaybook';
import { ShadowItPlaybook } from './pages/ShadowItPlaybook';
import { WindowsPlaybook } from './pages/WindowsPlaybook';
import { GcpPlaybook } from './pages/GcpPlaybook';
import { LinuxPlaybook } from './pages/LinuxPlaybook';
import { DatabasePlaybook } from './pages/DatabasePlaybook';
import { SnowflakePlaybook } from './pages/SnowflakePlaybook';
import { ZeroTrustPlaybook } from './pages/ZeroTrustPlaybook';
import { AuditTemplates } from './pages/AuditTemplates';
import { NetworkAutomationPlaybook } from './pages/NetworkAutomationPlaybook';
import { KubernetesPlaybook } from './pages/KubernetesPlaybook';
import { TerraformPlaybook } from './pages/TerraformPlaybook';
import { SaaSPlaybook } from './pages/SaaSPlaybook';
import { CICDPlaybook } from './pages/CICDPlaybook';
import { MainframePlaybook } from './pages/MainframePlaybook';
import { LegacySystemsPlaybook } from './pages/LegacySystemsPlaybook';
import { APISecurityPlaybook } from './pages/APISecurityPlaybook';
import { GeneralPlaybook } from './pages/GeneralPlaybook';
import { StrategyPlaybook } from './pages/StrategyPlaybook';
import { OTPlaybook } from './pages/OTPlaybook';
import { UARAutomationPlaybook } from './pages/UARAutomationPlaybook';
import { IaCDriftAutomationPlaybook } from './pages/IaCDriftAutomationPlaybook';
import { ThirdPartyRiskAutomationPlaybook } from './pages/ThirdPartyRiskAutomationPlaybook';
import { SecretScanningAutomationPlaybook } from './pages/SecretScanningAutomationPlaybook';
import { PAMAutomationPlaybook } from './pages/PAMAutomationPlaybook';
import { SsoAutomationPlaybook } from './pages/SsoAutomationPlaybook';
import { SsoReconciliationPlaybook } from './pages/SsoReconciliationPlaybook';
import { EndpointAutomationPlaybook } from './pages/EndpointAutomationPlaybook';
import { CicdAutomationPlaybook } from './pages/CicdAutomationPlaybook';
import { OffboardingAutomationPlaybook } from './pages/OffboardingAutomationPlaybook';
import { IdentityTerminationAutomationPlaybook } from './pages/IdentityTerminationAutomationPlaybook';
import { VulnManagementAutomationPlaybook } from './pages/VulnManagementAutomationPlaybook';
import { CloudIamAutomationPlaybook } from './pages/CloudIamAutomationPlaybook';
import { SaasDlpAutomationPlaybook } from './pages/SaasDlpAutomationPlaybook';
import { AutomationGuidancePlaybook } from './pages/AutomationGuidancePlaybook';
import { ZscalerPlaybook } from './pages/ZscalerPlaybook';
import { CcpaDashboard } from './pages/CcpaDashboard';
import { CcpaAccessPlaybook } from './pages/CcpaAccessPlaybook';
import { CcpaDataProtectionPlaybook } from './pages/CcpaDataProtectionPlaybook';
import { CcpaInfrastructurePlaybook } from './pages/CcpaInfrastructurePlaybook';
import { CcpaMonitoringPlaybook } from './pages/CcpaMonitoringPlaybook';
import { CcpaIncidentPlaybook } from './pages/CcpaIncidentPlaybook';
import { CcpaTrainingPlaybook } from './pages/CcpaTrainingPlaybook';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/playbooks/strategy" element={<StrategyPlaybook />} />
          <Route path="/playbooks/general" element={<GeneralPlaybook />} />
          <Route path="/playbooks/network" element={<NetworkPlaybook />} />
          <Route path="/playbooks/entra-id" element={<EntraIdPlaybook />} />
          <Route path="/playbooks/aws" element={<AwsPlaybook />} />
          <Route path="/playbooks/gcp" element={<GcpPlaybook />} />
          <Route path="/playbooks/kubernetes" element={<KubernetesPlaybook />} />
          <Route path="/playbooks/terraform" element={<TerraformPlaybook />} />
          <Route path="/playbooks/zscaler" element={<ZscalerPlaybook />} />
          <Route path="/playbooks/snowflake" element={<SnowflakePlaybook />} />
          <Route path="/playbooks/saas" element={<SaaSPlaybook />} />
          <Route path="/playbooks/cicd" element={<CICDPlaybook />} />
          <Route path="/playbooks/mainframe" element={<MainframePlaybook />} />
          <Route path="/playbooks/legacy-systems" element={<LegacySystemsPlaybook />} />
          <Route path="/playbooks/api-security" element={<APISecurityPlaybook />} />
          <Route path="/playbooks/ot" element={<OTPlaybook />} />
          <Route path="/playbooks/linux" element={<LinuxPlaybook />} />
          <Route path="/playbooks/databases" element={<DatabasePlaybook />} />
          <Route path="/playbooks/zero-trust" element={<ZeroTrustPlaybook />} />
          <Route path="/playbooks/shadow-it" element={<ShadowItPlaybook />} />
          <Route path="/playbooks/windows" element={<WindowsPlaybook />} />
          <Route path="/templates" element={<AuditTemplates />} />
          <Route path="/automation/guidance" element={<AutomationGuidancePlaybook />} />
          <Route path="/automation/network-security" element={<NetworkAutomationPlaybook />} />
          <Route path="/automation/uar" element={<UARAutomationPlaybook />} />
          <Route path="/automation/iac-drift" element={<IaCDriftAutomationPlaybook />} />
          <Route path="/automation/third-party-risk" element={<ThirdPartyRiskAutomationPlaybook />} />
          <Route path="/automation/secret-scanning" element={<SecretScanningAutomationPlaybook />} />
          <Route path="/automation/pam-jit" element={<PAMAutomationPlaybook />} />
          <Route path="/automation/sso-coverage" element={<SsoAutomationPlaybook />} />
          <Route path="/automation/sso-reconciliation" element={<SsoReconciliationPlaybook />} />
          <Route path="/automation/endpoint-health" element={<EndpointAutomationPlaybook />} />
          <Route path="/automation/cicd-pipeline" element={<CicdAutomationPlaybook />} />
          <Route path="/automation/hr-offboarding" element={<OffboardingAutomationPlaybook />} />
          <Route path="/automation/identity-termination" element={<IdentityTerminationAutomationPlaybook />} />
          <Route path="/automation/vuln-management" element={<VulnManagementAutomationPlaybook />} />
          <Route path="/automation/cloud-iam" element={<CloudIamAutomationPlaybook />} />
          <Route path="/automation/saas-dlp" element={<SaasDlpAutomationPlaybook />} />
          
          {/* CCPA Routes */}
          <Route path="/ccpa" element={<CcpaDashboard />} />
          <Route path="/ccpa/access" element={<CcpaAccessPlaybook />} />
          <Route path="/ccpa/data-protection" element={<CcpaDataProtectionPlaybook />} />
          <Route path="/ccpa/infrastructure" element={<CcpaInfrastructurePlaybook />} />
          <Route path="/ccpa/monitoring" element={<CcpaMonitoringPlaybook />} />
          <Route path="/ccpa/incident-response" element={<CcpaIncidentPlaybook />} />
          <Route path="/ccpa/training-vendors" element={<CcpaTrainingPlaybook />} />

          {/* Fallback route for other playbooks */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
              <h2 className="text-xl font-semibold text-slate-100 mb-2 font-mono">Page Not Found</h2>
              <p>This playbook is either under construction or does not exist.</p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

