import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GAME_CONFIG } from '../config';
import { CategoryView } from './CategoryView';
import { Menu, X, Filter, Zap } from 'lucide-react';

export function MainApp() {
  const [showOnlyNew, setShowOnlyNew] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentVersion = GAME_CONFIG.info.version;

  const displayCategories = useMemo(() => {
    let cats = [...GAME_CONFIG.categories].sort((a, b) => a.order - b.order);

    if (showOnlyNew) {
      cats = cats.map(cat => {
        const isCatNew = cat.version === currentVersion;
        const newFrames = cat.frames.filter(f => f.version === currentVersion);
        
        return {
          ...cat,
          // If the category itself is marked as new, we show all its frames (or just new ones? Let's show all frames for context if the whole category is new)
          // Actually, let's just filter frames to only new ones if they specifically asked for 'new stuff'
          frames: isCatNew ? cat.frames : newFrames
        };
      }).filter(cat => cat.version === currentVersion || cat.frames.length > 0);
    }

    return cats;
  }, [showOnlyNew, currentVersion]);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-300 font-sans selection:bg-yellow-500/30 selection:text-yellow-100">
      {/* Top Bar */}
      <header className="fixed top-0 inset-x-0 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 z-50 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        <div className="h-full px-4 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-zinc-800 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5 text-zinc-400" />
            </button>
            
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-zinc-100 font-serif tracking-widest uppercase flex items-center gap-2">
                {GAME_CONFIG.info.name}
              </h1>
              <p className="text-xs text-zinc-500 hidden sm:block truncate max-w-md">
                {GAME_CONFIG.info.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              <button
                onClick={() => setShowOnlyNew(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  !showOnlyNew 
                    ? 'bg-zinc-800 text-zinc-100 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                ALL DATA
              </button>
              <button
                onClick={() => setShowOnlyNew(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5 ${
                  showOnlyNew 
                    ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_0_10px_rgba(234,179,8,0.1)]' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Zap className="w-3 h-3" />
                LATEST
              </button>
            </div>

            <div className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm font-mono text-zinc-400 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
              {currentVersion}
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="pt-16 flex max-w-7xl mx-auto h-[calc(100vh-64px)] relative">
        
        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                className="fixed inset-y-0 left-0 w-72 bg-zinc-950 border-r border-zinc-800 z-50 p-6 flex flex-col lg:hidden shadow-2xl"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-zinc-100 font-serif tracking-widest text-sm text-zinc-400">NAVIGATION</h3>
                  <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-zinc-800 rounded-lg">
                    <X className="w-5 h-5 text-zinc-400" />
                  </button>
                </div>
                <NavLinks 
                  categories={displayCategories} 
                  onNavigate={() => setSidebarOpen(false)} 
                />
                
                {/* Mobile Toggle */}
                <div className="mt-auto pt-6 border-t border-zinc-800">
                  <button
                    onClick={() => setShowOnlyNew(!showOnlyNew)}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg border transition-all ${
                      showOnlyNew 
                        ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_0_15px_rgba(234,179,8,0.15)]' 
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <Filter className="w-4 h-4" />
                    {showOnlyNew ? 'SHOWING LATEST' : 'SHOWING ALL'}
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 py-8 pr-8 border-r border-zinc-800/50 overflow-y-auto h-full sticky top-16">
          <h3 className="text-xs font-serif tracking-widest text-zinc-500 mb-6 px-4">DATABANKS</h3>
          <NavLinks categories={displayCategories} />
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-8 overflow-y-auto h-full scroll-smooth">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="popLayout">
              {displayCategories.map(category => (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <CategoryView category={category} />
                </motion.div>
              ))}
              
              {displayCategories.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-4">
                    <Filter className="w-6 h-6 text-zinc-600" />
                  </div>
                  <h3 className="text-xl font-serif text-zinc-300 mb-2">No records found</h3>
                  <p className="text-zinc-500">
                    No data matches the current filter criteria.
                  </p>
                  <button 
                    onClick={() => setShowOnlyNew(false)}
                    className="mt-6 text-sm text-yellow-500 hover:text-yellow-400 transition-colors"
                  >
                    Clear "Latest" Filter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}

function NavLinks({ categories, onNavigate }: { categories: CategoryData[], onNavigate?: () => void }) {
  const currentVersion = GAME_CONFIG.info.version;
  
  return (
    <nav className="space-y-1">
      {categories.map(cat => {
        const isNew = cat.version === currentVersion;
        return (
          <a
            key={cat.id}
            href={`#category-${cat.id}`}
            onClick={onNavigate}
            className="flex items-center justify-between px-4 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors group"
          >
            <span className="truncate">{cat.title}</span>
            {isNew && (
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
            )}
          </a>
        );
      })}
    </nav>
  );
}
