import React from 'react';
import { GeneratedHook } from '../types';
import { Copy, Trash2 } from 'lucide-react';

interface HistoryProps {
  hooks: GeneratedHook[];
  onClear: () => void;
  onDelete: (id: string) => void;
}

export const History: React.FC<HistoryProps> = ({ hooks, onClear, onDelete }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Saved Collection</h2>
        {hooks.length > 0 && (
            <button 
                onClick={onClear}
                className="text-sm text-red-500 hover:text-red-700 font-medium"
            >
                Clear All
            </button>
        )}
      </div>

      {hooks.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
          <p className="text-slate-400">No saved hooks yet. Start generating!</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {hooks.map((hook) => (
            <div key={hook.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm flex justify-between items-center group hover:border-thunder-200 transition-all">
              <div>
                <p className="text-slate-800 font-medium mb-1">{hook.text}</p>
                <span className="text-xs text-slate-400 uppercase tracking-wide">{hook.type} • {new Date(hook.timestamp).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                    onClick={() => copyToClipboard(hook.text)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg"
                >
                    <Copy size={18} />
                </button>
                <button 
                    onClick={() => onDelete(hook.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                >
                    <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};