import { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

const filters = ['All', 'Photography', 'Videography', 'Graphic Design', 'Social Media', 'Branding'];

// Generate 12 portfolio items
const portfolioItems = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  title: `Project Title ${i + 1}`,
  category: filters[(i % 5) + 1],
  // Alternate heights for masonry effect
  height: i % 2 === 0 ? '320px' : '200px',
  // Unique gradient class
  gradient: `gradient-${(i % 6) + 1}`
}));

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems = activeFilter === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <>
      <section className="page-hero">
        <div className="container" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <h1 className="display-title" style={{ marginBottom: '16px' }}>Our Work</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>A selection of projects we're proud of.</p>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '48px' }}>
              {filters.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`btn ${activeFilter === filter ? 'btn-primary' : 'btn-outline'}`}
                  style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section style={{ paddingTop: '0' }}>
        <div className="container">
          {/* CSS Grid Masonry approximation */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px', alignItems: 'start' }}>
            {filteredItems.map((item, i) => (
              <ScrollReveal key={item.id} delay={(i % 3) * 100}>
                <div 
                  className={`card ${item.gradient}`}
                  style={{ 
                    height: item.height, 
                    padding: 0, 
                    position: 'relative',
                    cursor: 'pointer',
                    borderRadius: '20px',
                    border: 'none'
                  }}
                  title={item.title}
                >
                  {/* Hover Overlay */}
                  <div 
                    style={{ 
                      position: 'absolute', 
                      inset: 0, 
                      backgroundColor: 'rgba(0,0,0,0.6)', 
                      backdropFilter: 'blur(4px)',
                      opacity: 0,
                      transition: 'opacity 0.4s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      textAlign: 'center',
                      padding: '24px',
                      borderRadius: '20px'
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '0'}
                  >
                     <div className="mono" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>{item.category}</div>
                     <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: '#fff' }}>{item.title}</h3>
                     <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#fff', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                         <line x1="5" y1="12" x2="19" y2="12"></line>
                         <polyline points="12 5 19 12 12 19"></polyline>
                       </svg>
                     </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-secondary)' }}>
              No projects found in this category.
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <ScrollReveal>
              <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Have a project in mind? Let's make it happen.</h3>
              <a href="https://wa.me/265989989706" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
                Contact via WhatsApp &rarr;
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
