import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const footballArt = [
  ['art2-maldini.webp','Paolo Maldini'],
  ['art3-sheva.webp','Andriy Shevchenko'],
  ['art4-ronaldo.webp','Ronaldo Nazário'],
  ['art6-zizu.webp','Zinedine Zidane'],
  ['kavara.webp','Khvicha Kvaratskhelia'],
  ['art9-neymar.webp','Neymar Jr.'],
];
const animeArt = [
  ['art7-kaiser.webp','Kaiser'],
  ['bg.webp','Anime artwork'],
];

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    let frame;
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('load', refresh); lenis.destroy(); };
  }, []);
}

function useTheme() {
  const [theme,setTheme] = useState(() => localStorage.getItem('portfolio-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme',theme);
  },[theme]);
  return [theme,() => setTheme(t => t === 'light' ? 'dark' : 'light')];
}

function Header({theme,toggleTheme}) {
  const [open,setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false),[location]);
  return <>
    <header className="top-bar app-topbar">
      <Link to="/" className="logo-link"><div className="nav-items-desktop">
        <div className="nav-item"><span>PRESENTED BY:</span> Sarthik</div>
        <div className="nav-item"><span>WORKS:</span> 2021 – Present</div>
        <div className="nav-item"><span>INSTAGRAM:</span> sarthik.22</div>
        <div className="nav-item"><span>MAIL:</span> sarthik.maity.22.11@gmail.com</div>
      </div></Link>
      <div className="header-actions">
        <button className="theme-toggle" onClick={toggleTheme} aria-label={theme==='light'?'Switch to dark mode':'Switch to light mode'}>{theme==='light'?<Moon/>:<Sun/>}</button>
        <button className="mobile-menu-btn app-menu-btn" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
      </div>
    </header>
    <AnimatePresence>
      {open && <motion.nav className="mobile-menu-overlay active app-mobile-menu" initial={{opacity:0,clipPath:'inset(0 0 100% 0)'}} animate={{opacity:1,clipPath:'inset(0 0 0% 0)'}} exit={{opacity:0,clipPath:'inset(0 0 100% 0)'}} transition={{duration:.45,ease:[.76,0,.24,1]}}>
        <div className="menu-content">
          <NavLink to="/" className="mobile-nav-item">Home</NavLink>
          <a href="/#about" className="mobile-nav-item">About</a>
          <a href="/#gallery" className="mobile-nav-item">Gallery</a>
          <a href="mailto:sarthik.maity.22.11@gmail.com" className="mobile-nav-item">Contact</a>
        </div>
      </motion.nav>}
    </AnimatePresence>
  </>;
}

