import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiHeart, FiCode } from 'react-icons/fi';
import { profile } from '../data/fallback';

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-dev-surface border-t border-dev-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
              <FiCode className="text-accent" />
              <h3 className="font-mono text-lg text-slate-white">{profile.name}</h3>
            </div>
            <p className="font-mono text-sm text-slate-muted mb-2">{profile.title}</p>
            <p className="font-mono text-sm text-slate-muted">{profile.phone}</p>
          </motion.div>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {Object.entries(profile.social).map(([platform, url]) => {
              const Icon = socialIcons[platform];
              if (!Icon) return null;
              return (
                <motion.a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-dev-border text-slate-text hover:text-accent hover:border-accent/50 transition-all duration-300"
                  whileHover={{ y: -3 }}
                  aria-label={platform}
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-10 pt-6 border-t border-dev-border text-center">
          <p className="font-mono text-xs text-slate-muted flex items-center justify-center gap-2">
            Built with
            <FiHeart className="text-neon-pink inline" size={12} />
            using MERN + Tailwind © {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
