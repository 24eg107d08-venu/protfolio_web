const Project = require('../models/Project');

const initialProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with payment gateway integration, user authentication, and admin dashboard.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com',
  },
  {
    title: 'AI Image Generator',
    description: 'A web application that generates images from text prompts using OpenAI DALL-E API. Includes user galleries and favorites.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    technologies: ['Vue.js', 'Python', 'Flask', 'PostgreSQL', 'OpenAI API'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com',
  },
  {
    title: 'Real-time Chat App',
    description: 'A real-time messaging application with group chats, file sharing, and online presence indicators.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    technologies: ['React Native', 'Firebase', 'Redux', 'WebSockets'],
    githubLink: 'https://github.com',
    liveLink: 'https://example.com',
  },
];

const seedProjects = async () => {
  try {
    const count = await Project.countDocuments();
    if (count === 0) {
      console.log('Seeding initial projects...');
      await Project.insertMany(initialProjects);
      console.log('Projects seeded successfully.');
    }
  } catch (error) {
    console.error('Error seeding projects:', error);
  }
};

module.exports = seedProjects;
