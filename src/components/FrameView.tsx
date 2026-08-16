import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { FrameData } from '../types';
import { GAME_CONFIG } from '../config';

interface FrameProps {
  frame: FrameData;
}

export function FrameView({ frame }: FrameProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  const isNew = frame.version === GAME_CONFIG.info.version;

  return (
    <div className={`mb-3 rounded-xl border transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),0_4px_6px_rgba(0,0,0,0.2)] overflow-hidden ${
      isNew 
        ? 'border-yellow-500/30 bg-yellow-500/5' 
        : 'border-zinc-800/80 bg-zinc-900/50'
    }`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 focus:outline-none"
      >
        <div className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-md flex items-center justify-center border shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] ${
            isNew ? 'bg-yellow-500/20 border-yellow-500/50' : 'bg-zinc-800 border-zinc-700'
          }`}>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className={`w-4 h-4 ${isNew ? 'text-yellow-400' : 'text-zinc-400'}`} />
            </motion.div>
          </div>
          <h4 className={`font-medium tracking-wide ${isNew ? 'text-yellow-100' : 'text-zinc-200'}`}>
            {frame.title}
          </h4>
        </div>

        <div className="flex items-center gap-3">
          {isNew && (
            <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-xs font-bold tracking-wider uppercase shadow-[0_0_10px_rgba(234,179,8,0.15)]">
              <Sparkles className="w-3 h-3" />
              NEW
            </span>
          )}
          <span className="text-xs font-mono text-zinc-600 px-2 py-1 rounded-md bg-zinc-950/50 border border-zinc-800">
            {frame.version}
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-4 pt-0 border-t border-zinc-800/50 text-zinc-400 leading-relaxed space-y-3">
              {frame.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
