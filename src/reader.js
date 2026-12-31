const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const logo =
  '<svg viewBox="0 0 46 34" fill="none" stroke="currentColor" stroke-width="5"><path d="M2 11Q11 0 22 8T44 5M2 20Q11 9 22 17T44 14M2 29Q11 18 22 26T44 23"/></svg>';
const topics = (n) => n.tags.map((t) => "<span>" + esc(t) + "</span>").join("");
// Generate the contour engraving once, only for the index.
const wave = `<svg class="wave" viewBox="0 0 600 220" fill="none" aria-hidden="true">
<defs><linearGradient id="blue">
<stop stop-color="#1640d8" stop-opacity="0"/><stop offset=".24" stop-color="#2461ff"/>
<stop offset=".57" stop-color="#73cdff"/><stop offset=".82" stop-color="#2960ff"/>
<stop offset="1" stop-color="#1949ff" stop-opacity="0"/></linearGradient></defs>
<g stroke="url(#blue)" stroke-width=".94">${Array.from(
  { length: 48 },
  (_, i) => {
    const t = i / 47;
    return `<path d="M0 ${128 + t * 39} C110 ${154 - 140 * t},151 ${172 - 88 * t},238 ${98 + 52 * t} S365 ${-52 + 225 * t},448 ${81 + 54 * t} S555 ${162 - 118 * t},600 ${101 - 22 * t}"/>`;
  },
).join("")}</g></svg>`;

function archive(notes) {
  if (!notes.length)
    return `<section class="mast cover">${wave}<div class="eyebrow">REEF &nbsp; / &nbsp; WRITING</div><h1>文字空间<span>.</span></h1></section>`;
  return `<section class="mast">${wave}<div class="eyebrow">REEF &nbsp; / &nbsp; WRITING</div><h1>文字空间<span>.</span></h1></section>
 <div class="line"><strong>全部文档 <small id="count">${notes.length}</small></strong><label><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="6"/><path d="M13 13L19 19"/></svg><input type="search" placeholder="搜索标题、主题" aria-label="搜索标题、主题"><kbd>/</kbd></label></div>
 ${notes.map((n) => `<a class="entry" href="./${n.id}/"><time>${n.date.replaceAll("-", ".")}</time><strong>${esc(n.title)}</strong><div class="tags">${topics(n)}</div><b>↗</b></a>`).join("")}
 <p hidden id="empty">没有找到相关文档。</p>`;
}
function article(n) {
  const toc = [],
    used = new Set();
  const body = n.html.replace(/<h([23])>(.*?)<\/h\1>/g, (_, level, text) => {
    const label = text.replace(/<[^>]+>/g, ""),
      base = label.replace(/[\s，、。？！：]/g, "");
    let key = base,
      i = 1;
    while (used.has(key)) key = base + "-" + i++;
    used.add(key);
    toc.push(
      `<a class="level${level}" href="#${encodeURIComponent(key)}">${label}</a>`,
    );
    return `<h${level} id="${esc(key)}">${text}</h${level}>`;
  });
  return `<div class="reading"><article><div class="meta"><time>${n.date.replaceAll("-", ".")}</time><div class="tags">${topics(n)}</div></div>
 <h1>${esc(n.title)}</h1>${body}<footer><a href="../">← 全部文档</a><a href="#top">回到顶部 ↑</a></footer></article>
 ${toc.length ? `<aside><div>本文目录</div>${toc.join("")}</aside>` : ""}</div>`;
}
export function pages(notes) {
  const all = new Map();
  for (const n of [null, ...notes]) {
    const base = n ? "../" : "./";
    all.set(
      n ? n.id + "/" : "",
      `<!doctype html><html lang="zh-CN" id="top"><head><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#080b12">
 <title>${n ? esc(n.title) : "文字空间"} · ReeF</title>
 <link rel="stylesheet" href="${base}reading.css">
 ${notes.length ? `<script defer src="${base}reading.js"></script>` : ""}</head>
 <body class="reader">
 <main><header><a class="identity" href="${n ? "../" : "./"}">${logo}ReeF</a>
 ${n ? '<a class="back" href="../">全部文档</a><button id="copy"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 15H3V3H15V5"/></svg>复制链接</button>' : '<a class="indicator" href="https://github.com/ReefRuan">GitHub ↗</a>'}</header>
 ${n ? article(n) : archive(notes)}</main></body></html>`,
    );
  }
  return all;
}
