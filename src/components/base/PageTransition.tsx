import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [visible, setVisible] = useState(true);
  const prevPathRef = useRef(location.pathname);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (location.pathname === prevPathRef.current) return;
    prevPathRef.current = location.pathname;

    if (timerRef.current) clearTimeout(timerRef.current);

    // Fade out
    setVisible(false);

    timerRef.current = setTimeout(() => {
      setDisplayChildren(children);
      setVisible(true);
    }, 200);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [location.pathname, children]);

  useEffect(() => {
    if (visible) setDisplayChildren(children);
  }, [children, visible]);

  return (
    // NO transform here — only opacity to avoid breaking position:fixed navbars
    <div
      style={{
        opacity: visible ? 1 : 0,
        transition: visible
          ? 'opacity 300ms ease-out'
          : 'opacity 200ms ease-in',
      }}
    >
      {displayChildren}
    </div>
  );
}