function BottomMorphNav({footer=false}) {
  const [open,setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  return (
    <nav className={`bottom-morph-nav visible ${footer ? 'footer-morph-nav' : ''} ${open ? 'open' : ''}`} aria-label="Quick navigation">
      <button
        type="button"
        className="bottom-morph-toggle"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-label={open ? 'Close quick navigation' : 'Open quick navigation'}
      >
        <span>CONTACT</span>
        <span className="bottom-morph-icon" aria-hidden="true"/>
      </button>
      <div className="bottom-morph-menu">
        <Link to="/#about">About</Link>
        <Link to="/#gallery">Gallery</Link>
        <a href="mailto:sarthik.maity.22.11@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/sarthik-maity-004a68380/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="https://github.com/SARTHIKcodes" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://www.instagram.com/sarthik.22/" target="_blank" rel="noreferrer">Instagram</a>
      </div>
    </nav>
  );
}

function PageTransition({children}) {
  return <motion.div className="route-page" initial={{opacity:0,y:24,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-18,filter:'blur(8px)'}} transition={{duration:.55,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}

function Home() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title .word', { yPercent:115, rotate:3, stagger:.09, duration:1.25, ease:'power4.out', delay:.15 });
      gsap.from('.hero-subtitle span', {y:25,opacity:0,stagger:.12,duration:.8,ease:'power3.out',delay:.45});
      gsap.from('.polaroid', {y:70,rotate:8,opacity:0,duration:1.2,ease:'power4.out',delay:.35});
      gsap.utils.toArray('.gsap-reveal').forEach((el) => gsap.from(el,{y:65,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 86%'}}));
      gsap.to('.landscape-image',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.landscape-section',start:'top bottom',end:'bottom top',scrub:true}});
      gsap.from('.category-card',{y:60,opacity:0,stagger:.16,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.category-grid',start:'top 82%'}});
    },root);
    return () => ctx.revert();
  },[]);
  return <PageTransition><div ref={root} className="home-page">
    <section id="home" className="section-wrapper app-hero">
      <main className="container">
        <section className="hero-section">
          <div className="hero-title-wrap"><h1 className="hero-title"><span className="word">PORTFOLIO</span></h1></div>
          <div className="hero-subtitle"><span>GRAPHIC DESIGNER &</span><span>VIDEO EDITOR</span></div>
          <div className="polaroid-wrapper"><motion.div className="polaroid" whileHover={{rotate:0,scale:1.035}} transition={{type:'spring',stiffness:180}}>
            <img src="/assets/1.webp" alt="Sarthik portrait" fetchPriority="high"/><div className="polaroid-caption">Sarthik</div>
          </motion.div></div>
        </section>
        <section className="landscape-section"><div className="landscape-image-wrapper"><img src="/assets/image.webp" alt="Portfolio landscape" className="landscape-image"/></div><div className="page-number">01</div></section>
      </main>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17}/></a>
    </section>

    <section id="about" className="section-wrapper about-page app-about">
      <main className="about-container"><div className="about-grid">
        <div className="about-left gsap-reveal"><div className="polaroid-wrapper about-polaroid"><div className="polaroid"><div className="polaroid-header">IT'S ME</div><img src="/assets/5.webp" alt="Sarthik profile"/><div className="polaroid-info"><h2 className="profile-name">SARTHIK MAITY</h2><p className="social-handle">Instagram: @sarthik.22</p></div></div></div></div>
        <div className="about-right"><p className="eyebrow gsap-reveal">01 — A LITTLE INTRODUCTION</p><h1 className="about-title gsap-reveal">WHO I AM?</h1>
          <div className="about-stats gsap-reveal"><div className="stat"><span>BASED IN:</span> KOLKATA, INDIA</div><div className="stat"><span>FOCUS:</span> DESIGN & TECHNOLOGY</div></div>
          <div className="about-text gsap-reveal"><p>Hi, I’m Sarthik Maity, from Kolkata with a foot in two different worlds: Technology and Design. Currently, I’m pursuing my Bachelor’s in CSE (AI & Machine Learning). While I spend a lot of my time understanding algorithms and data, I’ve always believed that even the best tech needs to look good. That’s where my creative side comes in.</p><p>When I’m not coding, you’ll usually find me in Photoshop or editing videos. I’m a huge football fan, and most of my design work is centered around that — creating high-energy posters of my favorite players.</p></div>
        </div></div><div className="page-number-about">02</div></main>
    </section>

    <section id="gallery" className="section-wrapper gallery-section">
      <div className="gallery-container"><div className="gallery-header"><div><p className="eyebrow gsap-reveal">02 — SELECTED WORKS</p><h1 className="gallery-main-title gsap-reveal">MY WORK GALLERY</h1></div><div className="gallery-arrow"><ArrowDownRight/></div></div>
        <div className="category-grid">
          <Link to="/football" className="category-card"><div className="card-header"><span className="category-name">FOOTBALL</span><span className="category-number">01</span></div><div className="card-image"><img src="/FOOTBALL/art4-ronaldo.webp" alt="Football poster artwork"/></div><div className="category-foot"><span>PLAYER PORTRAITS & POSTERS</span><ArrowUpRight size={18}/></div></Link>
          <Link to="/anime" className="category-card"><div className="card-header"><span className="category-name">ANIME</span><span className="category-number">02</span></div><div className="card-image"><img src="/assets/bg.webp" alt="Anime artwork"/></div><div className="category-foot"><span>CHARACTER ARTWORK</span><ArrowUpRight size={18}/></div></Link>
        </div><div className="page-number-gallery">03</div>
      </div>
    </section>
    <Footer/>
  </div></PageTransition>;
}

function Footer() {
  const footerRef = useRef(null);
  const letters=['S','A','R','T','H','I','K'];
  const pics=['art2-maldini.webp','art4-ronaldo.webp','art3-sheva.webp','art6-zizu.webp','art7-kaiser.webp','art9-neymar.webp','kavara.webp'];
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    if (!('IntersectionObserver' in window)) {
      footer.classList.add('revealed');
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        footer.classList.add('revealed');
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return <footer ref={footerRef} id="contact" className="contact-section background-footer">
    <img className="footer-photo" src="/assets/image.webp" alt="" /><div className="footer-scrim"/>
    <div className="footer-content">
      <div className="footer-topline">
        <p className="footer-kicker">CREATE BOLD · DELIVER BETTER</p>
        <p className="footer-status"><span aria-hidden="true"/> AVAILABLE FOR PROJECTS</p>
      </div>
      <h2 className="footer-name hover-name" aria-label="Sarthik">{letters.map((letter,i)=><span key={i} className="footer-letter" style={{'--letter-photo':`url('/FOOTBALL/${pics[i]}')`}}>{letter}</span>)}</h2>
    </div>
    <BottomMorphNav footer/>
  </footer>;
}

function Gallery({type}) {
  const isFootball=type==='football';
  const items=isFootball?footballArt:animeArt;
  const title=isFootball?'Football Art':'Anime Art';
  const root=useRef(null);
  useLayoutEffect(()=>{
    const ctx=gsap.context(()=>{
      gsap.from('.gallery-page-heading',{y:50,opacity:0,duration:1,ease:'power4.out'});
      gsap.from('.masonry-item',{y:60,opacity:0,stagger:.12,duration:.9,ease:'power3.out',delay:.15});
    },root);
    return ()=>ctx.revert();
  },[type]);
  return <PageTransition><main className="food-gallery-container app-gallery" ref={root}>
    <Link to="/#gallery" className="back-link"><ArrowLeft size={15}/> BACK TO GALLERY</Link>
    <div className="gallery-page-heading"><p className="eyebrow">SELECTED WORKS / 0{isFootball?'1':'2'}</p><h1 className="gallery-title">{title}</h1><p className="gallery-intro">{isFootball?'A collection of football-inspired player artwork and visual experiments.':'A small collection of anime-inspired visual artwork.'}</p></div>
    <div className="masonry-grid">{items.map(([file,name],i)=>{
      const src=isFootball?`/FOOTBALL/${file}`:(file==='bg.webp'?`/assets/${file}`:`/FOOTBALL/${file}`);
      return <motion.article className="masonry-item" key={file} whileHover={{y:-7}} transition={{duration:.3}}>
        <img src={src} alt={name} loading="lazy"/>
        <div className="item-overlay"><span className="item-title">{name}</span><a href={src} download className="download-btn">Download Image <ArrowUpRight size={14}/></a></div>
        <span className="gallery-item-index">0{i+1}</span>
      </motion.article>;
    })}</div>
    <div className="gallery-bottom-link"><Link to="/#gallery">← EXPLORE OTHER COLLECTIONS</Link></div>
  </main></PageTransition>;
}

export default function App(){
  useSmoothScroll();
  const [theme,toggleTheme]=useTheme();
  const [loading,setLoading] = useState(true);
  const location=useLocation();
  useEffect(() => {
    let settledTimer;
    let fallbackTimer;

    const finishLoading = () => {
      clearTimeout(settledTimer);
      settledTimer = window.setTimeout(() => setLoading(false), 1550);
    };

    if (document.readyState === 'complete') finishLoading();
    else window.addEventListener('load', finishLoading, { once:true });

    fallbackTimer = window.setTimeout(finishLoading, 1500);
    return () => {
      window.removeEventListener('load', finishLoading);
      clearTimeout(settledTimer);
      clearTimeout(fallbackTimer);
    };
  },[]);
  useEffect(() => {
    document.body.classList.toggle('loading', loading);
    document.body.classList.toggle('page-ready', !loading);
  },[loading]);
  useEffect(()=>{
    if (location.hash) {
      const id = location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'}));
    } else {
      window.scrollTo({top:0,behavior:'instant'});
    }
  },[location.pathname,location.hash]);
  return <>
    <div className={`page-loader ${loading ? '' : 'loaded'}`} aria-hidden={!loading}>
      <div className="loader-portfolio">SARTHIK</div>
    </div>
    <Header theme={theme} toggleTheme={toggleTheme}/>
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home/>}/>
        <Route path="/football" element={<Gallery type="football"/>}/>
        <Route path="/anime" element={<Gallery type="anime"/>}/>
      </Routes>
    </AnimatePresence>
  </>;
}
