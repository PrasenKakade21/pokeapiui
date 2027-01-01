import { useEffect, useRef } from 'react';

// A half-sun behind a page's title and search panel, exactly as wide as the panel.
// Place it straight after the panel, with the title straight before the panel.
// It is a separate element so that the panel can still stick to the top while scrolling.
const SunRise = () => {
  const ref = useRef(null);

  useEffect(() => {
    const anchor = ref.current;
    const panel = anchor.previousElementSibling;
    const title = panel.previousElementSibling;

    const fit = () => {
      const gap = parseFloat(getComputedStyle(panel).marginBottom);
      const height = title.offsetHeight + parseFloat(getComputedStyle(title).marginBottom) + panel.offsetHeight;
      anchor.style.setProperty('--sun-gap', `${gap}px`);
      anchor.style.setProperty('--sun-height', `${height}px`);
    };

    const observer = new ResizeObserver(fit);
    observer.observe(title);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="sun-rise" aria-hidden="true">
      <div className="sky-sun" />
    </div>
  );
};

export default SunRise;
