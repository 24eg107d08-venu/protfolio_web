import React from 'react';

const About = () => {
  const skills = [
    'JavaScript (ES6+)', 'TypeScript', 'React.js', 'Next.js', 'Node.js', 
    'Express.js', 'Python', 'Django', 'MongoDB', 'PostgreSQL', 
    'HTML & CSS', 'Tailwind CSS', 'Git', 'Docker'
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-grid">
          <div className="about-text">
            <p>
              Hello! I'm a passionate Full Stack Developer who enjoys building things that live on the internet. 
              My interest in web development started back when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about HTML & CSS!
            </p>
            <p>
              Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, 
              and a huge corporation. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
            </p>
            <p>
              Here are a few technologies I've been working with recently:
            </p>
            
            <div className="skills-container">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="about-image">
            {/* Using a placeholder high quality image for aesthetic purposes */}
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Developer Workspace" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
