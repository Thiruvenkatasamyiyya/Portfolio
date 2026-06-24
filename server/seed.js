import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Project from './models/Project.js';
import Skill from './models/Skill.js';

dotenv.config();

const projects = [
  {
    title: 'Renaissance Gallery',
    description:
      'An immersive virtual art gallery featuring classical paintings with smooth parallax navigation and ambient lighting effects.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80',
    techStack: ['React', 'Three.js', 'Node.js', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    order: 1,
  },
  {
    title: 'Sonata Notes',
    description:
      'A minimalist note-taking application inspired by vintage manuscript aesthetics with elegant typography and soft animations.',
    image: 'https://images.unsplash.com/photo-1516979187456-9c8a8c8c8c8c?w=800&q=80',
    techStack: ['React', 'Express', 'MongoDB', 'Tailwind'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    order: 2,
  },
  {
    title: 'Classical Commerce',
    description:
      'E-commerce platform with baroque-inspired UI design, featuring ornate product cards and graceful checkout transitions.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    techStack: ['MERN', 'Stripe', 'Redux'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
    order: 3,
  },
  {
    title: 'Poetry Archive',
    description:
      'Digital archive of classical poetry with full-text search, bookmarking, and beautifully typeset reading experience.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80',
    techStack: ['React', 'Node.js', 'Elasticsearch'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
    order: 4,
  },
];

const skills = [
  { name: 'React', category: 'frontend', proficiency: 92, order: 1 },
  { name: 'JavaScript', category: 'frontend', proficiency: 90, order: 2 },
  { name: 'TypeScript', category: 'frontend', proficiency: 85, order: 3 },
  { name: 'Tailwind CSS', category: 'frontend', proficiency: 88, order: 4 },
  { name: 'Node.js', category: 'backend', proficiency: 87, order: 5 },
  { name: 'Express', category: 'backend', proficiency: 85, order: 6 },
  { name: 'MongoDB', category: 'backend', proficiency: 82, order: 7 },
  { name: 'REST APIs', category: 'backend', proficiency: 90, order: 8 },
  { name: 'Git', category: 'tools', proficiency: 88, order: 9 },
  { name: 'Figma', category: 'design', proficiency: 75, order: 10 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Project.deleteMany({});
    await Skill.deleteMany({});

    await Project.insertMany(projects);
    await Skill.insertMany(skills);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
