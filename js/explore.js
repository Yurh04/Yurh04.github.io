// The search index reuses the site's bilingual navigation and the travel archive.
(() => {
  const root = new URL("../", document.currentScript.src);
  const zh = () => document.documentElement.lang.startsWith("zh");
  const local = (en, cn) => (zh() ? cn : en);
  const trigger = document.createElement("button");
  trigger.className = "finder-toggle";
  trigger.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>';
  trigger.setAttribute("aria-haspopup", "dialog");
  document.querySelector(".theme-toggle").before(trigger);
  const dialog = document.createElement("dialog");
  dialog.className = "finder";
  dialog.innerHTML =
    '<div class="finder-bar"><input type="search" autocomplete="off" autofocus><button type="button">×</button></div><div class="finder-list"></div><div class="finder-hint"></div>';
  document.body.append(dialog);
  const input = dialog.querySelector("input"),
    list = dialog.querySelector(".finder-list");
  function labels() {
    trigger.title = local("Search", "搜索") + " · " + (/Mac/.test(navigator.platform) ? "⌘ K" : "Ctrl K");
    trigger.setAttribute("aria-label", trigger.title);
    dialog.setAttribute("aria-label", trigger.title);
    dialog.querySelector("button").setAttribute("aria-label", local("Close", "关闭"));
    input.placeholder = local("Find a page, project or city", "搜索页面、项目或城市");
    input.setAttribute("aria-label", input.placeholder);
    dialog.querySelector(".finder-hint").textContent = local(
      "↑ ↓  Navigate    ↵  Open    Esc  Close",
      "↑ ↓  选择    ↵  打开    Esc  关闭",
    );
  }
  labels();
  window.addEventListener("languagechange", labels);
  let stops = null,
    loading = false,
    active = 0;
  async function loadTrips() {
    if (stops || loading) return;
    loading = true;
    try {
      let archive = document;
      if (!document.querySelector(".travel-card")) {
        const response = await fetch(new URL("travel/", root));
        if (!response.ok) throw Error();
        const template = document.createElement("template");
        template.innerHTML = await response.text();
        archive = template.content;
      }
      stops = [];
      for (const card of archive.querySelectorAll(".travel-card")) {
        const { country, zh: region, route, names, year } = card.dataset;
        const slug = (value) => value.toLowerCase().replaceAll(" ", "-");
        route.split(";").forEach((row, i) => {
          const city = row.split(",")[0];
          stops.push([
            city,
            names.split(" ")[i],
            "travel/#" + slug(country) + "-" + year.slice(0, 4) + (i ? "/" + slug(city) : ""),
            country + " " + year,
            region + " " + year,
          ]);
        });
      }
    } catch {
      stops = null;
    }
    loading = false;
    if (dialog.open) render();
  }
  function render() {
    const items = [...document.querySelectorAll("nav a")].map((a) => {
      const key = a.dataset.i18n;
      return [TRANSLATIONS.en[key], TRANSLATIONS.zh[key], a.href, "Page", "页面"];
    });
    for (const name of ["Veymos", "ClipStack", "SpacePilot"])
      items.push([name, name, "about/#" + name.toLowerCase(), "Project", "项目"]);
    for (const key of ["tennis", "ski", "ronaldo", "gaming"]) {
      const id = "favorites.tag." + key;
      items.push([TRANSLATIONS.en[id], TRANSLATIONS.zh[id], "favorites/#" + key, "Favorites", "我的热爱"]);
    }
    const query = input.value.trim().toLowerCase().split(/\s+/);
    list.replaceChildren();
    for (const [en, cn, url, type, label] of items.concat(stops || [])) {
      const text = [en, cn, url, type, label].join(" ").toLowerCase();
      if (!query.every((q) => text.includes(q))) continue;
      const a = document.createElement("a"),
        small = document.createElement("small");
      a.href = new URL(url, root);
      a.textContent = local(en, cn);
      small.textContent = local(type, label) + "  ↗";
      a.append(small);
      list.append(a);
    }
    if (!list.children.length)
      list.textContent = loading
        ? local("Loading…", "加载中…")
        : stops
          ? local("No results", "没有匹配的结果")
          : local("Travel search unavailable", "暂时无法搜索旅行站点");
    active = 0;
    list.firstElementChild?.classList.add("current");
    list.scrollTop = 0;
  }
  trigger.onclick = () => {
    input.value = "";
    dialog.showModal();
    render();
    loadTrips();
  };
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog || e.target.closest("a")) dialog.close();
  };
  input.oninput = render;
  input.onkeydown = (e) => {
    if (e.isComposing || !list.children.length) return;
    if (e.key === "Enter") list.children[active].click();
    if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const rows = list.children;
    rows[active].classList.remove("current");
    active = (active + (e.key === "ArrowUp" ? -1 : 1) + rows.length) % rows.length;
    rows[active].classList.add("current");
    rows[active].scrollIntoView({ block: "nearest" });
  };
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !document.querySelector("dialog[open]")) {
      e.preventDefault();
      trigger.click();
    }
  });

  const hero = document.querySelector(".summit,.vista");
  if (!hero) return;
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (pointer:fine)");
  // A small vector overlay reacts only to pointer input. No idle render loop.
  const sky = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  sky.setAttribute("aria-hidden", "true");
  sky.setAttribute("viewBox", "0 0 480 240");
  sky.classList.add("constellation");
  const stars = [
    [18, 155],
    [96, 92],
    [152, 128],
    [228, 49],
    [294, 78],
    [352, 34],
    [438, 62],
    [320, 156],
    [418, 204],
    [230, 188],
  ];
  sky.innerHTML =
    '<path d="M18 155L96 92L152 128L228 49L294 78L352 34L438 62M152 128L230 188L320 156L294 78M320 156L418 204" />' +
    stars.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 3 : 2}"/>`).join("") +
    '<path class="rays"/>';
  const rays = sky.querySelector(".rays");
  if (!hero.classList.contains("vista-travel")) hero.append(sky);
  let frame;
  hero.addEventListener("pointerleave", () => {
    cancelAnimationFrame(frame);
    frame = null;
    rays.removeAttribute("d");
    hero.style.removeProperty("--x");
    hero.style.removeProperty("--y");
  });
  hero.addEventListener("pointermove", (e) => {
    if (!motion.matches || frame) return;
    frame = requestAnimationFrame(() => {
      frame = null;
      const rect = hero.getBoundingClientRect();
      if (sky.isConnected) {
        const box = sky.getBoundingClientRect();
        if (box.width) {
          const x = ((e.clientX - box.left) * 480) / box.width;
          const y = ((e.clientY - box.top) * 240) / box.height;
          const nearby = stars.filter(([a, b]) => Math.hypot(a - x, b - y) < 115);
          rays.setAttribute("d", nearby.map(([a, b]) => `M${a} ${b}L${x} ${y}`).join(""));
        }
      }
      hero.style.setProperty("--x", e.clientX - rect.left + "px");
      hero.style.setProperty("--y", e.clientY - rect.top + "px");
    });
  });
})();
