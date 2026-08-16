import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CategoryData } from '../types';
import { GAME_CONFIG } from '../config';
import { FrameView } from './FrameView';
import { ChevronRight, Sparkles } from 'lucide-react';

interface CategoryProps {
  category: CategoryData;
}

export function CategoryView({ category }: CategoryProps) {
  const [isOpen, setIsOpen] = useState(true);
  const isNew = category.version === GAME_CONFIG.info.version;

  return (
    <div id={`category-${category.id}`} className="mb-8 scroll-mt-24">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-2 mb-4 group focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-zinc-500 group-hover:text-zinc-300 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.div>
          <h2 className={`text-2xl font-serif tracking-widest uppercase flex items-center gap-3 ${
            isNew ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]' : 'text-zinc-100'
          }`}>
            {category.title}
            {isNew && <Sparkles className="w-5 h-5 text-yellow-500" />}
          </h2>
        </div>
        
        <div className="flex-1 h-px bg-gradient-to-r from-zinc-800 to-transparent ml-6" />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden pl-2 sm:pl-8 border-l border-zinc-800/50 ml-2"
          >
            <div className="pb-4">
              {category.frames.map(frame => (
                <FrameView key={frame.id} frame={frame} />
              ))}
              {category.frames.length === 0 && (
                <p className="text-zinc-600 italic py-4">No data entries found.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
