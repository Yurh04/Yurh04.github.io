(() => {
  const players = [
    {
      slug: "ronaldo",
      name: "Cristiano Ronaldo",
      cn: "克里斯蒂亚诺·罗纳尔多",
      label: "Ronaldo",
      no: 7,
      role: "fw",
      pos: "50% 20%",
      by: "Антон Зайцев",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Ronaldo_in_2018.jpg",
      title: "Ronaldo in 2018.jpg",
    },
    {
      slug: "modric",
      name: "Luka Modrić",
      cn: "卢卡·莫德里奇",
      label: "Modrić",
      no: 10,
      role: "mf",
      pos: "50% 10%",
      by: "Football.ua",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Luka_Modric_2015.jpg",
      title: "Luka Modric 2015.jpg",
    },
    {
      slug: "ramos",
      name: "Sergio Ramos",
      cn: "塞尔希奥·拉莫斯",
      label: "Ramos",
      no: 4,
      role: "df",
      pos: "60% 50%",
      by: "Alejandro Ramos",
      license: "CC BY-SA 2.0",
      url: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Control_de_Sergio_Ramos.jpg",
      title: "Control de Sergio Ramos.jpg",
    },
    {
      slug: "vini",
      name: "Vinícius Júnior",
      cn: "维尼修斯·儒尼奥尔",
      label: "Vini Jr.",
      no: 7,
      role: "fw",
      pos: "50% 10%",
      by: "Tahas8677",
      license: "CC0",
      url: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      source: "https://commons.wikimedia.org/wiki/File:Vinicius_Junior_(2025).jpg",
      title: "Vinicius Junior (2025).jpg",
    },
    {
      slug: "casillas",
      name: "Iker Casillas",
      cn: "伊克尔·卡西利亚斯",
      label: "Casillas",
      no: 1,
      role: "df",
      pos: "50% 3%",
      by: "Jan S0L0",
      license: "CC BY-SA 2.0",
      url: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:IkerCasillas2010.jpg",
      title: "IkerCasillas2010.jpg",
    },
    {
      slug: "benzema",
      name: "Karim Benzema",
      cn: "卡里姆·本泽马",
      label: "Benzema",
      no: 9,
      role: "fw",
      pos: "67% 50%",
      by: "Real Madrid",
      license: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Karim_Benzema_in_2020.jpg",
      title: "Karim Benzema in 2020.jpg",
    },
    {
      slug: "bellingham",
      name: "Jude Bellingham",
      cn: "裘德·贝林厄姆",
      label: "Jude",
      no: 5,
      role: "mf",
      pos: "50% 50%",
      by: "Junta de Andalucía",
      license: "CC BY-SA 2.0",
      url: "https://creativecommons.org/licenses/by-sa/2.0",
      source:
        "https://commons.wikimedia.org/wiki/File:2025_04_26_Final_de_la_Copa_del_Rey_-_54482387776_(Vin%C3%ADcius_J%C3%BAnior,_Jude_Bellingham_e_Rodrygo_Go%C3%A9s)_(cropped).jpg",
      title:
        "2025 04 26 Final de la Copa del Rey - 54482387776 (Vinícius Júnior, Jude Bellingham e Rodrygo Goés) (cropped).jpg",
    },
    {
      slug: "courtois",
      name: "Thibaut Courtois",
      cn: "蒂博·库尔图瓦",
      label: "Courtois",
      no: 13,
      role: "df",
      pos: "50% 5%",
      by: "Werner100359",
      license: "CC BY-SA 4.0",
      url: "https://creativecommons.org/licenses/by-sa/4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:FC_RB_Salzburg_versus_Real_Madrid_(Testspiel,_7._August_2019)_03.jpg",
      title: "FC RB Salzburg versus Real Madrid (Testspiel, 7. August 2019) 03.jpg",
    },
    {
      slug: "bale",
      name: "Gareth Bale",
      cn: "加雷斯·贝尔",
      label: "Bale",
      no: 11,
      role: "fw",
      pos: "50% 20%",
      by: "Football.ua",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Gareth_Bale_2015_(9).jpg",
      title: "Gareth Bale 2015 (9).jpg",
    },
    {
      slug: "kroos",
      name: "Toni Kroos",
      cn: "托尼·克罗斯",
      label: "Kroos",
      no: 8,
      role: "mf",
      pos: "50% 10%",
      by: "Антон Зайцев",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:CSKA-RM18_(25).jpg",
      title: "CSKA-RM18 (25).jpg",
    },
    {
      slug: "marcelo",
      name: "Marcelo Vieira",
      cn: "马塞洛",
      label: "Marcelo",
      no: 12,
      role: "df",
      pos: "60% 50%",
      by: "Майоров Владимир",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Marcelo_Vieira_609.jpg",
      title: "Marcelo Vieira 609.jpg",
    },
    {
      slug: "mbappe",
      name: "Kylian Mbappé",
      cn: "基利安·姆巴佩",
      label: "Mbappé",
      no: 10,
      role: "fw",
      pos: "50% 10%",
      by: "SdHb",
      license: "CC BY-SA 4.0",
      url: "https://creativecommons.org/licenses/by-sa/4.0",
      source:
        "https://commons.wikimedia.org/wiki/File:Kylian_Mbappe_at_Real_Madrid%27s_game_versus_Juventus_Turin_on_22_October_2025_(3).jpeg",
      title: "Kylian Mbappe at Real Madrid's game versus Juventus Turin on 22 October 2025 (3).jpeg",
    },
    {
      slug: "kaka",
      name: "Kaká",
      cn: "卡卡",
      label: "Kaká",
      no: 8,
      role: "mf",
      pos: "87% 50%",
      by: "Jan S0L0",
      license: "CC BY-SA 2.0",
      url: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Kak%C3%A1_vs_Real_Sociedad_2011-02-06.jpg",
      title: "Kaká vs Real Sociedad 2011-02-06.jpg",
    },
    {
      slug: "carvajal",
      name: "Dani Carvajal",
      cn: "丹尼·卡瓦哈尔",
      label: "Carvajal",
      no: 2,
      role: "df",
      pos: "50% 0%",
      by: "Football.ua",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Daniel_Carvajal_2015.jpg",
      title: "Daniel Carvajal 2015.jpg",
    },
    {
      slug: "rodrygo",
      name: "Rodrygo Goes",
      cn: "罗德里戈",
      label: "Rodrygo",
      no: 21,
      role: "fw",
      pos: "50% 50%",
      by: "Junta de Andalucía",
      license: "CC BY-SA 2.0",
      url: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Rodrygo_2023_(cropped).jpg",
      title: "Rodrygo 2023 (cropped).jpg",
    },
    {
      slug: "casemiro",
      name: "Casemiro",
      cn: "卡塞米罗",
      label: "Casemiro",
      no: 14,
      role: "mf",
      pos: "50% 0%",
      by: "Football.ua",
      license: "CC BY-SA 3.0",
      url: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Shahter-Reak_M_2015_(16).jpg",
      title: "Shahter-Reak M 2015 (16).jpg",
    },
    {
      slug: "valverde",
      name: "Federico Valverde",
      cn: "费德里科·巴尔韦德",
      label: "Valverde",
      no: 31,
      role: "mf",
      pos: "50% 5%",
      by: "All-Pro Reels from District of Columbia, USA",
      license: "CC BY-SA 2.0",
      url: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Federico_Valverde_Real_Madrid_2018.jpg",
      title: "Federico Valverde Real Madrid 2018.jpg",
    },
  ];
  const wall = document.querySelector("#players");
  const grid = wall.querySelector(".poster-grid");
  const viewer = wall.querySelector("dialog");
  const stage = viewer.querySelector(".wall-stage");
  const image = stage.querySelector("img");
  const zoom = viewer.querySelector(".wall-zoom");
  const filters = wall.querySelectorAll("[data-role]");
  let visible = players,
    index = 0,
    drag = null;
  const photo = (p) => "../assets/madrid/" + p.slug + ".webp";
  const caption = (p) => (document.documentElement.lang.startsWith("zh") ? p.cn : p.name);
  const cards = players.map((p) => {
    const button = document.createElement("button");
    button.className = "poster";
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML =
      '<span class="poster-face"><img alt="" loading="lazy"><span class="shirt"></span><span class="print"><strong></strong><small></small></span></span>';
    const img = button.querySelector("img");
    img.src = photo(p);
    img.style.objectPosition = p.pos;
    button.querySelector(".shirt").textContent = p.no;
    button.querySelector("strong").textContent = p.label;
    button.onclick = () => {
      index = visible.indexOf(p);
      show();
      viewer.showModal();
    };
    grid.append(button);
    return button;
  });
  for (const button of filters)
    button.onclick = () => {
      const role = button.dataset.role;
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      visible = players.filter((p) => role === "all" || role === p.role);
      cards.forEach((card, i) => (card.hidden = !visible.includes(players[i])));
    };
  // Store positions in fractions of the wall, separately for each filter and viewport.
  const control = (name) => wall.querySelector("." + name);
  const edit = control("edit-wall"),
    options = control("studio-options"),
    picker = control("player-pick"),
    size = control("size-wall"),
    angle = control("angle-wall"),
    undo = control("undo-wall");
  const narrow = matchMedia("(max-width:800px)");
  let layout,
    storageKey,
    history = [],
    selected,
    editing = false,
    gesture = null,
    blockClick = null;
  function initial(order = visible) {
    const columns = narrow.matches ? 2 : 4;
    const rows = Math.ceil(order.length / columns);
    const scales = [105, 85, 97, 88, 82, 104, 84, 100];
    return Object.fromEntries(
      order.map((player, i) => {
        // Distribute the spare slots so the final row is not a lone card.
        const row = Math.floor((i * rows) / order.length);
        const start = Math.ceil((row * order.length) / rows);
        const col = i - start;
        const count = Math.ceil(((row + 1) * order.length) / rows) - start;
        const offset = col - (count - 1) / 2;
        return [
          player.slug,
          {
            x: 0.5 + offset / (count === 3 ? 3.45 : columns),
            y: (row + 0.5 + [0.04, -0.065, 0.015, -0.07, -0.05, 0.045, -0.065, 0.01][i % 8]) / rows,
            scale: scales[i % 8],
            angle: [-5, 4, -3, 6, 4, -4, 5, -3][i % 8],
            z: i + 1,
          },
        ];
      }),
    );
  }
  const current = () => layout[selected.slug];
  function renderCard(player) {
    const card = cards[players.indexOf(player)],
      v = layout[player.slug];
    const width = v.scale * (narrow.matches ? 0.405 : 0.206);
    const height = (width * grid.clientWidth * 4) / 3 / grid.clientHeight;
    const clamp = (value, dimension) => Math.max(dimension / 200, Math.min(1 - dimension / 200, value));
    v.x = clamp(v.x, width);
    v.y = clamp(v.y, height);
    Object.assign(card.style, {
      left: v.x * 100 + "%",
      top: v.y * 100 + "%",
      width: width + "%",
      zIndex: v.z,
    });
    card.style.setProperty("--turn", v.angle + "deg");
  }
  function select(player) {
    selected = player;
    picker.value = player.slug;
    size.value = current().scale;
    angle.value = current().angle;
    cards.forEach((card, i) => card.classList.toggle("picked", players[i] === player));
  }
  function renderLayout() {
    visible.forEach(renderCard);
    select(selected);
    undo.disabled = !history.length;
  }
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(layout));
    } catch {}
    undo.disabled = !history.length;
  }
  function remember() {
    history.push(structuredClone(layout));
    if (history.length > 35) history.shift();
  }
  function names() {
    edit.querySelector("span").textContent = t(editing ? "wall.done" : "wall.edit");
    picker.replaceChildren(...visible.map((p) => new Option(caption(p), p.slug)));
    picker.value = selected.slug;
  }
  function load() {
    gesture = null;
    history = [];
    selected = visible[0];
    const cols = narrow.matches ? 2 : 4;
    grid.style.aspectRatio = "1 / " + Math.ceil(visible.length / cols) * (cols === 2 ? 0.64 : 0.33);
    storageKey =
      "madrid-wall.v1." + cols + "." + wall.querySelector("[data-role][aria-pressed=true]").dataset.role;
    layout = initial();
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (
        visible.every(({ slug }) =>
          ["x", "y", "z", "scale", "angle"].every((k) => Number.isFinite(saved?.[slug]?.[k])),
        )
      )
        layout = saved;
    } catch {}
    names();
    renderLayout();
  }
  function toFront() {
    const z = current().z;
    for (const v of Object.values(layout)) if (v.z > z) v.z--;
    current().z = visible.length;
    renderLayout();
  }
  edit.onclick = () => {
    editing = !editing;
    options.hidden = !editing;
    wall.classList.toggle("editing", editing);
    edit.setAttribute("aria-pressed", String(editing));
    names();
  };
  picker.onchange = () => {
    select(visible.find((p) => p.slug === picker.value));
    remember();
    toFront();
    save();
    cards[players.indexOf(selected)].scrollIntoView({ block: "center" });
  };
  control("layer-wall").onclick = () => {
    remember();
    toFront();
    save();
  };
  control("reset-wall").onclick = () => {
    remember();
    layout = initial();
    renderLayout();
    save();
  };
  control("shuffle-wall").onclick = () => {
    const order = visible.slice();
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((p, i) => p === visible[i])) order.push(order.shift());
    remember();
    layout = initial(order);
    renderLayout();
    save();
  };
  undo.onclick = () => {
    if (history.length) {
      layout = history.pop();
      renderLayout();
      save();
    }
  };
  for (const [slider, key] of [
    [size, "scale"],
    [angle, "angle"],
  ]) {
    let adjusting = false;
    slider.oninput = () => {
      if (!adjusting) remember();
      adjusting = true;
      current()[key] = Number(slider.value);
      renderCard(selected);
    };
    slider.onchange = () => {
      adjusting = false;
      save();
    };
  }
  function scrollEdge() {
    if (!gesture?.moved) return;
    const bounds = grid.getBoundingClientRect();
    const top = control("studio").getBoundingClientRect().bottom + 32;
    const speed =
      gesture.clientY > innerHeight - 52 && bounds.bottom > innerHeight
        ? 10
        : gesture.clientY < top && bounds.top < top
          ? -10
          : 0;
    if (!speed) return;
    window.scrollBy(0, speed);
    current().y = gesture.top + (scrollY + gesture.clientY - gesture.y) / grid.clientHeight;
    renderCard(selected);
    gesture.frame = requestAnimationFrame(scrollEdge);
  }
  cards.forEach((card, i) => {
    const player = players[i];
    card.ondragstart = () => false;
    card.addEventListener(
      "click",
      (e) => {
        if (editing || (blockClick === card && e.detail)) {
          e.stopImmediatePropagation();
          if (editing) select(player);
        }
        blockClick = null;
      },
      true,
    );
    card.onkeydown = (e) => {
      if (!editing || !e.key.startsWith("Arrow")) return;
      e.preventDefault();
      select(player);
      remember();
      const step = e.shiftKey ? 30 : 6;
      const v = current();
      if (e.key === "ArrowLeft") v.x -= step / grid.clientWidth;
      if (e.key === "ArrowRight") v.x += step / grid.clientWidth;
      if (e.key === "ArrowUp") v.y -= step / grid.clientHeight;
      if (e.key === "ArrowDown") v.y += step / grid.clientHeight;
      renderCard(player);
      save();
    };
    card.addEventListener("pointerdown", (e) => {
      blockClick = null;
      if (e.button !== 0 || !e.isPrimary || (!editing && e.pointerType !== "mouse")) return;
      const v = layout[player.slug];
      gesture = { id: e.pointerId, x: e.pageX, y: e.pageY, left: v.x, top: v.y };
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener("pointermove", (e) => {
      if (gesture?.id !== e.pointerId) return;
      const dx = e.pageX - gesture.x,
        dy = e.pageY - gesture.y;
      if (!gesture.moved) {
        if (Math.hypot(dx, dy) < 5) return;
        gesture.moved = true;
        blockClick = card;
        remember();
        select(player);
        toFront();
        card.classList.add("moving");
      }
      const v = layout[player.slug];
      v.x = gesture.left + dx / grid.clientWidth;
      gesture.clientY = e.clientY;
      cancelAnimationFrame(gesture.frame);
      gesture.frame = requestAnimationFrame(scrollEdge);
      v.y = gesture.top + dy / grid.clientHeight;
      renderCard(player);
    });
    card.onlostpointercapture = () => {
      if (gesture?.moved) save();
      card.classList.remove("moving");
      gesture = null;
    };
  });
  filters.forEach((button) => button.addEventListener("click", load));
  narrow.addEventListener("change", load);
  window.addEventListener("languagechange", names);
  load();
  function setZoom(on) {
    drag = null;
    zoom.setAttribute("aria-pressed", String(on));
    stage.classList.toggle("magnified", on);
    image.style.transform = "";
  }
  function show() {
    setZoom(false);
    const p = visible[index];
    image.src = photo(p);
    image.alt = p.name;
    viewer.querySelector("#player-title").textContent = caption(p);
    viewer.querySelector(".wall-index").textContent = index + 1 + " / " + visible.length;
    const source = viewer.querySelector(".wall-source");
    source.href = p.source;
    source.textContent = "© " + p.by + " · Wikimedia Commons ↗";
    source.title = p.title;
    const license = viewer.querySelector(".wall-license");
    license.href = p.url;
    license.textContent = p.license;
  }
  // Allow for wider system fonts when a condensed display face is unavailable.
  const fitNames = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const name = target.querySelector("strong");
      if (contentRect.width)
        name.style.transform = "scaleX(" + Math.min(0.8, contentRect.width / name.scrollWidth) + ")";
    }
  });
  cards.forEach((card) => fitNames.observe(card.querySelector(".print")));
  function translate() {
    cards.forEach((button, i) => {
      button.querySelector("small").textContent = caption(players[i]);
    });
    if (viewer.open) show();
  }
  translate();
  window.addEventListener("languagechange", translate);
  function move(delta) {
    index = (index + delta + visible.length) % visible.length;
    show();
  }
  viewer.querySelector(".wall-prev").onclick = () => move(-1);
  viewer.querySelector(".wall-next").onclick = () => move(1);
  viewer.querySelector(".wall-close").onclick = () => viewer.close();
  viewer.onclick = (e) => {
    if (e.target === viewer) viewer.close();
  };
  viewer.onkeydown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      move(e.key === "ArrowRight" ? 1 : -1);
    }
  };
  const magnified = () => stage.classList.contains("magnified");
  zoom.onclick = () => setZoom(!magnified());
  stage.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    const rect = image.getBoundingClientRect(),
      bounds = stage.getBoundingClientRect();
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      left: rect.left - bounds.left + (rect.width - bounds.width) / 2,
      top: rect.top - bounds.top + (rect.height - bounds.height) / 2,
      maxX: Math.max(0, (rect.width - bounds.width) / 2),
      maxY: Math.max(0, (rect.height - bounds.height) / 2),
    };
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id || !magnified()) return;
    const clamp = (n, m) => Math.max(-m, Math.min(n, m));
    const x = clamp(drag.left + e.clientX - drag.x, drag.maxX);
    const y = clamp(drag.top + e.clientY - drag.y, drag.maxY);
    image.style.transform = "translate(" + x + "px," + y + "px) scale(2)";
  };
  stage.onpointerup = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    drag = null;
    if (Math.hypot(dx, dy) < 8) setZoom(!magnified());
    else if (!magnified() && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  };
  stage.onpointercancel = () => (drag = null);
})();

