{
  const $ = id => document.getElementById(id);
  const filters = $("filters"), cards = $("cards"), rows = $("rows"), viewer = $("viewer");
  const inCategory = c => WORK.filter(w => c === "All" || w.cats.includes(c));
  const title = w => w.link ? `<a href="${w.link}">${w.name}</a>` : w.name;

  filters.innerHTML = ["All", ...CATEGORIES]
    .map(c => `<button type="button" data-cat="${c}">${c}<span>${inCategory(c).length}</span></button>`).join("");

  // "All" opens with eight pieces; the button shows the rest
  const show = (cat, full = cat !== "All") => {
    const every = inCategory(cat), items = full ? every : every.slice(0, 8);
    $("more").hidden = full;
    for (const b of filters.children) b.setAttribute("aria-pressed", b.dataset.cat === cat);
    $("count").textContent = full ? `Showing ${items.length} pieces of work` : `Showing ${items.length} of ${every.length} pieces of work`;
    cards.className = cat === "All" ? "lead" : "";
    cards.innerHTML = items.filter(w => w.img).map(w => `
      <li>
        <button type="button" class="pic${w.page ? " page" : ""}" data-i="${WORK.indexOf(w)}" aria-label="${w.need ? "Open the case study" : "Enlarge"}: ${w.name}"><img src="img/${w.img}" loading="lazy" alt=""></button>
        ${w.need ? '<p class="tag">Confidential client</p>' : ""}
        <h3>${title(w)}</h3>
        <p>${w.text}</p>
        <p class="role">${w.role}</p>
        ${w.need ? `<button type="button" class="read" data-i="${WORK.indexOf(w)}" aria-label="Read the case study: ${w.name}">Read the case study</button>` : ""}
      </li>`).join("");
    rows.innerHTML = items.filter(w => !w.img).map(w => `
      <li><h3>${title(w)}</h3><p>${w.text} <span class="role">${w.role}</span></p></li>`).join("");
  };

  filters.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) show(b.dataset.cat);
  });

  $("more").addEventListener("click", () => {
    show("All", true);
    cards.children[8].querySelector("button").focus({ preventScroll: true });
  });

  cards.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const w = WORK[b.dataset.i];
    viewer.querySelector("img").src = b.parentElement.querySelector("img").src;
    viewer.className = w.need ? "study" : "";
    $("viewer-title").textContent = w.name;
    $("viewer-text").innerHTML = w.need ? `
      <dt>The need</dt><dd>${w.need}</dd>
      <dt>What I did</dt><dd>${w.built}</dd>
      <dt>My role</dt><dd>${w.role}</dd>
      <dt>Built with</dt><dd>${w.tools}</dd>
      <dt>Privacy</dt><dd>The client is not named. The picture is a drawing with invented data, not a real screen.</dd>` : `<dt>My role</dt><dd>${w.role}</dd>`;
    viewer.showModal();
  });
  viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

  show("All");

  // Mark the current section in the pinned header
  const spy = new IntersectionObserver(seen => {
    for (const s of seen) if (s.isIntersecting)
      for (const a of document.querySelectorAll(".top nav a")) a.toggleAttribute("aria-current", a.hash === "#" + s.target.id);
  }, { rootMargin: "-30% 0px -65%" });
  document.querySelectorAll("main section").forEach(s => spy.observe(s));

  // Type the role once on arrival, then leave the full line in place
  const typed = $("typed");
  if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const line = typed.textContent;
    let n = 0;
    typed.textContent = "";
    const timer = setInterval(() => {
      typed.textContent = line.slice(0, ++n);
      if (n === line.length) clearInterval(timer);
    }, 45);
  }
}
