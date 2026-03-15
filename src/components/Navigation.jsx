import { Link, useLocation } from 'react-router-dom';
import { Briefcase, Home, Mail, FileText } from 'lucide-react';

export default function Navigation() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="nav-header">
      <a href="/" className="logo">
        <Briefcase size={28} />
        <span>Portfolio</span>
      </a>
      <nav className="nav-links">
        <a href="/" className="nav-link">
          <Home size={18} /> Home
        </a>
        <a href="#education" className="nav-link">
          <FileText size={18} /> Education
        </a>
        <a href="#transcript" className="nav-link">
          <FileText size={18} /> Transcript
        </a>

        <a href="#contact" className="nav-link">
          <Mail size={18} /> Contact
        </a>
      </nav>
    </header>
  );
}