// Paint the sky only when its dimensions change. The posters move independently.
(() => {
  const canvas = document.querySelector(".wall-sky");
  const ctx = canvas.getContext("2d");
  function paint() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const ratio = Math.min(2, devicePixelRatio, 4000 / h, 4000 / w);
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.scale(ratio, ratio);
    let seed = 731;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const glow = (x, y, r, color) => {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    };
    ctx.globalCompositeOperation = "lighter";
    // Faint elliptical tracks behind the floating cards.
    ctx.save();
    ctx.scale(w, h);
    ctx.lineWidth = 0.75 / Math.max(w, h);
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i % 2 ? "#ffdbff44" : "#90dcff55";
      ctx.ellipse(0.5, 0.25 + i * 0.19, 0.68, 0.105, i % 2 ? 0.28 : -0.28, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    for (let i = 0; i < 95; i++) {
      const x = random() * w,
        y = h * (0.56 + 0.25 * Math.sin((x / w) * 5.5) + 0.25 * (random() - 0.5));
      glow(x, y, 30 + random() * 130, i % 2 ? "#b777fb18" : "#409efa20");
    }
    for (let i = 0; i < (w * h) / 485; i++) {
      const x = random() * w,
        y = random() * h,
        r = 0.25 + random() ** 5 * 1.3;
      ctx.fillStyle = "rgba(212,229,255," + (0.18 + 0.72 * random()) + ")";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (r > 1.33) glow(x, y, 8, "#83aaff9c");
    }
    for (const [u, v] of [
      [0.047, 0.28],
      [0.36, 0.13],
      [0.61, 0.53],
      [0.93, 0.37],
      [0.24, 0.92],
      [0.8, 0.96],
      [0.49, 0.69],
      [0.96, 0.8],
      [0.04, 0.63],
    ]) {
      const x = w * u,
        y = h * v,
        r = 6 + random() * 9;
      glow(x, y, 3 * r, "#f5c4ff80");
      glow(x, y, r * 0.64, "#fff5ed");
      ctx.fillStyle = "#fff9ec";
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 4,
          d = i % 2 ? r * 0.12 : r;
        ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 1.45);
      }
      ctx.fill();
    }
    for (const [u, v] of [
      [0.58, 0.065],
      [0.96, 0.16],
      [0.32, 0.56],
      [0.82, 0.885],
    ]) {
      const x = w * u,
        y = h * v;
      const streak = ctx.createLinearGradient(x, y, x - 170, y + 70);
      streak.addColorStop(0, "transparent");
      streak.addColorStop(1, "#d6eaffaa");
      ctx.strokeStyle = streak;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 170, y + 70);
      ctx.stroke();
      glow(x - 170, y + 70, 6, "#e1dcff");
    }
  }
  new ResizeObserver(paint).observe(canvas);
  const motion = matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)");
  document.querySelectorAll(".poster").forEach((card) => {
    card.onpointermove = (e) => {
      if (!motion.matches) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--ry", ((e.clientX - rect.left) / rect.width - 0.5) * 14 + "deg");
      card.style.setProperty("--rx", (0.5 - (e.clientY - rect.top) / rect.height) * 14 + "deg");
    };
    card.onpointerleave = () => {
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    };
  });
})();
