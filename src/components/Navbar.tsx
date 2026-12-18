import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { requestCallbackAxios, extractErrorMessage, getProjectApiKey, validateLeadFields, extractLeadReference } from '../_api/user';
import toast from 'react-hot-toast';
import { projects, findProjectBySlug } from '../data/projects';
import LogoHero from '../assets/logo1.webp';
import LogoHero260 from '../assets/logo1-260.webp';
import LogoOther from '../assets/logo2.webp';
import LogoOther260 from '../assets/logo2-260.webp';

import infinityHero from '../assets/agarwal-infinity-hero-flats-in-virar-west.webp';
import skyriseHero from '../assets/skyRise1-flats-in-virar-west.webp';
import skyHeightsHero from '../assets/agarwalSkyheight-luxury-flats-in-virar-west.webp';
import horizonHero from '../assets/horizon-residential-projects-virar.webp';

const projectImages: Record<string, string> = {
  infinity: infinityHero,
  skyrise: skyriseHero,
  'sky-heights': skyHeightsHero,
  horizon: horizonHero,
};

// Completed projects list from original site
const completedProjects = [
  { name: 'Agarwal Palazzo', sub: 'Borivali West', href: '/completed-projects' },
  { name: 'Krishna Heritage', sub: 'Kandivali West', href: '/completed-projects' },
  { name: 'Vinay Heights', sub: 'Mira Road East', href: '/completed-projects' },
  { name: 'Vinay Kumkum', sub: 'Goregaon West', href: '/completed-projects' },
  { name: 'Agarwal Paramount', sub: 'Virar West', href: '/completed-projects' },
  { name: 'Agarwal Exotica', sub: 'Vasai East', href: '/completed-projects' },
  { name: 'Agarwal Lifestyle', sub: 'Virar West', href: '/completed-projects' },
  { name: 'Balaji Banquets', sub: 'Virar West', href: '/completed-projects' },
  { name: 'Viva Gokul Arcade', sub: 'Virar West', href: '/completed-projects' },
  { name: 'Viva Vrindavan', sub: 'Virar West', href: '/completed-projects' },
  { name: 'Vrindavan Gardens', sub: 'Vasai East', href: '/completed-projects' },
  { name: 'Vrindavan Township', sub: 'Virar West', href: '/completed-projects' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOngoingOpen, setMobileOngoingOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const location = useLocation();
  const megaTimer = useRef<number | null>(null);
  const ddTimer = useRef<number | null>(null);



  const [isEnquireModalOpen, setIsEnquireModalOpen] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactReference, setContactReference] = useState<string | null>(null);

  const routeSlug = location.pathname.startsWith('/projects/') ? location.pathname.split('/')[2] : undefined;
  const activeProject = routeSlug ? findProjectBySlug(routeSlug) : undefined;
  const activeProjectApiKey = activeProject ? getProjectApiKey(activeProject.slug) : undefined;

  useEffect(() => {
    const handleOpenEnquire = () => {
      setContactSubmitted(false);
      setContactReference(null);
      setIsEnquireModalOpen(true);
    };
    window.addEventListener('openEnquireModal', handleOpenEnquire);
    return () => {
      window.removeEventListener('openEnquireModal', handleOpenEnquire);
    };
  }, []);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = (formData.get('name') as string)?.trim() || '';
    const mobileNumber = (formData.get('mobile_number') as string)?.trim() || '';
    const email = (formData.get('email') as string)?.trim() || '';

    const validationError = validateLeadFields({ fullName, mobileNumber, email });
    if (validationError) {
      toast.error(validationError);
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await requestCallbackAxios({
        fullName,
        email,
        mobileNumber,
        ...(activeProjectApiKey ? { project: activeProjectApiKey } : {}),
      });
      toast.success(res?.message || 'Callback requested successfully!');
      setContactReference(extractLeadReference(res));
      setContactSubmitted(true);
      form.reset();
    } catch (error: any) {
      console.error('Error submitting form', error);
      const msg = extractErrorMessage(error, 'Failed to submit callback request. Please try again.');
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileOngoingOpen(false);
    setMegaOpen(false);
    setDdOpen(false);
  }, [location]);

  // Removed automatic scroll on path change to allow AnimatedRoutes to reset scroll to top instantly during transitions.

  const handleNavClick = (pathId: string) => {
    if (location.pathname === `/${pathId}`) {
      const el = document.getElementById(pathId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireClick = () => {
    setIsEnquireModalOpen(true);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    const paths = ['/story', '/projects', '/contact', '/'];
    if (paths.includes(location.pathname)) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (location.pathname !== '/') {
        window.history.pushState(null, '', '/');
      }
    }
  };

  // Delay closing so user can move mouse from trigger to panel
  const openMega = () => {
    if (megaTimer.current) clearTimeout(megaTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    megaTimer.current = window.setTimeout(() => setMegaOpen(false), 120);
  };
  const openDd = () => {
    if (ddTimer.current) clearTimeout(ddTimer.current);
    setDdOpen(true);
  };
  const closeDd = () => {
    ddTimer.current = window.setTimeout(() => setDdOpen(false), 120);
  };

  // Check if current page needs light navbar by default
  const isLightHero = location.pathname === '/sitemap' || location.pathname === '/completed-projects' || (location.pathname.startsWith('/blogs/') && location.pathname !== '/blogs') || location.pathname.endsWith('/faqs');
  const forceScrolledStyle = scrolled || isLightHero;

  // Nav base: transparent/blur; scrolled: white glass
  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: forceScrolledStyle ? 'rgba(255,255,255,.9)' : (location.pathname.endsWith('/faqs') ? 'transparent' : 'rgba(0, 0, 0, 0.15)'),
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    transition: 'transform 0.5s ease, background .5s, box-shadow .5s, padding .5s, top .45s cubic-bezier(.22,.61,.36,1)',
    padding: scrolled ? '8px 0' : '12px 0',
    boxShadow: scrolled ? '0 10px 40px -24px rgba(0,0,0,.22)' : 'none',
    borderBottom: forceScrolledStyle ? '1px solid rgba(20,20,18,.14)' : '1px solid rgba(255, 255, 255, 0.1)',
    transform: 'translateY(0)',
  };

  const brandColor = forceScrolledStyle ? 'var(--ink)' : 'var(--paper)';
  const ctaBorder = forceScrolledStyle ? 'var(--ink)' : 'var(--brass)';
  const ctaColor = forceScrolledStyle ? 'var(--ink)' : 'var(--paper)';
  const burgerColor = forceScrolledStyle ? 'var(--ink)' : 'var(--paper)';

  return (
    <>
      {/* NAV */}
      <nav style={navStyle} id="nav" className={forceScrolledStyle ? 'nav scrolled' : 'nav'}>
        <div className="wrap-widescreen" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'clamp(12px, 2vw, 24px)', flexWrap: 'nowrap' }}>
          {/* Brand */}
          <Link to="/" onClick={handleLogoClick} style={{ textDecoration: 'none', color: brandColor, lineHeight: 1, flexShrink: 0 }}>
            <img
              src={forceScrolledStyle ? LogoOther260 : LogoHero260}
              srcSet={forceScrolledStyle ? `${LogoOther260} 260w, ${LogoOther} 640w` : `${LogoHero260} 260w, ${LogoHero} 640w`}
              sizes="212px"
              width={212}
              height={40}
              alt="Agarwal Group"
              style={{ height: 'clamp(28px, 6vw, 40px)', width: 'auto', display: 'block', borderRadius: '6px', transition: 'filter 0.3s ease' }}
            />
          </Link>

          {/* Right Side Group */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px, 2vw, 24px)' }}>
            {/* Desktop Nav Links */}
            <div className="nav-links-desktop" style={{ display: 'flex', alignItems: 'center', gap: 'clamp(10px, 1.8vw, 26px)', whiteSpace: 'nowrap' }}>
              <Link
                to="/about-us"
                onClick={() => handleNavClick('about-us')}
                className={`lk ${location.pathname === '/about-us' ? 'active' : ''}`}
              >
                About Us
              </Link>

              {/* Ongoing Projects - mega trigger */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={openMega}
                onMouseLeave={closeMega}
              >
                <Link
                  to="/projects"
                  onClick={() => handleNavClick('projects')}
                  className={`lk dd-toggle ${location.pathname === '/projects' ? 'active' : ''}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Ongoing Projects
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                    style={{ transition: 'transform .3s', transform: megaOpen ? 'rotate(180deg)' : 'none' }}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
              </div>

              {/* Completed Projects - dropdown */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={openDd}
                onMouseLeave={closeDd}
              >
                <Link
                  to="/completed-projects"
                  onClick={() => handleNavClick('completed-projects')}
                  className={`lk dd-toggle ${location.pathname === '/completed-projects' ? 'active' : ''}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  Completed Projects
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                    style={{ transition: 'transform .3s', transform: ddOpen ? 'rotate(180deg)' : 'none' }}>
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>

                {/* Dropdown Panel */}
                {ddOpen && (
                  <div
                    onMouseEnter={openDd}
                    onMouseLeave={closeDd}
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 14px)',
                      left: 0,
                      width: 'min(600px, 80vw)',
                      background: 'var(--paper)',
                      border: '1px solid rgba(20,20,18,.14)',
                      borderRadius: '8px',
                      boxShadow: '0 30px 70px -26px rgba(20,20,18,.42)',
                      padding: '22px 22px 18px',
                      zIndex: 130,
                    }}
                  >
                    {/* Arrow */}
                    <div style={{ position: 'absolute', top: '-7px', left: '42px', width: '13px', height: '13px', background: 'var(--paper)', borderLeft: '1px solid rgba(20,20,18,.14)', borderTop: '1px solid rgba(20,20,18,.14)', transform: 'rotate(45deg)' }} />
                    <div style={{ fontSize: '.66rem', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--brass-deep)', fontWeight: 600, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                      Delivered Landmarks · 26+ Projects
                      <div style={{ flex: 1, height: '1px', background: 'rgba(20,20,18,.14)' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2px 14px' }}>
                      {completedProjects.map(p => (
                        <Link key={p.name} to={p.href}
                          style={{ display: 'block', padding: '8px 10px', borderRadius: '5px', textDecoration: 'none', transition: 'background .25s' }}
                          onMouseEnter={e => (e.currentTarget.style.background = 'var(--ivory)')}
                          onMouseLeave={e => (e.currentTarget.style.background = '')}>
                          <b style={{ display: 'block', fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: '.9rem', color: 'var(--ink)', lineHeight: 1.2 }}>{p.name}</b>
                          <span style={{ fontSize: '.7rem', color: 'var(--taupe)' }}>{p.sub}</span>
                        </Link>
                      ))}
                    </div>
                    <div style={{ marginTop: '14px', paddingTop: '13px', borderTop: '1px solid rgba(20,20,18,.14)', textAlign: 'right' }}>
                      <Link to="/completed-projects"
                        style={{ fontSize: '.72rem', letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--brass-deep)', textDecoration: 'none' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--ink)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--brass-deep)')}>
                        View all completed projects →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/blogs"
                className={`lk ${location.pathname === '/blogs' ? 'active' : ''}`}
              >
                Blogs
              </Link>

              <Link
                to="/channel-partner"
                className={`lk ${location.pathname === '/channel-partner' ? 'active' : ''}`}
              >
                Channel Partner
              </Link>

              <Link
                to="/contact"
                onClick={() => handleNavClick('contact')}
                className={`lk ${location.pathname === '/contact' ? 'active' : ''}`}
              >
                Contact Us
              </Link>

            </div>

            {/* CTA & Burger - Desktop & Mobile */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* CTA Button */}
              <button
                onClick={handleEnquireClick}
                style={{
                  border: `1px solid ${ctaBorder}`,
                  color: ctaColor,
                  background: 'transparent',
                  padding: 'clamp(8px, 1vw, 11px) clamp(12px, 1.5vw, 22px)',
                  borderRadius: '50px',
                  fontSize: 'clamp(0.7rem, 0.8vw, 0.76rem)',
                  letterSpacing: '.12em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: '.35s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.background = scrolled ? 'var(--ink)' : 'var(--brass)';
                  el.style.color = scrolled ? '#fff' : 'var(--pine)';
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget;
                  el.style.background = 'transparent';
                  el.style.color = ctaColor;
                }}
              >
                Enquire Now
              </button>

              {/* Mobile Burger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  display: 'none',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '4px',
                  background: scrolled ? 'rgba(30, 31, 26, 0.04)' : 'rgba(255, 255, 255, 0.08)',
                  border: scrolled ? '1px solid rgba(30, 31, 26, 0.1)' : '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '50%',
                  width: '42px',
                  height: '42px',
                  cursor: 'pointer',
                  padding: '0',
                  outline: 'none',
                  transition: 'background 0.3s, border-color 0.3s'
                }}
                className="burger-btn"
                aria-label="Toggle mobile menu"
              >
                <span style={{ width: '18px', height: '1.6px', background: burgerColor, display: 'block', transition: '.3s', transform: mobileMenuOpen ? 'rotate(45deg) translate(3.5px, 3.5px)' : 'none' }} />
                <span style={{ width: '18px', height: '1.6px', background: burgerColor, display: 'block', transition: '.3s', opacity: mobileMenuOpen ? 0 : 1 }} />
                <span style={{ width: '18px', height: '1.6px', background: burgerColor, display: 'block', transition: '.3s', transform: mobileMenuOpen ? 'rotate(-45deg) translate(3.5px, -3.5px)' : 'none' }} />
              </button>
            </div>
          </div>
        </div>

        {/* MEGA PANEL for Ongoing Projects */}
        <div
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'var(--paper)',
            borderTop: '1px solid rgba(20,20,18,.14)',
            borderBottom: '1px solid rgba(20,20,18,.14)',
            boxShadow: '0 38px 60px -34px rgba(20,20,18,.42)',
            padding: '28px 0 32px',
            opacity: megaOpen ? 1 : 0,
            visibility: megaOpen ? 'visible' : 'hidden',
            transform: megaOpen ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity .35s, transform .35s, visibility .35s',
            zIndex: 90,
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(20px, 5vw, 64px)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
              <span style={{ fontSize: '.68rem', letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--brass-deep)', fontWeight: 600 }}>Ongoing Projects</span>
              <Link to="/" onClick={() => handleNavClick('projects')}
                style={{ fontSize: '.72rem', letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--pine)', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--brass-deep)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--pine)')}>
                View all projects →
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '22px' }}>
              {projects.map(proj => {
                const isHorizon = proj.slug === 'horizon';
                const isSkyrise = proj.slug === 'skyrise';
                const Wrapper = isHorizon ? 'div' : Link;
                const wrapperProps = isHorizon ? {} : { to: `/projects/${proj.routeSlug}` };

                return (
                  <Wrapper key={proj.slug} {...(wrapperProps as any)} style={{ display: 'block', textDecoration: 'none', cursor: isHorizon ? 'default' : 'pointer' }}
                    onMouseEnter={e => {
                      if (isHorizon) return;
                      const h4 = e.currentTarget.querySelector('h4') as HTMLElement;
                      if (h4) h4.style.color = 'var(--brass-deep)';
                      const img = e.currentTarget.querySelector('img') as HTMLElement;
                      if (img) img.style.transform = isSkyrise ? 'scale(1.43)' : 'scale(1.07)';
                    }}
                    onMouseLeave={e => {
                      if (isHorizon) return;
                      const h4 = e.currentTarget.querySelector('h4') as HTMLElement;
                      if (h4) h4.style.color = 'var(--ink)';
                      const img = e.currentTarget.querySelector('img') as HTMLElement;
                      if (img) img.style.transform = isSkyrise ? 'scale(1.3)' : 'scale(1)';
                    }}>
                    {/* mc-img */}
                    <div style={{ aspectRatio: '16/10', overflow: 'hidden', borderRadius: '6px', marginBottom: '12px', position: 'relative', background: '#e7e1d4' }}>
                      <img
                        src={projectImages[proj.slug]}
                        alt={isHorizon ? 'Upcoming Mega Project in Virar West' : proj.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: isSkyrise ? 'scale(1.3)' : 'scale(1)', transition: 'transform .9s', display: 'block' }}
                        onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                      />
                      {isHorizon && (
                        <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--ivory)', border: '1px solid var(--brass-deep)', color: 'var(--brass-deep)', padding: '4px 8px', borderRadius: '4px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                          Coming Soon
                        </div>
                      )}
                    </div>
                    <h4 style={{ fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: '1.04rem', color: 'var(--ink)', lineHeight: 1.16, transition: 'color .3s' }}>{isHorizon ? 'Upcoming Mega Project in Virar West' : proj.name}</h4>
                    <div style={{ fontSize: '.74rem', color: 'var(--taupe)', marginTop: '2px' }}>{isHorizon ? 'To be announced soon' : proj.location}</div>
                    <div style={{ fontSize: '.78rem', color: 'var(--ink-soft)', marginTop: '7px', display: 'flex', gap: '12px', alignItems: 'baseline' }}>
                      {!isHorizon && (
                        <>
                          <span style={{ color: 'var(--brass-deep)', fontWeight: 600, fontFamily: '"Fraunces", serif', fontSize: '.92rem' }}>{proj.config}</span>
                          <span>{proj.startingPrice}</span>
                        </>
                      )}
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          </div>
        </div>
        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                background: forceScrolledStyle ? 'rgba(253, 252, 250, 0.98)' : 'rgba(30, 31, 26, 0.6)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderTop: forceScrolledStyle ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(220, 188, 124, 0.15)',
                borderBottom: forceScrolledStyle ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(220, 188, 124, 0.15)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
                display: 'flex',
                flexDirection: 'column',
                padding: '24px 32px 32px',
                maxHeight: 'calc(100vh - 70px)',
                zIndex: 99,
              }}
              className="mobile-dropdown"
            >

              {/* Drawer Scrollable Links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', flex: 1, overflowY: 'auto', paddingRight: '8px' }}>
                {[
                  { label: 'About Us', to: '/about-us', pathId: 'story' },
                  { label: 'Ongoing Projects', isAccordion: true, items: projects },
                  { label: 'Completed Projects', to: '/completed-projects' },
                  { label: 'Blogs', to: '/blogs' },
                  { label: 'Channel Partner', to: '/channel-partner' },
                  { label: 'Contact Us', to: '/contact', pathId: 'contact' },
                ].map(item => {
                  if (item.isAccordion) {
                    return (
                      <div key={item.label} style={{ display: 'flex', flexDirection: 'column' }}>
                        <button
                          onClick={() => setMobileOngoingOpen(!mobileOngoingOpen)}
                          style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            gap: '12px',
                            fontFamily: '"Fraunces", serif',
                            fontSize: '1.5rem',
                            fontWeight: 300,
                            color: forceScrolledStyle ? 'var(--ink)' : 'rgba(244, 240, 231, 0.9)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0,
                            textAlign: 'left',
                            transition: 'color .3s, transform 0.3s',
                            outline: 'none'
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {item.label}
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform .3s', transform: mobileOngoingOpen ? 'rotate(180deg)' : 'none', opacity: 0.7 }}>
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </span>
                        </button>
                        <AnimatePresence>
                          {mobileOngoingOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              style={{ overflow: 'hidden' }}
                            >
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', borderLeft: '1px solid rgba(220, 188, 124, 0.2)', paddingLeft: '14px', marginLeft: '4px', marginTop: '16px', marginBottom: '8px' }}>
                                {item.items?.map(p => {
                                  const isHorizon = p.slug === 'horizon';
                                  const Wrapper = isHorizon ? 'div' : Link;
                                  const wrapperProps = isHorizon ? {} : { to: `/projects/${p.routeSlug}`, onClick: () => setMobileMenuOpen(false) };

                                  return (
                                    <Wrapper
                                      key={p.slug}
                                      {...(wrapperProps as any)}
                                      style={{
                                        fontSize: '0.92rem',
                                        color: forceScrolledStyle ? 'rgba(20, 20, 18, 0.7)' : 'rgba(244, 240, 231, 0.7)',
                                        textDecoration: 'none',
                                        transition: 'color 0.3s, transform 0.3s',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: '12px',
                                        cursor: isHorizon ? 'default' : 'pointer'
                                      }}
                                      onMouseEnter={e => {
                                        if (isHorizon) return;
                                        e.currentTarget.style.color = 'var(--brass-bright)';
                                        e.currentTarget.style.transform = 'translateX(4px)';
                                      }}
                                      onMouseLeave={e => {
                                        if (isHorizon) return;
                                        e.currentTarget.style.color = forceScrolledStyle ? 'rgba(20, 20, 18, 0.7)' : 'rgba(244, 240, 231, 0.7)';
                                        e.currentTarget.style.transform = 'none';
                                      }}
                                    >
                                      <span style={{ whiteSpace: 'nowrap' }}>{isHorizon ? 'Upcoming Mega Project in Virar West' : p.name}</span>
                                      {isHorizon && (
                                        <span style={{ fontSize: '0.65rem', padding: '2px 8px', background: 'transparent', border: '1px solid currentColor', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
                                          Coming Soon
                                        </span>
                                      )}
                                    </Wrapper>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      to={item.to as string}
                      onClick={() => { setMobileMenuOpen(false); if (item.pathId) handleNavClick(item.pathId); }}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '12px',
                        fontFamily: '"Fraunces", serif',
                        fontSize: '1.5rem',
                        fontWeight: 300,
                        color: forceScrolledStyle ? 'var(--ink)' : 'rgba(244, 240, 231, 0.9)',
                        textDecoration: 'none',
                        transition: 'color .3s, transform 0.3s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'var(--brass-bright)'; e.currentTarget.style.transform = 'translateX(6px)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = forceScrolledStyle ? 'var(--ink)' : 'rgba(244, 240, 231, 0.9)'; e.currentTarget.style.transform = 'none'; }}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer / CTA */}
              <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: forceScrolledStyle ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(220, 188, 124, 0.15)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <button
                  onClick={() => { setMobileMenuOpen(false); handleEnquireClick(); }}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, var(--color-brass-bright), var(--color-brass))',
                    color: 'var(--color-pine)',
                    border: 'none',
                    padding: '14px 28px',
                    borderRadius: '50px',
                    fontSize: '.78rem',
                    letterSpacing: '.12em',
                    textTransform: 'uppercase',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 8px 20px -8px rgba(182, 142, 63, 0.4)',
                    transition: 'transform 0.3s, box-shadow 0.3s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 24px -6px rgba(182, 142, 63, 0.6)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 20px -8px rgba(182, 142, 63, 0.4)'; }}
                >
                  Enquire Now
                </button>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.74rem', color: forceScrolledStyle ? 'rgba(20, 20, 18, 0.5)' : 'rgba(244, 240, 231, 0.5)' }}>
                  <span>Sales: <a href="tel:+918408008001" style={{ color: forceScrolledStyle ? 'var(--brass-deep)' : 'var(--brass-bright)', textDecoration: 'none' }}>+91 840 800 8001</a></span>
                  <span>Email: <a href="mailto:sales@agarwalrealties.com" style={{ color: forceScrolledStyle ? 'var(--brass-deep)' : 'var(--brass-bright)', textDecoration: 'none' }}>sales@agarwalrealties.com</a></span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Responsive CSS for nav links and burger */}
      <style>{`
        .nav-links-desktop { display: flex !important; }
        .burger-btn { display: none !important; }
        .burger-btn:focus { outline: none; }
        @media (max-width: 1080px) {
          .nav-links-desktop { display: none !important; }
          .burger-btn { display: flex !important; }
        }
        @media (max-width: 1080px) {
          .mega-panel-inner { display: none !important; }
        }
      `}</style>

      {/* Enquire Now Modal */}
      <AnimatePresence>
        {isEnquireModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="testimonial-modal-backdrop"
            onClick={() => setIsEnquireModalOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.7)', padding: '20px' }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="form"
              onClick={(e) => e.stopPropagation()}
              style={{
                background: 'var(--color-ivory)', border: '1px solid var(--color-line)', borderRadius: '8px', padding: 'clamp(26px, 4vw, 42px)', paddingBottom: '24px', width: '100%', maxWidth: '500px', margin: 'auto', position: 'relative', top: 0, overflowY: 'auto', maxHeight: '90vh'
              }}
            >
              <button
                onClick={() => setIsEnquireModalOpen(false)}
                aria-label="Close modal"
                style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--color-ink)', padding: '4px' }}
              >
                <X size={24} />
              </button>

              <div className="ft serif" style={{ fontFamily: '"Fraunces", serif', fontSize: '1.6rem', fontWeight: 400, color: 'var(--color-ink)', paddingBottom: '4px', lineHeight: 1.4 }}>
                Request an <span className="text-brass">Immediate Callback</span> for Exclusive Offers.
              </div>
              <div className="fsub" style={{ fontSize: '.86rem', color: 'var(--color-ink-soft)', paddingBottom: '20px', marginBottom: '20px', fontWeight: 300, borderBottom: '1px solid var(--color-line)' }}>
                Share your details and our relationship manager will contact you with special offer.
              </div>
              <AnimatePresence mode="wait">
                {!contactSubmitted ? (
                  <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ display: 'block', fontSize: '.7rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--color-taupe)', fontWeight: 600 }}>Full Name*</label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Full Name"
                        style={{ width: '100%', border: '1px solid var(--color-line)', borderRadius: '4px', padding: '13px 15px', fontSize: '.95rem', fontFamily: 'inherit', color: 'var(--color-ink)', outline: 'none', background: '#ffffff' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ display: 'block', fontSize: '.7rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--color-taupe)', fontWeight: 600 }}>Mobile Number*</label>
                      <div style={{ display: 'flex', border: '1px solid var(--color-line)', borderRadius: '4px', overflow: 'hidden', background: '#ffffff' }}>
                        <span style={{ display: 'flex', alignItems: 'center', background: 'var(--color-ivory)', borderRight: '1px solid var(--color-line)', fontSize: '.95rem', fontWeight: 500, color: 'var(--color-ink)', padding: '0 13px', userSelect: 'none' }}>+91</span>
                        <input
                          type="tel"
                          name="mobile_number"
                          required
                          maxLength={10}
                          pattern="[0-9]{10}"
                          title="Please enter a valid 10-digit mobile number"
                          onInput={(e) => {
                            e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, '').slice(0, 10);
                          }}
                          placeholder="00000 00000"
                          style={{ width: '100%', flex: 1, border: 'none', padding: '13px 15px', fontSize: '.95rem', fontFamily: 'inherit', color: 'var(--color-ink)', outline: 'none', background: 'transparent' }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ display: 'block', fontSize: '.7rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--color-taupe)', fontWeight: 600 }}>Email Address*</label>
                      <input
                        type="email"
                        name="email"
                        required
                        pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
                        title="Please enter a valid email address (e.g. name@example.com)"
                        placeholder="you@email.com"
                        style={{ width: '100%', border: '1px solid var(--color-line)', borderRadius: '4px', padding: '13px 15px', fontSize: '.95rem', fontFamily: 'inherit', color: 'var(--color-ink)', outline: 'none', background: '#ffffff' }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="pcta-btn btn-enquire disabled:opacity-60 disabled:cursor-not-allowed"
                      style={{ width: '100%' }}
                    >
                      <span>{isSubmitting ? 'Sending Request...' : 'Get Best Offers'}</span>
                      <span className="arr">→</span>
                    </button>
                    <div style={{ fontSize: '.7rem', color: 'var(--color-taupe)', textAlign: 'center', lineHeight: 1.4, }}>
                      By Clicking Above Button, I Authorize Agarwal Group And Its Representatives To Call, SMS, Email Or Whatsapp Me About Its Products And Offers. This Consent Overrides Any Registration For DND NDNC.
                    </div>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px 0', gap: '16px' }}
                  >
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', color: 'rgb(16, 185, 129)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 className="serif" style={{ fontFamily: '"Fraunces", serif', fontSize: '1.5rem', fontWeight: 500, color: 'var(--color-ink)' }}>Callback Requested!</h3>
                    <p style={{ fontSize: '.86rem', color: 'var(--color-ink-soft)', lineHeight: 1.6 }}>
                      Thank you! Your details{activeProject ? <> for <strong>{activeProject.name}</strong></> : ''} have been submitted. Our relationship manager will reach out shortly.
                    </p>
                    {contactReference && (
                      <p style={{ fontSize: '.78rem', fontWeight: 600, color: 'var(--color-brass-deep)' }}>
                        Reference: {contactReference}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
