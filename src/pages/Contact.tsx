import { useState, FormEvent } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { services } from '../data/services';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    details: ''
  });
  
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    const newErrors: { [key: string]: boolean } = {};
    if (!formData.name) newErrors.name = true;
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = true;
    if (!formData.phone) newErrors.phone = true;
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // add shake animation
      setTimeout(() => setErrors({}), 3000); // clear visual error after 3s
      return;
    }

    // Simulate submission success
    setSubmitStatus('success');
    setFormData({ name: '', email: '', phone: '', service: '', details: '' });
  };

  const errorShakeStyle = {
    animation: 'shake 0.5s',
  };

  return (
    <>
      <style>
        {`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
          }
        `}
      </style>

      <section className="page-hero">
        <div className="container">
          <ScrollReveal>
            <h1 className="display-title" style={{ marginBottom: '16px' }}>Get In Touch</h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>We'd love to hear about your project.</p>
          </ScrollReveal>
        </div>
      </section>

      <section style={{ paddingTop: '0' }}>
        <div className="container grid-2">
          
          {/* Contact Form */}
          <ScrollReveal>
            <div className="card glass-card" style={{ padding: '40px' }}>
              {submitStatus === 'success' ? (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--success)', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>Message received!</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>We'll contact you within 24 hours.</p>
                  <button onClick={() => setSubmitStatus('idle')} className="btn btn-outline" style={{ marginTop: '32px' }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="input-group">
                    <label htmlFor="name">Full Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      className={`input-field ${errors.name ? 'error' : ''}`} 
                      style={errors.name ? errorShakeStyle : {}}
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div className="input-group">
                    <label htmlFor="email">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      className={`input-field ${errors.email ? 'error' : ''}`}
                      style={errors.email ? errorShakeStyle : {}}
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className={`input-field ${errors.phone ? 'error' : ''}`}
                      style={errors.phone ? errorShakeStyle : {}}
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      placeholder="+265 99X XXX XXX"
                    />
                  </div>

                  <div className="input-group">
                    <label htmlFor="service">Service Interested In</label>
                    <select 
                      id="service" 
                      className="input-field"
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                    >
                      <option value="">Select a service...</option>
                      {services.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="input-group">
                    <label htmlFor="details">Project Details</label>
                    <textarea 
                      id="details" 
                      className="input-field"
                      value={formData.details}
                      onChange={e => setFormData({...formData, details: e.target.value})}
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', padding: '1rem' }}>
                    Send Message &rarr;
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Contact Info Panel */}
          <ScrollReveal delay={200}>
            <div>
              <div className="card glass-card" style={{ padding: '40px', marginBottom: '32px' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '32px' }}>Contact Information</h3>
                
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
                  <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ color: 'var(--accent)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                    </div>
                    <span style={{ fontSize: '1.1rem' }}>+265 989 989 706</span>
                  </li>
                  <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ color: 'var(--accent)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    </div>
                    <span style={{ fontSize: '1.1rem' }}>hello@mdcmmedia.com</span>
                  </li>
                  <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ color: 'var(--accent)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    </div>
                    <span style={{ fontSize: '1.1rem' }}>Lilongwe, Malawi</span>
                  </li>
                  <li style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ color: 'var(--whatsapp)' }}>
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.81 11.81 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413Z"/></svg>
                    </div>
                    <span style={{ fontSize: '1.1rem' }}>+265 989 989 706</span>
                  </li>
                </ul>

                <a 
                  href="https://wa.me/265989989706?text=Hello%2C%20I%27d%20like%20to%20discuss%20a%20project." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-whatsapp"
                  style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', justifyContent: 'center' }}
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>

              {/* Map Placeholder */}
              <div className="card" style={{ height: '240px', padding: 0, position: 'relative', overflow: 'hidden', background: 'var(--bg-tertiary)' }}>
                <div style={{ width: '100%', height: '100%', backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)', backgroundSize: '20px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '16px' }}>
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <p className="mono">Find Us Here</p>
                </div>
              </div>

              {/* Socials Row */}
              <div style={{ display: 'flex', gap: '24px', marginTop: '32px', justifyContent: 'center' }}>
                {['Facebook', 'Instagram', 'LinkedIn', 'YouTube'].map(social => (
                  <a key={social} href="#" aria-label={social} style={{ color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {social === 'Facebook' && <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>}
                      {social === 'Instagram' && <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></>}
                      {social === 'LinkedIn' && <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></>}
                      {social === 'YouTube' && <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></>}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
