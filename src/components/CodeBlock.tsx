import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'sql' }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-sm border border-slate-800 bg-slate-950/50 flex flex-col mt-4">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/50">
        <span className="text-xs font-mono text-slate-500 uppercase">{language}</span>
        <button
          onClick={handleCopy}
          className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5"
          title="Copy to clipboard"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          <span className="text-xs font-mono">{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="text-sm font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap w-full">
          {code}
        </pre>
      </div>
    </div>
  );
}
