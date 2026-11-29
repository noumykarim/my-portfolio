import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "content");
const read = (f) => { try { return fs.readFileSync(path.join(dir, f), "utf8").replace(/^\uFEFF/, ""); } catch { return ""; } };
const lines = (t) => t.split(/\r?\n/);
const isComment = (l) => l.trim().startsWith("#");

function parseObject(t) {
  const o = {};
  for (const l of lines(t)) {
    if (!l.trim() || isComment(l)) continue;
    const i = l.indexOf(":");
    if (i > 0) o[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  }
  return o;
}
const parseRecords = (t) => t.split(/\r?\n\s*\r?\n/).map(parseObject).filter((o) => Object.keys(o).length);
const parseList = (t) => lines(t).map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
const parseText = (t) => lines(t).filter((l) => !isComment(l)).join("\n").trim();

const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
function toYear(s, now, isEnd) {
  s = (s || "").trim().toLowerCase();
  if (!s || s === "present" || s === "now") return now;
  const m = s.match(/^([a-z]{3})[a-z]*\.?\s+(\d{4})$/);
  if (m && months.indexOf(m[1]) >= 0) return +m[2] + (months.indexOf(m[1]) + (isEnd ? 1 : 0)) / 12;
  const y = parseFloat(s);
  return isNaN(y) ? now : y + (isEnd ? 0.99 : 0);
}


const ytId = (u) => { const m = (u || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : null; };
const vimeoId = (u) => { const m = (u || "").match(/vimeo\.com\/(?:video\/)?(\d+)/); return m ? m[1] : null; };
function toWork(w) {
  const src = w.src || "";
  let type = (w.type || "").toLowerCase();
  if (!type) type = ytId(src) ? "youtube" : vimeoId(src) ? "vimeo" : /\.(mp4|webm|mov)$/i.test(src) ? "video" : /\.(jpe?g|png|webp|gif|avif)$/i.test(src) ? "image" : "link";
  const out = { role: w.role || "", year: w.year || "", tools: w.tools || "", title: w.title || "", category: w.category || "", text: w.text || "", type, src, thumb: w.thumb || "" };
  if (type === "youtube") {
    const id = ytId(src);
    if (id) { out.embed = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0"; if (!out.thumb) out.thumb = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; }
    else out.type = "link";
  }
  if (type === "vimeo") {
    const id = vimeoId(src);
    if (id) { out.embed = "https://player.vimeo.com/video/" + id + "?autoplay=1"; if (!out.thumb) out.thumb = "https://vumbnail.com/" + id + ".jpg"; }
    else out.type = "link";
  }
  if (type === "image" && !out.thumb) out.thumb = src;
  return out;
}

export function getContent() {
  const d = new Date();
  const now = d.getFullYear() + d.getMonth() / 12 + d.getDate() / 365;

  const clips = parseRecords(read("journey/timeline.txt")).map((c) => ({
    label: c.label, track: c.track || "", row: Number(c.row) || 1, kind: c.kind || "design",
    start: toYear(c.start, now, false), end: toYear(c.end, now, true),
  }));
  const rowNums = [...new Set(clips.map((c) => c.row))].sort((a, b) => a - b);
  const rows = rowNums.map((n, i) => {
    const label = clips.find((c) => c.row === n).track;
    const prev = i > 0 ? clips.find((c) => c.row === rowNums[i - 1]).track : null;
    return { label, show: label !== prev };
  });
  clips.forEach((c) => (c.rowIndex = rowNums.indexOf(c.row)));
  const start = clips.length ? Math.floor(Math.min(...clips.map((c) => c.start))) : Math.floor(now) - 5;
  const end = Math.max(clips.length ? Math.ceil(Math.max(...clips.map((c) => c.end))) : 0, Math.floor(now) + 1, start + 1);

  return {
    site: { ...parseObject(read("site/site.txt")), ...parseObject(read("hero/hero.txt")) },
    profile: parseObject(read("contact/contact.txt")),
    footer: parseObject(read("footer/footer.txt")),
    process: parseRecords(read("process/process.txt")),
    testimonials: parseRecords(read("testimonials/testimonials.txt")),
    about: parseText(read("about/about.txt")),
    nav: parseRecords(read("site/nav.txt")),
    services: parseRecords(read("services/services.txt")),
    stats: parseRecords(read("hero/stats.txt")),
    experience: parseRecords(read("experience/experience.txt")),
    camera: parseRecords(read("camera/camera.txt")),
    education: parseRecords(read("education/education.txt")),
    skills: parseList(read("skills/skills.txt")),
    work: parseRecords(read("work/work.txt")).map(toWork).filter((w) => w.title || w.src),
    chips: parseRecords(read("hero/chips.txt")),
    timeline: { clips, rows, range: { start, end }, now },
  };
}
