import { useState } from 'react';
import Header from './components/Header.jsx';
import familyPhoto from './assets/family-watercolor.webp';
import nanaPhoto from './assets/nana.webp';
import Strawberry from './components/Strawberry.jsx';
import OliveBranches from './components/OliveBranches.jsx';
import {
  socials,
  ArrowIcon,
  HeartIcon,
  HomeIcon,
  MailIcon,
  VideoIcon,
  PrintIcon,
  CalendarIcon,
  ClockIcon,
  MonitorIcon,
  TagIcon,
  ChatIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
} from './components/Icons.jsx';
import {
  nav,
  links,
  topics,
  webcasts,
  webcastDetails,
  courseDetails,
  courseSessions,
  fourCs,
  courseIntro,
  formEndpoint,
} from './data.js';

// Icons for the 4 C's cards in the About section (same order as fourCs in data.js)
const cIcons = [HeartIcon, ChatIcon, CalendarIcon, HomeIcon];

function SectionTitle({ script, title, children }) {
  return (
    <div className="section-title">
      <span className="script">{script}</span>
      <h2>{title}</h2>
      {children && <p className="section-title__lead">{children}</p>}
    </div>
  );
}

function Detail({ Icon, label, children }) {
  return (
    <li className="detail">
      <span className="detail__icon"><Icon width={18} height={18} /></span>
      <span>
        <strong>{label}</strong>
        {children}
      </span>
    </li>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section className="hero">
      <div className="hero__art">
        <div className="hero__frame">
          <img
            src={familyPhoto}
            alt="Watercolor painting of Nana's family: Nana and her husband, their eight children, in-laws and grandbabies"
          />
          <OliveBranches className="hero__olive" />
        </div>
      </div>

      <div className="hero__copy">
        <span className="script hero__hello">Hello Friends!</span>
        <h1>Building Eternity, one day at a time</h1>
        <p>
          Hi, I'm Jana Hyatt. I am a mother of 8 children and grandmother to a growing group
          of darling grandchildren. I'm collecting thoughts and stories that have guided my
          journey over the years. I would love to share them with you. I would love to know
          what questions you have, so send me a note on the link below.
        </p>
        <a className="text-link hero__note" href="#contact">
          <MailIcon width={18} height={18} /> Send me a note <ArrowIcon />
        </a>
        <div className="btn-row">
          <a className="btn btn--primary" href="#webcasts">Free Webcasts</a>
          <a className="btn btn--ghost" href="#courses">Mini Courses</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <div className="about__copy">
          <div className="about__head">
            <img className="about__photo" src={nanaPhoto} alt="Portrait of Jana Hyatt" width="400" height="400" />
            <div>
              <span className="script">Wisdom gleaned from a family of&nbsp;10</span>
              <h2>Jana Hyatt</h2>
            </div>
          </div>
          <p>
            Being a mother of eight children has taught me that there are many right ways to
            parent. Different children have different needs. Just when you think you have it
            figured out a new challenge comes along. Instead of searching for the one answer
            that will solve everything, I suggest learning true principles that can help guide
            you in each new situation. Here are some of the true principles that have helped me.
          </p>
          <p>
            Now I share what worked (and what didn't) so you can parent with more joy and
            less worry. Here you'll find short videos, printable guides, free webcasts and
            small, friendly courses.
          </p>
          <a className="text-link" href="#contact">Say hello <ArrowIcon /></a>
        </div>
        <div className="pillars__grid">
          {fourCs.map((c, i) => {
            const Icon = cIcons[i];
            return (
              <a className="pillar pillar--link" key={c.c} href={`#c-${c.c.toLowerCase()}`}>
                <span className="pillar__icon"><Icon width={26} height={26} /></span>
                <h3>{c.c}</h3>
                <p>{c.motto}</p>
                <span className="pillar__more">Read more <ArrowIcon width={16} height={16} /></span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Goal 1: Topics library ---------------- */
function Topics() {
  return (
    <section className="topics" id="topics">
      <SectionTitle script="from Instagram to the kitchen table" title="Topics">
        Saw a post on Instagram? Find the full topic here, with a video to watch and a
        printable version to keep on the fridge.
      </SectionTitle>
      <div className="topics__grid">
        {topics.map((t) => {
          const hasVideo = t.video && t.video !== '#';
          const out = (url) => (url && url !== '#' ? { target: '_blank', rel: 'noopener' } : {});
          const img = (
            <div className="topic__img" style={{ background: t.color }}>
              <Strawberry className="topic__berry" />
              {hasVideo && (
                <span className="topic__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
                </span>
              )}
            </div>
          );
          return (
            <article className="topic" id={`topic-${t.slug}`} key={t.slug}>
              {hasVideo ? (
                <a href={t.video} {...out(t.video)} aria-label={`Watch: ${t.title}`}>{img}</a>
              ) : img}
              <span className="post__tag">{t.tag}</span>
              <h3>{hasVideo ? <a href={t.video} {...out(t.video)}>{t.title}</a> : t.title}</h3>
              <p>{t.summary}</p>
              <div className="topic__actions">
                <a className="pill pill--video" href={t.video} {...out(t.video)}>
                  <VideoIcon width={16} height={16} /> Watch
                </a>
                <a className="pill pill--print" href={t.print} {...out(t.print)}>
                  <PrintIcon width={16} height={16} /> Print
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="topics__ig">
        <InstagramIcon width={18} height={18} /> New topics are added from{' '}
        <a href={links.instagram} target="_blank" rel="noopener">{links.instagramHandle}</a> on Instagram every week.
      </p>
    </section>
  );
}


/* Sends a form's fields to Nana's email through FormSubmit. */
function useEmailForm(subject) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) { setStatus('sent'); return; } // spam bot filled the hidden field
    setStatus('sending');
    try {
      const res = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: subject, _template: 'table', _replyto: data.email }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === 'false') throw new Error(json.message || res.status);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }
  return { status, onSubmit };
}

/* Hidden field that only spam bots fill in. */
const Honeypot = () => (
  <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honeypot" />
);

function FormError() {
  return (
    <p className="form-error" role="alert">
      Sorry, that didn't send. Please try again, or email{' '}
      <a href={`mailto:${links.email}`}>{links.email}</a>.
    </p>
  );
}

/* ---------------- Goal 2: Webcasts ---------------- */
function Webcasts() {
  const { status, onSubmit } = useEmailForm('New webcast sign-up');
  return (
    <section className="webcasts" id="webcasts">
      <div className="webcasts__inner">
        <SectionTitle script="come sit on the porch with me" title="Free Webcasts">
          Two live gatherings in 2027. Can't make it live? Sign up anyway and the recording
          comes to your inbox.
        </SectionTitle>

        <ul className="details details--light">
          <Detail Icon={TagIcon} label="Cost">{webcastDetails.cost}</Detail>
          <Detail Icon={MonitorIcon} label="Where">{webcastDetails.where}</Detail>
          <Detail Icon={ClockIcon} label="Length">{webcastDetails.length}</Detail>
        </ul>

        <div className="webcasts__grid">
          {webcasts.map((w) => (
            <article className="webcast" key={w.when}>
              <div className="gingham webcast__band" />
              <span className="script">{w.season} webcast</span>
              <h3>{w.when}</h3>
              <p className="webcast__date"><CalendarIcon width={16} height={16} /> {w.date}</p>
              {w.otherZones && <p className="webcast__zones">{w.otherZones}</p>}
              {w.topic === 'Topic coming soon' ? (
                <p className="webcast__topic">{w.topic}</p>
              ) : (
                <p className="webcast__topic webcast__topic--set">
                  <span>Topic</span>
                  {w.topic}
                </p>
              )}
            </article>
          ))}
        </div>

        {status === 'sent' ? (
          <p className="form-thanks">Thank you! You're on the list. We'll email you the Zoom link.</p>
        ) : (
          <>
            <form className="inline-form" onSubmit={onSubmit}>
              <Honeypot />
              <label className="sr-only" htmlFor="wc-name">First name</label>
              <input id="wc-name" name="name" type="text" placeholder="First name" required />
              <label className="sr-only" htmlFor="wc-email">Email</label>
              <input id="wc-email" name="email" type="email" placeholder="Email address" required />
              <label className="sr-only" htmlFor="wc-which">Which webcast</label>
              <select id="wc-which" name="webcast" defaultValue="Both webcasts">
                <option value="Both webcasts">Both webcasts</option>
                {webcasts.map((w) => <option key={w.when} value={w.when}>{w.when}</option>)}
              </select>
              <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Save My Seat'}
              </button>
            </form>
            {status === 'error' && <FormError />}
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------- Goal 3: Mini courses ---------------- */
function Courses() {
  return (
    <section className="courses" id="courses">
      <SectionTitle script="online mini course" title={courseDetails.title}>
        Four cozy Thursday evenings, one "C" each week. Small group, real conversation,
        and time for your questions.
      </SectionTitle>

      <div className="course-intro">
        {courseIntro.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        <p className="course-intro__motto">
          <span className="script">my motto</span>
          "{courseIntro.motto}"
        </p>
      </div>

      <div className="courses__inner">
        <div className="cs">
          {fourCs.map((c) => (
            <article className="c-card" key={c.week} id={`c-${c.c.toLowerCase()}`}>
              <span className="c-card__week">Week {c.week}</span>
              <span className="c-card__letter">C</span>
              <h3>{c.c}</h3>
              <p className="c-card__motto">{c.motto}</p>
              <p className="c-card__teaser">{c.paragraphs[0].split(/(?<=\.)\s/)[0]}</p>
              <details className="c-card__more">
                <summary>
                  <span className="when-closed">Read more</span>
                  <span className="when-open">Show less</span>
                </summary>
                {c.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </details>
            </article>
          ))}
        </div>

        <aside className="enroll">
          <span className="script">enroll</span>
          <p className="enroll__price">{courseDetails.price}<small> / course</small></p>
          <ul className="details">
            <Detail Icon={CalendarIcon} label="When">{courseDetails.schedule}</Detail>
            <Detail Icon={MonitorIcon} label="Where">{courseDetails.where}</Detail>
            <Detail Icon={ClockIcon} label="Each class">{courseDetails.length}</Detail>
            <Detail Icon={ChatIcon} label="Q&A">Bring your questions every week</Detail>
          </ul>

          <div className="sessions">
            {courseSessions.map((s) => (
              <div className="session" key={s.name}>
                <h4>{s.name} {s.year}</h4>
                <ul>{s.dates.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            ))}
          </div>

          <a className="btn btn--primary btn--block" href={links.venmo} target="_blank" rel="noopener">
            {courseDetails.payment}
          </a>
          <p className="enroll__note">
            Send {courseDetails.price} to <strong>{links.venmoHandle}</strong> on Venmo with
            your email and session month in the note. You'll get your Zoom link by email.
          </p>
        </aside>
      </div>
    </section>
  );
}

/* ---------------- Quote ---------------- */
function Quote() {
  return (
    <section className="quote">
      <div className="gingham quote__band" />
      <blockquote>
        <p>"Don't forget to Pray. The Lord will tell you how to care for your children. They were His children first."</p>
        <cite className="script">Nana</cite>
      </blockquote>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const { status, onSubmit } = useEmailForm('New message from nurturingwithnana.org');
  return (
    <section className="newsletter" id="contact">
      <div className="newsletter__card">
        <Strawberry className="newsletter__berry" />
        <span className="script">a little note to Nana</span>
        <h2>Contact</h2>
        <p>
          Questions about a course, an idea for a webcast topic, or just want to say hi?
          I read every message.
        </p>
        {status === 'sent' ? (
          <p className="form-thanks form-thanks--dark">Thank you! Nana will write back soon.</p>
        ) : (
          <>
            <form className="contact-form" onSubmit={onSubmit}>
              <Honeypot />
              <label className="sr-only" htmlFor="c-name">Name</label>
              <input id="c-name" name="name" type="text" placeholder="Your name" required />
              <label className="sr-only" htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" placeholder="Email address" required />
              <label className="sr-only" htmlFor="c-msg">Message</label>
              <textarea id="c-msg" name="message" rows="4" placeholder="Your message" required />
              <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
                <MailIcon width={18} height={18} /> {status === 'sending' ? 'Sending…' : 'Send'}
              </button>
            </form>
            {status === 'error' && <FormError />}
          </>
        )}
        <ul className="contact__list">
          <li>
            <span className="contact__icon"><MailIcon width={20} height={20} /></span>
            <span>
              <strong>Email</strong>
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </span>
          </li>
          <li>
            <span className="contact__icon"><InstagramIcon width={20} height={20} /></span>
            <span>
              <strong>Instagram</strong>
              <a href={links.instagram} target="_blank" rel="noopener">{links.instagramHandle}</a>
            </span>
          </li>
          <li>
            <span className="contact__icon"><FacebookIcon width={20} height={20} /></span>
            <span>
              <strong>Facebook</strong>
              <a href={links.facebook} target="_blank" rel="noopener">{links.facebookName}</a>
            </span>
          </li>
          <li>
            <span className="contact__icon"><YoutubeIcon width={20} height={20} /></span>
            <span>
              <strong>YouTube</strong>
              <a href={links.youtube} target="_blank" rel="noopener">{links.youtubeHandle}</a>
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="logo__main">Nurturing with Nana</span>
          <span className="script">wisdom gleaned from a family of 10</span>
        </div>
        <nav className="footer__col">
          <h4>Explore</h4>
          {nav.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <nav className="footer__col">
          <h4>2027 Dates</h4>
          {webcasts.map((w) => <a key={w.when} href="#webcasts">Webcast: {w.when}</a>)}
          {courseSessions.map((s) => <a key={s.name} href="#courses">Course: {s.name}</a>)}
        </nav>
        <div className="footer__col">
          <h4>Follow Along</h4>
          <ul className="footer__social">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} {...(!href.startsWith('mailto') && { target: '_blank', rel: 'noopener' })}><Icon /></a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} Nurturing with Nana · All rights reserved</p>
        <p><a href="#">Privacy</a> · <a href="#">Terms</a></p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Topics />
        <Webcasts />
        <Courses />
        <Quote />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
