import confetti from 'canvas-confetti';

export function fireConfetti() {
  if (typeof window === 'undefined') return;

  try {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#10b981', '#f59e0b', '#38bdf8', '#ec4899'],
    });
  } catch (err) {
    console.warn('Confetti trigger failed:', err);
  }
}

export function fireLevelUpCelebration() {
  if (typeof window === 'undefined') return;

  try {
    const end = Date.now() + 1000;
    const colors = ['#f59e0b', '#10b981', '#818cf8', '#38bdf8'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  } catch (err) {
    console.warn('Level-up celebration failed:', err);
  }
}
