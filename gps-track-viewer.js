// Versión: 1.xx+ - Tiempo de la sesión con color adaptado al tema (var(--zt-2)) para que se lea en modo claro.
// Ventanas: las ventanas creadas por JS entran igual que las fijas (Utils.mostrarVentana: fondo 0,12 s + tarjeta opaca con ascenso 0,16 s, sin desenfoque).
// ==================== gps-track-viewer.js ====================
// Versión: 2.15 - FIX parpadeo del mapa al hacer zoom (botones +/- o pellizco; mover el mapa no parpadeaba): el mapa tenía desactivadas las animaciones
//                de zoom, y entonces Leaflet cambia los mosaicos de golpe (se ve el fondo gris/blanco un instante hasta que llegan los nuevos). Se
//                reactivan fadeAnimation, zoomAnimation y markerZoomAnimation (el mosaico anterior se escala y se mantiene hasta que llegan los nuevos)
//                y no se piden mosaicos intermedios mientras dura el zoom (updateWhenZooming:false).
// Versión: 2.14 - Track con DEGRADADO de color entre zonas (GPSTracker.tramosDegradado)
//                en vez de cortes directos; zoom mínimo 15 centrado en la llegada.
// Versión: 2.11 - FIX el modal se encogía al tocar/mover el mapa y se
//                volvía a agrandar al soltar: la regla global :active
//                (transform:scale(.96)) de index.html alcanzaba al modal
//                por su fondo y border-radius. Anulada en el propio modal.
// Versión: 2.10 - A petición del usuario: los números de portal/vivienda de
//                las calles quedaban visibles y recargaban el mapa,
//                sobre todo en tramos cortos o muy encuadrados (esos
//                números del callejero de OpenStreetMap solo aparecen a
//                partir de cierto nivel de zoom). Se limita el zoom
//                automático al encuadrar la ruta (maxZoom:16 en
//                fitBounds) para quedarse siempre por debajo de ese
//                nivel -- se siguen viendo los nombres de las calles con
//                normalidad. El usuario puede seguir haciendo zoom manual
//                más allá de ahí si quiere (no se ha tocado el maxZoom del
//                propio mapa, solo el del encuadre automático).
// Versión: 2.9 - FIX mapa tapado por marca de agua "API KEY REQUIRED":
//                CartoDB empezó a exigir clave de API para sus mosaicos
//                ('basemaps.cartocdn.com'). Se pasa a los mosaicos
//                estándar de OpenStreetMap, gratis y sin clave.
// Versión: 2.8 - FIX "latido" al abrir el modal: se sustituye la segunda
//                llamada fija a encuadrar() (300ms después, siempre, aunque
//                el tamaño no hubiera cambiado) por un ResizeObserver que
//                solo reencuadra si el contenedor cambia de tamaño de
//                verdad -- así el mapa no vuelve a hacer fitBounds sobre sí
//                mismo nada más abrirse, y sigue totalmente interactivo
//                (mover/zoom).
// Versión: 2.7 - Mapa robusto ante orientación (doble rAF + listener de
//                resize/orientationchange, igual que el mini-mapa del Muro
//                y el mapa en vivo del tracker)
// ====================

