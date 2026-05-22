import { Link } from 'react-router-dom';
import { ScrollReveal } from '../components/ScrollReveal';
import { services } from '../data/services';
import { testimonials } from '../data/testimonials';

export function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="page-hero hero-mesh" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="container">
          <ScrollReveal>
            <p className="mono" style={{ color: 'var(--accent)', marginBottom: '16px' }}>Professional Media Agency</p>
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <h1 className="display-title" style={{ marginBottom: '24px', maxWidth: '900px', mx: 'auto' }}>
              We Create. <span style={{ color: 'var(--text-secondary)' }}>We Brand.</span> We Amplify.
            </h1>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 40px', color: 'var(--text-secondary)' }}>
              From concept to camera, from design to digital — we bring your brand's story to life with precision and creativity.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={300}>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/portfolio" className="btn btn-outline">Explore Our Work</Link>
              <a href="https://wa.me/265989989706" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Start a Project &rarr;
              </a>
            </div>
          </ScrollReveal>

          <div style={{ marginTop: '80px' }} className="bounce">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto' }}>
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ padding: '60px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '32px' }}>
          {[ 
            { value: '200+', label: 'Projects Completed' },
            { value: '50+', label: 'Happy Clients' },
            { value: '5+', label: 'Years Experience' },
            { value: '12', label: 'Services Offered' }
          ].map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div style={{ textAlign: 'center' }}>
                <div className="mono" style={{ fontSize: '2rem', color: 'var(--text-primary)', fontWeight: 700, marginBottom: '8px' }}>[{stat.value}]</div>
                <div className="caption">{stat.label}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section>
        <div className="container">
          <ScrollReveal>
            <div style={{ textAlign: 'center', marginBottom: '64px' }}>
              <h2>What We Do</h2>
              <p style={{ marginTop: '16px' }}>Full-spectrum media solutions under one roof</p>
            </div>
          </ScrollReveal>

          <div className="grid-3">
            {services.slice(0, 6).map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 100}>
                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', color: 'var(--accent)', border: '1px solid var(--border)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: service.icon }} />
                  </div>
                  <h3 style={{ marginBottom: '12px' }}>{service.title}</h3>
                  <p className="caption" style={{ flexGrow: 1 }}>{service.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '64px' }}>
            <Link to="/services" className="btn btn-outline" style={{ color: 'var(--accent)', borderColor: 'var(--border)' }}>
              View All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <ScrollReveal>
            <h2 style={{ textAlign: 'center', marginBottom: '64px' }}>Why Choose Us</h2>
          </ScrollReveal>
          
          <div className="grid-3">
            <ScrollReveal delay={0}>
              <div>
                <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>Creative Excellence</h3>
                <p>Award-calibre design that turns heads and drives action.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div>
                <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>Fast Delivery</h3>
                <p>We respect your deadlines as much as you do.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div>
                <h3 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>Client-First</h3>
                <p>You stay in the loop at every stage. No surprises.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section>
        <div className="container">
          <ScrollReveal>
            <h2 style={{ textAlign: 'center', marginBottom: '64px' }}>Client Testimonials</h2>
          </ScrollReveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 100}>
                <div className="glass-card card" style={{ height: '100%' }}>
                  <div style={{ color: 'var(--accent-warm)', marginBottom: '16px', fontSize: '1.2rem' }}>
                    {"★".repeat(t.rating)}
                  </div>
                  <p style={{ fontStyle: 'italic', marginBottom: '24px', color: 'var(--text-primary)', lineHeight: 1.6 }}>"{t.quote}"</p>
                  <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: '4px' }}>{t.name}</h4>
                    <p className="caption">{t.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section style={{ backgroundColor: '#000', borderTop: '1px solid var(--border)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', marginBottom: '24px', letterSpacing: '-0.03em' }}>Ready to Elevate Your Brand?</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: 'var(--text-secondary)' }}>Let's talk about your project today.</p>
            <a href="https://wa.me/265989989706" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '10px' }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.81 11.81 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z"/>
              </svg>
              WhatsApp Us Now
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
