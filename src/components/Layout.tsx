import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { CcpaSidebar } from './CcpaSidebar';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isCcpa = location.pathname.startsWith('/ccpa');

  return (
    <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden font-sans">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-slate-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-slate-200 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {isCcpa ? <CcpaSidebar onClose={() => setSidebarOpen(false)} /> : <Sidebar onClose={() => setSidebarOpen(false)} />}
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex flex-col border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex h-16 items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="text-sm font-semibold text-slate-800">
                Fortune 100 IT Audit Playbook
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600 shadow-sm">
                AF
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="px-4 lg:px-8 pb-3">
            <div className="inline-flex p-1 space-x-1 bg-slate-100/80 rounded-xl border border-slate-200/50">
              <Link 
                to="/" 
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${!isCcpa ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
              >
                General Audit
              </Link>
              <Link 
                to="/ccpa" 
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${isCcpa ? 'bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200/50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`}
              >
                CCPA Cybersecurity Audit
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="mx-auto max-w-5xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
