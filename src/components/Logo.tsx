export function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <svg width="48" height="48" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
        {/* Top blue arc */}
        <path d="M 40 100 A 60 60 0 0 1 160 100" stroke="#00185A" strokeWidth="8" strokeLinecap="round" fill="none" />
        {/* Bottom orange arc */}
        <path d="M 160 100 A 60 60 0 0 1 40 100" stroke="#EB7A1E" strokeWidth="8" strokeLinecap="round" fill="none" />
        
        {/* MDCM Text Inside Circle */}
        <text x="100" y="118" fontSize="64" fontWeight="900" textAnchor="middle" style={{fontFamily: 'sans-serif', letterSpacing: '-2px'}}>
          <tspan fill="#00185A">MD</tspan>
          <tspan fill="#EB7A1E">CM</tspan>
        </text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, marginTop: '2px' }}>
        <span style={{ fontWeight: 800, color: '#fff', fontSize: '1.25rem', letterSpacing: '0.02em' }}>MDCM</span>
        <span style={{ fontWeight: 600, color: '#EB7A1E', fontSize: '0.65rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Media Agency</span>
      </div>
    </div>
  );
}
