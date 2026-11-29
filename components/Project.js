"use client";
import { useState } from "react";
export default function Project({ p }) {
  const [play, setPlay] = useState(false);
  return (
    <article className="project">
      <div className="thumb">
        {play && p.youtube ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${p.youtube}?autoplay=1`} title={p.title} allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
        ) : (
          <>
            {p.image && <img src={p.image} alt={p.title} loading="lazy" />}
            {p.youtube && <button onClick={() => setPlay(true)} aria-label={`Play ${p.title}`}>play</button>}
          </>
        )}
      </div>
      <h3>{p.title}</h3>
      <p className="meta">{p.type}</p>
      <p>{p.role}</p>
    </article>
  );
}
