import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Form from './components/Form';
import './components/Styles.css';  // Changed from styles.css to Styles.css

function App() {
  const [activePage, setActivePage] = useState('home');
  const [userData, setUserData] = useState({
    name: 'John Doe',
    age: '20',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    degree: 'B.Tech Computer Science',
    class: '3rd Year',
    school: 'ABC Public School',
    college: 'XYZ Engineering College',
    marks10th: '92.5',
    marks12th: '90.2',
    degreeCGPA: '9.2',
    currentSemester: '5',
    address: '123 Main Street, City, State, 12345',
    skills: 'React, JavaScript, HTML, CSS, Python',
    hobbies: 'Reading, Coding, Music, Photography'
  });

  const updateUserData = (newData) => {
    setUserData(newData);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home userData={userData} />;
      case 'about':
        return <About />;
      case 'form':
        return <Form userData={userData} updateUserData={updateUserData} />;
      default:
        return <Home userData={userData} />;
    }
  };

  return (
    <div className="App">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      {renderPage()}
    </div>
  );
}

export default App;