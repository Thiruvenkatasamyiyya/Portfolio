import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const bootLines = [
  '> initializing portfolio...',
  '> loading modules...',
  '> connecting to database...',
  '> rendering components...',
  '> ready.',
];

export default function LoadingScreen({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const lineInterval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= bootLines.length) {
          clearInterval(lineInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 400);

    const completeTimer = setTimeout(onComplete, 2600);

    return () => {
      clearInterval(lineInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-dev"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />

      <motion.div
        className="relative w-full max-w-lg mx-6 terminal-window"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="terminal-header">
          <span className="terminal-dot bg-red-500" />
          <span className="terminal-dot bg-yellow-500" />
          <span className="terminal-dot bg-neon-green" />
          <span className="ml-2 text-slate-muted text-xs">portfolio — boot</span>
        </div>

        <div className="p-6 space-y-2 min-h-[200px]">
          {bootLines.slice(0, visibleLines).map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`font-mono text-sm ${i === visibleLines - 1 && visibleLines < bootLines.length ? 'text-accent' : 'text-slate-text'}`}
            >
              {line}
              {i === visibleLines - 1 && visibleLines < bootLines.length && (
                <span className="inline-block w-2 h-4 bg-accent ml-1 animate-blink" />
              )}
            </motion.p>
          ))}

          {visibleLines >= bootLines.length && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-neon-green text-sm mt-4"
            >
              $ welcome<span className="animate-blink">_</span>
            </motion.p>
          )}
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.4, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}
