import { ScrollReveal } from '../components/ScrollReveal';
import { services } from '../data/services';

export function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <ScrollReveal>
            <h1 className="display-title" style={{ marginBottom: '16px' }}>Our Services</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>12 professional media services, all under one roof.</p>
          </ScrollReveal>
        </div>
      </section>

      <section style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="grid-3">
            {services.map((service, i) => {
              const whatsappMsg = encodeURIComponent(`Hi, I'm interested in ${service.title}`);
              const whatsappUrl = `https://wa.me/265989989706?text=${whatsappMsg}`;
              
              return (
                <ScrollReveal key={service.id} delay={(i % 3) * 100}>
                  <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', color: 'var(--accent)', border: '1px solid var(--border)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: service.icon }} />
                    </div>
                    <h3 style={{ marginBottom: '12px', fontSize: '1.25rem' }}>{service.title}</h3>
                    <p style={{ flexGrow: 1, marginBottom: '24px', fontSize: '0.95rem' }}>{service.description}</p>
                    <div>
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem', padding: '0.6rem 1rem' }}>
                        Get a Quote &rarr;
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
