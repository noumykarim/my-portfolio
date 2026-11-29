"use client";
import { useEffect, useMemo, useState } from "react";
import Icon from "./Icons";

// Choice overload: 6 items first + "Load more". Hick's law: max 6 filters. Von Restorff: the active filter is the one warm-accent chip.
export default function WorkGallery({ items, labels }) {
  const cats = useMemo(() => [...new Set(items.map((i) => i.category).filter(Boolean))].slice(0, 6), [items]);
  const [cat, setCat] = useState("");
  const [shown, setShown] = useState(6);
  const [open, setOpen] = useState(null);
  const list = cat ? items.filter((i) => i.category === cat) : items;
  const item = open !== null ? list[open] : null;
  const go = (d) => setOpen((o) => (o + d + list.length) % list.length);

  useEffect(() => {
    if (open === null) return;
    const key = (e) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open, list.length]);

  const badge = (t) => (t === "image" ? "image" : t === "link" ? "link" : "playfill");
  return (
    <>
      {cats.length > 1 && (
        <div className="filters" role="group">
          {["", ...cats].map((c) => (
            <button key={c} type="button" className={`fchip ${cat === c ? "on" : ""}`} aria-pressed={cat === c} onClick={() => { setCat(c); setShown(6); }}>{c || labels.all}</button>
          ))}
        </div>
      )}
      <div className="works">
        {list.slice(0, shown).map((w, i) => {
          const inner = (
            <>
              <div className="thumb">
                {w.type === "video" && !w.thumb ? <video src={w.src} preload="metadata" muted playsInline /> : w.thumb ? <img src={w.thumb} alt="" loading="lazy" /> : <div className="ph"><Icon name="film" size={40} /></div>}
                <span className="shade" /><span className="pbadge"><Icon name={badge(w.type)} size={22} /></span>
                <span className="view">View project <Icon name="arrow" size={14} /></span>
              </div>
              <div className="wmeta">{w.category && <span className="pill">{w.category}</span>}<h3>{w.title}</h3>{w.text && <p>{w.text}</p>}</div>
            </>
          );
          return w.type === "link"
            ? <a key={w.title + i} className="work glass reveal in" href={w.src} target="_blank" rel="noopener noreferrer">{inner}</a>
            : <button key={w.title + i} type="button" className="work glass reveal in" onClick={() => setOpen(i)} aria-label={`${labels.open}: ${w.title}`}>{inner}</button>;
        })}
      </div>
      {shown < list.length && <div className="work-cta"><button type="button" className="btn ghost" onClick={() => setShown(shown + 6)}>{labels.more}</button></div>}

      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title} onClick={() => setOpen(null)}>
          <div className="lb-body" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lb-close" onClick={() => setOpen(null)} aria-label={labels.close} autoFocus><Icon name="close" size={22} /></button>
            <div className="lb-main">
              {item.embed ? <iframe src={item.embed} title={item.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
                : item.type === "video" ? <video src={item.src} controls autoPlay playsInline /> : <img src={item.src} alt={item.title} />}
              {list.length > 1 && <>
                <button type="button" className="lb-nav prev" onClick={() => go(-1)} aria-label={labels.prev}><Icon name="arrow" size={20} /></button>
                <button type="button" className="lb-nav next" onClick={() => go(1)} aria-label={labels.next}><Icon name="arrow" size={20} /></button>
              </>}
            </div>
            <aside className="lb-side glass">
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
              <dl>
                {item.role && <><dt>{labels.role}</dt><dd>{item.role}</dd></>}
                {item.year && <><dt>{labels.year}</dt><dd>{item.year}</dd></>}
                {item.tools && <><dt>{labels.tools}</dt><dd>{item.tools}</dd></>}
              </dl>
            </aside>
            <div className="dots">{list.map((_, i) => (<button key={i} type="button" aria-label={`${i + 1}`} className={`${i === open ? "on" : ""} ${i === 0 || i === list.length - 1 ? "end" : ""}`} onClick={() => setOpen(i)} />))}</div>
          </div>
        </div>
      )}
    </>
  );
}
