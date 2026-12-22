// Turns inline article images written as ![alt](/img/a/<id>.webp "caption") into responsive,
// lazy-loaded <figure> elements with a caption and photographer credit (data: inline-photos.json).
import fs from "node:fs";
const DATA = JSON.parse(fs.readFileSync(new URL("./inline-photos.json", import.meta.url), "utf8"));
const RE = /^\/img\/a\/([a-z0-9-]+)\.webp$/;
const el = (tagName, properties = {}, children = []) => ({ type: "element", tagName, properties, children });
const txt = (value) => ({ type: "text", value });

function figure(img, lang) {
  const m = RE.exec(img.properties.src || "");
  if (!m) return null;
  const id = m[1], d = DATA[id];
  const meta = d ? d[lang] || d.en : null;
  const alt = img.properties.alt || meta?.alt || "";
  const cap = img.properties.title || meta?.caption || "";
  const base = `/img/a/${id}`;
  const credit = d
    ? el("small", { className: ["afig-credit"] }, [
        txt(lang === "de" ? "Foto: " : "Photo: "),
        el("a", { href: `https://unsplash.com/photos/${d.slug}`, rel: "noopener nofollow", target: "_blank" }, [txt(d.author)]),
        txt(" / Unsplash"),
      ])
    : null;
  return el("figure", { className: ["afig"] }, [
    el("img", {
      src: `${base}-1200.webp`,
      srcSet: `${base}-800.webp 800w, ${base}-1200.webp 1200w`,
      sizes: "(min-width: 860px) 760px, 100vw",
      width: 1200, height: 800, alt, loading: "lazy", decoding: "async",
    }),
    el("figcaption", {}, [el("span", {}, [txt(cap)]), ...(credit ? [txt(" "), credit] : [])]),
  ]);
}

export default function rehypeFigures() {
  return (tree, file) => {
    const p = String(file.path || file.history?.[0] || "");
    const lang = /[\\/]de[\\/]/.test(p) ? "de" : "en";
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((c) => {
        if (c.type === "element" && c.tagName === "p") {
          const kids = c.children.filter((k) => !(k.type === "text" && !k.value.trim()));
          if (kids.length === 1 && kids[0].tagName === "img") return figure(kids[0], lang) || c;
        }
        if (c.type === "element" && c.tagName === "img") return figure(c, lang) || c;
        walk(c);
        return c;
      });
    };
    walk(tree);
  };
}
