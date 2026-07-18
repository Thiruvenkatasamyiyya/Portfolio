// Use 'local' to show data from this file (edit here for UI changes)
import ammecFeeb from "../../public/image.png"
// Use 'api' to load projects/skills from MongoDB instead
export const DATA_SOURCE = 'local';
export const fallbackProjects = [
  {
    _id: '1',
    title: 'Enterprice SOP Agent',
    description:
      'An intelligent, full-stack Enterprise conversational agent designed to instantly answer employee queries based on internal Standard Operating Procedures (SOPs). Built using a Retrieval-Augmented Generation (RAG) architecture with the MERN stack, Google Gemini 2.5 Flash, and Vector Search.s.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
    liveUrl: 'https://enterprisesop.netlify.app/',
    githubUrl: 'https://github.com/Thiruvenkatasamyiyya/EnterpriseSOP',
    featured: true,
  },
  {
    _id: '2',
    title: 'Airline Reservation System',
    description:
      'A full-stack web application built with the MERN stack that allows users to search for flights, select interactive seats, and book their travel..',
    image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
    techStack: ['Express', 'MongoDB', 'React', 'REST API'],
    liveUrl: 'https://airlinereve.netlify.app/',
    githubUrl: 'https://github.com/Thiruvenkatasamyiyya/AirlineReservationSystem',
    featured: true,
  },
  {
    _id: '3',
    title: 'AAMEC Feedback System',
    description:
      'AAMEC Feedback System is a web application that allows users to submit feedback for the AAMEC Courses. Using Electron.js to create a desktop application.',
    image: ammecFeeb,
    techStack: ['React', 'Node.js', 'MongoDB', 'Express','Electron.js'],
    // liveUrl: 'https://aamecfeedback.netlify.app/',
    githubUrl: 'https://github.com/karthinarine03/aamec-feedback/releases/tag/test',
    featured: true,
  },
];

export const fallbackSkills = [
  { _id: '1', name: 'React', category: 'frontend', proficiency: 92 },
  { _id: '2', name: 'JavaScript', category: 'frontend', proficiency: 90 },
  { _id: '4', name: 'Tailwind CSS', category: 'frontend', proficiency: 88 },
  { _id: '5', name: 'Node.js', category: 'backend', proficiency: 87 },
  { _id: '6', name: 'Express', category: 'backend', proficiency: 85 },
  { _id: '7', name: 'MongoDB', category: 'backend', proficiency: 82 },
  { _id: '8', name: 'REST APIs', category: 'backend', proficiency: 90 },
  { _id: '9', name: 'Git', category: 'tools', proficiency: 88 },

];

export const profile = {
  name: 'Thiruvenkatam M',
  title: 'Full Stack Developer',
  phone: '+91 6374404819',
  tagline: 'Building scalable web apps with clean code and modern tech',
  about: `I'm a full stack developer passionate about turning ideas into production-ready applications. I specialize in the MERN stack and love architecting systems that are both performant and maintainable.

When I'm not coding, you'll find me contributing to open source, exploring new frameworks, or writing about web development best practices.`,
  email: 'thiruvenkatasamyiyya@gmail.com',
  location: 'Thanjavur, India',
  social: {
    github: 'https://github.com/Thiruvenkatasamyiyya',
    linkedin: 'https://www.linkedin.com/in/thiruvenkatasamyiyya/',
    twitter: 'https://twitter.com',
  },
};
