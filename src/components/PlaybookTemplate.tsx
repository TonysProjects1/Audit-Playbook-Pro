import { ReactNode } from 'react';
import { ExportButtons } from './ExportButtons';
import { LucideIcon } from 'lucide-react';

interface PlaybookTemplateProps {
  title: string;
  description: string;
  icon: LucideIcon;
  complexity?: 'Low' | 'Moderate' | 'High' | 'Critical';
  tools?: string;
  focus?: string;
  children: ReactNode;
}

export function PlaybookTemplate({ 
  title, 
  description, 
  icon: Icon, 
  complexity = 'Moderate',
  tools = 'Standard Audit Tools',
  focus = 'General Review',
  children 
}: PlaybookTemplateProps) {
  
  const getComplexityBars = () => {
    switch(complexity) {
      case 'Low': return (
        <div className="flex gap-1.5 mt-1">
          <div className="w-2.5 h-6 bg-emerald-500 rounded-sm shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
          <div className="w-2.5 h-6 bg-slate-700 rounded-sm"></div>
          <div className="w-2.5 h-6 bg-slate-700 rounded-sm"></div>
        </div>
      );
      case 'High': return (
        <div className="flex gap-1.5 mt-1">
          <div className="w-2.5 h-6 bg-orange-500 rounded-sm shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
          <div className="w-2.5 h-6 bg-orange-500 rounded-sm shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
          <div className="w-2.5 h-6 bg-orange-500 rounded-sm shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
        </div>
      );
      case 'Critical': return (
        <div className="flex gap-1.5 mt-1">
          <div className="w-2.5 h-6 bg-rose-500 rounded-sm shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
          <div className="w-2.5 h-6 bg-rose-500 rounded-sm shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
          <div className="w-2.5 h-6 bg-rose-500 rounded-sm shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
        </div>
      );
      default: return ( // Moderate
        <div className="flex gap-1.5 mt-1">
          <div className="w-2.5 h-6 bg-cyan-500 rounded-sm shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
          <div className="w-2.5 h-6 bg-cyan-500 rounded-sm shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
          <div className="w-2.5 h-6 bg-slate-700 rounded-sm"></div>
        </div>
      );
    }
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Icon className="h-8 w-8 text-cyan-500" />
            <h1 className="text-3xl font-bold tracking-tight text-slate-100 font-mono">
              {title}
            </h1>
          </div>
          <p className="text-lg text-slate-400 max-w-3xl">
            {description}
          </p>
        </div>
        <div className="shrink-0">
          <ExportButtons title={title} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Architecture Complexity</div>
          <div className="flex items-center gap-2">
            {getComplexityBars()}
            <span className="text-sm font-semibold text-slate-100 ml-2 mt-1">{complexity}</span>
          </div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Primary Tools / Scope</div>
          <div className="text-lg font-medium text-slate-100">{tools}</div>
        </div>
        <div className="bg-slate-900 p-5 rounded-sm border border-slate-800 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Alerting / Audit Focus</div>
          <div className="text-lg font-medium text-slate-100 text-rose-400">{focus}</div>
        </div>
      </div>

      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}
