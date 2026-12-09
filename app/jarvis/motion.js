import { animate, inView, scroll, stagger } from 'framer-motion';
import './motion.css';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
const atmosphere = hero.querySelector('.hero-atmosphere');
const screenshot = document.querySelector('.screen img');
const features = document.querySelector('.grid');
const setup = document.querySelector('.setup');
const easing = [0.22, 1, 0.36, 1];

function syncMotion() {
  cleanupMotion();
  if (reducedMotion.matches) return;

  const animations = [];
  const enter = (elements, distance = 24) => {
    animations.push(animate(elements, { opacity: [0, 1], y: [distance, 0] }, {
      duration: 0.7,
      delay: stagger(0.075),
      ease: easing,
    }));
  };

  enter([...hero.children].filter((element) => element !== atmosphere));
  enter(document.querySelector('.screen'), 16);

  const stopFeatures = inView(features, () => enter([...features.children]), { amount: 0.12 });
  const stopSetup = inView(setup, () => enter(setup), { amount: 0.15 });
  const stopScreenshot = scroll(
    animate(screenshot, { y: ['-2%', '2%'] }, { ease: 'linear' }),
    { target: screenshot.parentElement, offset: ['start end', 'end start'] },
  );
  const stopAtmosphere = scroll(
    animate(atmosphere, { y: [0, 80] }, { ease: 'linear' }),
    { target: hero, offset: ['start start', 'end start'] },
  );

  cleanupMotion = () => {
    stopFeatures();
    stopSetup();
    stopScreenshot();
    stopAtmosphere();
    animations.forEach((animation) => animation.cancel());
    screenshot.style.removeProperty('transform');
    atmosphere.style.removeProperty('transform');
  };
}

let cleanupMotion = () => {};
syncMotion();
reducedMotion.addEventListener('change', syncMotion);
