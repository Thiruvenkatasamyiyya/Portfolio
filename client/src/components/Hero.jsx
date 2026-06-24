import { motion } from 'framer-motion';
import { GridBackground, GlowOrbs } from './OrnamentDivider';
import { profile } from '../data/fallback';

const codeSnippet = {
  name: profile.name,
  role: profile.title,
  stack: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
  available: true,
};

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <GridBackground />
      <GlowOrbs />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 2.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="font-mono text-accent text-sm mb-4 flex items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
            >
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              Available for work
            </motion.p>

            <motion.h1
              className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-slate-white leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.1, duration: 0.8 }}
            >
              Hi, I'm{' '}
              <span className="text-gradient">{profile.name.split(' ')[0]}</span>
            </motion.h1>

            <motion.h2
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-text mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.3, duration: 0.8 }}
            >
              {profile.title}
            </motion.h2>

            <motion.p
              className="mt-6 text-lg text-slate-text max-w-lg leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5 }}
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4 mt-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 3.7 }}
            >
              <a href="#projects" className="btn-primary">
                View Projects →
              </a>
              <a href="#contact" className="btn-outline">
                Contact Me
              </a>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-3 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.9 }}
            >
              {['MERN', 'React', 'Node.js', 'MongoDB'].map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="terminal-window animate-pulse-glow">
              <div className="terminal-header">
                <span className="terminal-dot bg-red-500" />
                <span className="terminal-dot bg-yellow-500" />
                <span className="terminal-dot bg-neon-green" />
                <span className="ml-2 text-slate-muted text-xs">developer.js</span>
              </div>
              <pre className="p-6 text-sm leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-neon-purple">const</span>{' '}
                  <span className="text-accent-light">developer</span>{' '}
                  <span className="text-slate-text">=</span>{' '}
                  <span className="text-slate-white">{'{'}</span>{'\n'}
                  {'  '}
                  <span className="text-neon-green">name</span>
                  <span className="text-slate-text">:</span>{' '}
                  <span className="text-neon-pink">"{codeSnippet.name}"</span>,{'\n'}
                  {'  '}
                  <span className="text-neon-green">role</span>
                  <span className="text-slate-text">:</span>{' '}
                  <span className="text-neon-pink">"{codeSnippet.role}"</span>,{'\n'}
                  {'  '}
                  <span className="text-neon-green">stack</span>
                  <span className="text-slate-text">: [</span>{'\n'}
                  {codeSnippet.stack.map((s, i) => (
                    <span key={s}>
                      {'    '}
                      <span className="text-neon-pink">"{s}"</span>
                      {i < codeSnippet.stack.length - 1 ? ',' : ''}
                      {'\n'}
                    </span>
                  ))}
                  {'  '}<span className="text-slate-text">],</span>{'\n'}
                  {'  '}
                  <span className="text-neon-green">available</span>
                  <span className="text-slate-text">:</span>{' '}
                  <span className="text-accent">{String(codeSnippet.available)}</span>{'\n'}
                  <span className="text-slate-white">{'};'}</span>
                </code>
              </pre>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2 }}
        >
          <motion.a
            href="#about"
            className="flex flex-col items-center gap-2 text-slate-muted hover:text-accent transition-colors"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="font-mono text-xs">scroll.down()</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 14L4 8h12L10 14z" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
