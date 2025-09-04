import React from 'react'; 
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <nav style={{ padding: '10px', background: '#222' }}>
        {/* Using NavLink for active styling */}
        <NavLink 
          to="/" 
          style={({ isActive }) => ({
            margin: '10px',
            color: isActive ? 'yellow' : 'white',
            textDecoration: 'none',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
          end
        >
          Home
        </NavLink>

        <NavLink 
          to="/about" 
          style={({ isActive }) => ({
            margin: '10px',
            color: isActive ? 'yellow' : 'white',
            textDecoration: 'none',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          About
        </NavLink>

        <NavLink 
          to="/gallery" 
          style={({ isActive }) => ({
            margin: '10px',
            color: isActive ? 'yellow' : 'white',
            textDecoration: 'none',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          Gallery
        </NavLink>

        <NavLink 
          to="/contact" 
          style={({ isActive }) => ({
            margin: '10px',
            color: isActive ? 'yellow' : 'white',
            textDecoration: 'none',
            fontWeight: isActive ? 'bold' : 'normal',
          })}
        >
          Contact
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
