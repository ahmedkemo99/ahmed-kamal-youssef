import React, { useEffect, useState } from 'react';

export default function StatusBar() {
  const [clock, setClock] = useState('');
  const [section, setSection] = useState('HOME');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false, timeZone: 'Africa/Cairo',
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    const ids = ['home', 'about', 'skills', 'experience', 'projects', 'graphic-design', 'services', 'certifications', 'contact'];
    const observers = ids.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const o = new IntersectionObserver(
        ([e]) => e.isIntersecting && setSection(id.replace('-', ' ').toUpperCase()),
        { rootMargin: '-40% 0px -55% 0px' }
      );
      o.observe(el);
      return o;
    }).filter(Boolean);
    return () => { clearInterval(t); observers.forEach((o) => o.disconnect()); };
  }, []);

  return (
    <div className="status-bar" aria-hidden="true">
      <span className="status-online">● SYSTEM ONLINE</span>
      <span className="status-sep">|</span>
      <span>MODULE: {section}</span>
      <span className="status-sep status-hide-sm">|</span>
      <span className="status-hide-sm">AK.SYS v2026</span>
      <span className="status-spacer" />
      <span className="status-hide-sm">FAISAL, GIZA — EG</span>
      <span className="status-sep status-hide-sm">|</span>
      <span>{clock} CAI</span>
    </div>
  );
}
