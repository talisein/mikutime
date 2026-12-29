// The costumes from costumes.json as a photo grid, with the songs and concerts
// that concerts.json says they were worn at.

import { bindQuery, esc, fold, getJSON, langPicker, songResolver, titleIn } from "./concert-data.js";
import { crops } from "./module-crops.js";

// Width by height of a card's picture, as in main.css
const CARD = 445 / 725;

const cropOf = (costume) => crops[costume.picture?.match(/([^/]+)\.\w+$/)?.[1]];

// Everything is in percent, so that it holds at any size of the card.
function cropped(img, costume, [x, y, w, h, color]) {
  const shape = (w * costume.picture_width) / (h * costume.picture_height) / CARD;
  const width = Math.min(1, shape) * 100;
  const height = Math.min(1, 1 / shape) * 100;
  const box = `width:${width}%;height:${height}%;left:${(100 - width) / 2}%;top:${(100 - height) / 2}%`;
  const place = `width:${1e4 / w}%;height:${1e4 / h}%;left:${(-100 * x) / w}%;top:${(-100 * y) / h}%`;
  return `<span class="crop-back"${color ? ` style="background:${color}"` : ""}><span class="crop" style="${box}">${img(place)}</span></span>`;
}

function pictureBox(costume, src) {
  if (!costume.picture) return `<div class="module-picture none"><span>No picture yet</span></div>`;
  const url = esc(src + costume.picture);
  const size = costume.picture_width
    ? ` width="${esc(costume.picture_width)}" height="${esc(costume.picture_height)}"`
    : "";
  const alt = esc(`${costume.singer} in ${costume.name}`);
  const img = (style) =>
    `<img src="${url}" alt="${alt}"${size}${style ? ` style="${style}"` : ""} loading="lazy" decoding="async">`;
  const crop = cropOf(costume);
  return `<a class="module-picture" href="${url}">${crop ? cropped(img, costume, crop) : img()}</a>`;
}

function usesHTML(costume, root, lang) {
  if (!costume.songs.size) return `<p class="muted">No song in our setlists yet</p>`;
  const title = (song) => esc(titleIn(song, lang));
  const songs = [...costume.songs].map(
    (song) => `<li><a href="${esc(`${root.dataset.songs}?q=${encodeURIComponent(song.name)}`)}">${title(song)}</a></li>`,
  );
  const n = costume.concerts.size;
  const concerts = [...costume.concerts].map(([concert, played]) => {
    // With a single song it goes without saying which.
    const which = costume.songs.size > 1 ? ` <span class="muted">${[...played].map(title).join(", ")}</span>` : "";
    return `<li><a href="${esc(`${root.dataset.setlists}#${concert.tour}`)}">${esc(concert.name)}</a>${which}</li>`;
  });
  return (
    `<ul class="module-songs">${songs.join("")}</ul>` +
    `<details><summary class="muted">${n} concert${n === 1 ? "" : "s"}</summary><ul>${concerts.join("")}</ul></details>`
  );
}

function cardHTML(costume, src) {
  // Design sheets get two columns, or there would be little to see of them.
  // Small pictures would only be blown up.
  const wide = !cropOf(costume) && costume.picture_width > costume.picture_height && costume.picture_width >= 400;
  const jpName =
    costume.jp_name && costume.jp_name !== costume.name ? `<span class="muted" lang="ja">${esc(costume.jp_name)}</span>` : "";
  return (
    `<li${wide ? ' class="wide"' : ""}>${pictureBox(costume, src)}` +
    `<p class="module-name"><a href="${esc(costume.page_url)}">${esc(costume.name)}</a>${jpName}` +
    `<span class="muted">${esc(costume.singer)}</span></p><div class="module-uses"></div></li>`
  );
}

function render(root, costumes) {
  const count = root.querySelector(".data-count");
  const body = root.querySelector(".data-body");
  const singerPicker = root.querySelector(".singer-picker");
  const singers = [...new Set(costumes.map((c) => c.singer))];
  const asked = new URLSearchParams(location.search).get("singer");
  let singer = singers.find((s) => s.toLowerCase() === asked?.toLowerCase()) || "";
  let tokens = [];

  body.innerHTML = `<ul class="module-grid">${costumes.map((c) => cardHTML(c, root.dataset.src)).join("")}</ul>`;
  const cards = [...body.firstElementChild.children];

  // The pictures stay as they are when the language changes.
  function drawUses(lang) {
    costumes.forEach((c, i) => {
      cards[i].querySelector(".module-uses").innerHTML = usesHTML(c, root, lang);
    });
  }

  function filter() {
    let n = 0;
    costumes.forEach((c, i) => {
      const match = (!singer || c.singer === singer) && tokens.every((t) => c.haystack.includes(t));
      cards[i].hidden = !match;
      if (match) n++;
    });
    count.textContent = tokens.length || singer ? `${n} of ${costumes.length} costumes` : `${costumes.length} costumes`;
  }

  singerPicker.innerHTML = ["", ...singers]
    .map((s) => `<button type="button" data-singer="${esc(s)}" aria-pressed="${s === singer}">${esc(s || "All")}</button>`)
    .join("");
  singerPicker.parentElement.hidden = false;
  singerPicker.addEventListener("click", (e) => {
    const b = e.target.closest("[data-singer]");
    if (!b) return;
    singer = b.dataset.singer;
    for (const other of singerPicker.children) other.setAttribute("aria-pressed", other === b);
    filter();
    const url = new URL(location.href);
    if (singer) url.searchParams.set("singer", singer);
    else url.searchParams.delete("singer");
    try {
      history.replaceState(null, "", url);
    } catch {}
  });

  drawUses(langPicker(root.querySelector(".lang-picker"), drawUses));
  bindQuery(root.querySelector("input"), (q) => {
    tokens = fold(q).split(/\s+/).filter(Boolean);
    filter();
  });
}

async function load(root) {
  const src = root.dataset.src;
  try {
    const [costumes, songs, concerts] = await Promise.all(
      ["costumes.json", "songs.json", "concerts.json"].map((file) => getJSON(src, file)),
    );
    const list = costumes.data.map((c) => ({ ...c, songs: new Set(), concerts: new Map() }));
    const byId = new Map(list.map((c) => [c.id, c]));

    const resolve = songResolver(songs.data);
    const newestFirst = [...concerts.data].sort((a, b) => b.date.localeCompare(a.date));
    for (const concert of newestFirst) {
      for (const entry of concert.setlist) {
        const song = resolve(entry);
        if (!song) continue;
        for (const id of entry.costumes || []) {
          const costume = byId.get(id);
          if (!costume) continue;
          costume.songs.add(song);
          if (!costume.concerts.has(concert)) costume.concerts.set(concert, new Set());
          costume.concerts.get(concert).add(song);
        }
      }
    }
    for (const c of list) {
      const titles = [...c.songs].flatMap((s) => [s.name, s.romaji_name, s.jp_name]);
      c.haystack = fold([c.name, c.jp_name, c.singer, ...titles].filter(Boolean).join("\n"));
    }
    render(root, list);
  } catch (err) {
    console.error(err);
    root.querySelector(".data-body").innerHTML =
      `<p>Couldn't load the modules from <a href="${esc(src)}">${esc(src)}</a>.</p>`;
  }
}

document.querySelectorAll(".modules").forEach(load);
