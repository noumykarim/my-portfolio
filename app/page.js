/* UX laws applied: Hick (nav <=5, filters <=6), Choice overload (6 + Load more), Fitts (44px targets), Von Restorff (one warm accent),
   Proximity/Common region (glass panels), Goal-gradient (process line), Postel/Parkinson (one-field form), Jakob (standard nav/footer/lightbox), Peak-end (footer sign-off). */
import Effects from "./Effects";
import Icon from "./Icons";
import WorkGallery from "./WorkGallery";
import ThemeToggle from "./ThemeToggle";
import ContactForm from "./ContactForm";
import { getContent } from "./content";

export const dynamic = "force-dynamic";

export default function Home() {
  const { site, profile, about, nav, services, stats, experience, camera, education, skills, timeline, work, chips, footer, process, testimonials } = getContent();
  const { clips, rows, range, now } = timeline;
  const pct = (y) => ((y - range.start) / (range.end - range.start)) * 100;
  const years = Array.from({ length: range.end - range.start }, (_, i) => range.start + i);
  const strip = [0, 1, 2];

  return (
    <>
      <Effects />
      <div className="bg-art" aria-hidden="true">
        {site.hero_bg && <div className="bg-photo" style={{ backgroundImage: `url(${site.hero_bg})` }} />}
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
        <span className="dots" /><span className="grain" />
      </div>

      <a className="skip" href="#about">{site.skip_link}</a>
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top">{site.nav_logo}</a>
        <div className="links">
          {nav.map((n) => (<a key={n.label} href={n.link}>{n.label}</a>))}
        </div>
        <ThemeToggle />
      </nav>

      <main id="top">
        <header className="hero">
          <Icon name="aperture" size={560} thin className="deco hero-deco" />
          <div className="hero-text">
            <p className="place"><Icon name="pin" size={16} /> {site.hero_place}</p>
            <h1>{site.hero_name}</h1>
            <p className="lead">{site.hero_lead}</p>
            <div className="cta">
              <a className="btn" href="#work">{site.hero_button1}<Icon name="arrow" size={18} /></a>
              <a className="link" href="#contact">{site.hero_button2}</a>
            </div>
            <dl className="stats">
              {stats.map((s) => (<div key={s.label} className="glass"><dt>{s.number}</dt><dd>{s.label}</dd></div>))}
            </dl>
          </div>
          <div className="hero-art">
            <svg className="rings" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="195" /><circle cx="200" cy="200" r="160" /><circle cx="200" cy="200" r="125" />
            </svg>
            <div className="arch" data-depth="-8"><img src={site.photo} alt={site.photo_alt} /></div>
            {chips.map((c, i) => (
              <span key={c.label} className={`chip glass c${i + 1}`} data-depth={14 + i * 6}><Icon name={c.icon} size={18} />{c.label}</span>
            ))}
            <Icon name="sparkle" size={28} className="spark s1" />
            <Icon name="sparkle" size={18} className="spark s2" />
            <Icon name="sparkle" size={22} className="spark s3" />
          </div>
        </header>

        <div className="strip" aria-hidden="true">
          <div className="strip-in">
            {strip.map((i) => (<span key={i}>{site.strip_text}<Icon name="sparkle" size={14} /></span>))}
          </div>
        </div>

        <section id="about" className="sec split reveal">
          <h2>{site.about_title}</h2>
          <div className="glass about-card">
            <Icon name="sparkle" size={22} className="qicon" />
            <p className="prose">{about}</p>
          </div>
        </section>

        <section id="services" className="sec">
          <Icon name="pen" size={380} thin className="deco d-services" />
          <h2 className="reveal h-center">{site.services_title}</h2>
          <ul className="services">
            {services.map((s, i) => (
              <li key={s.title} className="glass reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="ghost-num">0{i + 1}</span>
                <span className="icon-tile"><Icon name={s.icon} size={26} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="sec">
          <Icon name="film" size={360} thin className="deco d-work" />
          <div className="work-head reveal">
            <h2>{site.work_title}</h2>
            <p>{site.work_intro}</p>
          </div>
          {work.length > 0 ? (
            <WorkGallery items={work} labels={{ close: site.work_close, open: site.work_open, all: site.work_all, more: site.work_more, prev: site.work_prev, next: site.work_next, role: site.work_role, year: site.work_year, tools: site.work_tools }} />
          ) : (
            <div className="glass empty reveal"><Icon name="film" size={34} /><p>{site.work_empty}</p></div>
          )}
          <div className="work-cta reveal">
            <a className="btn" href={profile.behance} target="_blank" rel="noopener noreferrer">{site.work_cta}<Icon name="link" size={18} /></a>
          </div>
        </section>

        <section className="sec reveal" aria-label={site.journey_title}>
          <h2 className="h-center">{site.journey_title}</h2>
          <div className="scroll">
            <div className="tl glass">
              <div className="ruler">
                {years.map((y) => (<span key={y} style={{ left: `${pct(y)}%` }}>{y}</span>))}
              </div>
              {rows.map((r, i) => (
                <div className="track" key={i}>
                  <span className="tlabel">{r.show ? r.label : ""}</span>
                  <div className="lane">
                    {clips.filter((c) => c.rowIndex === i).map((c) => (
                      <div key={c.label} className={`clip ${c.kind}`} title={c.label}
                        style={{ left: `${pct(c.start)}%`, width: `${Math.max(pct(c.end) - pct(c.start), 2.2)}%` }}>
                        {c.label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="playhead" style={{ left: `calc(1.5rem + 7rem + (100% - 3rem - 7rem) * ${pct(now) / 100})` }} aria-hidden="true" />
            </div>
          </div>
        </section>

        <section id="experience" className="sec split">
          <h2 className="reveal">{site.experience_title}</h2>
          <ol className="tline">
            {experience.map((e) => (
              <li key={e.org + e.role} className="reveal">
                <span className="node"><Icon name="briefcase" size={16} /></span>
                <div className="glass tcard">
                  <span className="pill">{e.dates}</span>
                  <h3>{e.role}</h3>
                  <p className="org">{e.org}</p>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="film" className="sec">
          <div className="panel reveal">
            <Icon name="camera" size={300} thin className="deco d-cam" />
            <span className="sprockets top" /><span className="sprockets bottom" />
            <h2><Icon name="camera" size={30} /> {site.camera_title}</h2>
            <p className="prose">{site.camera_text}</p>
            <ul className="reel">
              {camera.map((d) => (
                <li key={d.client}><strong>{d.client}</strong><span>{site.camera_role}</span><span className="rdate">{d.dates}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec split reveal">
          <h2>{site.skills_title}</h2>
          <ul className="chips">
            {skills.map((s) => {
              const [name, level] = s.split("|").map((x) => x.trim());
              return (<li key={s}>{name}{level && <span className="lvl">{level}</span>}</li>);
            })}
          </ul>
        </section>

        <section id="process" className="sec">
          <h2 className="reveal h-center">{site.process_title}</h2>
          <ol className="process">
            {process.map((p, i) => (
              <li key={p.title} className="reveal">
                <span className="pnum">0{i + 1}</span>
                <div className="glass pcard"><span className="icon-tile sm"><Icon name={p.icon} size={22} /></span><h3>{p.title}</h3><p>{p.text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        {testimonials.length > 0 && (
          <section className="sec">
            <h2 className="reveal h-center">{site.testimonials_title}</h2>
            <div className="tcarousel" tabIndex={0} aria-label={site.testimonials_title}>
              {testimonials.map((q) => (
                <figure key={q.name} className="glass tq"><blockquote>{q.quote}</blockquote><figcaption><strong>{q.name}</strong> {q.role}</figcaption></figure>
              ))}
            </div>
          </section>
        )}

        <section id="education" className="sec">
          <h2 className="reveal h-center">{site.education_title}</h2>
          <ul className="edu">
            {education.map((e, i) => (
              <li key={e.title} className="glass reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="icon-tile sm"><Icon name="graduation" size={22} /></span>
                {e.dates && <span className="pill">{e.dates}</span>}
                <h3>{e.title}</h3>
                <p className="org">{e.school}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact" className="contact reveal">
        <svg className="rings r2" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="195" /><circle cx="200" cy="200" r="150" /><circle cx="200" cy="200" r="105" />
        </svg>
        <h2>{site.contact_title}</h2>
        <p className="csub">{site.contact_text}</p>
        <ContactForm to={profile.email} placeholder={site.email_placeholder} button={site.contact_button} subject={site.mail_subject} />
        <div className="cbtns">
          <a className="cbtn" href={`mailto:${profile.email}`}><Icon name="mail" size={20} />{profile.email}</a>
          <a className="cbtn" href={`tel:${profile.phone}`}><Icon name="phone" size={20} />{profile.phone}</a>
        </div>
      </footer>

      <footer className="foot">
        <div className="foot-top">
          <div><a className="logo" href="#top">{site.nav_logo}</a><p>{footer.tagline}</p></div>
          <nav aria-label="Footer">{nav.map((n) => (<a key={n.label} href={n.link}>{n.label}</a>))}</nav>
          <div className="social">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={22} /></a>
            <a href={profile.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance"><Icon name="globe" size={22} /></a>
            {profile.upwork && <a href={profile.upwork} target="_blank" rel="noopener noreferrer" aria-label="Upwork"><Icon name="briefcase" size={22} /></a>}
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" size={22} /></a>
          </div>
        </div>
        <p className="signoff">{footer.signoff}</p>
        <p className="copy">{footer.copyright}</p>
      </footer>
    </>
  );
}
