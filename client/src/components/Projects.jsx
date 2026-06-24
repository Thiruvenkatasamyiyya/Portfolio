import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../hooks/useAnimations';
import SectionDivider from './OrnamentDivider';
import { fetchProjects } from '../services/api';
import { fallbackProjects, DATA_SOURCE } from '../data/fallback';

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    if (DATA_SOURCE !== 'api') return;

    fetchProjects()
      .then((data) => {
        setProjects(Array.isArray(data) && data.length > 0 ? data : fallbackProjects);
      })
      .catch(() => setProjects(fallbackProjects));
  }, []);

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-dev-surface">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="mb-16">
          <p className="section-label mb-3">projects</p>
          <h2 className="section-title accent-underline">Featured Work</h2>
          <p className="mt-4 text-slate-text max-w-2xl">
            A selection of projects I've built — from APIs to full-stack applications.
          </p>
        </ScrollReveal>

        <SectionDivider className="mb-16" />

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <StaggerItem key={project._id}>
              <motion.article
                className="group card-dev overflow-hidden h-full flex flex-col"
                onHoverStart={() => setHoveredId(project._id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-dev-border">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    animate={{ scale: hoveredId === project._id ? 1.05 : 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dev-card via-dev-card/20 to-transparent" />

                  {project.featured && (
                    <span className="absolute top-4 left-4 px-2 py-1 bg-accent/20 text-accent text-[10px] font-mono rounded border border-accent/30">
                      featured
                    </span>
                  )}

                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-dev/80 text-slate-light hover:text-accent rounded-lg border border-dev-border transition-colors"
                        aria-label="Live demo"
                      >
                        <FiExternalLink size={16} />
                      </a>
                    )}
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-dev/80 text-slate-light hover:text-accent rounded-lg border border-dev-border transition-colors"
                        aria-label="Source code"
                      >
                        <FiGithub size={16} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start gap-2 mb-3">
                    <FiFolder className="text-accent mt-1 shrink-0" size={18} />
                    <h3 className="font-display text-lg font-bold text-slate-white group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-slate-text text-sm leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-dev-border">
                    {project.techStack?.map((tech) => (
                      <span key={tech} className="tech-tag text-[10px]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
