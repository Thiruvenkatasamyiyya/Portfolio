import { motion } from 'framer-motion';

export default function SectionDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-8 ${className}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-dev-border to-transparent" />
      <span className="font-mono text-accent text-sm shrink-0">{'{ }'}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-dev-border to-transparent" />
    </div>
  );
}

export function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-dev via-transparent to-dev" />
    </div>
  );
}

export function GlowOrbs() {
  return (
    <>
      <div className="glow-orb top-1/4 -left-20 w-96 h-96 bg-accent/10 animate-float" />
      <div className="glow-orb bottom-1/4 -right-20 w-80 h-80 bg-neon-purple/10 animate-float" style={{ animationDelay: '2s' }} />
      <div className="glow-orb top-1/2 left-1/2 -translate-x-1/2 w-64 h-64 bg-neon-green/5 animate-float" style={{ animationDelay: '4s' }} />
    </>
  );
}

export function CodeBracket({ position = 'top-left', className = '' }) {
  const positions = {
    'top-left': 'top-6 left-6',
    'top-right': 'top-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'bottom-right': 'bottom-6 right-6',
  };

  return (
    <motion.span
      className={`absolute ${positions[position]} font-mono text-4xl text-accent/20 pointer-events-none select-none ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {position.includes('right') ? '}' : '{'}
    </motion.span>
  );
}
