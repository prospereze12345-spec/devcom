import { ScrollReveal } from '../components/ScrollReveal';
import { team } from '../data/team';

export function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <ScrollReveal>
            <h1 className="display-title" style={{ marginBottom: '16px' }}>About Us</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>The team behind your brand's next big move</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Story */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <ScrollReveal>
            <div>
              <h2 style={{ marginBottom: '24px' }}>Our Story</h2>
              <p style={{ marginBottom: '16px', color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                MDCM Media was founded with a singular focus: to empower businesses with world-class, creative visual storytelling that drives measurable growth.
              </p>
              <p>
                We recognize that in today's rapid digital environment, mere presence is not enough. You need impact. From bespoke branding and engaging social strategies to high-end videography and seamless web design, our dedicated team of creators, thinkers, and technologists is committed to elevating your brand far above the noise.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div style={{ height: '400px', borderRadius: '24px', background: 'linear-gradient(135deg, var(--bg-tertiary) 0%, rgba(10,132,255,0.1) 100%)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--border)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section>
        <div className="container grid-2">
          <ScrollReveal>
            <div className="card glass-card" style={{ height: '100%', padding: '40px' }}>
              <div style={{ color: 'var(--accent)', marginBottom: '24px' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12h3M19 12h3M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1l2.1-2.1M17 7l2.1-2.1"></path>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Our Vision</h3>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                To be the leading creative media agency in the region, known for transformative visual storytelling.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="card glass-card" style={{ height: '100%', padding: '40px' }}>
              <div style={{ color: 'var(--accent)', marginBottom: '24px' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Our Mission</h3>
              <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                To deliver professional, strategic, and creative media solutions that help businesses grow their brand and reach.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Agency Goals */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <ScrollReveal>
            <h2 style={{ textAlign: 'center', marginBottom: '64px' }}>Agency Goals</h2>
          </ScrollReveal>
          <div className="grid-2">
            {[ 
              "Build long-term client relationships anchored in trust and results.",
              "Deliver measurable success through high-impact, strategic creativity.",
              "Stay ahead of global media, marketing, and design trends.",
              "Make professional, premium media accessible to every ambitious business."
            ].map((goal, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ padding: '8px', borderRadius: '50%', background: 'var(--bg-tertiary)', color: 'var(--accent)' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', paddingTop: '4px' }}>{goal}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section>
        <div className="container">
          <ScrollReveal>
            <h2 style={{ textAlign: 'center', marginBottom: '64px' }}>Meet the Team</h2>
          </ScrollReveal>
          
          <div className="grid-3">
            {team.map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 100}>
                <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                  <div style={{ height: '280px', background: 'linear-gradient(180deg, var(--bg-tertiary) 0%, #1a1a24 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--border)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                       <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                       <circle cx="12" cy="7" r="4"></circle>
                     </svg>
                  </div>
                  <div style={{ padding: '24px' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{member.name}</h3>
                    <p className="mono" style={{ color: 'var(--accent)', marginBottom: '16px', fontSize: '0.75rem' }}>{member.role}</p>
                    <p className="caption" style={{ marginBottom: '24px' }}>{member.bio}</p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <a href="#" style={{ color: 'var(--text-secondary)' }} aria-label={`${member.name}'s LinkedIn`}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                          <rect x="2" y="9" width="4" height="12"></rect>
                          <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                      </a>
                      <a href="#" style={{ color: 'var(--text-secondary)' }} aria-label={`${member.name}'s Instagram`}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
