const mapContainer = document.getElementById("travel-map");
if (mapContainer && window.L) {
  const map = L.map("travel-map", {
    zoomControl: true,
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    maxZoom: 7,
    minZoom: 0,
    zoomAnimation: false,
    fadeAnimation: false,
    markerZoomAnimation: false,
    preferCanvas: true,
  });
  const visited = new Set([
    "vietnam",
    "china",
    "south korea",
    "republic of korea",
    "korea, republic of",
    "singapore",
    "qatar",
    "united arab emirates",
    "uae",
    "portugal",
    "austria",
    "germany",
    "netherlands",
    "belgium",
    "italy",
    "switzerland",
    "united kingdom",
    "uk",
    "france",
    "spain",
    "japan",
    "taiwan",
    "taiwan, province of china",
    "hong kong",
    "china, hong kong sar",
    "hong kong sar china",
    "thailand",
    "indonesia",
    "united states",
    "united states of america",
    "usa",
  ]);

  const travelCards = Array.from(document.querySelectorAll(".travel-card"));
  function parseRoute(card) {
    const names = card.dataset.names.split(" ");
    return card.dataset.route.split(";").map((entry, i) => {
      const [name, lat, lon] = entry.split(",");
      return { name, zh: names[i], lat: Number(lat), lon: Number(lon) };
    });
  }
  // Draw the local outline once, behind route layers. No tile server or runtime thumbnails.
  map.createPane("countries");
  map.getPane("countries").style.zIndex = 250;
  map.getPane("countries").style.pointerEvents = "none";
  let outlineRequested = false;
  function loadOutline() {
    if (outlineRequested) return;
    outlineRequested = true;
    fetch("../assets/world.json")
      .then((response) => response.json())
      .then((geojson) => {
        L.geoJSON(geojson, {
          pane: "countries",
          interactive: false,
          attribution: "Natural Earth",
          style: (feature) => {
            const name = (feature.properties && feature.properties.name) || "";
            const isVisited = visited.has(name.toLowerCase());
            return {
              color: isVisited ? "#72bbb9" : "rgba(255,255,255,0.12)",
              weight: isVisited ? 1.2 : 0.6,
              fillColor: isVisited ? "#16516b" : "#193453",
              fillOpacity: isVisited ? 0.88 : 0.7,
            };
          },
        }).addTo(map);
      })
      .catch(() => {
        outlineRequested = false;
      });
  }

  const $ = (selector) => document.querySelector(selector);
  const trips = travelCards.map((card) => ({
    card,
    year: card.dataset.year.slice(0, 4),
    route: parseRoute(card),
    id: card.dataset.country.toLowerCase().replaceAll(" ", "-") + "-" + card.dataset.year.slice(0, 4),
  }));
  // Keep Chromium's long lazy-load lookahead from fetching the entire archive.
  const covers = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.src = entry.target.dataset.src;
        covers.unobserve(entry.target);
      }
    },
    { rootMargin: "240px" },
  );
  travelCards.forEach((card) => covers.observe(card.querySelector("img")));
  const yearFilter = $("#year-filter"),
    detail = $("#trip-detail"),
    viewer = $("#trip-viewer");
  const layer = L.layerGroup().addTo(map);
  const local = (en, zh) => (currentLanguage === "zh" ? zh : en);
  const title = (trip) => local(trip.card.dataset.country, trip.card.dataset.zh);
  const stopName = (point) => local(point.name, point.zh);
  const coords = (point) => [point.lat, point.lon];
  const visible = () => trips.filter((trip) => !yearFilter.value || trip.year === yearFilter.value);
  let selected = null,
    station = 0,
    photoIndex = 0;
  const mapPanel = $("#map-panel");
  const mapToggle = $("#toggle-map");
  try {
    mapPanel.hidden = localStorage.getItem("hideTravelMap") === "yes";
  } catch {}
  function updateToggle() {
    mapToggle.textContent = mapPanel.hidden ? local("Show map", "显示地图") : local("Hide map", "收起地图");
    mapToggle.setAttribute("aria-expanded", String(!mapPanel.hidden));
  }
  mapToggle.onclick = () => {
    mapPanel.hidden = !mapPanel.hidden;
    try {
      localStorage.setItem("hideTravelMap", mapPanel.hidden ? "yes" : "no");
    } catch {}
    updateToggle();
    if (!mapPanel.hidden) {
      map.invalidateSize({ pan: false });
      drawMap();
    }
  };
  yearFilter.add(new Option("", ""));
  for (const year of new Set(trips.map((t) => t.year))) yearFilter.add(new Option(year, year));
  function overview() {
    const start = [39.9042, 116.4074];
    const unique = new Map();
    for (const trip of visible())
      for (const point of trip.route) {
        if (!unique.has(point.name)) unique.set(point.name, []);
        unique.get(point.name).push({ trip, point });
      }
    const bounds = [start];
    for (const group of unique.values()) {
      const point = group[0].point,
        end = coords(point);
      bounds.push(end);
      if (group.some(({ trip }) => trip.route[0].name === point.name))
        L.polyline([start, end], {
          color: "#62e8ff",
          weight: 1.6,
          opacity: 0.42,
          dashArray: "5 7",
          interactive: false,
        }).addTo(layer);
      const links = document.createElement("div");
      for (const { trip, point } of group) {
        const link = document.createElement("a");
        link.href = hashFor(trip, trip.route.indexOf(point));
        link.textContent = stopName(point) + " · " + trip.year + " ↗";
        links.append(link, document.createElement("br"));
      }
      const dot = L.circleMarker(end, {
        radius: 5,
        color: "#b8e4ff",
        weight: 1,
        fillColor: "#00aacf",
        fillOpacity: 1,
      }).addTo(layer);
      if (group.length === 1) {
        const { trip } = group[0];
        dot
          .bindTooltip(
            () => {
              const preview = document.createElement("div");
              const img = new Image();
              img.alt = "";
              img.src = "../assets/travel/" + slug(point) + "-1.webp";
              preview.append(img, stopName(point) + " · " + trip.year);
              return preview;
            },
            { className: "city-preview", direction: "auto" },
          )
          .on("click", () => navigate(trip, true, trip.route.indexOf(point)));
      } else dot.bindPopup(links);
    }
    L.circleMarker(start, { radius: 7, color: "#5de4c7", fillOpacity: 1 })
      .bindPopup(t("travel.city.beijing"))
      .addTo(layer);
    map.fitBounds(bounds, { padding: [22, 22], animate: false });
  }
  const slug = (point) => point.name.toLowerCase().replaceAll(" ", "-");
  const currentStop = () => selected.route[station];
  const photoPath = (i) => "../assets/travel/" + slug(currentStop()) + "-" + (i + 1) + ".webp";
  const textFor = (item) => local(item.en, item.zh);
  // Featured stops link to the same routes and photo credits as the archive.
  const hero = $(".vista-travel");
  const featured = ["Tokyo", "Nha Trang", "Spiez", "Paris", "San Francisco"].map((name) => {
    const trip = trips.find((t) => t.route.some((p) => p.name === name));
    const index = trip.route.findIndex((p) => p.name === name);
    return { trip, index, point: trip.route[index] };
  });
  const cityLink = $("#open-city");
  let city = 0;
  const pins = featured.map(({ point }, i) => {
    const button = document.createElement("button");
    const u = i / (featured.length - 1);
    button.style.left = 100 * u + "%";
    button.style.top = (160 - 480 * u + 460 * u * u) / 2 + "%";
    button.onclick = () => previewCity(i);
    $(".orbit").append(button);
    return button;
  });
  function previewCity(i) {
    city = (i + featured.length) % featured.length;
    const { trip, point, index } = featured[city];
    pins.forEach((button, j) => {
      button.title = stopName(featured[j].point);
      button.setAttribute("aria-label", button.title);
      button.setAttribute("aria-pressed", String(j === city));
      button.textContent = j === city ? button.title : "";
    });
    const file = city ? "travel/" + slug(point) + "-1.webp" : "web/tokyo.webp";
    hero.style.setProperty("--art", 'url("../assets/' + file + '")');
    cityLink.href = hashFor(trip, index);
    cityLink.querySelector("strong").textContent = stopName(point) + " ↗";
    cityLink.querySelector("span").textContent =
      Math.abs(point.lat).toFixed(2) +
      "°" +
      (point.lat < 0 ? "S" : "N") +
      "  " +
      Math.abs(point.lon).toFixed(2) +
      "°" +
      (point.lon < 0 ? "W" : "E");
    $("#prev-city").setAttribute("aria-label", local("Previous destination", "上一个目的地"));
    $("#next-city").setAttribute("aria-label", local("Next destination", "下一个目的地"));
  }
  $("#prev-city").onclick = () => previewCity(city - 1);
  $("#next-city").onclick = () => previewCity(city + 1);
  cityLink.onclick = (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const { trip, index } = featured[city];
    navigate(trip, true, index);
  };
  previewCity(0);
  window.addEventListener("languagechange", () => previewCity(city));

  function drawMap() {
    if (mapPanel.hidden) return;
    loadOutline();
    layer.clearLayers();
    if (!selected) {
      overview();
      return;
    }
    const points = selected.route.map(coords);
    if (points.length > 1)
      L.polyline(points, { color: "#ffaa71", weight: 3, interactive: false }).addTo(layer);
    selected.route.forEach((point, i) => {
      const label = stopName(point);
      const marker = L.marker(points[i], {
        title: label,
        alt: label,
        zIndexOffset: i === station ? 500 : 0,
        icon: L.divIcon({
          className: "stop-pin" + (i === station ? " active" : ""),
          html: String(i + 1),
          iconSize: [28, 28],
        }),
      })
        .on("click", () => goStop(i, true))
        .addTo(layer);
      if (i === station) marker.bindTooltip(label, { permanent: true, direction: "top", offset: [0, -16] });
    });
    map.fitBounds(points, { padding: [54, 62], maxZoom: points.length === 1 ? 5 : 7, animate: false });
  }
  function goStop(i, fromMap = false) {
    if (i !== station) {
      station = i;
      history.pushState(null, "", hashFor(selected, i));
      showStation();
      drawMap();
    }
    if (fromMap || $(".stops").getBoundingClientRect().top < 0)
      $(".stops").scrollIntoView({ block: "start" });
  }
  function showTrip(trip) {
    const { card, route } = trip;
    $("#trip-detail-title").textContent = title(trip);
    $("#trip-detail-year").textContent =
      card.dataset.year +
      " · " +
      local(route.length + (route.length === 1 ? " stop" : " stops"), route.length + " 站");
    $("#trip-detail-route").textContent = local(card.dataset.noteEn, card.dataset.noteZh);
    $(".stops").replaceChildren(
      ...route.map((point, i) => {
        const button = document.createElement("button");
        button.textContent = i + 1 + " · " + stopName(point);
        button.onclick = () => goStop(i);
        return button;
      }),
    );
    showStation();
  }
  function linkTo(href, label) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }
  function credit(photo) {
    const line = document.createElement("span");
    line.append(
      linkTo(photo.source, photo.author || "Wikimedia Commons"),
      " · ",
      photo.licenseUrl ? linkTo(photo.licenseUrl, photo.license) : photo.license,
    );
    return line;
  }
  function showStation() {
    const point = currentStop(),
      place = places[point.name];
    $(".stops")
      .querySelectorAll("button")
      .forEach((btn, i) => btn.setAttribute("aria-pressed", String(i === station)));
    $("#stop-index").textContent =
      local("STOP ", "第 ") +
      (station + 1) +
      local(" / ", " 站 · 共 ") +
      selected.route.length +
      local("", " 站");
    $("#place-title").textContent = stopName(point);
    $("#place-note").textContent = textFor(place);
    $("#external-map").href = "https://www.google.com/maps/search/?api=1&query=" + coords(point).join(",");
    $("#external-map").textContent = local("Open in Google Maps ↗", "在 Google 地图中查看 ↗");
    $("#photo-info").open = false;
    $("#photo-info summary").textContent = local(
      "Wikimedia Commons · Photo credits",
      "公开配图 · 摄影署名与许可",
    );
    $("#photo-info ol").replaceChildren(
      ...place.photos.map((photo) => {
        const li = document.createElement("li");
        li.append(textFor(photo), " · ", credit(photo));
        return li;
      }),
    );
    $("#gallery").replaceChildren(
      ...place.photos.map((photo, i) => {
        const button = document.createElement("button"),
          img = new Image(),
          caption = document.createElement("span");
        img.alt = "";
        img.decoding = "async";
        img.src = photoPath(i);
        caption.textContent = textFor(photo);
        button.append(img, caption);
        button.onclick = () => {
          photoIndex = i;
          showPhoto();
          viewer.showModal();
        };
        return button;
      }),
    );
  }
  function showPhoto() {
    const point = currentStop(),
      photos = places[point.name].photos,
      photo = photos[photoIndex];
    viewer.querySelector("img").src = photoPath(photoIndex);
    $("#photo-caption").textContent =
      photoIndex + 1 + " / " + photos.length + "　" + stopName(point) + " · " + textFor(photo);
    $("#photo-credit").replaceChildren(
      credit(photo),
      " · Wikimedia Commons · " + local("Resized WebP", "已缩放并转为 WebP"),
    );
    $("#close-viewer").setAttribute("aria-label", t("travel.viewer.close"));
    $("#prev-photo").setAttribute("aria-label", local("Previous photo", "上一张"));
    $("#next-photo").setAttribute("aria-label", local("Next photo", "下一张"));
  }
  function changePhoto(delta) {
    const count = places[currentStop().name].photos.length;
    photoIndex = (photoIndex + delta + count) % count;
    showPhoto();
  }
  $("#close-viewer").onclick = () => viewer.close();
  $("#prev-photo").onclick = () => changePhoto(-1);
  $("#next-photo").onclick = () => changePhoto(1);
  viewer.onclick = (e) => {
    if (e.target === viewer) viewer.close();
  };
  viewer.onkeydown = (e) => {
    if (e.key === "ArrowLeft") changePhoto(-1);
    if (e.key === "ArrowRight") changePhoto(1);
  };
  let startX, startY;
  viewer.ontouchstart = (e) => {
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    startY = e.touches[0].clientY;
  };
  viewer.ontouchend = (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) < Math.abs(e.changedTouches[0].clientY - startY)) return;
    if (Math.abs(dx) > 60) changePhoto(dx < 0 ? 1 : -1);
  };
  function render() {
    const list = visible();
    updateToggle();
    for (const trip of trips) {
      trip.card.hidden = !list.includes(trip);
      trip.card.querySelector("strong").textContent = title(trip);
      trip.card.setAttribute("aria-pressed", String(trip === selected));
    }
    $("#trip-count").textContent = local(
      list.length + (list.length === 1 ? " trip" : " trips"),
      list.length + " 段行程",
    );
    yearFilter.options[0].text = local("All years", "全部年份");
    yearFilter.setAttribute("aria-label", local("Filter by year", "按年份筛选"));
    $(".map-legend").textContent = selected ? title(selected) + " · " + selected.year : t("travel.legend");
    $("#reset-map").hidden = !selected && !yearFilter.value;
    detail.hidden = !selected;
    for (const [id, caption] of [
      ["prev-trip", local("Previous trip", "上一趟")],
      ["next-trip", local("Next trip", "下一趟")],
    ]) {
      const button = document.getElementById(id);
      button.setAttribute("aria-label", caption);
      button.title = caption;
      button.disabled = list.length < 2;
    }
    if (selected) showTrip(selected);
    drawMap();
  }
  function hashFor(trip, index = 0) {
    return trip ? "#" + trip.id + (index ? "/" + slug(trip.route[index]) : "") : "";
  }
  function navigate(trip, scroll = true, index = 0) {
    selected = trip;
    station = index;
    if (trip && !visible().includes(trip)) yearFilter.value = "";
    const hash = hashFor(trip, index);
    if (location.hash !== hash) history.pushState(null, "", location.pathname + location.search + hash);
    render();
    if (scroll) {
      if (trip) detail.focus({ preventScroll: true });
      (trip ? detail : $(".travel-tools")).scrollIntoView({ block: "start" });
    }
  }
  function restore() {
    const [id, stop] = location.hash.slice(1).split("/");
    const trip = trips.find((item) => item.id === id);
    navigate(
      trip || null,
      !!trip,
      trip
        ? Math.max(
            0,
            trip.route.findIndex((point) => slug(point) === stop),
          )
        : 0,
    );
  }
  for (const trip of trips) trip.card.onclick = () => navigate(trip);
  yearFilter.onchange = () => navigate(null, false);
  $("#reset-map").onclick = () => {
    yearFilter.value = "";
    navigate(null);
  };
  function step(delta) {
    const list = visible();
    navigate(list[(list.indexOf(selected) + delta + list.length) % list.length]);
  }
  $("#prev-trip").onclick = () => step(-1);
  $("#next-trip").onclick = () => step(1);
  window.addEventListener("languagechange", render);
  window.addEventListener("hashchange", restore);
  map.on("resize", drawMap);
  restore();
}
