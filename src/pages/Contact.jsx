import { Mail, Phone, MapPin, Github, Facebook, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (

    <section id="contact" className="fade-in" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', margin: '2rem 0' }}>
      <div style={{ flex: '1 1 400px' }}>
        <h2>Get In Touch</h2>
        <p style={{ marginBottom: '2rem' }}>
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1rem', borderRadius: '50%', color: '#00bcd4' }}>
              <Mail size={24} />
            </div>
            <div>
              <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>Email</h4>
              <p style={{ margin: 0 }}>jarupatjongsomjit2468@gmail.com</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1rem', borderRadius: '50%', color: '#4caf50' }}>
              <Phone size={24} />
            </div>
            <div>
              <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>Phone</h4>
              <p style={{ margin: 0 }}>+66 80 379 4277</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1rem', borderRadius: '50%', color: '#ff9800' }}>
              <MapPin size={24} />
            </div>
            <div>
              <h4 style={{ margin: '0 0 0.25rem 0', color: 'var(--text-primary)' }}>Location</h4>
              <p style={{ margin: 0 }}>Bangkok, Thailand</p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h3 style={{ marginTop: 0, marginBottom: '2.5rem', color: 'var(--text-primary)' }}>Connect With Me</h3>
        <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="https://github.com/jarupat-jj" target="_blank" rel="noopener noreferrer" className="social-link" style={{ color: '#333' }}>
            <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
              <Github size={40} />
            </div>
            <span style={{ fontWeight: '500' }}>GitHub</span>
          </a>
          <a href="https://www.facebook.com/jarupat.jongsomjit.54/" target="_blank" rel="noopener noreferrer" className="social-link" style={{ color: '#1877f2' }}>
            <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
              <Facebook size={40} />
            </div>
            <span style={{ fontWeight: '500' }}>Facebook</span>
          </a>
          <a href="https://line.me" target="_blank" rel="noopener noreferrer" className="social-link" style={{ color: '#00c300' }}>
            <div style={{ background: 'rgba(255,255,255,0.7)', padding: '1.5rem', borderRadius: '50%', marginBottom: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
              <MessageCircle size={40} />
            </div>
            <span style={{ fontWeight: '500' }}>LINE</span>
          </a>
        </div>
      </div>
    </section>
  );
}
