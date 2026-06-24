import { motion } from 'framer-motion';
import { FiMapPin, FiDownload } from 'react-icons/fi';
import { ScrollReveal, AnimatedCounter } from '../hooks/useAnimations';
import { CodeBracket } from './OrnamentDivider';
import { profile } from '../data/fallback';
import thiruImg from "../data/ThiruAIProfile.png"
import resume from "../../public/resume/Thiru_resume (2).pdf"

const stats = [
  { label: 'Projects Built', value: 2 },
  { label: 'Years Coding', value: 3 },
  { label: 'Technologies', value: 15 },
];

export default function About() {
  console.log(resume);
  
  return (
    <section id="about" className="relative py-24 md:py-32 bg-dev-surface">
      <CodeBracket position="top-left" />
      <CodeBracket position="bottom-right" />

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="mb-16">
          <p className="section-label mb-3">about</p>
          <h2 className="section-title accent-underline">About Me</h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent via-neon-purple to-accent rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative card-dev overflow-hidden">
                <div className="aspect-square max-w-md mx-auto">
                  <img
                    src={thiruImg}
                    alt="Developer portrait"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-dev to-transparent">
                  <p className="font-mono text-xs text-accent">./profile.jpg</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-white mb-6">
                Turning coffee into{' '}
                <span className="text-gradient">clean code</span>
              </h3>
              {profile.about.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-slate-text leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}

              <div className="flex flex-wrap items-center gap-6 mt-8">
                <div className="flex items-center gap-2 text-slate-text">
                  <FiMapPin className="text-accent" />
                  <span className="font-mono text-sm">{profile.location}</span>
                </div>
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-sm py-2"
                >
                  <FiDownload size={14} /> Resume.pdf
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.3}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                className="card-dev p-8 text-center group"
                whileHover={{ y: -4, borderColor: 'rgba(6, 182, 212, 0.3)' }}
                transition={{ duration: 0.3 }}
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-gradient">
                  <AnimatedCounter value={stat.value} />
                  <span className="text-accent">+</span>
                </div>
                <p className="mt-2 font-mono text-sm text-slate-muted">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
