import React from 'react';
import './Styles.css';  // Changed from './styles.css' to './Styles.css'
// Remove the import for profile-placeholder.jpg and use a URL instead

function About() {
  // Use a placeholder image URL instead of local file
  const profileImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=250&q=80";
  
  return (
    <div className="page-container">
      <div className="about-container">
        <div className="profile-section">
          <img 
            src={profileImage} 
            alt="Profile" 
            className="profile-image"
          />
          <h2>John Doe</h2>
          <p style={{ color: '#3498db', fontWeight: '600' }}>Web Developer & Student</p>
        </div>
        
        <div className="about-content">
          <h2>About Me</h2>
          <div className="about-text">
            <p>
              Hello! I'm a passionate Computer Science student currently pursuing my Bachelor's degree. 
              I have a strong interest in web development, particularly in creating responsive and 
              user-friendly applications using modern technologies.
            </p>
            
            <p style={{ marginTop: '1.5rem' }}>
              Throughout my academic journey, I've maintained excellent academic performance while 
              actively participating in various coding competitions and hackathons. My 10th and 12th 
              grade marks reflect my dedication to excellence in education.
            </p>
            
            <p style={{ marginTop: '1.5rem' }}>
              When I'm not coding, you can find me reading tech blogs, contributing to open-source 
              projects, or exploring new frameworks and libraries. I believe in continuous learning 
              and staying updated with the latest trends in technology.
            </p>
            
            <p style={{ marginTop: '1.5rem' }}>
              My goal is to become a full-stack developer and contribute to innovative projects that 
              make a positive impact on people's lives. I'm always excited to take on new challenges 
              and collaborate on interesting projects.
            </p>
          </div>
          
          <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '10px' }}>
            <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Quick Facts</h3>
            <ul style={{ listStyle: 'none', lineHeight: '2' }}>
              <li>🎓 Currently in 3rd Year of B.Tech Computer Science</li>
              <li>💻 Proficient in React, JavaScript, HTML, CSS</li>
              <li>🏆 School Topper in 12th Grade</li>
              <li>🌱 Currently learning Node.js and Express</li>
              <li>🎯 Goal: Become a Full-Stack Developer</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;