import React, { useState } from 'react';
import './Styles.css';  // Changed from './styles.css' to './Styles.css'

function Form({ userData, updateUserData }) {
  const [formData, setFormData] = useState({
    name: userData.name,
    age: userData.age,
    email: userData.email,
    phone: userData.phone,
    degree: userData.degree,
    class: userData.class,
    school: userData.school,
    college: userData.college,
    marks10th: userData.marks10th,
    marks12th: userData.marks12th,
    degreeCGPA: userData.degreeCGPA,
    currentSemester: userData.currentSemester,
    address: userData.address,
    skills: userData.skills,
    hobbies: userData.hobbies
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUserData(formData);
    alert('Profile updated successfully!');
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h2>Update Your Information</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                min="16"
                max="60"
                placeholder="Enter your age"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="degree">Degree</label>
              <select
                id="degree"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
              >
                <option value="B.Tech Computer Science">B.Tech Computer Science</option>
                <option value="B.Sc Computer Science">B.Sc Computer Science</option>
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="class">Class/Year</label>
              <input
                type="text"
                id="class"
                name="class"
                value={formData.class}
                onChange={handleChange}
                placeholder="e.g., 3rd Year"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="school">School Name</label>
              <input
                type="text"
                id="school"
                name="school"
                value={formData.school}
                onChange={handleChange}
                placeholder="Enter your school name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="college">College Name</label>
              <input
                type="text"
                id="college"
                name="college"
                value={formData.college}
                onChange={handleChange}
                placeholder="Enter your college name"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="marks10th">10th Grade Marks (%)</label>
              <input
                type="number"
                id="marks10th"
                name="marks10th"
                value={formData.marks10th}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
                placeholder="Enter 10th marks"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="marks12th">12th Grade Marks (%)</label>
              <input
                type="number"
                id="marks12th"
                name="marks12th"
                value={formData.marks12th}
                onChange={handleChange}
                min="0"
                max="100"
                step="0.01"
                placeholder="Enter 12th marks"
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="degreeCGPA">Degree CGPA</label>
              <input
                type="number"
                id="degreeCGPA"
                name="degreeCGPA"
                value={formData.degreeCGPA}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.01"
                placeholder="Enter CGPA"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="currentSemester">Current Semester</label>
              <input
                type="number"
                id="currentSemester"
                name="currentSemester"
                value={formData.currentSemester}
                onChange={handleChange}
                min="1"
                max="8"
                placeholder="Enter semester"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              placeholder="Enter your address"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="skills">Skills</label>
            <input
              type="text"
              id="skills"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g., React, JavaScript, HTML, CSS"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="hobbies">Hobbies</label>
            <input
              type="text"
              id="hobbies"
              name="hobbies"
              value={formData.hobbies}
              onChange={handleChange}
              placeholder="e.g., Reading, Coding, Music"
            />
          </div>
          
          <button type="submit" className="submit-btn">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;