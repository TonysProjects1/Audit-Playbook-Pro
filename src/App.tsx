/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { EntraIdPlaybook } from './pages/EntraIdPlaybook';
import { AwsPlaybook } from './pages/AwsPlaybook';
import { ShadowItPlaybook } from './pages/ShadowItPlaybook';
import { WindowsPlaybook } from './pages/WindowsPlaybook';
import { NetworkAutomationPlaybook } from './pages/NetworkAutomationPlaybook';
import { SsoAutomationPlaybook } from './pages/SsoAutomationPlaybook';
import { EndpointAutomationPlaybook } from './pages/EndpointAutomationPlaybook';
import { CicdAutomationPlaybook } from './pages/CicdAutomationPlaybook';
import { OffboardingAutomationPlaybook } from './pages/OffboardingAutomationPlaybook';
import { VulnManagementAutomationPlaybook } from './pages/VulnManagementAutomationPlaybook';
import { CloudIamAutomationPlaybook } from './pages/CloudIamAutomationPlaybook';
import { SaasDlpAutomationPlaybook } from './pages/SaasDlpAutomationPlaybook';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/playbooks/entra-id" element={<EntraIdPlaybook />} />
          <Route path="/playbooks/aws" element={<AwsPlaybook />} />
          <Route path="/playbooks/shadow-it" element={<ShadowItPlaybook />} />
          <Route path="/playbooks/windows" element={<WindowsPlaybook />} />
          <Route path="/automation/network-security" element={<NetworkAutomationPlaybook />} />
          <Route path="/automation/sso-coverage" element={<SsoAutomationPlaybook />} />
          <Route path="/automation/endpoint-health" element={<EndpointAutomationPlaybook />} />
          <Route path="/automation/cicd-pipeline" element={<CicdAutomationPlaybook />} />
          <Route path="/automation/hr-offboarding" element={<OffboardingAutomationPlaybook />} />
          <Route path="/automation/vuln-management" element={<VulnManagementAutomationPlaybook />} />
          <Route path="/automation/cloud-iam" element={<CloudIamAutomationPlaybook />} />
          <Route path="/automation/saas-dlp" element={<SaasDlpAutomationPlaybook />} />
          {/* Fallback route for other playbooks */}
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center h-64 text-slate-500">
              <h2 className="text-xl font-semibold text-slate-900 mb-2">Page Not Found</h2>
              <p>This playbook is either under construction or does not exist.</p>
            </div>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

