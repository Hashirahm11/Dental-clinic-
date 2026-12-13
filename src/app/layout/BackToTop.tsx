import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const SCROLL_VISIBILITY_THRESHOLD_PX = 420;

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > SCROLL_VISIBILITY_THRESHOLD_PX);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-5 right-5 z-[var(--z-floating)] w-11 h-11 rounded-[var(--radius-md)] bg-accent text-white border border-accent-strong shadow-md hover:bg-accent-strong inline-flex items-center justify-center transition-[transform,background-color] duration-[var(--duration-fast)] ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
