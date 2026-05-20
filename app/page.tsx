'use client';

import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';

const shortVideos = [
  { title: 'Short Form Reel 01', embedUrl: 'https://streamable.com/e/30hlqf' },
  { title: 'Short Form Reel 02', embedUrl: 'https://streamable.com/e/3fvxa8' },
  { title: 'Short Form Reel 03', embedUrl: 'https://streamable.com/e/3qjfq6' },
  { title: 'Short Form Reel 04', embedUrl: 'https://streamable.com/e/1qkhfk' },
  { title: 'Short Form Reel 05', embedUrl: 'https://streamable.com/e/6o6a9t' },
  { title: 'Short Form Reel 06', embedUrl: 'https://streamable.com/e/onlag8' },
];

const heroShowcaseVideos = [
  {
    embedUrl: 'https://streamable.com/e/bxgws8?autoplay=1&muted=1&loop=1&nocontrols=1',
    title: 'Video Director',
  },
  {
    embedUrl: 'https://streamable.com/e/onlag8?autoplay=1&muted=1&loop=1&nocontrols=1',
    title: 'Success Story Edit',
  },
  {
    embedUrl: 'https://streamable.com/e/6o6a9t?autoplay=1&muted=1&loop=1&nocontrols=1',
    title: 'Types of Editing',
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('');
  const [formStatusColor, setFormStatusColor] = useState('var(--navy-soft)');
  const [isSending, setIsSending] = useState(false);
  const [viewsCount, setViewsCount] = useState(0);
  const [successCount, setSuccessCount] = useState(0);
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const metricsAnimationStarted = useRef(false);

  useEffect(() => {
    emailjs.init("LXEjN7N_puVsKZMZA");
  }, []);

  useEffect(() => {
    const metricsElement = metricsRef.current;
    if (!metricsElement) return;

    let animationFrame = 0;

    const startMetricAnimation = () => {
      if (metricsAnimationStarted.current) return;
      metricsAnimationStarted.current = true;

      const duration = 1700;
      const startTime = performance.now();

      const animateMetrics = (time: number) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setViewsCount(Math.round(easedProgress * 10));
        setSuccessCount(Number((easedProgress * 99.9).toFixed(1)));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animateMetrics);
        }
      };

      animationFrame = requestAnimationFrame(animateMetrics);
    };

    const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      startMetricAnimation();
      observer.disconnect(); // This works completely fine inside the callback here
    }
  },
  { threshold: 0.35 }
);

    observer.observe(metricsElement);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setFormStatus('Sending...');
    setFormStatusColor('var(--navy-soft)');

    const formData = new FormData(e.currentTarget);
    const templateParams = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      title: 'New Website Inquiry',
    };

    const serviceID = 'service_af1jjlj';
    const templateID = 'template_6tv7inh';

    emailjs.send(serviceID, templateID, templateParams)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setFormStatus('Thanks for reaching out. We will get back to you soon.');
        setFormStatusColor('green');
        e.currentTarget.reset();
      }, (error) => {
        console.log('FAILED...', error);
        setFormStatus('Oops! Something went wrong. Please try again later.');
        setFormStatusColor('red');
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="site-shell">
      <div className="page-orb orb-a"></div>
      <div className="page-orb orb-b"></div>

      <header className="site-header">
        <nav className="navbar">
          <a className="brand" href="#home" aria-label="Rendered Studio Home" onClick={(e) => handleNavClick(e, '#home')}>
            <img src="/LOGO.png" alt="Rendered Studio logo" className="brand-logo" />
            <span>Rendered Studio</span>
          </a>

          <div className={`nav-links ${menuOpen ? 'is-active' : ''}`}>
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Home</a>
            <a href="#process" onClick={(e) => handleNavClick(e, '#process')}>How We Do It</a>
            <a href="#portfolio" onClick={(e) => handleNavClick(e, '#portfolio')}>Portfolio</a>
            <a href="#team" onClick={(e) => handleNavClick(e, '#team')}>Team</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact Us</a>
          </div>

          <button 
            className={`menu-toggle ${menuOpen ? 'is-active' : ''}`} 
            aria-label="Toggle navigation" 
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="hamburger"></span>
          </button>
        </nav>
      </header>

      <main>
        <section id="home" className="section hero-section">
          <div className="hero-film-background" aria-hidden="true">
            <span className="hero-film-strip hero-film-strip-top"></span>
            <span className="hero-film-strip hero-film-strip-middle"></span>
            <span className="hero-film-strip hero-film-strip-bottom"></span>
          </div>

          <div className="hero-copy">
            <h1>
              <span className="hero-type-line">We help brands,</span>
              <span className="hero-type-line">creators and coaches</span>
              <span className="hero-type-line">with creative &amp; engaging</span>
              <span className="hero-type-line">
                <span className="highlight">Video Editing.</span>
              </span>
            </h1>
            <p>
              Rendered Studio shapes content into polished stories that feel premium, move fast,
              and connect with the right audience across long-form and short-form formats.
            </p>

            <div className="hero-actions hero-actions-centered">
              <a className="button button-primary" href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>
                Book your session
              </a>
              <a className="button button-secondary" href="#portfolio" onClick={(e) => handleNavClick(e, '#portfolio')}>
                See our work
              </a>
            </div>

            <div className="hero-video-marquee" aria-label="Featured editing showcase">
              <div className="hero-video-track">
                {[...heroShowcaseVideos, ...heroShowcaseVideos].map((video, index) => (
                  <article className="hero-video-card" key={`${video.embedUrl}-${index}`}>
                    <iframe
                      className="hero-video"
                      src={video.embedUrl}
                      title={video.title}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </article>
                ))}
              </div>
            </div>

            <div className="hero-metrics hero-metrics-centered" ref={metricsRef}>
              <article className="hero-metric-card">
                <div className="hero-metric-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 17l5-5 4 4 7-8" />
                    <path d="M15 8h4v4" />
                  </svg>
                </div>
                <strong>
                  <span className="metric-number">{viewsCount}</span> Million+
                  <span className="metric-label"> views generated</span>
                </strong>
              </article>
              <article className="hero-metric-card">
                <div className="hero-metric-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3l7 3v5c0 4.4-3 8.5-7 10-4-1.5-7-5.6-7-10V6l7-3z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <strong>
                  <span className="metric-number">{successCount.toFixed(1)}</span>%
                  <span className="metric-label"> Success rate</span>
                </strong>
              </article>
            </div>
          </div>
        </section>

        <section id="process" className="section process-section">
          <FilmBackdrop />
          <div className="section-heading">
            <span className="eyebrow">How We Do It</span>
            <h2>A smooth creative workflow from kickoff to delivery.</h2>
            <p>
              Every project follows a simple, collaborative process built to keep communication
              clear, edits intentional, and delivery stress-free.
            </p>
          </div>

          <div className="process-grid">
            <article className="process-card">
              <div className="process-card-top">
                <span className="process-number">01</span>
                <span className="process-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3l2.4 5.2L20 10l-4 3.8.9 5.2-4.9-2.8L7.1 19l.9-5.2L4 10l5.6-1.8z" />
                  </svg>
                </span>
              </div>
              <h3>Book Your Kickoff</h3>
              <p>We start with a quick chat to understand your brand, your goals, and your creative vision.</p>
            </article>

            <article className="process-card">
              <div className="process-card-top">
                <span className="process-number">02</span>
                <span className="process-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 16V5" />
                    <path d="M8 9l4-4 4 4" />
                    <path d="M5 19h14" />
                  </svg>
                </span>
              </div>
              <h3>Send Your Files</h3>
              <p>Just share your raw footage via Google Drive, Dropbox, or WeTransfer. It’s that simple.</p>
            </article>

            <article className="process-card">
              <div className="process-card-top">
                <span className="process-number">03</span>
                <span className="process-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="6" width="16" height="12" rx="3" />
                    <path d="M11 10l4 2-4 2z" />
                  </svg>
                </span>
              </div>
              <h3>The Creative Edit</h3>
              <p>Our team crafts your story. We add pacing, sound design, and graphics to make your video pop.</p>
            </article>

            <article className="process-card">
              <div className="process-card-top">
                <span className="process-number">04</span>
                <span className="process-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h16" />
                    <path d="M4 7h10" />
                    <path d="M4 17h7" />
                    <circle cx="18" cy="17" r="2.5" />
                  </svg>
                </span>
              </div>
              <h3>Review & Refine</h3>
              <p>Watch the first draft and share your thoughts. We’ll polish the details until it’s perfect.</p>
            </article>

            <article className="process-card">
              <div className="process-card-top">
                <span className="process-number">05</span>
                <span className="process-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 4c3.5 0 6 2.5 6 6-3 2-5 4-7 7-3.5 0-6-2.5-6-6 3-2 5-4 7-7z" />
                    <path d="M10 14l-3 3" />
                    <path d="M7 17l-1 3 3-1" />
                  </svg>
                </span>
              </div>
              <h3>Final Delivery</h3>
              <p>Once approved, we send over your high-quality files. Your video is ready to go live and engage your audience.</p>
            </article>
          </div>
        </section>

        <section id="portfolio" className="section portfolio-section">
          <FilmBackdrop />
          <div className="section-heading">
            <span className="eyebrow">Portfolio</span>
            <h2>From deep-dive stories to scroll-stopping reels.</h2>
            <p>
              Explore a mix of long-form narratives and high-performing short-form content
              designed to hold attention and elevate your message.
            </p>
          </div>

          <div className="portfolio-block">
            <div className="block-heading">
              <h3>Long Form Videos</h3>
              <p>Three featured examples that show pacing, clarity, and cinematic storytelling.</p>
            </div>

            <div className="video-grid">
              <article className="video-card">
                <div className="video-frame video-frame-wide">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/ZcopINwaE7U"
                    title="Documentary Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-meta">
                  <h4>Documentary Video</h4>
                  <p>Story-led edits shaped to hold attention and guide viewers through every beat.</p>
                </div>
              </article>

              <article className="video-card">
                <div className="video-frame video-frame-wide">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/ouHTdwLIwe0"
                    title="Explainer Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-meta">
                  <h4>Explainer Video</h4>
                  <p>Clean pacing, clear messaging, and visuals that make complex ideas feel simple.</p>
                </div>
              </article>

              <article className="video-card">
                <div className="video-frame video-frame-wide">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/1rZwF0dG9Ds"
                    title="Introductory Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="video-meta">
                  <h4>Introductory Video</h4>
                  <p>A polished introduction piece crafted to communicate personality and trust quickly.</p>
                </div>
              </article>
            </div>
          </div>

          <div className="portfolio-block short-form-block">
            <div className="block-heading">
              <h3>Short Form Videos</h3>
            </div>

            <div className="short-form-copy short-form-intro">
          
            </div>

            <div className="short-reel-rail" aria-label="Swipe through short form video reels">
              {shortVideos.map((video) => (
                <article className="short-reel-card" key={video.embedUrl}>
                  <div className="video-frame video-frame-tall">
                    <iframe
                      src={video.embedUrl}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <h4>{video.title}</h4>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="team" className="section team-section">
          <FilmBackdrop />
          <div className="section-heading">
            <span className="eyebrow">Team</span>
            <h2>A lean creative crew with a sharp eye for story, sound, and delivery.</h2>
            <p>
              Our vision is simple: produce video content that feels intentional, polished, and
              aligned with the goals of every brand, coach, or creator we work with.
            </p>
          </div>

          <div className="team-grid">
            <article className="team-card">
              <div className="team-image-wrap">
                <img src="/AR.jpg" alt="Abdul Rehman" className="team-image" />
              </div>
              <div className="team-card-body">
                <h3>Abdul Rehman</h3>
                <p>Video Editor and Motion Designer</p>
                <a href="https://linkedin.com/in/abdul-rehman-29a7ab394" target="_blank" rel="noreferrer" aria-label="Abdul Rehman LinkedIn" className="linkedin-link">
                  <img src="/Linkedin.png" alt="" />
                </a>
              </div>
            </article>

            <article className="team-card">
              <div className="team-image-wrap">
                <img src="/zain.jpg" alt="Zain Abbasi" className="team-image" />
              </div>
              <div className="team-card-body">
                <h3>Zain Abbasi</h3>
                <p>Audio Engineer and Content Creator</p>
                <a href="https://linkedin.com/in/zain-abbasi-278a26265" target="_blank" rel="noreferrer" aria-label="Zain Abbasi LinkedIn" className="linkedin-link">
                  <img src="/Linkedin.png" alt="" />
                </a>
              </div>
            </article>

            <article className="team-card">
              <div className="team-image-wrap">
                <img src="/Ahmed.jpg" alt="Ahmed Ali" className="team-image" />
              </div>
              <div className="team-card-body">
                <h3>Ahmed Ali</h3>
                <p>Creative Director</p>
                <a href="https://linkedin.com/in/ahmad-ali-76a0b2273" target="_blank" rel="noreferrer" aria-label="Ahmed Ali LinkedIn" className="linkedin-link">
                  <img src="/Linkedin.png" alt="" />
                </a>
              </div>
            </article>

            <article className="team-card">
              <div className="team-image-wrap">
                <img src="/Nouman.jpeg" alt="Noman Ijaz" className="team-image" />
              </div>
              <div className="team-card-body">
                <h3>Noman Ijaz</h3>
                <p>Video Editor</p>
                <a href="https://linkedin.com/in/nouman-ijaz-8a822723b" target="_blank" rel="noreferrer" aria-label="Noman Ijaz LinkedIn" className="linkedin-link">
                  <img src="/Linkedin.png" alt="" />
                </a>
              </div>
            </article>

            <article className="team-card">
              <div className="team-image-wrap">
                <img src="/Bilal.jpg" alt="Muhammad Bilal" className="team-image" />
              </div>
              <div className="team-card-body">
                <h3>Muhammad Bilal</h3>
                <p>Project Manager</p>
                <a href="https://linkedin.com/in/muhammad-bilal-rehan" target="_blank" rel="noreferrer" aria-label="Muhammad Bilal LinkedIn" className="linkedin-link">
                  <img src="/Linkedin.png" alt="" />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-layout">
            <div className="contact-visual">
              <div className="illustration envelope-illustration" aria-hidden="true">
                <div className="envelope-shadow"></div>
                <div className="envelope-float">
                  <div className="envelope-back"></div>
                  <div className="envelope-letter">
                    <span className="letter-line letter-line-a"></span>
                    <span className="letter-line letter-line-b"></span>
                    <span className="letter-line letter-line-c"></span>
                  </div>
                  <div className="envelope-front"></div>
                  <div className="envelope-flap"></div>
                </div>
              </div>
            </div>

            <div className="contact-copy">
              <span className="eyebrow">Contact Us</span>
              <h2>Let’s turn your next idea into a sharp, audience-ready video experience.</h2>
              <p>
                Reach out for branded content, creator edits, launch videos, and social-first
                storytelling that looks polished from the first second.
              </p>

              <div className="contact-info">
                <div className="contact-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="contact-icon"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <a href="mailto:contactrenderedstudio@gmail.com">
                    contactrenderedstudio@gmail.com
                  </a>
                </div>
                <div className="contact-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="contact-icon"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a href="tel:+923055806859">+92 305 5806859</a>
                </div>
              </div>

              <form className="contact-form" id="contact-form" onSubmit={handleFormSubmit}>
                <label>
                  Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />
                </label>

                <label>
                  Message
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project, goals, and timeline"
                    required
                  ></textarea>
                </label>

                <button type="submit" className="button button-primary" id="submit-button" disabled={isSending}>
                  {isSending ? 'Sending...' : 'Submit'}
                </button>

                <p className="form-status" id="form-status" style={{ color: formStatusColor }}>
                  {formStatus}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Rendered Studio</p>
        <div className="social-links">
          <a
            href="https://www.instagram.com/rendered_studio_/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <img src="/Insta.png" alt="" />
          </a>
          <a
            href="https://www.linkedin.com/company/rendered-studio-company"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <img src="/Linkedin.png" alt="" />
          </a>
        </div>
      </footer>
    </div>
  );
}

function FilmBackdrop() {
  return (
    <div className="section-film-background" aria-hidden="true">
      <span className="section-film-strip section-film-strip-top"></span>
      <span className="section-film-strip section-film-strip-bottom"></span>
    </div>
  );
}
