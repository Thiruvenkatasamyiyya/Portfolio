import { useEffect, useState } from 'react';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../hooks/useAnimations';
import SectionDivider from './OrnamentDivider';
import { fetchSkills } from '../services/api';
import { fallbackSkills, DATA_SOURCE } from '../data/fallback';

const categoryLabels = {
  frontend: 'Frontend',
  backend: 'Backend',
  tools: 'DevOps & Tools',
  design: 'Design',
};

const categoryIcons = {
  frontend: '⚛',
  backend: '⬡',
  tools: '⚙',
  design: '◈',
};

export default function Skills() {
  const [skills, setSkills] = useState(fallbackSkills);

  useEffect(() => {
    if (DATA_SOURCE !== 'api') return;

    fetchSkills()
      .then((data) => {
        setSkills(Array.isArray(data) && data.length > 0 ? data : fallbackSkills);
      })
      .catch(() => setSkills(fallbackSkills));
  }, []);

  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'frontend';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="relative py-24 md:py-32 bg-dev">
      <div className="absolute inset-0 bg-dot-pattern bg-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <ScrollReveal className="mb-16">
          <p className="section-label mb-3">skills</p>
          <h2 className="section-title accent-underline">Tech Stack</h2>
          <p className="mt-4 text-slate-text max-w-2xl">
            Technologies and tools I work with.
          </p>
        </ScrollReveal>

        <SectionDivider className="mb-16" />

        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {Object.entries(grouped).map(([category, items]) => (
            <StaggerItem key={category}>
              <div className="card-dev p-8 h-full">
                <h3 className="font-display text-xl font-bold text-slate-white mb-6 flex items-center gap-3">
                  <span className="text-accent font-mono">{categoryIcons[category] || '▸'}</span>
                  {categoryLabels[category] || category}
                </h3>
                <ul className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <li key={skill._id || skill.name}>
                      <span className="tech-tag inline-block hover:bg-accent/20 hover:border-accent/40 transition-colors cursor-default">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
