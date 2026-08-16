import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, ArrowRight } from 'lucide-react';
import { GAME_CONFIG } from '../config';

interface PasswordScreenProps {
  onSuccess: () => void;
}

export function PasswordScreen({ onSuccess }: PasswordScreenProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === GAME_CONFIG.password) {
      setError(false);
      onSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/10 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_4px_20px_rgba(0,0,0,0.5)]"
          >
            <Lock className="w-8 h-8 text-zinc-400" />
          </motion.div>
          <h1 className="text-3xl font-bold text-zinc-100 tracking-wider font-serif mb-2">
            RESTRICTED ACCESS
          </h1>
          <p className="text-zinc-500">
            Enter the clearance code to view {GAME_CONFIG.info.name} databanks.
          </p>
        </div>

        <motion.form 
          onSubmit={handleSubmit}
          animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="relative"
        >
          <div className="relative flex items-center">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password..."
              className="w-full bg-zinc-900/80 border border-zinc-800 text-zinc-100 px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)] placeholder:text-zinc-600 tracking-widest uppercase font-mono"
            />
            <button
              type="submit"
              className="absolute right-2 p-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors border border-zinc-700 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          {error && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm mt-3 text-center font-mono"
            >
              ACCESS DENIED. INVALID CODE.
            </motion.p>
          )}
        </motion.form>
      </motion.div>
    </div>
  );
}
