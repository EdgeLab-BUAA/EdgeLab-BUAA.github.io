// Fills a research-direction page with the papers and current students tagged
// with its direction ("llm", "embodied" or "system").
// Papers:   window.__LAB_PAPERS__.papers[].directions  (array of keys)
// Students: window.__LAB_PEOPLE__.members[].direction  (one key)
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-direction]");
  if (!root) return;

  const key = root.dataset.direction;
  const base = root.dataset.siteRoot || "../../";
  const i18n = window.labI18n;
  const t = (k, vars) => i18n?.t?.(k, vars) || k;
  const lang = () => i18n?.getLanguage?.() || "en";

  const esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const papers = (window.__LAB_PAPERS__?.papers || [])
    .filter((p) => Array.isArray(p.directions) && p.directions.includes(key))
    .sort((a, b) => Number(b.year) - Number(a.year));

  const students = (window.__LAB_PEOPLE__?.members || []).filter(
    (m) => m.direction === key && m.team !== "faculty" && m.team !== "alumni"
  );

  // "IEEE/CVF Conference on ... (CVPR), 2026." -> "CVPR 2026"
  const shortVenue = (p) => {
    const tag = String(p.tags || "").split(",")[0].trim();
    if (/\b(19|20)\d{2}\b/.test(tag)) return tag;
    const m = String(p.venue || "").match(/\(([^()]+)\)[,.\s]*((?:19|20)\d{2})/);
    if (m) return `${m[1]} ${m[2]}`;
    return String(p.venue || "").replace(/[.\s]+$/, "") || String(p.year || "");
  };

  const authorsHtml = (authors) =>
    esc(authors).replace(/Jinyang Guo/g, "<strong>Jinyang Guo</strong>");

  const renderPaper = (p) => {
    const detail = `${base}publications/publication-detail.html?id=${encodeURIComponent(p.id)}`;
    const thumb = p.cover_image
      ? `<a class="direction-pub-thumb" href="${esc(detail)}" tabindex="-1" aria-hidden="true"><img src="${esc(base + "publications/" + p.cover_image)}" alt="" loading="lazy" decoding="async"></a>`
      : "";
    const links = [];
    if (p.paper_link) links.push(`<a href="${esc(p.paper_link)}" target="_blank" rel="noopener">${esc(t("page.direction.paper"))}</a>`);
    if (p.code_link) links.push(`<a href="${esc(p.code_link)}" target="_blank" rel="noopener">${esc(t("page.direction.code"))}</a>`);
    return `
      <li class="direction-pub">
        ${thumb}
        <div class="direction-pub-body">
          <div class="direction-pub-meta">
            <span class="direction-pub-venue">${esc(shortVenue(p))}</span>
            ${p.award ? `<span class="direction-pub-award"><i class="fa-solid fa-trophy" aria-hidden="true"></i> ${esc(p.award)}</span>` : ""}
          </div>
          <a class="direction-pub-title" href="${esc(detail)}">${esc(p.title)}</a>
          <p class="direction-pub-authors">${authorsHtml(p.authors)}</p>
          ${links.length ? `<p class="direction-pub-links">${links.join("")}</p>` : ""}
        </div>
      </li>`;
  };

  const GRADIENTS = [
    "linear-gradient(135deg,#5227ff,#9d7bff)",
    "linear-gradient(135deg,#0e8a7d,#5cc8b5)",
    "linear-gradient(135deg,#e0742a,#f6b26b)",
    "linear-gradient(135deg,#2f6bd6,#7fb0ff)",
    "linear-gradient(135deg,#c23d78,#f08cb5)",
  ];
  const hash = (s) => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

  const renderPerson = (m) => {
    const zh = lang() === "zh";
    const name = zh ? m.name_zh || m.name_en : m.name_en || m.name_zh;
    const other = zh ? m.name_en : m.name_zh;
    const role = zh ? m.role_zh || m.role_en : m.role_en || m.role_zh;
    const research = zh ? m.research_zh || m.research_en : m.research_en || m.research_zh;
    const initials = zh
      ? (m.name_zh || "").slice(-2)
      : (m.name_en || "").split(/\s+/).map((w) => w[0] || "").join("").slice(0, 2).toUpperCase();
    const photo = m.photo
      ? `<img src="${esc(base + "people/" + m.photo)}" alt="" loading="lazy" decoding="async">`
      : `<span class="direction-person-initials" style="background:${GRADIENTS[hash(m.id) % GRADIENTS.length]}">${esc(initials)}</span>`;
    const cohort = m.year ? t("page.direction.cohort", { year: m.year }) : "";
    return `
      <li class="direction-person">
        <span class="direction-person-photo" aria-hidden="true">${photo}</span>
        <span class="direction-person-text">
          <strong>${esc(name)}</strong>${other ? `<span class="direction-person-alt">${esc(other)}</span>` : ""}
          <span class="direction-person-role">${esc([role, cohort].filter(Boolean).join(" · "))}</span>
          ${research ? `<span class="direction-person-research">${esc(research)}</span>` : ""}
        </span>
      </li>`;
  };

  const render = () => {
    const pubBox = root.querySelector("[data-direction-publications]");
    const peopleBox = root.querySelector("[data-direction-people]");
    if (pubBox) {
      pubBox.innerHTML = papers.length
        ? `<ol class="direction-pubs">${papers.map(renderPaper).join("")}</ol>
           <p class="direction-more"><a href="${esc(base)}publications/publications.html">${esc(t("page.direction.allPublications"))} &rarr;</a></p>`
        : `<p class="direction-empty">${esc(t("page.direction.noPublications"))}</p>`;
    }
    if (peopleBox) {
      peopleBox.innerHTML = students.length
        ? `<ul class="direction-people">${students.map(renderPerson).join("")}</ul>
           <p class="direction-more"><a href="${esc(base)}people/people.html">${esc(t("page.direction.allPeople"))} &rarr;</a></p>`
        : `<p class="direction-empty">${esc(t("page.direction.noPeople"))}</p>`;
    }
    const counts = root.querySelectorAll("[data-direction-count]");
    counts.forEach((el) => {
      el.textContent = el.dataset.directionCount === "people" ? String(students.length) : String(papers.length);
    });
  };

  render();
  document.addEventListener("languagechange", render);
});
