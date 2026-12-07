import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, FormEvent, ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { media } from './media';
import type { MediaSlot } from './media';

function Photo({ slot, className = '', eager = false }: { slot: MediaSlot; className?: string; eager?: boolean }) {
  return <img className={`photo ${className}`} src={slot.src} alt={slot.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" style={{ aspectRatio: slot.aspectRatio, objectPosition: slot.focalPoint }} />;
}
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function Star({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M32 2v60M2 32h60M11 11l42 42M11 53l42-42" stroke="currentColor" strokeWidth="1"/><circle cx="32" cy="32" r="21" stroke="currentColor"/></svg>;
}
const rooms = [
  { name: 'Living room', area: '64 m²', text: 'Doors disappear. The sea breeze moves through. Life finds its own rhythm.', photo: media.living },
  { name: 'Courtyard & terrace', area: '120 m²', text: 'An old olive tree, a long lunch, and nowhere else you need to be.', photo: media.terrace },
  { name: 'Reading room', area: '28 m²', text: 'A sun-warmed corner for a favourite book and the luxury of an empty afternoon.', photo: media.retreat },
];
function RoomSequence() {
  const [active, setActive] = useState(0);
  const manual = useRef(false);
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const update = () => {
      if (!ref.current || manual.current || window.innerWidth < 768) return;
      const rect = ref.current.getBoundingClientRect();
      const progress = (window.innerHeight * 0.7 - rect.top) / rect.height;
      setActive(Math.max(0, Math.min(2, Math.floor(progress * 3))));
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [reduced]);
  return <section id="spaces" className="spaces section-pad" ref={ref}>
    <Reveal className="section-heading"><span className="eyebrow">A considered way of living</span><h2>Room to <em>simply be.</em></h2><p>Every space opens to something beautiful.</p></Reveal>
    <div className="room-layout"><div className="room-guide">
      <div className="plan-wrap"><svg className="floor-plan" viewBox="0 0 360 300" role="img" aria-label={`Conceptual floor plan, ${rooms[active].name} highlighted. Use the room buttons below to explore.`}>
        <defs><pattern id="stone" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="currentColor" strokeWidth="0.3" opacity="0.25"/></pattern></defs>
        <path d="M30 35H330V265H30Z" fill="none" stroke="currentColor" strokeWidth="3"/>
        <path d="M40 45H190V150H40Z" className={active === 0 ? 'plan-active' : 'plan-room'}/><path d="M40 160H320V255H40Z" className={active === 1 ? 'plan-active' : 'plan-room'}/><path d="M200 45H320V150H200Z" className={active === 2 ? 'plan-active' : 'plan-room'}/>
        <path d="M195 35V155M30 155H95M125 155H240M270 155H330" stroke="currentColor" strokeWidth="3"/>
        <path d="M52 60h70v30H52zM52 95h30v35H52zM105 100h55v30h-55zM232 65h60v50h-60zM232 115v15m60-15v15" stroke="currentColor" fill="none"/>
        <path d="M60 180h125v55H60z" fill="url(#stone)" stroke="currentColor" strokeWidth="0.5"/>
        <circle cx="263" cy="208" r="27" fill="none" stroke="currentColor"/><circle cx="263" cy="208" r="19" fill="none" stroke="currentColor" strokeDasharray="3 4"/>
        <text x="140" y="75">01</text><text x="105" y="212">02</text><text x="279" y="140">03</text><path d="M340 35V12l-4 8m4-8 4 8" stroke="currentColor"/><text x="337" y="8" fontSize="8">N</text>
      </svg><span className="plan-note">Ground floor · Illustrative plan</span></div>
      <div className="room-buttons" aria-label="Explore the rooms">{rooms.map((room, i) => <button key={room.name} className={active === i ? 'active' : ''} aria-pressed={active === i} aria-controls="room-photo" onClick={() => { manual.current = true; setActive(i); }}><span className="room-index">0{i + 1}</span><span>{room.name}</span><span className="room-area">{room.area}</span></button>)}</div>
    </div><div className="room-image" id="room-photo"><div className="room-photo-stack">{rooms.map((room, i) => <motion.div key={room.name} className="room-layer" animate={{ opacity: active === i ? 1 : 0 }} transition={{ duration: reduced ? 0 : 0.65 }} aria-hidden={active !== i}><Photo slot={room.photo}/></motion.div>)}</div><div className="room-caption" aria-live="polite"><span>{rooms[active].photo.caption}</span><span className="tabular-nums">0{active + 1} / 03</span></div><p className="room-description">{rooms[active].text}</p></div></div>
  </section>;
}
function Evening() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 90%'] });
  const opacity = useTransform(scrollYProgress, [0.1, 0.75], [0, 1]);
  return <section ref={ref} className="evening" aria-labelledby="evening-title"><div className="evening-heading"><span className="eyebrow">From golden hour to blue</span><h2 id="evening-title">Stay for <em>the feeling.</em></h2><p>Some places are even more beautiful<br/>when the day begins to disappear.</p></div><div className="evening-image"><Photo slot={media.hero}/><motion.div className="dusk-layer" style={{ opacity: reduced ? 1 : opacity }}><Photo slot={media.dusk}/></motion.div><div className="evening-label"><span>CASA OLIVA</span><span>THE ART OF SLOW LIVING</span></div></div><div className="evening-foot"><span>One home. A thousand little moments.</span><Star/></div></section>;
}
function Inquiry({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const el = dialog.current;
    if (!el || !open) return;
    const previous = document.activeElement as HTMLElement | null;
    setSent(false);
    el.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { el.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, [open]);
  function submit(event: FormEvent) { event.preventDefault(); setSent(true); }
  return <dialog ref={dialog} className="inquiry" aria-labelledby="inquiry-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }} data-lenis-prevent>
    <div className="inquiry-inner"><button className="close-button" onClick={onClose} aria-label="Close inquiry">✕</button><span className="eyebrow">Your next chapter</span><h2 id="inquiry-title">Come and<br/><em>feel at home.</em></h2><p>A private introduction to Casa Oliva, at your pace.</p>
    {sent ? <div className="form-success" role="status"><Star/><h3>A beautiful beginning.</h3><p>Your demo inquiry is complete. No details have been sent or stored.</p><button className="primary-button" onClick={onClose}>Back to the residence</button></div> : <form onSubmit={submit}><label>Your name<input name="name" autoComplete="name" required placeholder="Full name" maxLength={120}/></label><label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" maxLength={180}/></label><label>A little about your plans <span>(optional)</span><textarea name="message" rows={3} placeholder="What brings you to Casa Oliva?" maxLength={2000}/></label><p className="form-note">This is an Audace showcase. The form demonstrates the experience; it does not send or store your details.</p><button className="primary-button" type="submit">Request a private viewing</button></form>}<div className="inquiry-brand">serein<span>ESTATES</span></div></div>
  </dialog>;
}
export default function App() {
  const [inquiry, setInquiry] = useState(false);
  const reduced = useReducedMotion();
  const hero = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, duration: 1.15, anchors: true });
    return () => lenis.destroy();
  }, [reduced]);
  return <><a href="#main" className="skip-link">Skip to content</a><header className="navigation"><a className="wordmark" href="#" aria-label="Serein Estates home">serein<span>ESTATES</span></a><nav aria-label="Main navigation"><a href="#residence">The residence</a><a href="#spaces">The spaces</a><a href="#details">The details</a></nav><button className="nav-inquiry" onClick={() => setInquiry(true)}>Arrange a viewing<span className="small-plus" aria-hidden="true">+</span></button></header>
  <main id="main"><section className="opening"><div className="opening-top"><span className="eyebrow">Exceptional homes. Extraordinary living.</span><span className="location">MALLORCA, BALEARIC ISLANDS</span></div><div className="title-row"><h1>Casa <em>Oliva</em><span className="title-star" aria-hidden="true">✳</span></h1><p>A quieter kind<br/>of extraordinary.</p></div><div className="hero-frame" ref={hero}><motion.div className="hero-motion" style={{ y: reduced ? 0 : heroY } as CSSProperties}><Photo slot={media.hero} eager/></motion.div><div className="hero-bottom"><span>A home shaped by light.<br/>A life shaped by you.</span><a href="#residence" className="explore-circle" aria-label="Explore the residence"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1"/></svg></a></div><div className="hero-side">SELECTED BY SEREIN</div></div><div className="opening-caption"><span>AN EXCEPTIONAL MEDITERRANEAN RESIDENCE</span><span>39°43′ N &nbsp; 2°37′ E</span></div></section>
  <section id="residence" className="residence section-pad"><div className="intro-grid"><span className="eyebrow">The art of belonging</span><Reveal><h2>Some homes are built.<br/>Others are <em>felt.</em></h2><div className="intro-copy"><p>Beyond the olive trees, where the land meets the Mediterranean, a different rhythm begins.</p><p>Casa Oliva brings together the warmth of a courtyard home and the openness of coastal living. Natural materials, generous spaces, and light that moves with you.</p></div></Reveal></div><Reveal className="facts"><div><strong>420<span> m²</span></strong><span>INTERIOR LIVING</span></div><div><strong>04</strong><span>BEDROOM SUITES</span></div><div><strong>1,850<span> m²</span></strong><span>PRIVATE GROUNDS</span></div><div><strong>∞</strong><span>MEDITERRANEAN VIEWS</span></div></Reveal><div className="story-pair"><Reveal className="story-large"><Photo slot={media.courtyard}/><span className="image-caption">Rooted in nature. Open to possibility.</span></Reveal><Reveal className="story-small"><div className="story-quote"><Star/><h3>Life, with a little<br/>more <em>room to breathe.</em></h3></div><Photo slot={media.living}/><span className="image-caption">Inside and outside, beautifully blurred.</span></Reveal></div></section>
  <RoomSequence/>
  <section id="details" className="materials section-pad"><Reveal className="material-copy"><span className="eyebrow">Beauty in the quiet details</span><h2>Nothing excess.<br/><em>Everything felt.</em></h2><p>Cool stone underfoot. The grain of oak beneath your hand. Linen catching the afternoon breeze. A palette borrowed from the landscape, made to grow more beautiful with time.</p><div className="swatches"><div><i className="swatch stone"/>Travertine</div><div><i className="swatch oak"/>Natural oak</div><div><i className="swatch linen"/>Linen</div></div></Reveal><Reveal className="material-image"><Photo slot={media.material}/><span className="image-caption">A study in texture, warmth, and restraint.</span></Reveal></section>
  <Evening/>
  <section className="closing section-pad"><Reveal><span className="eyebrow">A rare place to call your own</span><h2>Your next chapter,<br/><em>beautifully unwritten.</em></h2><p>Discover Casa Oliva in person.<br/>We would love to show you around.</p><button className="primary-button" onClick={() => setInquiry(true)}>Arrange a private viewing</button><span className="closing-note">Personal. Private. At your pace.</span></Reveal></section></main>
  <footer><div className="footer-top"><a href="#" className="wordmark">serein<span>ESTATES</span></a><p>Exceptional homes.<br/>Thoughtfully selected.</p><a href="#residence">Back to the residence</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Serein Estates · A fictional property showcase</span><span>DESIGNED BY <b>AUDACE</b></span></div></footer><Inquiry open={inquiry} onClose={() => setInquiry(false)}/></>;
}