const GPSTrackViewer = {
  map: null,
  leafletLoaded: false,

  async open(entry) {
    if (!entry || !entry.hasGPS || !entry.trackPoints || entry.trackPoints.length < 2) {
      Utils.showToast('Sin datos GPS disponibles', 'info');
      return;
    }

    // Token de apertura: si se abre otro mapa antes de que llegue la
    // respuesta de la ciudad de este, esa respuesta tardía no debe
    // escribirse encima del modal nuevo.
    this._openToken = (this._openToken || 0) + 1;
    const myToken = this._openToken;

    // El modal se abre YA, sin esperar a la geocodificación inversa. Antes
    // se esperaba (await) la respuesta de red de Nominatim ANTES de crear
    // el modal: con conexión lenta eso dejaba un hueco en blanco de hasta
    // 1-2 segundos y luego aparecía todo de golpe (overlay + modal + mapa
    // a la vez), lo que se percibía como un parpadeo. Ahora se abre al
    // instante con un placeholder y la ciudad se rellena en cuanto llega.
    this._crearModal(entry, '…');

    // Si la sesión es MÍA, se pide en paralelo la ruta completa (guardada solo para su dueño);
    // en el muro y para los demás se ve la versión recortada (sin salida ni llegada).
    const entradaCompletaP = this._conRutaCompletaSiEsMia(entry);

    // Cargar Leaflet y el mapa en paralelo, sin esperar a la ciudad
    setTimeout(() => {
      this._loadLeaflet().then(async () => {
        const entradaMapa = await entradaCompletaP;
        if (this._openToken === myToken) this._initMap(entradaMapa);
      });
    }, 250);

    // Ciudad en segundo plano (no bloquea la apertura del modal)
    try {
      const primerPunto = entry.trackPoints[0];
      if (primerPunto && primerPunto.lat && primerPunto.lng) {
        const url = `https://nominatim.openstreetmap.org/reverse?lat=${primerPunto.lat}&lon=${primerPunto.lng}&format=json&accept-language=es`;
        const res = await fetch(url, { headers: { 'User-Agent': 'RI5RunningApp/1.0' } });
        const data = await res.json();
        const address = data.address || {};
        const ciudad = address.city || address.town || address.village || address.municipality || address.county || address.state || '—';
        if (this._openToken !== myToken) return; // se abrió otro mapa mientras tanto
        const cityEl = document.getElementById('gpsViewerCity');
        if (cityEl) cityEl.textContent = `📍 ${ciudad}`;
      }
    } catch (e) {
      console.warn('Error obteniendo ciudad:', e);
      if (this._openToken !== myToken) return;
      const cityEl = document.getElementById('gpsViewerCity');
      if (cityEl) cityEl.textContent = '📍 —';
    }
  },

  // Devuelve la entrada con la ruta completa (users/{uid}/gps_tracks) si la sesión es del usuario
  // actual; si no, o si algo falla, devuelve la entrada tal cual (ruta recortada del muro).
  async _conRutaCompletaSiEsMia(entry) {
    try {
      const uid = (window.AppState && AppState.currentUserId) || null;
      if (!uid || !entry || entry.userId !== uid || !entry.gpsTrackDocId) return entry;
      const doc = await firebaseServices.db.collection('users').doc(uid)
        .collection('gps_tracks').doc(entry.gpsTrackDocId).get();
      if (!doc.exists) return entry;
      const d = doc.data() || {};
      if (Array.isArray(d.wallPoints) && d.wallPoints.length >= 2) {
        return { ...entry, _rutaCompleta: true, trackPoints: d.wallPoints, ...(d.wallZonas ? { trackZonas: d.wallZonas } : {}) };
      }
    } catch (e) {
      console.warn('No se pudo cargar la ruta completa, se muestra la del muro:', e);
    }
    return entry;
  },

  _crearModal(entry, ciudad) {
    document.getElementById('gpsViewerModal')?.remove();
    document.getElementById('gpsViewerOverlay')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'gpsViewerOverlay';
    overlay.style.cssText = `
      position:fixed;
      top:0;
      left:0;
      width:100%;
      height:100%;
      background:rgba(0,0,0,0.8);
      backdrop-filter:blur(4px);
      z-index:60000;
      display:flex;
      align-items:center;
      justify-content:center;
      opacity:0;
      transition:opacity 0.2s ease;
    `;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.close(); });

    const modal = document.createElement('div');
    modal.id = 'gpsViewerModal';
    modal.style.cssText = `
      background:var(--bg-card);
      border-radius:16px;
      width:90%;
      max-width:700px;
      max-height:85vh;
      display:flex;
      flex-direction:column;
      overflow:hidden;
      box-shadow:var(--shadow-lg);
      border:1px solid var(--border-color);
      font-family:inherit;
      opacity:0;
      transition:opacity 0.2s ease;
      /* 🔥 v2.11: index.html tiene una regla global que, mientras se
         mantiene el dedo sobre cualquier caja con fondo var(--bg-secondary)
         y border-radius, la reduce al 96% (efecto de pulsación de las
         tarjetas). Este modal cumple ese patrón, y como :active también se
         aplica a los ANTEPASADOS del elemento tocado, al tocar/arrastrar
         el mapa el modal entero se encogía y al soltar volvía a crecer.
         Aquí se anula (inline + !important gana a esa regla). */
      transform:none !important;
      box-shadow:var(--shadow-lg) !important;
    `;

    const tipoEmoji = {
      rodaje: '🏃‍♂️',
      tempo: '⚡',
      series: '🔁',
      largo: '📏',
      strength: '💪',
      caminar: '🚶'
    }[entry.trainingType] || '🏃';
    const nombre = (entry.trainingName || entry.trainingType || 'SESIÓN').toUpperCase();

    modal.innerHTML = `
      <div style="padding:16px 20px; background:var(--bg-primary); border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
        <div>
          <span style="font-size:20px;">${tipoEmoji}</span>
          <span style="font-size:16px; font-weight:600; letter-spacing:2px; margin-left:8px; color:var(--accent-blue);">${Utils.escapeHTML(nombre)}</span>
        </div>
      </div>
      <div id="gpsViewerMap" style="height:300px; flex-shrink:0; background:var(--stat-bg);"></div>
      <div style="padding:16px 20px; background:var(--bg-primary); border-top:1px solid var(--border-color);">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-bottom:16px; text-align:center;">
          <div>
            <div style="font-size:24px; font-weight:600; color:var(--gold);">${(entry.gpsDistanceKm || entry.distancia || 0).toFixed(2)}</div>
            <div style="font-size:10px; color:var(--text-secondary);">kilómetros</div>
          </div>
          <div>
            <div style="font-size:24px; font-weight:600; color:var(--zt-2);">${this._fmtTime(entry.gpsDurationMs || entry.duration * 60000 || 0)}</div>
            <div style="font-size:10px; color:var(--text-secondary);">tiempo</div>
          </div>
          <div>
            <div style="font-size:24px; font-weight:600; color:var(--text-primary);">${this._fmtPace(entry)}</div>
            <div style="font-size:10px; color:var(--text-secondary);">min/km</div>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary); border-top:1px solid var(--border-color); padding-top:12px; margin-bottom:16px;">
          <span id="gpsViewerTime" style="display:inline-block; min-width:140px;">🕒 ${this._formatDate(entry.timestamp)}</span>
          <span id="gpsViewerCity" style="display:inline-block; min-width:120px; text-align:right;">📍 ${Utils.escapeHTML(String(ciudad))}</span>
        </div>
        <div style="display:flex; justify-content:center;">
          <button id="closeGpsViewerBtn" class="action-button" style="width:auto; padding:0 24px; margin:0;">CERRAR</button>
        </div>
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    Utils.mostrarVentana(overlay, modal);

    document.getElementById('closeGpsViewerBtn').addEventListener('click', () => this.close());
  },

  async _initMap(entry) {
    if (!window.L) return;
    const points = entry.trackPoints;
    if (!points || points.length < 2) return;

    const mapContainer = document.getElementById('gpsViewerMap');
    if (!mapContainer) return;

    if (this.map) {
      try { this.map.remove(); } catch(e) {}
      this.map = null;
    }

    // Esperar a que el navegador termine de asentar el layout antes de
    // que Leaflet mida el contenedor (mismo arreglo que ya usa el mini-mapa
    // del Muro para el "medio mapa negro"): si el mapa se crea en el mismo
    // tick en que se insertó el HTML del modal, el contenedor puede no
    // tener aún su tamaño final -- y ese tamaño incorrecto queda mal
    // "grabado" en Leaflet aunque luego se llame a invalidateSize(), hasta
    // que algo (como rotar el móvil, que fuerza un resize real) le hace
    // recalcularlo de verdad. Con un doble requestAnimationFrame nos
    // aseguramos de que ya hubo al menos un pintado completo antes de
    // inicializar, sin depender de tener que rotar la pantalla para que se
    // vea bien.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (!document.body.contains(mapContainer)) return; // se cerró el visor mientras esperábamos

    try {
      this.map = window.L.map(mapContainer, {
        zoomControl: true,
        attributionControl: false,
        tap: false,
        fadeAnimation: true,
        zoomAnimation: true,
        markerZoomAnimation: true
      });
      // 🔥 FIX: CartoDB ('basemaps.cartocdn.com') empezó a exigir una
      // clave de API para sus mosaicos -- sin ella, el mapa se veía pero
      // tapado por una marca de agua enorme "API KEY REQUIRED". Se pasa a
      // los mosaicos estándar de OpenStreetMap, gratis y sin necesidad de
      // cuenta ni clave.
      // 🔥 v3: vuelta a OpenStreetMap (a petición del usuario). La cajita
      // de atribución no se ve porque el mapa ya tiene
      // attributionControl:false puesto más arriba (ya estaba así antes).
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        updateWhenZooming: false,
        keepBuffer: 4,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(this.map);

      const latlngs = points.map(p => [p.lat, p.lng]);
      // 🔥 v2.12: track por ZONAS. Si la sesión trae 'trackZonas' (un dígito 1-6 por tramo, ver
      // GPSTracker._zonasPorTramo), cada tramo se pinta del color de la zona a la que se corrió y
      // se añade una leyenda con las zonas que aparecen. Sin ese dato (sesiones antiguas), el
      // track dorado de siempre.
      const grupos = (window.GPSTracker && GPSTracker.agruparTramosPorZona)
        ? GPSTracker.agruparTramosPorZona(points, entry.trackZonas) : null;
      let polyline;
      if (grupos) {
        // v2.14: color progresivo (degradado entre zonas), sin cortes directos
        const piezas = GPSTracker.tramosDegradado(points, entry.trackZonas, 3) ||
          grupos.map(gr => ({ latlngs: gr.latlngs, color: GPSTracker.colorZona(gr.zona) }));
        polyline = window.L.featureGroup(piezas.map(pz => window.L.polyline(pz.latlngs, {
          color: pz.color,
          weight: 5,
          opacity: 1,
          lineJoin: 'round',
          lineCap: 'round',
          interactive: false
        }))).addTo(this.map);
        // La leyenda lista SOLO las zonas que se ven de verdad en el track dibujado (ver
        // GPSTracker.tramosDegradado -> zonasVisibles), no todas las que aparecen en los datos.
        const presentes = (piezas && piezas.zonasVisibles && piezas.zonasVisibles.length)
          ? piezas.zonasVisibles
          : [...new Set(grupos.map(gr => gr.zona))].sort((a, b) => a - b);
        const leyenda = window.L.control({ position: 'bottomleft' });
        leyenda.onAdd = () => {
          const div = window.L.DomUtil.create('div');
          div.style.cssText = 'display:flex; gap:8px; align-items:center; background:rgba(20,20,20,0.72); color:#fff; padding:4px 10px; border-radius:14px; font-size:12px; font-weight:600; pointer-events:none;';
          div.innerHTML = presentes.map(z => `<span style="display:inline-flex; align-items:center; gap:4px;"><span style="width:9px; height:9px; border-radius:50%; background:${GPSTracker.colorZona(z)}; display:inline-block;"></span>Z${z}</span>`).join('');
          return div;
        };
        leyenda.addTo(this.map);
      } else {
        polyline = window.L.polyline(latlngs, {
          color: '#c0a060',
          weight: 5,
          opacity: 0.9,
          lineJoin: 'round',
          lineCap: 'round'
        }).addTo(this.map);
      }

      // Inicio: círculo blanco hueco
      // Salida y llegada: SOLO si se muestra la ruta completa (la del propio dueño). En la del muro
      // el principio y el final están recortados por privacidad, así que no son la salida ni la llegada.
      if (entry._rutaCompleta) {
        window.L.marker(latlngs[0], {
          icon: window.L.divIcon({
            html: '<div style="width:24px;height:24px;border-radius:50%;border:3px solid #fff;background:transparent;box-shadow:0 0 0 1px rgba(0,0,0,0.2);"></div>',
            className: '', iconAnchor: [12, 12]
          })
        }).addTo(this.map);

        // Final: bandera
        window.L.marker(latlngs[latlngs.length - 1], {
          icon: window.L.divIcon({
            html: '<div style="font-size:28px; line-height:1; text-shadow:0 0 2px white;">🏁</div>',
            className: '', iconAnchor: [14, 14]
          })
        }).addTo(this.map);
      }

      // 🔥 v2.13: encuadre con zoom MÍNIMO legible. Si el track entero cabe con zoom >= ZOOM_MIN
      // se encuadra completo (como siempre, sin pasar de ZOOM_MAX); si es tan grande que obligaría
      // a un zoom más bajo (mapa borroso e ilegible), se usa ZOOM_MIN centrado en el PUNTO DE
      // LLEGADA (bandera) y el resto del recorrido se ve moviendo el mapa.
      const ZOOM_MIN = 15, ZOOM_MAX = 16;
      const encuadrar = () => {
        if (!this.map) return;
        this.map.invalidateSize();
        const limites = polyline.getBounds();
        const zoomQueCabe = this.map.getBoundsZoom(limites, false, window.L.point(60, 60));
        if (zoomQueCabe >= ZOOM_MIN) {
          this.map.fitBounds(limites, { padding: [30,30], animate: false, maxZoom: ZOOM_MAX });
        } else {
          this.map.setView(latlngs[latlngs.length - 1], ZOOM_MIN, { animate: false });
        }
      };

      encuadrar();

      // 🔥 v2.8: ANTES había aquí una segunda llamada a encuadrar() fija a
      // los 300ms "por si acaso" el layout no estuviera asentado en el
      // primer encuadre. El problema: esa llamada se disparaba SIEMPRE, en
      // cada apertura del modal, aunque el tamaño del contenedor no
      // hubiera cambiado ni un píxel desde el primer encuadre -- así que
      // en el caso normal (la inmensa mayoría de aperturas) el mapa hacía
      // fitBounds dos veces seguidas sobre el mismo contenedor, y ese
      // segundo salto -- aunque fuera con animate:false -- se percibía
      // como un pequeño "latido" o parpadeo del mapa justo después de
      // abrirse. Ahora, en su lugar, se usa un ResizeObserver: solo se
      // vuelve a encuadrar si el contenedor CAMBIA de tamaño de verdad
      // (p.ej. si el primer encuadre sí cayó antes de que el layout
      // terminara de asentarse, o si el usuario rota el móvil/cambia el
      // tamaño de la ventana con el visor abierto). Así se conserva la
      // robustez de antes sin el doble salto en la apertura normal, y el
      // mapa sigue totalmente interactivo (se puede mover/hacer zoom con
      // normalidad).
      if (window.ResizeObserver) {
        let ultimoAlto = mapContainer.clientHeight;
        let ultimoAncho = mapContainer.clientWidth;
        this._resizeObserver = new ResizeObserver(() => {
          if (!this.map || !document.body.contains(mapContainer)) return;
          const alto = mapContainer.clientHeight;
          const ancho = mapContainer.clientWidth;
          if (Math.abs(alto - ultimoAlto) < 2 && Math.abs(ancho - ultimoAncho) < 2) return; // sin cambio real
          ultimoAlto = alto;
          ultimoAncho = ancho;
          encuadrar();
        });
        this._resizeObserver.observe(mapContainer);
      }

      // Recalcular si el usuario rota el móvil (o cambia el tamaño de
      // ventana) mientras el visor está abierto, igual que ya hace el
      // mapa en vivo del tracker. Antes esto no existía aquí: el mapa se
      // quedaba con el tamaño (a veces incorrecto) que tenía al abrirse, y
      // solo se veía bien "por accidente" tras rotar, porque el propio
      // Leaflet escucha el evento nativo 'resize' de la ventana y se
      // repinta solo -- pero únicamente en ESE momento, no antes.
      this._onOrientationOrResize = () => setTimeout(encuadrar, 200);
      window.addEventListener('orientationchange', this._onOrientationOrResize);
      window.addEventListener('resize', this._onOrientationOrResize);
    } catch(e) {
      console.warn('Error en mapa viewer:', e);
    }
  },

  _fmtTime(ms) {
    if (!ms) return '00:00';
    const s = Math.floor(Math.max(0, ms) / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
    return `${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
  },

  _fmtPace(entry) {
    const dist = entry.gpsDistanceKm || entry.distancia || 0;
    const ms = entry.gpsDurationMs || (entry.duration * 60000) || 0;
    if (dist < 0.5 || ms < 1000) return '--:--';
    const paceS = (ms / 1000) / dist;
    const mm = Math.floor(paceS / 60);
    const ss = Math.floor(paceS % 60);
    return `${mm}:${String(ss).padStart(2,'0')}`;
  },

  _formatDate(timestamp) {
    if (!timestamp) return 'Fecha desconocida';
    let date;
    if (timestamp.toDate) date = timestamp.toDate();
    else date = new Date(timestamp);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  _loadLeaflet() {
    return new Promise(resolve => {
      if (window.L && this.leafletLoaded) { resolve(); return; }
      if (window.L) { this.leafletLoaded = true; resolve(); return; }
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
      const s = document.createElement('script');
      s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      s.onload = () => { this.leafletLoaded = true; resolve(); };
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  },

  close() {
    const modal = document.getElementById('gpsViewerModal');
    const overlay = document.getElementById('gpsViewerOverlay');
    if (modal) {
      modal.style.opacity = '0';
    }
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => {
        modal?.remove();
        overlay?.remove();
      }, 200);
    }
    if (this._onOrientationOrResize) {
      window.removeEventListener('orientationchange', this._onOrientationOrResize);
      window.removeEventListener('resize', this._onOrientationOrResize);
      this._onOrientationOrResize = null;
    }
    if (this._resizeObserver) {
      try { this._resizeObserver.disconnect(); } catch(e) {}
      this._resizeObserver = null;
    }
    if (this.map) {
      try { this.map.remove(); } catch(e) {}
      this.map = null;
    }
  }
};

window.GPSTrackViewer = GPSTrackViewer;
console.log('✅ GPSTrackViewer v2.14 - Track con degradado de zonas');
