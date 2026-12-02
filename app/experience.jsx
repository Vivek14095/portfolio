import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

const ease = [.22, 1, .36, 1];

export function Intro({ onDone }) {
  const skip = useRef(null);
  useEffect(() => {
    const timer = window.setTimeout(onDone, 2050);
    skip.current?.focus({preventScroll:true});
    const escape = (event) => { if (event.key === 'Escape') onDone(); };
    document.addEventListener('keydown', escape);
    return () => { clearTimeout(timer); document.removeEventListener('keydown', escape); };
  }, [onDone]);
  return <motion.div className="intro-screen" initial={{opacity:1}} exit={{y:'-100%',opacity:1}} transition={{duration:.72,ease}} role="dialog" aria-modal="true" aria-label="Portfolio introduction">
    <div className="intro-grid" aria-hidden="true" />
    <motion.div className="intro-terminal" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{duration:.5,ease}}>
      <div className="intro-code" aria-hidden="true"><span>&lt;</span><motion.span initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} transition={{delay:.15,duration:.65,ease}}>VK</motion.span><span>/&gt;</span></div>
      <motion.p className="intro-label" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.18}}>VIVEK KUMAR / DEVELOPER</motion.p>
      <motion.h2 initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.32,duration:.65,ease}}>Build with curiosity.<br/><span>Refine with purpose.</span></motion.h2>
      <div className="intro-track" aria-hidden="true"><motion.div initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1.65,delay:.1,ease:[.35,0,.2,1]}}/></div>
      <div className="intro-foot"><span>INITIALIZING INTERFACE</span><span>V2.2</span></div>
    </motion.div>
    <button className="intro-skip" ref={skip} onClick={onDone}>Skip intro</button>
  </motion.div>;
}

export function PortraitMotion({ children }) {
  const reduced = useReducedMotion();
  const rotateX = useMotionValue(0), rotateY = useMotionValue(0);
  const x = useSpring(rotateX,{stiffness:130,damping:22}), y = useSpring(rotateY,{stiffness:130,damping:22});
  function move(e){if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();rotateX.set((.5-(e.clientY-r.top)/r.height)*9);rotateY.set(((e.clientX-r.left)/r.width-.5)*9)}
  function reset(){rotateX.set(0);rotateY.set(0)}
  return <motion.div className="portrait-motion" onPointerMove={move} onPointerLeave={reset} style={reduced?{}:{rotateX:x,rotateY:y,transformPerspective:900}}>{children}</motion.div>;
}

export function SectionSignal(){const reduced=useReducedMotion();return <motion.span className="section-signal" aria-hidden="true" initial={reduced?false:{scaleX:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:.7,ease}}/>}
