import React, { useState } from 'react';
import { GeneratedHook } from '../types';
import { Copy, Check, Bookmark, Share2 } from 'lucide-react';

interface HookListProps {
  hooks: GeneratedHook[];
  onSave: (hook: GeneratedHook) => void;
}

export const HookList: React.FC<HookListProps> = ({ hooks, onSave }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSave = (hook: GeneratedHook) => {
    onSave(hook);
    setSavedIds(prev => new Set(prev).add(hook.id));
  };

  if (hooks.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 mt-8 pb-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <span className="text-2xl">🔥</span> Generated Viral Hooks
        </h3>
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{hooks.length} results</span>
      </div>
      
      <div className="grid gap-4">
        {hooks.map((hook, index) => (
          <div 
            key={hook.id}
            className="group relative bg-white border border-slate-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-all hover:border-thunder-400/50"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex justify-between items-start gap-4">
              <div className="flex-1">
                <div className="flex gap-2 mb-2">
                   <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border 
                    ${hook.type === 'viral' ? 'bg-red-50 text-red-600 border-red-100' : 
                      hook.type === 'emotional' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      hook.type === 'curiosity' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                      'bg-green-50 text-green-600 border-green-100'
                    }`}>
                    {hook.type}
                  </span>
                </div>
                <p className="text-lg font-medium text-slate-800 leading-snug">{hook.text}</p>
              </div>
              
              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => handleCopy(hook.text, hook.id)}
                  className={`p-2 rounded-lg transition-colors ${copiedId === hook.id ? 'bg-green-100 text-green-700' : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                  title="Copy to clipboard"
                >
                  {copiedId === hook.id ? <Check size={18} /> : <Copy size={18} />}
                </button>
                <button
                  onClick={() => handleSave(hook)}
                  className={`p-2 rounded-lg transition-colors ${savedIds.has(hook.id) ? 'bg-thunder-100 text-thunder-600' : 'bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600'}`}
                  title="Save Hook"
                >
                  <Bookmark size={18} fill={savedIds.has(hook.id) ? "currentColor" : "none"} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};