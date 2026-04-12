import { NavLink } from 'react-router-dom';
import { 
  ShieldAlert, 
  LayoutDashboard,
  Key,
  Database,
  Network,
  Activity,
  AlertTriangle,
  GraduationCap,
  X
} from 'lucide-react';

const ccpaNavigation = [
  { name: 'CCPA Dashboard', href: '/ccpa', icon: LayoutDashboard },
  { name: 'Authentication & Access', href: '/ccpa/access', icon: Key },
  { name: 'Data Protection & Inventory', href: '/ccpa/data-protection', icon: Database },
  { name: 'Infrastructure & Network', href: '/ccpa/infrastructure', icon: Network },
  { name: 'Monitoring & Defenses', href: '/ccpa/monitoring', icon: Activity },
  { name: 'Incident & Continuity', href: '/ccpa/incident-response', icon: AlertTriangle },
  { name: 'Training & Vendor Mgmt', href: '/ccpa/training-vendors', icon: GraduationCap },
];

export function CcpaSidebar({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-indigo-600" />
          <span className="text-lg font-bold tracking-tight text-slate-900">CCPA Audit</span>
        </div>
        <button onClick={onClose} className="lg:hidden text-slate-500">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Section 7123 Playbooks
          </div>
          {ccpaNavigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.href === '/ccpa'}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                  {item.name}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="border-t border-slate-200 p-4">
        <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
          <h4 className="text-sm font-medium text-slate-900">CCPA Compliance</h4>
          <p className="mt-1 text-xs text-slate-500">
            Mapped to California Privacy Protection Agency (CPPA) Section 7123.
          </p>
        </div>
      </div>
    </div>
  );
}
