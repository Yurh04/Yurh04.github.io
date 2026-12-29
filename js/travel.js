const mapContainer = document.getElementById("travel-map");
if (mapContainer && window.L) {
  const map = L.map("travel-map", {
    center: [28, 15], zoom: 2, zoomControl: true,
    scrollWheelZoom: false,
    zoomSnap: 0.1,
    maxZoom: 15,
    dragging: true, touchZoom: true,
    maxBounds: [[-85,-195],[85,195]], maxBoundsViscosity: 0.8,
    minZoom: 0,
    zoomAnimation: true,
    fadeAnimation: false,
    markerZoomAnimation: true,
    preferCanvas: true,
  });
  const countryGroups = {
    "Spain, Portugal & Qatar": ["Spain", "Portugal", "Qatar"],
    "Central Europe & Benelux": ["Austria", "Germany", "Belgium", "Netherlands"],
    "United States": ["United States", "United States of America"],
  };
  let outline;
  let visited = new Set();
  function highlightCountries(list) {
    const next = new Set(list.flatMap(({card}) => {
      const { country, region } = card.dataset;
      if (region === "domestic") return country === "Taiwan" ? ["Taiwan"] : ["China"];
      return countryGroups[country] || [country];
    }));
    if (outline) outline.eachLayer(country => {
      const name = country.feature.properties.name;
      if (visited.has(name) !== next.has(name)) country.setStyle(countryStyle(next.has(name)));
    });
    visited = next;
  }

  const travelCards = Array.from(document.querySelectorAll(".travel-card"));
  function parseRoute(card) {
    const names = card.dataset.names.split(" ");
    return card.dataset.route.split(";").map((entry, i) => {
      const [name, lat, lon] = entry.split(",");
      return { name, zh: names[i], lat: Number(lat), lon: Number(lon) };
    });
  }
  // Keep the offline outline underneath the optional street layer.
  map.createPane("countries");
  map.getPane("countries").style.zIndex = 180;
  map.getPane("countries").style.pointerEvents = "none";
  // Wheel pans emit moveend every frame. Reuse the padded canvas until
  // the viewport reaches its edge, without deferring zoom or resize updates.
  const OutlineCanvas = L.Canvas.extend({
    getEvents() {
      const events = L.Canvas.prototype.getEvents.call(this);
      const redraw = events.moveend;
      events.moveend = function (event) {
        const bounds = map.getPixelBounds();
        const zoom = map.getZoom();
        if (this.bufferZoom === zoom && this.buffer?.contains(bounds)) return;
        redraw.call(this, event);
        this.bufferZoom = zoom;
        this.buffer = bounds.pad(this.options.padding - 0.01);
      };
      const reset = events.viewreset;
      events.viewreset = function (event) {
        this.buffer = null;
        reset.call(this, event);
      };
      return events;
    },
  });
  const countryStyle = seen => ({
    color: seen ? "#88beb6" : "#537c88",
    weight: seen ? 1 : 0.65,
    fillColor: seen ? "#a5d7c8" : "#386171",
    fillOpacity: 1,
  });
  let outlineRequested = false;
  function loadOutline() {
    if (outlineRequested) return;
    outlineRequested = true;
    fetch("../assets/world.json")
      .then((response) => response.json())
      .then((geojson) => {
        outline = L.geoJSON(geojson, {
          pane: "countries",
          interactive: false,
          attribution: "Natural Earth",
          renderer: new OutlineCanvas({pane: "countries", padding: 0.2}),
          style: feature => countryStyle(visited.has(feature.properties.name)),
        }).addTo(map);
      })
      .catch(() => {
        outlineRequested = false;
      });
  }

  const $ = (selector) => document.querySelector(selector);
  const slug = (point) => point.name.toLowerCase().replaceAll(" ", "-");
  // Keep original file numbers so every archive image retains its matching credit.
  const archiveSelection = {
    Cambridge: [1], Rome: [1, 2, 3], Valencia: [1, 2, 4],
    Stanford: [1, 2, 4], "Santa Barbara": [2, 3, 4], Osaka: [1, 2, 4],
  };
  const trips = travelCards.map((card) => {
    const route = parseRoute(card);
    const year = card.dataset.year.slice(0, 4);
    const id = card.dataset.country.toLowerCase().replaceAll(" ", "-") + "-" + year;
    if (card.dataset.trip) return { card, year, id, route, ...journeys[card.dataset.trip] };
    // Older journals use city stops and credited illustrations, without GPS photo pins.
    return {
      card, year, id, route, archive: true,
      track: route.map(({ lat, lon }) => [lat, lon]),
      photos: route.map(({ name }) => {
        const photos = places[name].photos;
        const numbers = archiveSelection[name] || photos.map((_, i) => i + 1);
        return numbers.map(number => ({ ...photos[number - 1], number }));
      }),
    };
  });
  // Keep Chromium's long lazy-load lookahead from fetching the entire archive.
  const covers = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.decoding = "async";
        entry.target.src = entry.target.dataset.src;
        covers.unobserve(entry.target);
      }
    },
    { rootMargin: "240px" },
  );
  travelCards.forEach((card) => covers.observe(card.querySelector("img")));
  const regionFilter = $("#region-filter"),
    yearFilter = $("#year-filter"),
    detail = $("#trip-detail"),
    viewer = $("#trip-viewer");
  const layer = L.layerGroup().addTo(map);
  const local = (en, zh) => (currentLanguage === "zh" ? zh : en);
  const title = (trip) => local(trip.card.dataset.country, trip.card.dataset.zh);
  const stopName = (point) => local(point.name, point.zh);
  const coords = (point) => [point.lat, point.lon];
  let region = "", year = "";
  const matchesRegion = trip => !region || trip.card.dataset.region === region;
  const visible = () => trips.filter(trip => matchesRegion(trip) && (!year || trip.year === year));
  const filterKey = () => region + "/" + year;
  const years = $("#years");
  const yearPicker = $(".year-picker");
  const availableYears = () => [...new Set(trips.filter(matchesRegion).map(trip => trip.year))];

  function showYears(open) {
    years.hidden = !open;
    yearFilter.setAttribute("aria-expanded", String(open));
  }
  function renderFilters() {
    regionFilter.setAttribute("aria-label", local("Filter by region", "按地区筛选"));
    const labels = [local("All", "全部"), local("Domestic", "国内"), local("International", "国外")];
    Array.from(regionFilter.children).forEach((button,i) => {
      button.textContent = labels[i];
      button.setAttribute("aria-pressed", String(region === button.value));
    });
    const all = local("All years", "全部年份");
    yearFilter.querySelector("span").textContent = year || all;
    yearFilter.setAttribute("aria-label", local("Filter by year, ", "按年份筛选，") + (year || all));
    yearFilter.classList.toggle("filtered", Boolean(year));
    years.replaceChildren(...["", ...availableYears()].map(value => {
      const button = document.createElement("button");
      button.value = value;
      button.textContent = value || all;
      button.setAttribute("aria-pressed", String(value === year));
      return button;
    }));
  }
  regionFilter.onclick = event => {
    const button = event.target.closest("button");
    if (!button || region === button.value) return;
    region = button.value;
    if (!availableYears().includes(year)) year = "";
    navigate(null, false);
  };
  yearFilter.onclick = () => showYears(years.hidden);
  years.onclick = event => {
    const button = event.target.closest("button");
    if (!button) return;
    showYears(false);
    yearFilter.focus({preventScroll:true});
    if (year === button.value) return;
    year = button.value;
    navigate(null, false);
  };
  yearPicker.onkeydown = event => {
    if (event.key === "Escape") {
      showYears(false);
      yearFilter.focus();
    } else if (event.key === "ArrowDown" && years.hidden) {
      event.preventDefault();
      showYears(true);
      years.querySelector('[aria-pressed="true"]').focus();
    }
  };
  for (const type of ["pointerdown", "focusin"]) {
    document.addEventListener(type, event => {
      if (!years.hidden && !yearPicker.contains(event.target)) showYears(false);
    }, true);
  }
  let selected = null,
    station = 0,
    photoIndex = 0;
  const mapPanel = $("#map-panel");
  const mapToggle = $("#toggle-map");
  const panel = $("#journal-panel");
  const grid = $(".travel-grid");
  const pinView = $("#pin-view");
  const streets = $("#street-view");
  const back = $("#back-trips");
  const search = $("#place-search");
  const matches = $("#matches");
  const expand = $("#expand-map");
  const locate = $("#locate");
  function expandMap(on) {
    mapPanel.classList.toggle("expanded", on);
    expand.setAttribute("aria-pressed", String(on));
    document.body.classList.toggle("map-open", on);
    map.invalidateSize({animate:false});
    updateToggle();
  }
  expand.onclick = () => expandMap(!mapPanel.classList.contains("expanded"));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !viewer.open && mapPanel.classList.contains("expanded")) expandMap(false);
  });
  const markers = L.layerGroup().addTo(map);
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 15, updateWhenIdle: true, noWrap: true,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  });
  // Automatic street tiles at city scale are independent of the explicit zoom shortcut.
  let streetTimer, streetTimeout, streetOrigin, streetFocus;
  const streetStatus = $("#street-status");
  function streetLabel() {
    const focused = Boolean(streetOrigin);
    streets.setAttribute("aria-pressed", String(focused));
    streets.textContent = focused ? local("Back", "返回原图") : local("Streets", "街道图");
    streets.title = focused ? local("Restore previous view", "恢复之前的地图视野")
      : local("Zoom to city streets", "放大查看城市街道");
  }
  function status(message = "") {
    streetStatus.hidden = !message;
    streetStatus.textContent = message;
  }
  function cancelLoading() {
    clearTimeout(streetTimeout);
    streets.removeAttribute("aria-busy");
    status();
  }
  function loading() {
    cancelLoading();
    streets.setAttribute("aria-busy", "true");
    status(local("Loading streets…", "正在加载街道图…"));
    streetTimeout = setTimeout(() => {
      status(local("Slow connection · tap to retry", "加载较慢，点击重试"));
    }, 8000);
  }
  function finishTiles() {
    if (!map.hasLayer(tiles)) return;
    cancelLoading();
    const shown = mapContainer.querySelectorAll(".leaflet-tile-loaded").length;
    if (!shown) status(local("Map unavailable · retry", "街道图加载失败，点击重试"));
  }
  tiles.on("loading", loading).on("load", finishTiles);
  function syncStreets() {
    clearTimeout(streetTimer);
    if (mapPanel.hidden || (!streetOrigin && map.getZoom() < 6)) {
      tiles.remove();
      cancelLoading();
      return;
    }
    if (!map.hasLayer(tiles)) {
      if (streetOrigin) tiles.addTo(map);
      else streetTimer = setTimeout(() => tiles.addTo(map), 320);
    }
  }
  function leaveStreetView(restore) {
    const origin = streetOrigin;
    streetOrigin = streetFocus = null;
    streetLabel();
    if (origin && restore) map.setView(origin.center, origin.zoom, {animate:false});
    if (origin) updateToggle();
    syncStreets();
  }
  map.on("zoomend", syncStreets);
  streets.onclick = () => {
    if (streetOrigin) return leaveStreetView(true);
    if (!entries.length) return;
    streetOrigin = {center:map.getCenter(), zoom:map.getZoom()};
    // From the world overview choose the newest trip. In a region use the closest visible stop.
    const center = map.getCenter();
    const nearest = entries.reduce((a,b) => center.distanceTo(a.point) <= center.distanceTo(b.point) ? a : b);
    streetFocus = selected ? {trip:selected, index:station}
      : map.getZoom() < 3 && map.getBounds().contains(entries[0].point) ? entries[0] : nearest;
    const {trip, index} = streetFocus;
    const point = trip.route[index];
    const target = inPhotos() ? entries[0].point : coords(point);
    streetLabel();
    map.closePopup();
    map.setView(target, Math.max(13, map.getZoom()), {animate:false});
    syncStreets();
    $(".map-legend").textContent = local("Streets · ", "街道图 · ") + stopName(point);
  };
  streetStatus.onclick = () => {
    if (map.hasLayer(tiles)) tiles.redraw();
  };
  const currentStop = () => selected.route[station];
  const textFor = (item) => local(item.en, item.zh);
  const photoURL = (trip, stop, i = 0) => trip.archive
    ? "../assets/travel/" + slug(trip.route[stop]) + "-" + trip.photos[stop][i].number + ".webp"
    : "../assets/journeys/" + trip.photos[stop][i] + ".webp";
  const thumb = (trip, stop, i = 0) => "../assets/travel-thumbs/" + photoURL(trip, stop, i).split("/").pop();
  const currentPhotos = () => selected.photos[station];
  const photoPath = (i) => photoURL(selected, station, i);
  const caption = (i) => selected.archive ? textFor(currentPhotos()[i])
    : stopName(currentStop()) + " · " + selected.card.dataset.year + " / " + (i + 1);
  let photoMode = false;
  let entries = [];
  let overviewView;
  let listPosition;
  const mobile = () => matchMedia("(max-width: 850px)").matches;
  const inPhotos = () => selected && !selected.archive && (photoMode || selected.route.length === 1);
  const fit = (points, maxZoom = 10) => map.fitBounds(points, {
    paddingTopLeft: [mobile() ? 42 : 64, 108], paddingBottomRight: [mobile() ? 42 : 64, 72], maxZoom, animate: false,
  });

  // Pixel deltas from a trackpad pan the map. Pinch and wheel notches zoom at the pointer.
  let dx = 0, dy = 0, frame = 0, zoomDelta = 0, zoomAnchor;
  mapContainer.addEventListener("wheel", (event) => {
    if (event.target.closest(".leaflet-popup")) return;
    event.preventDefault();
    const wheel = event.deltaMode || (!event.deltaX && Math.abs(event.deltaY) >= 80 &&
      Number.isInteger(event.deltaY) && event.deltaY % 10 === 0);
    if (wheel || event.ctrlKey || event.metaKey) {
      const step = event.ctrlKey ? Math.max(-1, Math.min(1, -event.deltaY / 48)) : -Math.sign(event.deltaY);
      zoomDelta += step;
      zoomAnchor = map.mouseEventToContainerPoint(event);
    } else {
      dx += event.deltaX;
      dy += event.deltaY;
    }
    if (!frame) frame = requestAnimationFrame(() => {
      if (Math.abs(zoomDelta) >= 0.05) {
        map.setZoomAround(zoomAnchor, map.getZoom() + zoomDelta, { animate: false });
        zoomDelta = 0;
      }
      if (dx || dy) map.panBy([Math.round(dx), Math.round(dy)], { animate: false });
      frame = dx = dy = 0;
    });
  }, { passive: false });
  function updateToggle() {
    const full = mapPanel.classList.contains("expanded");
    expand.title = full ? local("Exit full screen", "退出全屏") : local("Full screen", "全屏地图");
    expand.setAttribute("aria-label", expand.title);
    locate.textContent = local("Show photo pins", "找回照片位置");
    search.placeholder = local("Search city or destination", "搜索城市或目的地");
    search.setAttribute("aria-label", search.placeholder);
    mapToggle.querySelector("span").textContent = mapPanel.hidden ? local("Show map", "显示地图") : selected ? local("Hide map", "收起地图") : local("Grid view", "网格浏览");
    mapToggle.setAttribute("aria-expanded", String(!mapPanel.hidden));
    pinView.hidden = !selected || selected.archive || selected.route.length < 2;
    pinView.textContent = photoMode ? local("Trip route", "行程路线") : local("Photo pins", "本站照片");
    $("#return-to-map").textContent = local("↑ Map", "↑ 地图");
    streetLabel();
    $("#reset-map").textContent = local("Recenter", "回到全景");
    back.textContent = region || year ? local("← Trips", "← 行程列表") : local("← All trips", "← 全部行程");
    $(".map-legend").textContent = streetFocus
      ? local("Streets · ", "街道图 · ") + stopName(streetFocus.trip.route[streetFocus.index])
      : selected?.archive ? local("Archive · illustrative photos", "历史行程 · 公开配图")
      : photoMode ? local("Photo locations rounded to about 5 km", "拍摄位置已模糊至约 5 公里")
      : selected ? local("Approximate photo areas · capture order", "拍摄区域约 5 公里 · 虚线表示拍摄顺序")
      : local("Select a photo to explore", "点击照片探索地点");
  }
  mapToggle.onclick = () => {
    mapPanel.hidden = !mapPanel.hidden;
    syncStreets();
    updateToggle();
    if (!mapPanel.hidden) {
      map.invalidateSize({ pan: false });
      if (!entries.length) drawMap();
      else paintMarkers();
    }
  };
  pinView.onclick = () => {
    photoMode = !photoMode;
    drawMap();
  };
  let fittedView;
  function recenter() {
    if (streetOrigin) leaveStreetView(false);
    if (!entries.length) return;
    fit(entries.map(e => e.point).concat(selected && !inPhotos() ? selected.track : []),
        inPhotos() ? 11 : selected ? 8 : 6);
    fittedView = { center: map.getCenter(), zoom: map.getZoom() };
  }
  function choose(entry) {
    map.closePopup();
    if (entry.indices) return openPhoto(entry.indices[0], entry.indices);
    if (mapPanel.classList.contains("expanded")) expandMap(false);
    if (selected) goStop(entry.index, true);
    else navigate(entry.trip, false, entry.index);
    if (mobile()) panel.scrollIntoView({ block: "start" });
  }
  function openGroup(group, point) {
    // Zoom into a region only if the next view will separate its pins.
    const bounds = L.latLngBounds(group.map(e => e.point));
    const nextZoom = map.getBoundsZoom(bounds, false, L.point(92, 164));
    if (group.length > 5 && nextZoom > map.getZoom() + 0.4 && !bounds.getNorthEast().equals(bounds.getSouthWest())) {
      fit(group.map(e => e.point), Math.min(map.getZoom()+5, 14));
      return;
    }
    const list = document.createElement("div");
    list.className = "pin-list";
    const zoom = document.createElement("button");
    zoom.textContent = local("Zoom in", "放大这片区域") + " ＋";
    zoom.onclick = () => {
      map.closePopup();
      fit(group.map(e => e.point), Math.min(map.getZoom() + 4, 14));
    };
    if (map.getZoom() < 14 && group.some(e => e.point.join() !== group[0].point.join())) list.append(zoom);
    for (const e of group) {
      const button = document.createElement("button");
      const img = new Image();
      img.alt = "";
      img.loading = "lazy";
      img.src = e.src;
      button.append(img, e.label + " · " + e.trip.year);
      button.onclick = () => choose(e);
      list.append(button);
    }
    L.DomEvent.disableScrollPropagation(list);
    L.popup({ maxWidth: 240, autoPanPaddingTopLeft: [15, 60] }).setLatLng(point).setContent(list).openOn(map);
  }
  // Only regroup at the end of a zoom. Leaflet moves the existing DOM during pans.
  let lastLayout;
  function paintMarkers() {
    if (mapPanel.hidden || !entries.length) return;
    const groups = [];
    const size = mobile() ? 46 : 60;
    const ordered = selected && !inPhotos()
      ? [entries[station], ...entries.filter(e => e.index !== station)] : entries;
    for (const e of ordered) {
      const p = map.project(e.point);
      const match = groups.find(g => Math.abs(g.p.x-p.x) < size+10 && Math.abs(g.p.y-p.y) < size+32);
      if (match) match.items.push(e);
      else groups.push({ p, items: [e] });
    }
    // Leaflet already moves pins as the zoom changes. Only replace their
    // DOM when clustering, captions or the active station actually change.
    const layout = [size, station, map.getZoom() < 3, ...groups.map(g =>
      g.items.map(e => e.id).join(","))].join("|");
    if (lastLayout === layout) return;
    lastLayout = layout;
    markers.clearLayers();
    const area = entry => entry.point[1] < -30 ? local("California", "加州")
      : entry.point[1] < 35 ? local("Europe", "欧洲") : local("Asia", "亚洲");
    for (const {items} of groups) {
      const active = items.find(e => e.trip === selected && e.index === station);
      const first = active || items[0];
      const count = items.reduce((sum,e) => sum + e.count, 0);
      const box = document.createElement("div");
      const img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.src = first.src;
      const badge = document.createElement("b");
      badge.textContent = count;
      box.append(img, badge);
      const label = items.length > 1 ? local(items.length + " stops", items.length + " 站") : first.label;
      const marker = L.marker(items[0].point, {
        title: label, riseOnHover: true,
        icon: L.divIcon({ className: "atlas-pin" + (items.length > 1 ? " is-stack" : "") + (active && !inPhotos() ? " is-current" : ""),
          html: box, iconSize: [size, size], iconAnchor: [size/2, size+6] }),
      }).addTo(markers);
      marker.getElement().setAttribute("aria-label", label + " · " + count);
      marker.on("click", () => items.length === 1 ? choose(first) : openGroup(items, items[0].point));
      if (items.length > 1) marker.on("dblclick", () => {
        map.closePopup();
        map.setView(items[0].point, Math.min(map.getZoom()+2, 15));
      });
      const regionName = area(first);
      const repeated = groups.some(g => g.items !== items && g.items.length > 1 && area(g.items[0]) === regionName);
      const clustered = !selected && items.length > 1;
      const captionName = clustered && (region === "domestic" || (groups.length <= 6 && repeated))
        ? first.label + (items.every(e => e.label === first.label) ? "" : local(" + more", "等"))
        : clustered && groups.length <= 6 && map.getZoom() < 3
          ? regionName
          : active && !inPhotos() ? first.label : label;
      if ((!inPhotos() && (groups.length < 13 || active)) || groups.length === 1)
        marker.bindTooltip(inPhotos() ? stopName(currentStop()) : captionName, {
          direction: "bottom", permanent: true, className: "atlas-caption",
        });
    }
  }
  function checkViewport() {
    const bounds = map.getBounds().pad(-0.035);
    locate.hidden = !entries.length || markers.getLayers().some(m => bounds.contains(m.getLatLng()));
  }
  locate.onclick = recenter;
  map.on("moveend", checkViewport);
  let markerTimer;
  map.on("zoomend", () => {
    clearTimeout(markerTimer);
    markerTimer = setTimeout(() => {paintMarkers(); checkViewport();}, 85);
  });
  function drawMap(keep = false) {
    if (!keep && streetOrigin) leaveStreetView(false);
    updateToggle();
    map.closePopup();
    layer.clearLayers();
    lastLayout = null;
    entries = [];
    if (mapPanel.hidden) return;
    loadOutline();
    for (const trip of selected ? [selected] : visible()) {
      if (selected && trip.track.length > 1 && (!inPhotos() || trip.route.length === 1))
        L.polyline(trip.track, { color: "#0067ac", weight: 3, dashArray: "5 7", interactive: false }).addTo(layer);
      if (inPhotos()) {
        const groups = new Map();
        trip.pins[station].forEach((p,i) => {
          if (!groups.has(p.join())) groups.set(p.join(), []);
          groups.get(p.join()).push(i);
        });
        for (const indices of groups.values()) entries.push({
          trip, index: station, indices, point: trip.pins[station][indices[0]],
          src: thumb(trip,station,indices[0]), count: indices.length, label: caption(indices[0]),
        });
      } else trip.route.forEach((point,index) => entries.push({
        trip, index, point: coords(point), src: thumb(trip,index), count: trip.photos[index].length,
        label: (selected ? (index+1) + " · " : "") + stopName(point),
      }));
    }
    entries.forEach((entry, id) => { entry.id = id; });
    if (!keep) recenter();
    clearTimeout(markerTimer);
    syncStreets();
    paintMarkers();
    checkViewport();
  }
  function goStop(i, fromMap = false) {
    if (i !== station) {
      if (streetOrigin) leaveStreetView(true);
      station = i;
      history.pushState(null, "", hashFor(selected, i));
      showStation();
      panel.scrollTop = 0;
      if (mobile() || mapPanel.hidden) panel.scrollIntoView({block:"start"});
      if (inPhotos()) drawMap();
      else if (!mapPanel.hidden) {
        paintMarkers();
        if (!fromMap) map.panInside(coords(currentStop()), { padding: [60, 100] });
      }
    }

  }
  function showTrip(trip) {
    const { card, route } = trip;
    $("#trip-detail-title").textContent = title(trip);
    $("#trip-detail-title").hidden = route.length === 1 && stopName(route[0]) === title(trip);
    $("#trip-detail-year").textContent =
      card.dataset.year +
      " · " +
      local(route.length + (route.length === 1 ? " stop" : " stops"), route.length + " 站");
    $("#trip-detail-route").hidden = !trip.archive && route.length === 1;
    $("#trip-detail-route").textContent = trip.archive
      ? local(card.dataset.noteEn, card.dataset.noteZh)
      : trip.order.map((i) => stopName(route[i])).join(" → ");
    $(".stops").hidden = route.length === 1;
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
    const point = currentStop();
    $(".stops")
      .querySelectorAll("button")
      .forEach((btn, i) => btn.setAttribute("aria-pressed", String(i === station)));
    $("#stop-index").textContent =
      local("STOP ", "第 ") +
      (station + 1) +
      local(" / ", " 站 · 共 ") +
      selected.route.length +
      local("", " 站");
    const active = $(".stops button[aria-pressed=true]");
    if (active) $(".stops").scrollLeft = active.offsetLeft - ($(".stops").clientWidth - active.clientWidth) / 2;
    $("#place-title").textContent = stopName(point);
    const notes = travelNotes[point.name];
    const history = historyNotes[point.name];
    const source = notes?.[2] || history?.[2];
    $("#place-note").textContent = notes ? local(notes[1], notes[0]) : textFor(places[point.name]);
    $("#place-history").textContent = history ? local(history[1], history[0]) : "";
    $("#place-history").hidden = !history;
    $("#reading").hidden = !source;
    $("#reading").href = source || "";
    $("#reading").textContent = local("Further reading ↗", "延伸阅读 ↗");
    $("#stop-index").textContent += " · " + local(currentPhotos().length + " photos",currentPhotos().length + " 张" + (selected.archive ? "配图" : "照片"));
    $("#photo-info").hidden = !selected.archive;
    if (selected.archive) {
      $("#photo-info").open = false;
      $("#photo-info summary").textContent = local(
        "Wikimedia Commons · Photo credits",
        "公开配图 · 摄影署名与许可",
      );
      $("#photo-info ol").replaceChildren(
        ...currentPhotos().map((photo) => {
          const li = document.createElement("li");
          li.append(textFor(photo), " · ", credit(photo));
          return li;
        }),
      );
    }
    $("#external-map").href = "https://www.google.com/maps/search/?api=1&query=" + coords(point).join(",");
    $("#external-map").textContent = local("Google Maps ↗", "谷歌地图 ↗");
    $("#gallery").replaceChildren(
      ...currentPhotos().map((file, i) => {
        const button = document.createElement("button"),
          img = new Image(),
          label = document.createElement("span");
        img.alt = "";
        img.decoding = "async";
        img.src = thumb(selected, station, i);
        button.setAttribute("aria-label", caption(i));
        label.textContent = caption(i);
        button.append(img, label);
        button.onclick = () => i === coverIndex ? openPhoto(i) : previewPhoto(i);
        return button;
      }),
    );
    $("#cover-left").hidden = $("#cover-right").hidden = $("#gallery").hidden = currentPhotos().length < 2;
    previewPhoto(0);
    $("#cover-left").setAttribute("aria-label",local("Previous photo","上一张"));
    $("#cover-right").setAttribute("aria-label",local("Next photo","下一张"));
  }
  let coverIndex = 0;
  function previewPhoto(i) {
    const count = currentPhotos().length;
    coverIndex = (i + count) % count;
    const image = $("#open-cover img");
    image.alt = caption(coverIndex);
    image.decoding = "async";
    image.style.background = 'center / cover url("' + thumb(selected, station, coverIndex) + '")';
    image.src = photoPath(coverIndex);
    $("#open-cover span").textContent = (coverIndex + 1) + " / " + count;
    $("#open-cover").setAttribute("aria-label", local("Enlarge ", "放大查看 ") + caption(coverIndex));
    const strip = $("#gallery");
    Array.from(strip.children).forEach((btn,j) => btn.setAttribute("aria-pressed",String(j === coverIndex)));
    const active = strip.children[coverIndex];
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.clientWidth)/2;
  }
  $("#open-cover").onclick = () => openPhoto(coverIndex);
  $("#cover-left").onclick = () => previewPhoto(coverIndex-1);
  $("#cover-right").onclick = () => previewPhoto(coverIndex+1);
  let touchStart;
  $("#open-cover").ontouchstart = e => {touchStart = e.touches.length === 1 ? e.touches[0] : null;};
  $("#open-cover").ontouchend = e => {
    if (!touchStart) return;
    const touch = e.changedTouches[0];
    const delta = touch.clientX - touchStart.clientX;
    if (Math.abs(delta)>45 && Math.abs(delta)>Math.abs(touch.clientY-touchStart.clientY)) {
      e.preventDefault();
      previewPhoto(coverIndex + (delta<0 ? 1 : -1));
    }
  };
  let photoGroup;
  viewer.addEventListener("close", () => {
    if (selected && viewer.querySelector("img").getAttribute("src") === photoPath(photoIndex)) previewPhoto(photoIndex);
  });
  function openPhoto(i, group = null) {
    photoGroup = group;
    photoIndex = i;
    showPhoto();
    viewer.showModal();
  }
  function showPhoto() {
    viewer.querySelector("img").src = photoPath(photoIndex);
    viewer.querySelector("img").alt = stopName(currentStop());
    $("#photo-caption").textContent = stopName(currentStop()) + " · " + selected.card.dataset.year;
    const count = photoGroup?.length || currentPhotos().length;
    $("#photo-credit").textContent = (photoGroup ? local("This area · ", "该区域 · ") : "") +
      ((photoGroup ? photoGroup.indexOf(photoIndex) : photoIndex) + 1) + " / " + count;
    $("#prev-photo").hidden = $("#next-photo").hidden = count === 1;
    $("#close-viewer").setAttribute("aria-label", t("travel.viewer.close"));
    if (selected.archive) {
      $("#photo-caption").textContent += " · " + caption(photoIndex);
      $("#photo-credit").append(" · ", credit(currentPhotos()[photoIndex]),
        " · Wikimedia Commons · " + local("Resized WebP", "已缩放并转为 WebP"));
    }
    $("#prev-photo").setAttribute("aria-label", local("Previous photo", "上一张"));
    $("#next-photo").setAttribute("aria-label", local("Next photo", "下一张"));
  }
  function changePhoto(delta) {
    const list = photoGroup || currentPhotos().map((_,i) => i);
    photoIndex = list[(list.indexOf(photoIndex) + delta + list.length) % list.length];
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
  function filterPlaces() {
    const query = search.value.trim().toLowerCase();
    if (!selected) {
      const n = visible().length;
      $("#trip-count").textContent = local(n + (n === 1 ? " trip" : " trips"), n + " 段行程");
    }
    grid.hidden = !!selected || !!query;
    matches.hidden = !!selected || !query;
    matches.replaceChildren();
    if (!query || selected) return;
    for (const trip of visible()) {
      trip.route.forEach((point, index) => {
        const terms = [point.name, point.zh, trip.card.dataset.country, trip.card.dataset.zh, trip.year];
        if (!terms.some(word => word.toLowerCase().includes(query))) return;
        const button = document.createElement("button");
        const img = new Image();
        img.alt = "";
        img.src = thumb(trip,index);
        const name = document.createElement("strong");
        name.textContent = stopName(point);
        const year = document.createElement("span");
        year.textContent = title(trip) + " · " + trip.year;
        button.append(img, name, year);
        button.onclick = () => navigate(trip,true,index);
        matches.append(button);
      });
    }
    const n = matches.childElementCount;
    $("#trip-count").textContent = local(n + (n === 1 ? " stop" : " stops"), n + " 站");
    if (!n) matches.textContent = local("No matches for these filters", "当前筛选条件下没有匹配地点");
  }
  search.oninput = filterPlaces;
  search.onkeydown = e => {
    if (e.key === "Enter" && !e.isComposing) matches.querySelector("button")?.click();
  };
  function render(keep = false) {
    const list = visible();
    for (const trip of trips) {
      trip.card.classList.toggle("wide-trip", trip === list[0] || (list.length % 2 === 0 && trip === list.at(-1)));
      trip.card.hidden = !list.includes(trip);
      trip.card.querySelector("strong").textContent = title(trip);
      const number = trip.photos.flat().length;
      trip.card.querySelector(".overlay span").textContent = trip.card.dataset.year + "  ·  " +
        local(number + " photos", number + (trip.archive ? " 张配图" : " 张照片"));
      trip.card.setAttribute("aria-pressed", String(trip === selected));
    }
    highlightCountries(list);
    renderFilters();
    const stops = list.reduce((n, trip) => n + trip.route.length, 0);
    const photos = list.reduce((n, trip) => n + trip.photos.flat().length, 0);
    $("#summary").textContent = local(stops + " stops · " + photos + " images", stops + " 站 · " + photos + " 张图片");
    $(".archive-bar").hidden = !!selected;
    filterPlaces();
    back.hidden = !selected;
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
    if (viewer.open && selected) showPhoto();
    drawMap(keep);
  }
  function hashFor(trip, index = 0) {
    return trip ? "#" + trip.id + (index ? "/" + slug(trip.route[index]) : "") : "";
  }
  function navigate(trip, scroll = true, index = 0) {
    if (mapPanel.classList.contains("expanded")) expandMap(false);
    if (viewer.open) viewer.close();
    if (streetOrigin) leaveStreetView(true);
    if (!selected && trip) listPosition = { top:window.scrollY, scroll:panel.scrollTop, filters:filterKey() };
    if (!selected && trip && entries.length)
      overviewView = { center: map.getCenter(), zoom: map.getZoom(), filters: filterKey() };
    photoMode = false;
    selected = trip;
    station = index;
    if (trip && !matchesRegion(trip)) {
      region = "";
    }
    if (trip && year !== trip.year) year = "";
    const hash = hashFor(trip, index);
    if (location.hash !== hash) history.pushState(null, "", location.pathname + location.search + hash);
    const returning = !trip && overviewView?.filters === filterKey() && !mapPanel.hidden;
    render(returning);
    if (returning) map.setView(overviewView.center, overviewView.zoom, {animate:false});
    const restoreList = !trip && listPosition?.filters === filterKey();
    panel.scrollTop = restoreList ? listPosition.scroll : 0;
    if (!trip) overviewView = null;
    if (restoreList) window.scrollTo(0, listPosition.top);
    else if (scroll && (mobile() || mapPanel.hidden)) {
      (trip ? panel : $(".trip-intro")).scrollIntoView({block:"start"});
    }
    if (!trip) listPosition = null;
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
  $("#reset-map").onclick = recenter;
  back.onclick = () => navigate(null);
  $("#return-to-map").onclick = () => $(".trip-intro").scrollIntoView({block:"start"});
  function step(delta) {
    const list = visible();
    navigate(list[(list.indexOf(selected) + delta + list.length) % list.length]);
  }
  $("#prev-trip").onclick = () => step(-1);
  $("#next-trip").onclick = () => step(1);
  window.addEventListener("languagechange", () => render(true));
  window.addEventListener("hashchange", restore);
  map.on("resize", () => {
    if (mapPanel.hidden || streetOrigin || !entries.length) return;
    const autoFit = fittedView && fittedView.zoom === map.getZoom() &&
      map.project(fittedView.center).distanceTo(map.project(map.getCenter())) < 3;
    if (autoFit) recenter();
    paintMarkers();
    checkViewport();
  });
  new ResizeObserver(() => {
    if (!mapPanel.hidden) map.invalidateSize({pan: true});
  }).observe(mapContainer);
  restore();
}
