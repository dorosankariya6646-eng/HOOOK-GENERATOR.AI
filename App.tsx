import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { HookList } from './components/HookList';
import { History } from './components/History';
import { generateHooks } from './services/gemini';
import { User, HookParams, GeneratedHook, ViewState, CATEGORIES, AGE_GROUPS, VIDEO_TYPES, PLATFORMS, LENGTHS, LANGUAGES } from './types';
import { Zap, Layout, Clock, LogOut, Loader2, Sparkles, Sliders } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [generatedHooks, setGeneratedHooks] = useState<GeneratedHook[]>([]);
  const [savedHooks, setSavedHooks] = useState<GeneratedHook[]>([]);
  const [view, setView] = useState<ViewState>('generator');
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [params, setParams] = useState<HookParams>({
    topic: '',
    category: '',
    ageGroup: '',
    videoType: '',
    platform: '',
    length: '',
    language: ''
  });

  const [customCategory, setCustomCategory] = useState('');

  // Load user from local storage (simulate session)
  useEffect(() => {
    const storedUser = localStorage.getItem('hookGenUser');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedHooks = localStorage.getItem('savedHooks');
    if (storedHooks) setSavedHooks(JSON.parse(storedHooks));
  }, []);

  useEffect(() => {
    localStorage.setItem('savedHooks', JSON.stringify(savedHooks));
  }, [savedHooks]);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('hookGenUser', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('hookGenUser');
    setGeneratedHooks([]);
  };

  const handleGenerate = async () => {
    // Validation
    if (!params.language) {
      setError("Please select a language first.");
      return;
    }
    if (!params.topic) {
      setError("Please enter a topic.");
      return;
    }
    setError(null);
    setLoading(true);
    setGeneratedHooks([]);

    try {
      const finalCategory = params.category === 'Custom' ? customCategory : params.category;
      
      const hooks = await generateHooks({
        ...params,
        category: finalCategory
      });
      setGeneratedHooks(hooks);
    } catch (err) {
      setError("Failed to generate hooks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const saveHook = (hook: GeneratedHook) => {
    if (!savedHooks.find(h => h.id === hook.id)) {
      setSavedHooks([hook, ...savedHooks]);
    }
  };

  const deleteSavedHook = (id: string) => {
    setSavedHooks(savedHooks.filter(h => h.id !== id));
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('generator')}>
            <div className="bg-thunder-400 p-1.5 rounded-lg shadow-sm">
               <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">Hook<span className="text-slate-500 font-light">Generator</span></h1>
          </div>
          
          <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-full">
            <button 
              onClick={() => setView('generator')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${view === 'generator' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Generator
            </button>
            <button 
              onClick={() => setView('history')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${view === 'history' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Saved <span className="text-xs bg-slate-200 px-1.5 rounded-full">{savedHooks.length}</span>
            </button>
          </nav>

          <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-slate-900 transition-colors" title="Logout">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {view === 'generator' ? (
          <>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Ready to go viral?</h2>
              <p className="text-slate-500">Configure your parameters to generate high-retention hooks.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8">
              {/* Form Section */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-24">
                  <div className="space-y-5">
                    
                    {/* Language - Mandatory First */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Language <span className="text-red-500">*</span></label>
                      <select 
                        value={params.language}
                        onChange={(e) => setParams({...params, language: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5 font-medium"
                      >
                        <option value="">Select Language</option>
                        {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                      </select>
                    </div>

                    {/* Topic */}
                    <div>
                       <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Topic</label>
                       <input 
                          type="text" 
                          placeholder="e.g. AI tools for productivity"
                          className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5"
                          value={params.topic}
                          onChange={(e) => setParams({...params, topic: e.target.value})}
                       />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Category</label>
                      <select 
                        value={params.category}
                        onChange={(e) => setParams({...params, category: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-sm rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5"
                      >
                        <option value="">Select Category</option>
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      {params.category === 'Custom' && (
                        <input 
                          type="text"
                          placeholder="Enter category..."
                          className="mt-2 w-full bg-white border border-slate-200 text-sm rounded-lg p-2"
                          value={customCategory}
                          onChange={(e) => setCustomCategory(e.target.value)}
                        />
                      )}
                    </div>

                    {/* Compact Grid for Selects */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Age Group</label>
                            <select 
                                value={params.ageGroup}
                                onChange={(e) => setParams({...params, ageGroup: e.target.value})}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5"
                            >
                                <option value="">Select</option>
                                {AGE_GROUPS.map(a => <option key={a} value={a}>{a}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Platform</label>
                            <select 
                                value={params.platform}
                                onChange={(e) => setParams({...params, platform: e.target.value})}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5"
                            >
                                <option value="">Select</option>
                                {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                         <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Type</label>
                            <select 
                                value={params.videoType}
                                onChange={(e) => setParams({...params, videoType: e.target.value})}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5"
                            >
                                <option value="">Select</option>
                                {VIDEO_TYPES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                         <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Length</label>
                            <select 
                                value={params.length}
                                onChange={(e) => setParams({...params, length: e.target.value})}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 text-xs rounded-lg focus:ring-thunder-500 focus:border-thunder-500 block p-2.5"
                            >
                                <option value="">Select</option>
                                {LENGTHS.map(l => <option key={l} value={l}>{l}</option>)}
                            </select>
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-xs">{error}</p>}

                    <button
                      onClick={handleGenerate}
                      disabled={loading}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-slate-900/10 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="animate-spin" size={20} />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Sparkles size={20} className="text-thunder-400" />
                          Generate Hooks
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="lg:col-span-8">
                {generatedHooks.length > 0 ? (
                  <HookList hooks={generatedHooks} onSave={saveHook} />
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 rounded-2xl min-h-[400px]">
                    <div className="bg-slate-50 p-4 rounded-full mb-4">
                      <Sliders className="w-8 h-8 text-slate-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">No hooks generated yet</h3>
                    <p className="text-slate-500 max-w-sm mt-2">
                      Fill in the parameters on the left and hit generate to see magic happen.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <History 
            hooks={savedHooks} 
            onClear={() => setSavedHooks([])} 
            onDelete={deleteSavedHook} 
          />
        )}
      </main>
    </div>
  );
}