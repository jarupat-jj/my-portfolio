import { ArrowRight, Code, Database, Layout ,BookOpen} from 'lucide-react';
import profile from "../assets/me2.jpg";
import transcript from "../assets/tran1.png";
import { Mail, Phone, MapPin, Github, Facebook, MessageCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="fade-in">

      <section className="hero-section">

        <div className="hero-content">
          <h1>My Portfolio</h1>

          <p>
            สวัสดีครับ ผมชื่อ จารุพัฒน์ จงสมจิตต์ <br/>
            กำลังศึกษาอยู่ที่มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ <br/>
            สาขาวิชาเทคโนโลยีอิเล็กทรอนิกส์ (ECT)<br/>
            รหัสนักศึกษา 6703052411236<br/>
            ผมมีประสบการณ์ในการใช้เทคโนโลยี เช่น HTML, CSS, JavaScript, React และ Firebase
          </p>

          <div className="hero-buttons">

            <a href="#transcript" className="btn-primary">
              View Transcript <ArrowRight size={18} />
            </a>

            <a href="#contact" className="btn-secondary">
              Contact Me
            </a>

          </div>
        </div>

        <div className="profile-container">
          <img src={profile} alt="Profile" className="profile-img" />
        </div>

      </section>

      {/* Skills */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '4rem'
      }}>

        <div className="glass-card">
          <Layout size={40} color="#00bcd4" style={{ marginBottom: '1rem' }} />
          <h3>Frontend Development</h3>
          <p>พัฒนาเว็บไซต์แบบ Responsive ด้วย HTML, CSS, JavaScript และ React</p>
        </div>

        <div className="glass-card">
          <Database size={40} color="#4caf50" style={{ marginBottom: '1rem' }} />
          <h3>Web Applications</h3>
          <p>สร้างเว็บแอปพลิเคชันและเชื่อมต่อข้อมูลกับ Firebase</p>
        </div>

      </div>
      <br/><br/><br/><br/>
      <section id="education" style={{ marginTop: "5rem" }}>

  <div style={{ textAlign: "center", marginBottom: "2rem" }}>
    <h2 style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
      ประวัติการศึกษา
    </h2>

    <p style={{ color: "var(--text-secondary)" }}>
      My educational background
    </p>
  </div>

  <div className="glass-card" style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
    
    <h3>ประกาศนียบัตรวิชาชีพ (ปวช.)</h3>
    <p>สาขาเทคนิคคอมพิวเตอร์</p>
    <p>วิทยาลัยเทคนิคสุพรรณบุรี</p>
    <p>จบการศึกษาปี 2021</p>

    <hr style={{ margin: "1.5rem 0" }} />

    <h3>ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)</h3>
    <p>สาขาคอมพิวเตอร์ฮาร์แวร์</p>
    <p>วิทยาลัยเทคนิคสุพรรณบุรี</p>
    <p>จบการศึกษาปี 2023</p>

  </div>
<br/><br/><br/><br/><br/>
</section>
      {/* Transcript */}
      <section id="transcript" className="fade-in">

      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        marginBottom: '2rem', 
        textAlign: 'center' 
      }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)' }}>
          <BookOpen color="var(--accent-color)" size={32} />
          Academic Transcript
        </h2>

        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto' }}>
          Below is a copy of my academic transcript.
        </p>
      </div>

      
      <div style={{ display: 'flex', justifyContent: 'center' }}>

        <div 
          className="glass-card" 
          style={{ 
            padding: '2rem',
            maxWidth: '900px',
            width: '100%',
            display: 'flex',          
    flexDirection: 'column',   
    alignItems: 'center',      
    justifyContent: 'center'
          }}
        >
          <img 
            src={transcript}
            alt="Academic Transcript"
            style={{ 
              width: '100%',
              maxWidth: '700px',
              display: 'block',
              margin: '0 auto',
              borderRadius: '10px',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              border: '1px solid var(--glass-border)'
            }}
          />
        </div>

      </div>

    </section>

      <br/><br/><br/><br/><br/>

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
    </div>
    
  );
}