import { BookOpen } from 'lucide-react';
import profile from "../assets/tran1.png";

export default function Transcript() {
  return (
    <select className="fade-in">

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

      {/* container จัดกลาง */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>

        <div 
          className="glass-card" 
          style={{ 
            padding: '2rem',
            maxWidth: '900px',
            width: '100%',
            display: 'flex',          // เพิ่มอันนี้
    flexDirection: 'column',   // เพิ่มอันนี้
    alignItems: 'center',      // จัดกลางแนวแกน X
    justifyContent: 'center'
          }}
        >
          <img 
            src={profile}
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

    </select>
  );
}