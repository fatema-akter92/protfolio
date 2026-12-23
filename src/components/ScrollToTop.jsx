import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      title="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[var(--surface)] border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--cyan)] hover:text-cyan-accent shadow-[var(--shadow-md)] flex items-center justify-center transition-all cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
