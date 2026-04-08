export const useSmoothScroll = () => {
  const scrollToElement = (event: Event, selector: string, offset = 64) => {
    event.preventDefault();

    const target = document.querySelector(selector) as HTMLElement | null;
    if (!target) return;

    const start = window.scrollY;
    const end = target.offsetTop - offset;
    const distance = end - start;
    const duration = 700;
    let startTime: number | null = null;

    const ease = (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, start + distance * ease(progress));
      if (elapsed < duration) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  return { scrollToElement };
};
