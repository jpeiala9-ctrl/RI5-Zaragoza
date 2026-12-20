// Versión: 10.45 - «Mis últimos entrenamientos»: tiempo, distancia y ritmo medio salen de los mismos datos que «Última sesión» de Inicio y la tarjeta de compartir (GPS primero), y la Duración se ve en min:seg.
// Versión: 10.44 - Al pulsar una insignia del pasaporte flotante se abre un modal (icono, nombre, descripción, XP y botón CERRAR) en vez de un aviso temporal.
// Versión: 10.43 - Pasaporte flotante por debajo de los modales (ⓘ nivel y beneficios Premium): se abren por delante y al cerrarlos el pasaporte sigue hasta pulsar CERRAR.
// Versión: 10.42 - Pasaporte flotante: se cierra con un botón CERRAR centrado en la parte baja (sin ✕).
// Versión: 10.41 - Profile.abrirPasaporteFlotante(): tarjeta flotante con el pasaporte (estilo y color de nivel del Perfil, sin zapatilla ni botones ZAPATILLAS/HISTORIAL) que se abre desde el bloque NIVEL/PLAN de Inicio.
// Versión: 10.40 - Editar perfil no guarda si los datos de salud no se han cargado (evita pisarlos con vacíos) y escribe saludPrivada con merge.
// Versión: 10.39 - las ventanas creadas por JS entran igual que las fijas (Utils.mostrarVentana: fondo 0,12 s + tarjeta opaca con ascenso 0,16 s, sin desenfoque).
// Versión: 10.38 - Ventana de ZAPATILLAS (Perfil y Dashboard): ya no sale de golpe. Se abre al instante con los datos de la caché de gamificación (fondo y caja entran a la vez con un pequeño deslizamiento), se comprueba en silencio con la lectura real y solo se repinta si algo cambia; el histórico para la estimación ya no hace esperar.
// Versión: 10.37 - «MIS ZAPATILLAS»: cada zapatilla muestra una barra de progreso hacia el próximo aviso de cambio (500 km y cada 100 km después), los km que faltan y una estimación de cuándo llegará según los km por semana que haces con ella (últimas 4 semanas).
// Versión: 10.36 - «Mis últimos entrenamientos»: el avatar de cada tarjeta usa siempre mi foto de perfil actual (antes la copia guardada en la publicación, que tras cambiar la foto podía quedar con un enlace antiguo y salir el muñequito).
// Versión: 10.35 - Selector de foto: el <input type="file"> se añade al documento (oculto) hasta que se elige o se cancela, para que en iOS no se pierda el evento 'change' (a veces no salía el editor de recorte).
// Versión: 10.34 - FOTO DE PERFIL con recorte: al elegir una foto se abre un editor para colocarla como quieras (arrastrar para mover, pellizcar / rueda / control deslizante para ampliar) dentro de un círculo, igual que se verá en la app. Se guarda el recorte cuadrado, así ya no se corta la cabeza por el centrado automático. Esc/CANCELAR no sube nada.
// Versión: 10.33 - Barra de nivel minimalista: barra gruesa que se rellena de nivel actual a siguiente (Gamification.htmlBarraNivel), sin km/XP ni los textos «km reales + km por XP» y «Te quedan X km».
// Versión: 10.32 - Marcador (puntito) sobre la barra de nivel: se ve dónde estás aunque el avance sea 0 %.
// Versión: 10.31 - Barra de nivel con etiquetas en km y XP y desglose km reales + km por XP (Gamification.htmlEtiquetasBarra).
// Versión: 10.30 - Nivel por km reales + km equivalentes (10 XP de sesiones sin km = 1 km): barra de progreso, texto «Te quedan X km o Y XP para el nivel N» y migración única de los km equivalentes del historial (gamification.js v5.32).
// Versión: 10.29 - FIX: el botón COMPARTIR de «Mis últimos entrenamientos» ya no abre la lista de «me gusta» al cerrar la tarjeta compartible (el toque subía hasta la tarjeta).
// Versión: 10.28 - «Mis últimos entrenamientos»: botón COMPARTIR (junto a la papelera) que abre la tarjeta compartible del entrenamiento (share-card.js).
// Versión: 10.28 - Perfil: foto, nombre y amigos/cálculos/plan arriba, la tarjeta del usuario (nivel, zapatilla, sellos) justo debajo con más relieve y borde más grueso en el color del nivel, y después una sola tarjeta «Datos del perfil» (bio, ciudad, edad, género, peso, altura, email) con el botón EDITAR PERFIL dentro.
// Versión: 10.27 - «Historial de zapatillas»: cada zapatilla lleva a la derecha el botón de papelera de la app (el mismo de «Mis últimos entrenamientos»); al pulsarlo pide confirmación (modal de la app) y, si se acepta, la zapatilla desaparece del historial (gamification.js v5.31).
// Versión: 10.26 - «Mis zapatillas» se abre más rápido: una sola lectura a Firebase en vez de dos seguidas.
// Versión: 10.25 - Al eliminar un entrenamiento, se pasa la zapatilla con la que se hizo (zapatillaId) a la reversión de gamificación.
// Versión: 10.24 - La papelera de «Eliminar foto» (Editar perfil) pasa a ser roja (#d9534f); la cámara sigue dorada.
// Versión: 10.23 - Editar perfil: «Eliminar foto» pasa de enlace de texto a una insignia de papelera en la esquina opuesta a la de la cámara (misma forma, mismo estilo).
// Versión: 10.22 - Editar perfil: sin botones CAMBIAR FOTO/ELIMINAR (descuadraban la foto); se pulsa la foto para cambiarla (insignia de cámara) y «Eliminar foto» es un enlace discreto.
// Versión: 10.21 - «Mis últimos entrenamientos» (Perfil) se actualiza EN VIVO: el mapa de una sesión GPS recién terminada sale directamente, como en el Muro (antes la tarjeta se quedaba sin mapa).
// Versión: 10.20 - Cambiar o eliminar la foto actualiza al instante la foto del Dashboard (Profile._pintarAvatarDashboard), sin cambiar de pestaña.
// ==================== profile.js ====================
// Versión: 10.19 - La tarjeta y el historial del Perfil muestran la «Sensación» con la que el atleta valoró la sesión al marcarla.
// Versión: 10.18 - En «Cambiar zapatillas», CANCELAR y CAMBIAR miden lo mismo (mismo ancho, alto y tipo de letra): el segundo pasa a ser un botón de acción dorado como el resto de la app.
// Versión: 10.17 - Los botones CAMBIAR e HISTORIAL de las zapatillas (tarjeta de nivel del Perfil) son botones de acción normales, ya no con borde del color del nivel.
// Versión: 10.16 - Los botones CERRAR/CANCELAR de «Récords personales», insignias, historial de zapatillas y cambio de zapatillas son botones de acción normales (con relieve), y el modal de récords usa la misma placa metálica que el resto.
// Versión: 10.15 - Tus entrenos en Perfil y su lista de «Me gusta» muestran la píldora «Entrenador» y el sello junto al nombre (Utils.pillEntrenador).
// Versión: 10.14 - Eliminar un entreno desde el perfil lo deja TODO como antes: (1) la sesión del plan vuelve a lo
//                planificado si se había editado en profundidad al marcarla; (2) se resta el XP exacto que dio la sesión
//                (xpGanada guardado en la entrada) y se recalculan mejor ritmo y «GPS activado» (gamification.js v5.23).
// Versión: 10.13 - DEDUPLICACIÓN DE LECTURAS DE FIRESTORE (sin cambios de
//                comportamiento): (1) cargarPerfil() ya no llama a
//                Gamification.getCurrentShoe(uid) -- que releía el
//                documento de gamification completo solo para sacar
//                currentShoe -- y reutiliza en su lugar gamificationData,
//                que ya se había leído unas líneas antes. (2) la
//                comprobación de "amigos huérfanos" (consulta 'in' por
//                chunks sobre 'users') ya no se repite aquí con su propio
//                bucle: se delega en Friends._limpiarAmigosHuérfanos, que
//                además deduplica la promesa en vuelo por uid, así que si
//                Friends.cargarListaAmigos()/cargarPanelAlumnos() ya están
//                haciendo la misma comprobación en paralelo (típico
//                durante el login, ver AppState.precargarDatos), esta
//                llamada reutiliza esa misma consulta en vez de repetirla.
// Versión: 10.12 - La EDAD ya no se escribe a mano: en Editar perfil se
//                pide la FECHA DE NACIMIENTO y la edad se calcula sola a
//                partir de ella (se refresca en cada visita, así que sube
//                sola en el cumpleaños). El campo EDAD de la calculadora
//                de zonas se rellena y bloquea solo cuando ya se conoce la
//                edad, así no hay que volver a escribirla ahí tampoco.
//                Perfiles antiguos sin fecha de nacimiento siguen usando
//                su número de edad guardado hasta que la rellenen.
// Versión: 10.11 - Bio, edad y ciudad ahora visibles para amigos en el
//                pasaporte (Friends.abrirModalAmigo): se guardan también
//                en una colección aparte, perfilSocial/{uid}, protegida
//                por reglas "solo yo, mis amigos, o admin" (igual que
//                gamification) -- en vez de solo dentro de
//                users/{uid}.profile, que cualquier usuario autenticado
//                puede leer entero (username, foto...). guardarPerfil()
//                escribe en las dos; sincronizarPerfilSocial() rellena
//                ese documento nuevo, una vez por sesión, a partir de los
//                datos que ya tuviera un usuario existente, para que no
//                aparezcan vacíos solo por no haber reguardado el perfil
//                tras esta actualización.
// Versión: 10.10 - Texto de la tarjeta de récords actualizado: los
//                récords ahora solo se registran con GPS real (ver
//                gamification.js v5.12); ya no menciona la vía "sin GPS".
// Versión: 10.9 - Texto de la tarjeta de récords: ya no menciona el
//                margen del 15% (quitado en gamification.js v5.11)
// Versión: 10.8 - Texto de la tarjeta de récords actualizado: con GPS,
//                un tramo dentro de una carrera más larga ya cuenta como
//                intento (ver gamification.js actualizarRecordsPorTramos)
// Versión: 10.7 - Tarjeta de récords compacta (solo marca más reciente) +
//                modal de detalle con desglose completo por distancia
// ====================

const Profile = {
  _gpsEntries: {},

  // Bloque de las 3 estadísticas (racha/distancia máxima/mejor ritmo),
  // compartido por la tarjeta compacta de cargarPerfil() y el modal de
  // detalle _renderRecordsContenido() (antes este contenido interior
  // estaba repetido letra por letra en los dos sitios).
  _renderEstadisticasRecords(bestStreak, maxDistSingle, bestPaceGlobal) {
    return `
      <div style="flex:1;">
        <div style="font-size:20px; font-weight:600; color:var(--gold);">${bestStreak}</div>
        <div style="font-size:10px; color:var(--text-secondary); text-transform:uppercase;">mejor racha (días)</div>
      </div>
      <div style="flex:1; border-left:1px solid var(--border-color);">
        <div style="font-size:20px; font-weight:600; color:var(--gold);">${maxDistSingle.toFixed(1)}</div>
        <div style="font-size:10px; color:var(--text-secondary); text-transform:uppercase;">km en una sesión</div>
      </div>
      <div style="flex:1; border-left:1px solid var(--border-color);">
        <div style="font-size:20px; font-weight:600; color:var(--gold);">${bestPaceGlobal ? Utils.formatTime(bestPaceGlobal * 60, false) : '--:--'}</div>
        <div style="font-size:10px; color:var(--text-secondary); text-transform:uppercase;">mejor ritmo /km</div>
      </div>
    `;
  },

  // 🔥 v294: EDAD A PARTIR DE FECHA DE NACIMIENTO
  // Calcula la edad actual a partir de una fecha de nacimiento (string
  // 'YYYY-MM-DD', el formato nativo de <input type="date">). Se recalcula
  // en caliente cada vez que hace falta (no se "congela" en ningún sitio),
  // así que en cuanto pasa el cumpleaños del usuario, la próxima vez que
  // abra la app la edad ya sale actualizada sin que nadie tenga que tocar
  // nada.
  _calcularEdad(birthDateStr) {
    if (!birthDateStr) return null;
    const nacimiento = new Date(birthDateStr + 'T00:00:00');
    if (isNaN(nacimiento.getTime())) return null;
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const aunNoCumplidos = (hoy.getMonth() < nacimiento.getMonth()) ||
      (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate());
    if (aunNoCumplidos) edad--;
    return edad;
  },

  // Edad "real" de un perfil: si tiene fecha de nacimiento, se calcula al
  // vuelo a partir de ella; si no (perfiles de antes de este cambio, que
  // solo tenían el número de edad suelto guardado a mano), se usa ese
  // número tal cual hasta que el usuario rellene su fecha de nacimiento en
  // Editar perfil -- a partir de ahí, la fecha manda siempre.
  _edadDePerfil(profile) {
    if (!profile) return null;
    if (profile.birthDate) {
      const edad = this._calcularEdad(profile.birthDate);
      if (edad !== null) return edad;
    }
    return profile.age || null;
  },

  // Migración perezosa: crea perfilSocial/{uid} (bio/edad/ciudad) a
  // partir de lo que el usuario ya tuviera guardado en
  // users/{uid}.profile, para los que existían antes de que esta
  // colección existiera. Se ejecuta una vez por sesión (por eso no se
  // espera con await desde cargarPerfil: si falla, se reintenta en la
  // siguiente visita a la pestaña Perfil) y no hace nada si el
  // documento ya existe -- a partir de ahí, guardarPerfil() es quien lo
  // mantiene al día.
  async sincronizarPerfilSocial() {
    if (this._perfilSocialSincronizado) return;
    this._perfilSocialSincronizado = true;
    try {
      const uid = AppState.currentUserId;
      if (!uid) { this._perfilSocialSincronizado = false; return; }
      const doc = await firebaseServices.db.collection('perfilSocial').doc(uid).get();
      if (doc.exists) return;
      const profile = AppState.currentUserData?.profile || {};
      await firebaseServices.db.collection('perfilSocial').doc(uid).set({
        bio: profile.bio || '',
        age: profile.age || null,
        city: profile.city || '',
        ...(profile.weight ? { weight: profile.weight } : {})
      });
    } catch (error) {
      console.warn('No se pudo sincronizar perfilSocial:', error);
      this._perfilSocialSincronizado = false;
    }
  },

  async cargarPerfil(forceRefresh = true) {
    const container = document.getElementById('perfilContainer');
    if (!container || !AppState.currentUserId) {
      console.warn('⚠️ cargarPerfil: contenedor no encontrado o usuario no autenticado');
      return;
    }

    // Sin await a propósito: no debe retrasar el pintado del perfil. Ver
    // sincronizarPerfilSocial() más abajo.
    this.sincronizarPerfilSocial();

    const cacheKey = `perfil_${AppState.currentUserId}`;
    let htmlCache = null;

    if (!forceRefresh) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        try {
          const { html, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < 60 * 1000) {
            // Si ya había un wrapper de "Mis últimos entrenamientos" con
            // mapas GPS ya cargados (p.ej. simplemente saliste y volviste
            // a la pestaña Perfil), lo preservamos: sin esto, cada cambio
            // de pestaña destruía y recreaba los 5 mini-mapas desde cero.
            const wrapperCacheRapida = document.getElementById('misEntrenamientosWrapper');
            if (wrapperCacheRapida) wrapperCacheRapida.remove();
            container.innerHTML = html;
            const slotCacheRapida = document.getElementById('misEntrenamientosWrapper');
            if (wrapperCacheRapida && slotCacheRapida) {
              slotCacheRapida.replaceWith(wrapperCacheRapida);
            }
            // 🔥 FIX: el HTML cacheado lleva la píldora PREMIUM/STANDARD ya
            // "cocinada" con el valor de AppState.isPremium de cuando se
            // guardó esta caché (hasta 60s de antigüedad). Si ese valor
            // cambió mientras tanto (caducidad detectada, cambio de admin
            // en tiempo real...), aquí se pintaba la píldora VIEJA durante
            // todo el tiempo que tarda el recálculo de fondo en terminar
            // -- y si ese recálculo fallaba por cualquier motivo, el catch
            // de más abajo se lo tragaba en silencio (hay htmlCache, así
            // que no muestra error) y la píldora vieja se quedaba para
            // siempre. Se corrige aquí mismo, al instante, con el valor
            // real actual, sin esperar a ese recálculo.
            const badgeCacheRapida = document.getElementById('perfilPlanBadge');
            if (badgeCacheRapida) badgeCacheRapida.textContent = AppState.isPremium ? 'PREMIUM' : 'STANDARD';
            console.log('📦 Perfil cargado desde caché');
            htmlCache = html;
          }
        } catch (e) {}
      }
    } else {
      localStorage.removeItem(cacheKey);
      sessionStorage.removeItem(`gamification_${AppState.currentUserId}`);
      localStorage.removeItem(`gamification_${AppState.currentUserId}`);
      console.log('🔄 Recarga forzada del perfil (sin caché)');
    }

    try {
      console.time('cargarPerfil');
      console.log('🔄 Cargando perfil desde Firestore...');
      const userRef = firebaseServices.db.collection('users').doc(AppState.currentUserId);
      const userDoc = await userRef.get();
      const userData = userDoc.data();

      let friendIds = userData.friendIds || [];
      // 🔥 FIX lectura duplicada: antes esta comprobación de "amigos
      // huérfanos" se repetía aquí con su propio bucle de consultas 'in'
      // por chunks -- exactamente la misma lógica que ya existía en
      // Friends._limpiarAmigosHuérfanos, y ambas podían lanzarse EN
      // PARALELO durante el arranque (Profile.cargarPerfil() y
      // Friends.cargarListaAmigos()/cargarPanelAlumnos(), ver
      // AppState.precargarDatos), duplicando las mismas lecturas de
      // 'users'. Ahora se delega en Friends, que además deduplica la
      // promesa en vuelo por uid (mismo patrón que
      // SessionInvites._cargarHistorialSiHaceFalta): si esa comprobación
      // ya está en curso desde otro sitio, esta llamada reutiliza esa
      // misma consulta en vez de repetirla. Mismo comportamiento de
      // fallback en caso de error (se deja friendIds tal cual).
      const { validIds: amigosValidos, changed: amigosCambiaron } = await Friends._limpiarAmigosHuérfanos(AppState.currentUserId, friendIds);
      if (amigosCambiaron) {
        userData.friendIds = amigosValidos;
        userData.friendsCount = amigosValidos.length;
        console.log(`✅ Lista de amigos limpiada. Ahora hay ${amigosValidos.length} amigos reales.`);
      }
      const amigosReales = amigosValidos.length;

      // 🔒 Los datos físicos (peso, altura, nacimiento, edad, sexo) ya no están en users/{uid}.profile:
      // se mezclan aquí desde saludPrivada (AppState.saludPrivada, cargado al iniciar sesión).
      const profile = {
        ...(userData.profile || {
          bio: '', city: '',
          privacySettings: { showTrainings: 'friends', showProfile: 'public' },
          photoURL: null
        }),
        ...(AppState.saludPrivada || {})
      };

      // 🔥 v294: edad calculada a partir de la fecha de nacimiento (o la
      // edad suelta antigua si aún no hay fecha guardada). Si hay fecha de
      // nacimiento y la edad calculada ya no coincide con la que había
      // guardada (típicamente porque ha pasado un cumpleaños desde la
      // última vez que se guardó), se actualiza sola en Firestore -- sin
      // esperar (no bloquea el pintado) y sin que el usuario tenga que
      // volver a abrir "Editar perfil" para que se refleje.
      const edadCalculada = this._edadDePerfil(profile);
      if (profile.birthDate && edadCalculada !== profile.age) {
        firebaseServices.db.collection('saludPrivada').doc(AppState.currentUserId).set({ age: edadCalculada }, { merge: true }).catch(e => console.warn('No se pudo refrescar la edad calculada:', e));
        if (AppState.saludPrivada) AppState.saludPrivada.age = edadCalculada;
        firebaseServices.db.collection('perfilSocial').doc(AppState.currentUserId).set({ age: edadCalculada }, { merge: true }).catch(e => console.warn('No se pudo refrescar la edad calculada (perfilSocial):', e));
        profile.age = edadCalculada;
        if (AppState.currentUserData?.profile) AppState.currentUserData.profile.age = edadCalculada;
      }

      // 🔥 v294: si ya se conoce la edad (por fecha de nacimiento o, para
      // perfiles antiguos, por el número suelto), se precarga y se
      // bloquea el campo EDAD de la calculadora de zonas -- ya no hace
      // falta volver a escribirla cada vez que se calculan zonas nuevas.
      // Si todavía no se conoce (perfil nuevo sin rellenar), se deja
      // editable como siempre.
      const ageCalcInput = document.getElementById('age');
      const ageCalcNote = document.getElementById('ageAutoNote');
      if (ageCalcInput) {
        if (edadCalculada) {
          ageCalcInput.value = edadCalculada;
          ageCalcInput.readOnly = true;
          ageCalcInput.style.opacity = '0.75';
          ageCalcInput.style.cursor = 'not-allowed';
          if (ageCalcNote) ageCalcNote.style.display = 'block';
        } else {
          ageCalcInput.readOnly = false;
          ageCalcInput.style.opacity = '';
          ageCalcInput.style.cursor = '';
          if (ageCalcNote) ageCalcNote.style.display = 'none';
        }
        if (window.AppState && AppState.actualizarBotonCalcular) AppState.actualizarBotonCalcular();
      }

      // ========== GAMIFICACIÓN / PASAPORTE – CON CREACIÓN AUTOMÁTICA ==========
      // Se carga AQUÍ (antes de construir photoHTML, no después como antes)
      // porque ahora también hace falta 'levelColor' para el borde de la
      // foto de perfil grande, que antes era un color fijo (var(--accent-blue),
      // que en este tema es literalmente el mismo dorado que var(--gold)) en
      // vez del color de nivel de cada usuario, como ya pasa con su avatar
      // en otras partes de la app (muro, amigos...).
      let gamificationData = null;
      try {
        gamificationData = await Gamification.getData(AppState.currentUserId);
        if (!gamificationData) {
          gamificationData = Gamification.getDefaultData();
          await firebaseServices.db.collection('gamification').doc(AppState.currentUserId).set(gamificationData);
          console.log('🆕 Documento de gamificación creado automáticamente desde perfil');
        }
      } catch (e) {
        console.error('Error cargando gamificación, creando documento...', e);
        gamificationData = Gamification.getDefaultData();
        await firebaseServices.db.collection('gamification').doc(AppState.currentUserId).set(gamificationData).catch(err => console.error('Fallo crítico:', err));
      }
      // 🔥 v10.14: reparación automática y silenciosa (UNA sola vez por
      // usuario, ver Gamification.repararTodoDesdeHistorialSiHaceFalta):
      // la primera vez que este usuario entra a Perfil tras la
      // actualización, se recalculan desde la verdad la distancia total,
      // el nivel, la racha, los récords y los km de la zapatilla actual,
      // por si arrastraban alguna desviación histórica de antes del fix
      // de v5.17/5.18. Sin botón ni aviso: si no hacía falta (ya reparado,
      // o el usuario es nuevo), no hace nada.
      if (gamificationData && !gamificationData.historialRecalculadoV519) {
        try {
          const reparado = await Gamification.repararTodoDesdeHistorialSiHaceFalta(AppState.currentUserId, gamificationData);
          if (reparado) gamificationData = await Gamification.getData(AppState.currentUserId);
        } catch (e) { console.warn('Error en la reparación automática de gamificación:', e); }
      }
      // v10.30: UNA vez por usuario se calculan los km equivalentes (XP de sesiones sin km / 10) y se recoloca el nivel (ver
      // Gamification.migrarKmEquivalentesSiHaceFalta). Si no hace falta, no hace nada ni lee nada.
      if (gamificationData && !gamificationData.kmEquivV1) {
        try {
          const mig = await Gamification.migrarKmEquivalentesSiHaceFalta(AppState.currentUserId, gamificationData);
          if (mig) gamificationData = await Gamification.getData(AppState.currentUserId);
        } catch (e) { console.warn('Error migrando km equivalentes:', e); }
      }
      const levelColorAvatar = gamificationData ? Gamification.getColorByLevel(gamificationData.level) : 'var(--accent-blue)';

      // Precargar la foto antes de pintarla para evitar el parpadeo
      // (el navegador ya tendrá la imagen en caché cuando se inserte el <img>)
      if (profile.photoURL) {
        await new Promise(resolve => {
          const preImg = new Image();
          preImg.onload = resolve;
          preImg.onerror = resolve;
          preImg.src = profile.photoURL;
        });
      }

      const photoHTML = profile.photoURL
        ? `<img src="${Utils.escapeHTML(profile.photoURL)}" class="perfil-avatar" style="object-fit:cover; border-color:${levelColorAvatar};" onerror="Utils.avatarFallback(this)">`
        : `<div class="perfil-avatar-placeholder" style="border-color:${levelColorAvatar};">👤</div>`;

      const age = edadCalculada ? Utils.escapeHTML(edadCalculada + ' años') : '—';
      const gender = profile.gender === 'male' ? 'Hombre' : profile.gender === 'female' ? 'Mujer' : profile.gender === 'other' ? 'Otro' : '—';
      const bio = profile.bio ? Utils.escapeHTML(profile.bio) : '—';
      const city = profile.city ? Utils.escapeHTML(profile.city) : '—';
      const weight = profile.weight ? Utils.escapeHTML(profile.weight + ' kg') : '—';
      const height = profile.height ? Utils.escapeHTML((profile.height / 100).toFixed(2) + ' m') : '—';
      // 🔥 Petición del usuario: un entrenador es premium por defecto,
      // aunque el campo `premium` en Firestore siga en false -- la píldora
      // del perfil debe reflejarlo igual que el resto de la app. Se lee de
      // AppState.isPremium (ya incluye entrenador y caducidad) y no de
      // userData.premium, para que la píldora y el modal que abre (que
      // también lee AppState.isPremium) nunca se contradigan.
      //
      // 🔥 FIX: esto solo pintaba el valor de AppState.isPremium en el
      // instante en que se cargó Perfil -- si isPremium cambiaba DESPUÉS
      // (verificarExpiracionPremium() detecta que caducó, o llega un
      // cambio en tiempo real vía el listener de app.js, p.ej. el admin
      // te quita/pone premium) la píldora se quedaba con el texto viejo
      // en pantalla, aunque el resto de la app ya tuviera el valor nuevo.
      // Resultado: la píldora decía PREMIUM y, al pulsarla, el modal (que
      // sí lee el valor en el momento del clic) decía Standard. Se le da
      // un id fijo al texto para que actualizarInterfazPremium() (app.js)
      // pueda refrescarlo también, igual que ya hace con calculoCounter.
      const esPremiumEfectivo = !!AppState.isPremium;

      // Orden de la pantalla: foto, nombre y amigos/cálculos/plan; luego la tarjeta del usuario (nivel, zapatilla,
      // sellos; es la pieza destacada) y debajo los datos del perfil (ciudad, edad, peso...), más compactos.
      const cabeceraPerfilHTML = `
        <div class="perfil-header">
          ${photoHTML}
          <div class="perfil-info">
            <div class="perfil-nombre">${Utils.escapeHTML(Utils.capitalizeUsername(userData.username))}${Utils.pillEntrenador(userData)}</div>
          </div>
        </div>
        <div class="perfil-stats" style="justify-content:center; margin:6px 0 18px;">
              <div class="perfil-stat"><span>${amigosReales}</span><label>Amigos</label></div>
              <div class="perfil-stat"><span>${userData.calculosMes || 0}</span><label>Cálculos/mes</label></div>
              <div class="perfil-stat" onclick="showPremiumBenefits('perfil')" role="button" tabindex="0" style="cursor:pointer;"><span id="perfilPlanBadge">${esPremiumEfectivo ? 'PREMIUM' : 'STANDARD'}</span><label>Plan</label></div>
        </div>
      `;
      // Todos los datos en UNA tarjeta («Datos del perfil») con el botón EDITAR PERFIL dentro
      // (antes eran casillas sueltas y el botón estaba aparte, en index.html).
      const datosPerfilHTML = `
        <div class="perfil-datos-card">
          <h3 class="perfil-datos-titulo">DATOS DEL PERFIL</h3>
          <div class="perfil-dato largo"><span class="label">BIO</span><span class="value">${bio}</span></div>
          <div class="perfil-dato"><span class="label">CIUDAD</span><span class="value">${city}</span></div>
          <div class="perfil-dato"><span class="label">EDAD</span><span class="value">${age}</span></div>
          <div class="perfil-dato"><span class="label">GÉNERO</span><span class="value">${gender}</span></div>
          <div class="perfil-dato"><span class="label">PESO</span><span class="value">${weight}</span></div>
          <div class="perfil-dato"><span class="label">ALTURA</span><span class="value">${height}</span></div>
          <div class="perfil-dato"><span class="label">EMAIL</span><span class="value">${Utils.escapeHTML(AppState.currentUserEmail || firebaseServices.auth.currentUser?.email || '')}</span></div>
          <button class="action-button" onclick="Profile.abrirModal()" style="margin:16px 0 0;">EDITAR PERFIL</button>
        </div>
      `;
      let html = cabeceraPerfilHTML;

      // (gamificationData ya se cargó arriba, antes de construir photoHTML,
      // para poder usar levelColorAvatar en el borde de la foto grande)
      if (gamificationData) {
        // Reparación puntual (una vez por sesión de la app): si el usuario
        // tiene una sesión con GPS pero nunca se le concedió la insignia
        // FIRST_GPS (bug ya corregido en calendar.js para sesiones
        // nuevas), se concede aquí sin tocar XP/distancia/sesiones.
        if (!gamificationData.firstGPSEver && !Gamification._gpsBadgeChecked) {
          Gamification._gpsBadgeChecked = true;
          try {
            const reparado = await Gamification.repararBadgeGPS(AppState.currentUserId);
            if (reparado) {
              gamificationData = await Gamification.getData(AppState.currentUserId);
              Utils.showToast('📍 Insignia "GPS activado" desbloqueada', 'success', 4000);
            }
          } catch (e) { console.warn('Error reparando insignia GPS:', e); }
        }

        const progress = Gamification.getProgressToNextLevel(Gamification.puntosNivel(gamificationData), gamificationData.badges);
        const levelColor = Gamification.getColorByLevel(gamificationData.level);
        
        let bgColor = levelColor;
        if (levelColor.startsWith('#')) {
          const r = parseInt(levelColor.slice(1,3), 16);
          const g = parseInt(levelColor.slice(3,5), 16);
          const b = parseInt(levelColor.slice(5,7), 16);
          bgColor = `rgba(${r}, ${g}, ${b}, 0.05)`;
        } else if (levelColor.startsWith('rgb')) {
          bgColor = levelColor.replace('rgb', 'rgba').replace(')', ', 0.05)');
        } else {
          bgColor = 'var(--bg-secondary)';
        }
        
        const badgesIcons = (gamificationData.badges || []).map(badgeId => {
          const badge = Gamification.BADGES[badgeId];
          if (!badge) return '';
          return `<span class="badge-icon" data-badge-id="${badgeId}" style="display:inline-block; font-size:28px; margin:0 6px; cursor:pointer;" title="${badge.name} - ${badge.description} (+${badge.xp} XP)">${badge.icon}</span>`;
        }).filter(b => b).join('');
        
        // 🔥 FIX lectura duplicada: se reutiliza gamificationData.currentShoe
        // (ya disponible tras el Gamification.getData(...) de más arriba,
        // incluida su posible actualización tras la reparación automática)
        // en vez de llamar a Gamification.getCurrentShoe(uid), que
        // internamente vuelve a leer el documento COMPLETO de gamification
        // solo para sacar este campo.
        const shoe = gamificationData.currentShoe;
        const shoeName = (shoe && shoe.name) ? shoe.name : 'Zapatilla actual';
        const shoeKm = (shoe && shoe.km) ? shoe.km.toFixed(1) : '0.0';
        
        const nextLevel = Gamification.LEVELS_KM.find(l => l.level === gamificationData.level + 1);
        const nextKm = nextLevel ? nextLevel.kmNeeded : Math.round(Gamification.puntosNivel(gamificationData));
        
        const userName = Utils.capitalizeUsername(userData.username);
        
        html += `
          <div class="passport-card" style="margin-top:4px; border:4px solid ${levelColor}; border-radius:18px; background:${bgColor}; box-shadow:var(--shadow-lg), 0 0 22px color-mix(in srgb, ${levelColor} 28%, transparent); overflow:hidden;">
            <div style="padding:16px 20px 0 20px; text-align:center; border-bottom:1px solid ${levelColor}40;">
              <span style="font-size:16px; font-weight:500; letter-spacing:1px; color:${levelColor};">${Utils.escapeHTML(userName)}</span>
            </div>
            <div style="padding:16px 20px;">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <div style="flex:1; text-align: center;">
                  <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary);">Nivel</div>
                  <strong style="font-size:36px; font-weight:400; color:${levelColor};">${gamificationData.level}</strong>
                </div>
                <div style="flex:1; min-width:0; text-align: right;">
                  <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary);">Zapatilla actual</div>
                  <strong style="font-size:14px; display:block; overflow-wrap:anywhere;">${Utils.escapeHTML(shoeName)}</strong>
                  <div style="font-size:12px; opacity:0.8;">${shoeKm} km</div>
                </div>
              </div>
              <div style="margin-bottom: 20px;">
                ${Gamification.htmlBarraNivel(gamificationData, levelColor, 'var(--border-color)', '')}
              </div>
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px; text-align: center;">
                <div style="flex:1;">
                  <div style="font-size:10px; text-transform:uppercase; color:var(--text-secondary);">📏 DISTANCIA</div>
                  <strong style="font-size:20px;">${gamificationData.totalDistance.toFixed(1)}</strong>
                  <span style="font-size:12px;"> km</span>
                </div>
                <div style="flex:1;">
                  <div style="font-size:10px; text-transform:uppercase; color:var(--text-secondary);">🎯 SESIONES</div>
                  <strong style="font-size:20px;">${gamificationData.totalSessions}</strong>
                </div>
                <div style="flex:1;">
                  <div style="font-size:10px; text-transform:uppercase; color:var(--text-secondary);">✨ XP</div>
                  <strong style="font-size:20px;">${gamificationData.totalXP}</strong>
                </div>
              </div>
              ${badgesIcons ? `<div style="margin-bottom: 16px; border-top:1px solid ${levelColor}40; padding-top:16px;">
                <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary); margin-bottom:12px;">🏅 Sellos de progreso</div>
                <div class="badges-icons-container" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px;">${badgesIcons}</div>
              </div>` : '<p style="text-align:center; font-size:12px; margin-bottom:16px;">Completa entrenamientos para desbloquear sellos</p>'}
              <div style="display: flex; justify-content: center; gap: 12px; margin-top:8px;">
                <button id="changeShoeBtn" class="action-button" style="flex:1; min-width:0; margin:0; padding:0 8px; font-size:14px;">ZAPATILLAS</button>
                <button id="historyShoeBtn" class="action-button" style="flex:1; min-width:0; margin:0; padding:0 8px; font-size:14px;">HISTORIAL</button>
              </div>
            </div>
          </div>
        ` + datosPerfilHTML;
      } else {
        html += datosPerfilHTML + `<div class="warning-message" style="padding:20px; text-align:center; background:rgba(255,0,0,0.1); border-radius:16px; margin-top:20px;">
          ⚠️ Tu pasaporte de corredor no está disponible. 
          <button onclick="Gamification.repairMyProfile()" class="action-button" style="margin-top:10px;">ACTIVAR AHORA</button>
        </div>`;
      }

      // ========== RÉCORDS PERSONALES ==========
      // Mejor marca por distancia estándar (ver Gamification.RECORD_DISTANCES),
      // mejor racha de días conseguida nunca y distancia máxima en una sola
      // sesión. Se recalculan solos al desmarcar/borrar sesiones (ver
      // gamification.js _recalcularDerivadosDesdeHistorial), así que aquí
      // solo hay que pintarlos.
      if (gamificationData) {
        // ========== TARJETA COMPACTA (vista rápida) ==========
        // Antes esta tarjeta pintaba aquí mismo la lista completa de
        // récords por distancia (1, 5, 10 km, media, maratón). Ahora esa
        // lista completa vive en un modal aparte (ver Profile.abrirModalRecords
        // más abajo); aquí solo se muestra, como línea única, el récord
        // MÁS RECIENTE que se haya conseguido (de cualquier distancia), y
        // toda la tarjeta es pulsable para abrir el detalle.
        const records = gamificationData.personalRecords || {};
        const nombresDistancia = { '1': '1 km', '5': '5 km', '10': '10 km', '21.1': 'Media maratón', '42.2': 'Maratón' };

        let recordReciente = null;
        Object.keys(records).forEach(key => {
          const r = records[key];
          if (!r || !r.fecha) return;
          if (!recordReciente || new Date(r.fecha) > new Date(recordReciente.fecha)) {
            recordReciente = { ...r, key };
          }
        });

        const bestStreak = gamificationData.bestStreakDays || 0;
        const maxDistSingle = gamificationData.maxDistanceSingle || 0;
        const bestPaceGlobal = gamificationData.bestPace;

        let recordRecienteHTML;
        if (recordReciente) {
          const paceStr = recordReciente.distanciaKm > 0 ? Utils.formatTime((recordReciente.durationMs / recordReciente.distanciaKm), true) : '--:--';
          const fechaStr = new Date(recordReciente.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
          const nombreDist = nombresDistancia[recordReciente.key] || recordReciente.key + ' km';
          recordRecienteHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border-color);">
              <div>
                <div style="font-size:10px; letter-spacing:0.5px; text-transform:uppercase; color:var(--text-secondary); margin-bottom:2px;">🕓 Marca más reciente</div>
                <div style="font-size:14px; font-weight:600;">${nombreDist}</div>
                <div style="font-size:10px; color:var(--text-secondary);">${fechaStr} · ${paceStr}/km</div>
              </div>
              <strong style="font-size:16px; color:var(--gold);">${Utils.formatTime(recordReciente.durationMs, true)}</strong>
            </div>`;
        } else {
          recordRecienteHTML = '<p style="text-align:center; font-size:12px; color:var(--text-secondary);">Corre cerca de 1, 5, 10 km, media o maratón para empezar a registrar marcas por distancia.</p>';
        }

        html += `
          <div class="records-card" onclick="Profile.abrirModalRecords()" role="button" tabindex="0" style="margin-top:16px; border:1px solid var(--border-color); border-radius:16px; padding:16px 20px; background:var(--bg-secondary); cursor:pointer;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary);">🏆 Récords personales</div>
            </div>
            <div style="display:flex; justify-content:space-between; gap:8px; text-align:center; margin-bottom:16px;">
              ${this._renderEstadisticasRecords(bestStreak, maxDistSingle, bestPaceGlobal)}
            </div>
            ${recordRecienteHTML}
          </div>
        `;
      }

      // MIS ÚLTIMOS ENTRENAMIENTOS: el contenido real (incluidos los
      // mini-mapas Leaflet ya cargados) NO va dentro de este `html` que se
      // vuelca entero en el contenedor. En su lugar dejamos aquí solo un
      // hueco vacío con id fijo; el contenido de verdad se gestiona aparte
      // en _actualizarMisEntrenamientos(), que solo toca en el DOM las
      // entradas que de verdad cambian (nuevas / caídas del top-5). Así,
      // cambiar la bio, la zapatilla, la foto o el nivel (cosas que antes
      // forzaban `cargarPerfil(true)` y por tanto un `innerHTML` completo)
      // ya no destruye ni recarga los mapas GPS de sesiones que no han
      // cambiado.
      html += '<div id="misEntrenamientosWrapper"></div>';

      // Si ya existía un wrapper con mapas ya inicializados, lo guardamos
      // para reinsertarlo tal cual (sin pasar por innerHTML) después de
      // repintar el resto del perfil.
      const wrapperPrevio = document.getElementById('misEntrenamientosWrapper');

      // Si ya se pintó desde caché (forceRefresh=false) y el HTML recién
      // obtenido de Firestore es idéntico, no se vuelve a escribir el DOM.
      // Antes se sobreescribía SIEMPRE, destruyendo y recreando el <img>
      // del avatar en cada entrada a la pestaña Perfil, lo que causaba el
      // parpadeo de la foto aunque la imagen fuera exactamente la misma.
      const sinCambios = htmlCache !== null && htmlCache === html;
      if (!sinCambios) {
        // Si había un wrapper de entrenamientos con mapas ya inicializados,
        // lo sacamos del DOM ANTES del innerHTML (que si no, lo destruiría
        // junto con los mapas Leaflet que contiene) y lo guardamos para
        // reinsertarlo tal cual justo después.
        if (wrapperPrevio) wrapperPrevio.remove();
        container.innerHTML = html;
        const nuevoSlot = document.getElementById('misEntrenamientosWrapper');
        if (wrapperPrevio && nuevoSlot) {
          nuevoSlot.replaceWith(wrapperPrevio);
        }
      }
      console.timeEnd('cargarPerfil');

      localStorage.setItem(cacheKey, JSON.stringify({ html, timestamp: Date.now() }));

      // Reconciliación de "Mis últimos entrenamientos": SIEMPRE se ejecuta
      // (cambie o no el resto del perfil), pero solo toca en el DOM las
      // entradas que de verdad han cambiado. Las que siguen en el top-5 se
      // quedan exactamente como estaban -> su mini-mapa GPS, una vez
      // cargado tras finalizar la sesión, no se vuelve a tocar ni recargar
      // hasta que 5 sesiones más nuevas la saquen de la lista.
      this._actualizarMisEntrenamientos().catch(e => console.warn('Error actualizando mis entrenamientos:', e));

      // 🔥 FIX "Entrenado por": el bloque #entrenadoPorContainer (fuera de
      // perfilContainer, en index.html) solo se rellenaba desde el listener
      // en tiempo real de app.js cuando CAMBIABA la lista de entrenadores,
      // así que al abrir la app o el perfil con un entrenador ya aceptado
      // quedaba vacío. Se pinta aquí siempre, cambie o no el HTML del perfil.
      if (window.Friends && Friends.cargarEntrenadoPor) {
        Friends.cargarEntrenadoPor().catch(e => console.warn('Error cargando entrenado por:', e));
      }

      // Los listeners se enganchan SIEMPRE, cambie o no el HTML: si no
      // cambia, el contenido pintado al instante desde caché (más arriba,
      // forceRefresh=false) nunca había tenido listeners enganchados, así
      // que saltárselo aquí dejaba los botones muertos (cambiar zapatilla,
      // historial, dar/ver "me gusta", abrir el mapa GPS...).
      setTimeout(() => {
        // Un solo listener delegado en el contenedor estable, enganchado
        // UNA SOLA VEZ (guardado con un flag), en vez de un listener por
        // cada botón cada vez que se repinta. El patrón anterior
        // (removeEventListener(fn) + addEventListener(fn.bind(this))) no
        // funcionaba de verdad: bind() crea una función nueva cada vez, así
        // que removeEventListener nunca encontraba nada que quitar y los
        // listeners se iban acumulando en los mismos botones cada vez que
        // se volvía a Perfil sin que cambiaran los datos (por el atajo de
        // "sin cambios" que evita repintar el HTML). Con varios listeners
        // apilados, un solo toque podía disparar el mismo borrado o "me
        // gusta" varias veces seguidas.
        if (!container.dataset.delegatedListenersBound) {
          container.dataset.delegatedListenersBound = '1';
          container.addEventListener('click', (e) => {
            const deleteBtn = e.target.closest('.wall-delete-btn-profile');
            if (deleteBtn) { this._handleDeleteClickProfile(deleteBtn, e); return; }
            const likeBtn = e.target.closest('.wall-like-btn');
            if (likeBtn) { this._handleLikeClickProfile(likeBtn, e); return; }
            const badgeIcon = e.target.closest('.badge-icon');
            if (badgeIcon) { this._mostrarModalInsignias(); return; }
            const wallItem = e.target.closest('.wall-item');
            if (wallItem) { this._handleItemClickProfile(wallItem, e); return; }
          });
        }
        const changeBtn = document.getElementById('changeShoeBtn');
        if (changeBtn) changeBtn.onclick = () => this._mostrarModalCambiarZapatilla();
        const historyBtn = document.getElementById('historyShoeBtn');
        if (historyBtn) historyBtn.onclick = () => this._mostrarModalHistorial();
      }, 0);

    } catch (error) {
      console.error('Error cargando perfil:', error);
      if (container && !htmlCache) container.innerHTML = '<p style="text-align:center; color:var(--zone-5);">Error al cargar perfil</p>';
      // 🔥 FIX: si había caché y el recálculo de fondo falla aquí, antes
      // se quedaba tal cual (sin error visible, pero también sin corregir
      // la píldora PREMIUM/STANDARD si el valor real ya no coincidía con
      // el que llevaba cocinado esa caché). Se corrige igualmente.
      if (container && htmlCache) {
        const badgeFallback = document.getElementById('perfilPlanBadge');
        if (badgeFallback) badgeFallback.textContent = AppState.isPremium ? 'PREMIUM' : 'STANDARD';
      }
    }
  },

  // Construye el HTML de UNA sola entrada de "Mis últimos entrenamientos"
  // (con su mini-mapa GPS si tiene). Extraído a su propia función para
  // poder reutilizarlo tanto en el primer pintado como al añadir una
  // entrada nueva sin tocar las demás.
  _renderEntrenamientoItemHTML(entryId, entry) {
    if (window.ShareCard) ShareCard.registrar(entryId, entry); // para el botón COMPARTIR (share-card.js)
    let fecha = '—', hora = '';
    try {
      if (entry.timestamp) {
        let dateObj = entry.timestamp.toDate ? entry.timestamp.toDate() : new Date(entry.timestamp);
        fecha = dateObj.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
        hora = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
    } catch (_) {}

    const likeCount = Number(entry.likeCount) || 0;
    // 🔥 FIX: en el Muro, un "me gusta" sin leer se marca con un puntito
    // rojo (.like-new-dot) sobre el botón de like -- aquí, en "Mis
    // últimos entrenamientos" (Perfil), nunca se calculaba ni se pintaba,
    // así que aunque llegaras a la tarjeta correcta (por la notificación
    // de Comunidad o navegando a mano) no había ninguna marca visual que
    // dijera "este es el que tiene el like nuevo". Mismo cálculo que en
    // wall.js: likeCount - likesLeidos.
    const likesNuevos = Math.max(0, likeCount - (Number(entry.likesLeidos) || 0));
    const dotNuevoLike = likesNuevos > 0
      ? `<span class="like-new-dot" style="position:absolute; top:2px; right:2px; width:9px; height:9px; border-radius:50%; background:#e74c3c; border:2px solid var(--bg-secondary);"></span>`
      : '';

    // Estas entradas son SIEMPRE del propio usuario (su pestaña Perfil), así
    // que el color de nivel es el suyo -- se lee de localStorage (lo
    // mantiene al día Gamification.applyNotificationColor en cada carga del
    // dashboard) para no tener que hacer esta función async solo por esto.
    const nivelPropio = parseInt(localStorage.getItem('ri5_lastLevel'), 10) || 1;
    const colorNivelPropio = Gamification.getColorByLevel(nivelPropio);
    // Son siempre mis entrenamientos: se usa mi foto de perfil actual y no la copia guardada en cada publicación, que puede tardar en
    // actualizarse (o tener un enlace antiguo que ya no carga) tras cambiar la foto.
    const fotoPropia = AppState.currentUserData?.profile?.photoURL || entry.photoURL;
    const avatarHTML = fotoPropia
      ? `<img src="${Utils.escapeHTML(fotoPropia)}" class="wall-avatar" style="object-fit:cover; border:2px solid ${colorNivelPropio};" onerror="Utils.avatarFallback(this)">`
      : `<div class="wall-avatar" style="background:var(--bg-secondary);display:flex;align-items:center;justify-content:center;border:2px solid ${colorNivelPropio};">👤</div>`;

    let tipoEmoji = '';
    switch (entry.trainingType) {
      case 'rodaje':   tipoEmoji = '🏃‍♂️'; break;
      case 'tempo':    tipoEmoji = '⚡';    break;
      case 'series':   tipoEmoji = '🔁';    break;
      case 'test':     tipoEmoji = '🎯';    break;
      case 'largo':    tipoEmoji = '📏';    break;
      case 'strength': tipoEmoji = '💪';    break;
      case 'caminar':  tipoEmoji = '🚶';    break;
      default:         tipoEmoji = '🏃';
    }

    const usernameFormatted = Utils.capitalizeUsername(entry.username || 'Usuario');
    const esFuerza = entry.trainingType === 'strength';
    const duracion  = Number(entry.duration) || 0;
    const distancia = isFinite(Number(entry.distancia)) ? Number(entry.distancia).toFixed(2) : '0.00';
    const tss       = Number(entry.tss) || 0;
    const calorias  = Number(entry.calorias) || 0;
    const zone      = esFuerza ? '' : (entry.zone || '');
    const trainingName = entry.trainingName || '';

    const tipoMostrado = trainingName
      ? Utils.escapeHTML(trainingName).toUpperCase()
      : Utils.escapeHTML(String(entry.trainingType || 'ENTRENO')).toUpperCase();

    const colorZona = (typeof Wall !== 'undefined' && Wall._colorZona) ? Wall._colorZona(zone) : null;

    const gpsBadge = entry.hasGPS
      ? `<span class="ri5-gps-pill" style="font-size:10px; font-weight:600; letter-spacing:1px; color:var(--gold); background:rgba(192,160,96,0.12); border:1px solid rgba(192,160,96,0.3); border-radius:20px; padding:2px 8px; margin-left:6px;"><span style="position:relative; top:1px;">GPS</span></span>`
      : '';

    let miniMapHTML = '';
    if (entry.hasGPS && Array.isArray(entry.trackPoints) && entry.trackPoints.length >= 2) {
      const tapId = `miniMapTapProfile_${entryId}`;
      let miniaturaHTML;
      if (window.Wall && Wall.snapshotValido && Wall.snapshotValido(entry)) {
        // Imagen real del mapa (calles, teselas), capturada UNA vez desde
        // el mini-mapa Leaflet del Muro y cacheada en el propio documento
        // de globalFeed (ver wall.js: _capturarYCachearMiniMapa). Es la
        // MISMA imagen que se ve en el Muro -- aquí no se inicializa
        // Leaflet para nada, así que no puede sufrir los problemas de
        // tamaño/orientación de un mapa en vivo.
        miniaturaHTML = `<img src="${entry.mapSnapshot}" style="height:100%; width:100%; object-fit:cover; display:block;">`;
      } else {
        // Todavía no existe imagen cacheada (p.ej. sesión recién creada:
        // el Muro aún no la ha visitado ni una vez para generarla, o
        // sincronizada desde otro dispositivo). Mientras tanto, dibujo
        // esquemático de la ruta leído de localStorage o generado al
        // vuelo con los mismos trackPoints -- sin Leaflet, sin red, sin
        // esperas, para que nunca se vea vacío.
        let svgRuta = null;
        try { svgRuta = localStorage.getItem(`mapaEstatico_${entryId}`); } catch (e) {}
        if (!svgRuta && window.GPSTracker && typeof GPSTracker.renderTrackSVG === 'function') {
          svgRuta = GPSTracker.renderTrackSVG(entry.trackPoints, 400, 130, entry.trackZonas);
          if (svgRuta) { try { localStorage.setItem(`mapaEstatico_${entryId}`, svgRuta); } catch (e) {} }
        }
        miniaturaHTML = svgRuta || '';
      }
      // Antes había una píldora "🗺 VER RECORRIDO" superpuesta sobre el
      // track, aunque ya no hacía falta: la capa transparente de abajo
      // (tapId) cubre TODA la ventana del mapa (inset:0) y ya abre el
      // visor al tocar en cualquier punto. Se quita el texto/píldora y se
      // deja solo la miniatura + la capa de toque.
      miniMapHTML = `
        <div style="margin-top:10px; border-radius:14px; overflow:hidden; border:1px solid var(--border-color); position:relative; height:130px;">
          <div id="miniMapProfile_${entryId}" class="gps-minimap-static" data-entry-id="${entryId}" style="height:100%; width:100%; background:var(--stat-bg);">${miniaturaHTML}</div>
          <div id="${tapId}" style="position:absolute; inset:0; z-index:5; cursor:pointer; background:transparent;"></div>
        </div>
      `;
    }

    return `
      <div class="wall-item" data-entry-id="${entryId}" style="margin-bottom:16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <div style="display:flex; align-items:center; gap:12px;">
            ${avatarHTML}
            <div>
              <div class="wall-username">${Utils.escapeHTML(usernameFormatted)}${Utils.pillEntrenador(entry)}</div>
              <div class="wall-fecha">${fecha} · ${hora}</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:4px;">
            <button class="wall-like-btn" data-entry-id="${entryId}" style="position:relative; background:transparent; border:none; padding:6px 12px; border-radius:14px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; font-size:14px; color:var(--text-secondary); transition:all 0.2s ease;">
              ❤️ <span class="like-count">${likeCount}</span>${dotNuevoLike}
            </button>
            <button type="button" class="ri5-share-btn" title="Compartir entrenamiento" aria-label="Compartir entrenamiento" onclick="ShareCard.abrirPorId('${entryId}')" style="background:transparent; border:none; padding:0;"></button>
            <button class="wall-delete-btn-profile" data-entry-id="${entryId}" title="Eliminar entrenamiento" style="background:transparent; border:none; padding:6px 8px; border-radius:14px; cursor:pointer; font-size:14px; color:var(--text-secondary); transition:all 0.2s ease;">
              🗑️
            </button>
          </div>
        </div>
        <div style="border:1px solid var(--border-color); border-radius:14px; padding:14px; text-align:center; background:var(--bg-primary); margin-top:4px;">
          <div style="font-size:14px; font-weight:500; margin-bottom:10px; display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:4px;">
            ${tipoEmoji} ${tipoMostrado}${gpsBadge}
          </div>
          <div style="display:flex; justify-content:${esFuerza ? 'center' : 'space-around'}; align-items:center; gap:${esFuerza ? '28px' : '8px'}; color:var(--text-secondary); font-size:14px; margin-bottom:6px;">
            <span>⏱️ ${duracion}'</span>
            ${esFuerza
              ? (calorias > 0 ? `<span>🔥 ${calorias} kcal</span>` : '')
              : `<span>📏 ${distancia} km</span><span>⚡ ${tss} TSS</span>`}
          </div>
          <div style="color:var(--text-secondary); font-size:12px; display:flex; justify-content:center; align-items:center; gap:12px; margin-top:4px;">
            ${zone ? `<span style="color:${colorZona}; font-weight:500;">🔥 ${Utils.escapeHTML(zone)}</span>` : ''}
            ${(typeof Wall !== 'undefined' && Wall._sensacionHTML) ? Wall._sensacionHTML(entry) : ''}
            ${hora ? `<span>🕒 ${hora}</span>` : ''}
          </div>
          ${miniMapHTML}
        </div>
      </div>
    `;
  },

  // La miniatura del recorrido ya viene pintada como parte del HTML de la
  // entrada (SVG estático leído de localStorage o generado al vuelo desde
  // trackPoints, ver _renderEntrenamientoItemHTML): no hay ningún mapa
  // Leaflet que crear ni esperar aquí. Lo único que sigue haciendo falta
  // es enganchar el toque para abrir el visor interactivo real
  // (GPSTrackViewer), que sigue usando Leaflet pero solo se carga bajo
  // demanda cuando el usuario realmente lo abre, no al ver el perfil.
  _vincularToqueEntrada(entryId, entry) {
    if (!entry || !entry.hasGPS || !Array.isArray(entry.trackPoints) || entry.trackPoints.length < 2) return;
    const tapId = `miniMapTapProfile_${entryId}`;

    // Miniatura = MISMO mapa que el Muro (zoom fijo centrado en la llegada, sin dibujar el
    // track completo). Si todavía no hay imagen cacheada (mapSnapshot), en vez de quedarse con
    // el dibujo esquemático (SVG gris) se crea el mini-mapa Leaflet del Muro, que además
    // cachea la imagen en globalFeed para las próximas veces. Solo si el contenedor está
    // visible (Leaflet mide mal sobre un display:none); si no, queda el SVG y se reintenta
    // en la siguiente llamada.
    const miniEl = document.getElementById(`miniMapProfile_${entryId}`);
    const yaTieneImagen = window.Wall && Wall.snapshotValido && Wall.snapshotValido(entry);
    if (miniEl && !yaTieneImagen && !miniEl.dataset.mapaLive && miniEl.offsetParent !== null
        && window.Wall && typeof Wall._crearMiniMapa === 'function') {
      miniEl.dataset.mapaLive = '1';
      Wall._crearMiniMapa(miniEl.id, entry.trackPoints, entryId, true).then(map => {
        // Que el Muro no destruya este mapa al salir de su pestaña (Wall.maps solo es suyo)
        if (map && Array.isArray(Wall.maps)) {
          const i = Wall.maps.indexOf(map);
          if (i >= 0) Wall.maps.splice(i, 1);
        }
        if (!map) delete miniEl.dataset.mapaLive;
      }).catch(() => { delete miniEl.dataset.mapaLive; });
    }

    const tapOverlay = document.getElementById(tapId);
    if (tapOverlay && !tapOverlay.dataset.bound) {
      tapOverlay.dataset.bound = '1';
      // Click normal, NO Utils.bindTap: bindTap llama a e.preventDefault()
      // en su touchend, y eso deja "pegado" el :active de .wall-item
      // (scale 0.96) en móvil justo antes de abrir el visor, dando la
      // sensación de que la tarjeta se encoge y rebota. Mismo arreglo que
      // ya se aplicó en el Muro (ver wall.js) para este mismo síntoma.
      tapOverlay.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.GPSTrackViewer) GPSTrackViewer.open(entry);
      });
    }
  },

  _vincularToqueTodasLasEntradas() {
    Object.keys(this._gpsEntries || {}).forEach(entryId => {
      this._vincularToqueEntrada(entryId, this._gpsEntries[entryId]);
    });
  },


  // Reconciliación por entrada de "Mis últimos entrenamientos": trae el
  // top-5 real de Firestore y actualiza el DOM tocando SOLO lo que cambió.
  // - Entradas nuevas (sesión recién completada): se crean y se insertan
  //   arriba del todo.
  // - Entradas que ya no están en el top-5 (las desplazó una más nueva):
  //   se eliminan.
  // - Entradas que siguen en el top-5: NO SE TOCAN (su <div> y su mapa
  //   Leaflet ya inicializado se quedan exactamente como estaban); solo se
  //   actualiza el contador de "me gusta" con un parche puntual de texto,
  //   sin recrear nada más. Así el mapa, una vez cargado al finalizar la
  //   sesión, no se vuelve a recargar nunca hasta que la propia entrada
  //   desaparezca de la lista.
  //
  // EN VIVO (v10.21): antes el top-5 se leía UNA vez con get() al abrir el Perfil. Al terminar una sesión con GPS, el
  // documento del feed se crea primero (calendar.js) y el track se le añade un instante después (gps-tracker.js), así que
  // la tarjeta salía SIN mapa y no se corregía nunca (el Muro sí, porque escucha en vivo). Ahora un listener sobre esas
  // 5 entradas aplica cada cambio (el track que llega, los «me gusta», la imagen del mapa) al momento. Sin cambios no cuesta
  // nada; al volver a abrir el Perfil se reutiliza el último estado sin pedir nada.
  _misEntrenListener: null,
  _misEntrenUid: null,
  _misEntrenSnapshot: null,

  _iniciarListenerMisEntrenamientos() {
    const uid = AppState.currentUserId;
    if (!uid) return;
    if (this._misEntrenListener && this._misEntrenUid === uid) return;
    this.detenerListenerMisEntrenamientos();
    this._misEntrenUid = uid;
    this._misEntrenListener = firebaseServices.db
      .collection('globalFeed')
      .where('userId', '==', uid)
      .orderBy('timestamp', 'desc')
      .limit(5)
      .onSnapshot((snapshot) => {
        this._misEntrenSnapshot = snapshot;
        this._reconciliarMisEntrenamientos(snapshot);
      }, (error) => {
        console.warn('Error escuchando mis últimos entrenamientos:', error);
        this._misEntrenListener = null;
      });
  },

  detenerListenerMisEntrenamientos() {
    if (this._misEntrenListener) {
      try { this._misEntrenListener(); } catch (e) {}
      this._misEntrenListener = null;
    }
    this._misEntrenUid = null;
    this._misEntrenSnapshot = null;
  },

  async _actualizarMisEntrenamientos() {
    if (!AppState.currentUserId) return;
    if (this._misEntrenListener && this._misEntrenUid === AppState.currentUserId) {
      // Ya hay listener: si el hueco del Perfil es nuevo, se rellena con lo último recibido, sin pedir nada.
      if (this._misEntrenSnapshot) this._reconciliarMisEntrenamientos(this._misEntrenSnapshot);
      return;
    }
    this._iniciarListenerMisEntrenamientos();
  },

  _reconciliarMisEntrenamientos(snapshot) {
    const wrapper = document.getElementById('misEntrenamientosWrapper');
    if (!wrapper || !AppState.currentUserId) return;

    if (snapshot.empty) {
      if (!wrapper.dataset.vacio) {
        wrapper.dataset.vacio = '1';
        delete wrapper.dataset.inicializado;
        wrapper.innerHTML = `<div style="margin-top:24px; margin-bottom:24px; background:var(--bg-secondary); border-radius:16px; padding:16px; text-align:center;">
          <h3 style="margin-top:0; margin-bottom:8px;">📋 MIS ÚLTIMOS ENTRENAMIENTOS</h3>
          <p style="font-size:14px;">Aún no has compartido ningún entrenamiento.<br>Completa sesiones en la pestaña PLAN y márcalas como realizadas.</p>
        </div>`;
      }
      this._gpsEntries = {};
      return;
    }
    wrapper.dataset.vacio = '';

    const entriesNuevas = {};
    const ordenNuevo = [];
    snapshot.docs.forEach(doc => {
      const entry = doc.data();
      entriesNuevas[doc.id] = entry;
      ordenNuevo.push(doc.id);
      if (entry.hasGPS && entry.trackPoints) this._gpsEntries[doc.id] = { ...entry, id: doc.id };
    });

    // Primera vez que hay datos: construir la estructura (título + lista)
    // desde cero.
    if (!wrapper.dataset.inicializado) {
      wrapper.dataset.inicializado = '1';
      let itemsHTML = '';
      ordenNuevo.forEach(entryId => {
        itemsHTML += this._renderEntrenamientoItemHTML(entryId, entriesNuevas[entryId]);
      });
      wrapper.innerHTML = `
        <div class="mis-entrenamentos-section" style="margin-top:24px; margin-bottom:24px; background:var(--bg-secondary); border-radius:16px; padding:16px;">
          <h3 style="margin-top:0; margin-bottom:16px; text-align:left; font-size:20px;">📋 MIS ÚLTIMOS ENTRENAMIENTOS</h3>
          <div id="listaMisEntrenamientos"></div>
        </div>
      `;
      const lista = document.getElementById('listaMisEntrenamientos');
      lista.innerHTML = itemsHTML;
      this._vincularToqueTodasLasEntradas();
      this._asegurarBotonHistorialCompleto();
      return;
    }

    // Reconciliación incremental sobre la lista ya existente.
    const lista = document.getElementById('listaMisEntrenamientos');
    if (!lista) return;
    this._asegurarBotonHistorialCompleto();
    const existentes = Array.from(lista.children).map(el => el.dataset.entryId);

    // 1) Quitar las que ya no están en el top-5 (las desplazaron otras
    //    más nuevas). También se borra su miniatura cacheada: ya no hace
    //    falta y así localStorage no crece sin límite con el tiempo.
    existentes.forEach(entryId => {
      if (!ordenNuevo.includes(entryId)) {
        const el = lista.querySelector(`[data-entry-id="${entryId}"]`);
        if (el) el.remove();
        delete this._gpsEntries[entryId];
        try { localStorage.removeItem(`mapaEstatico_${entryId}`); } catch (e) {}
      }
    });

    // 2) Insertar las nuevas y REORDENAR toda la lista para que siga
    //    exactamente el orden que devuelve el servidor (más reciente
    //    arriba, más antigua abajo). Antes las entradas "nuevas" (id no
    //    presente aún en el DOM) se insertaban siempre arriba del todo,
    //    asumiendo que "nueva" = "sesión recién completada". Pero tras
    //    BORRAR una sesión de en medio (p.ej. la 3ª), el hueco en el
    //    top-5 lo rellena la que antes era la 6ª -- una sesión MÁS
    //    ANTIGUA que las que ya estaban, no más nueva -- y aun así se
    //    insertaba arriba, rompiendo el orden cronológico.
    //    appendChild sobre un nodo que YA es hijo de `lista` simplemente
    //    lo mueve a su nueva posición sin recrearlo (conserva su mini-mapa
    //    ya inicializado); sobre un id nuevo, crea el nodo y lo añade.
    ordenNuevo.forEach(entryId => {
      let el = lista.querySelector(`[data-entry-id="${entryId}"]`);
      if (!el) {
        const div = document.createElement('div');
        div.innerHTML = this._renderEntrenamientoItemHTML(entryId, entriesNuevas[entryId]).trim();
        el = div.firstElementChild;
      } else {
        // La tarjeta ya estaba, pero SIN mapa, y ahora la entrada ya trae el track (el GPS lo añade justo después de crearla):
        // se sustituye por una tarjeta nueva, que ya incluye el mapa.
        const entryAhora = entriesNuevas[entryId];
        const debeTenerMapa = entryAhora.hasGPS && Array.isArray(entryAhora.trackPoints) && entryAhora.trackPoints.length >= 2;
        if (debeTenerMapa && !el.querySelector('.gps-minimap-static')) {
          const divNuevo = document.createElement('div');
          divNuevo.innerHTML = this._renderEntrenamientoItemHTML(entryId, entryAhora).trim();
          const nuevo = divNuevo.firstElementChild;
          if (nuevo) { el.replaceWith(nuevo); el = nuevo; }
        }
        // La entrada ya estaba en el DOM: si mientras tanto el Muro ha
        // terminado de cachear la imagen real del mapa (mapSnapshot) y
        // esta tarjeta todavía mostraba el dibujo esquemático, se
        // sustituye SOLO la miniatura por la imagen cacheada -- sin
        // recrear el resto de la tarjeta ni perder sus listeners.
        const snapshotNuevo = (window.Wall && Wall.snapshotValido && Wall.snapshotValido(entriesNuevas[entryId])) ? entriesNuevas[entryId].mapSnapshot : null;
        if (snapshotNuevo) {
          const miniatura = el.querySelector('.gps-minimap-static');
          if (miniatura && !miniatura.querySelector('img')) {
            miniatura.innerHTML = `<img src="${snapshotNuevo}" style="height:100%; width:100%; object-fit:cover; display:block;">`;
          }
        }
      }
      lista.appendChild(el);
    });

    // 3) Refrescar el contador de "me gusta" con un parche de texto
    //    puntual (esto no afecta a la miniatura ni a ningún otro nodo de
    //    la entrada, tanto si el nodo es antiguo como recién creado).
    ordenNuevo.forEach(entryId => {
      const entry = entriesNuevas[entryId];
      const el = lista.querySelector(`[data-entry-id="${entryId}"]`);
      if (!el || !entry) return;
      const likeSpan = el.querySelector('.like-count');
      const likeCountNuevo = String(Number(entry.likeCount) || 0);
      if (likeSpan && likeSpan.textContent !== likeCountNuevo) {
        likeSpan.textContent = likeCountNuevo;
      }
      // 🔥 Mismo puntito rojo que en la creación de la tarjeta (ver
      // _renderEntrenamientoItemHTML), pero recalculado en caliente: si
      // llega un like nuevo mientras la pantalla ya está abierta, aparece
      // sin necesidad de recargar; si se marca como leído (p.ej. al abrir
      // "quién dio like" desde el Muro), desaparece igual de al momento.
      const likeBtn = el.querySelector('.wall-like-btn');
      if (likeBtn) {
        const likesNuevosAhora = Math.max(0, (Number(entry.likeCount) || 0) - (Number(entry.likesLeidos) || 0));
        let dot = likeBtn.querySelector('.like-new-dot');
        if (likesNuevosAhora > 0 && !dot) {
          likeBtn.insertAdjacentHTML('beforeend', `<span class="like-new-dot" style="position:absolute; top:2px; right:2px; width:9px; height:9px; border-radius:50%; background:#e74c3c; border:2px solid var(--bg-secondary);"></span>`);
        } else if (likesNuevosAhora <= 0 && dot) {
          dot.remove();
        }
      }
    });

    // Solo hace falta enganchar el toque de las entradas nuevas; las que
    // ya estaban no necesitan nada más (su miniatura ya está pintada).
    this._vincularToqueTodasLasEntradas();
  },

  _handleItemClickProfile(item, e) {
    if (e.target.closest('.wall-like-btn') || e.target.closest('.wall-delete-btn-profile') || e.target.closest('.ri5-share-btn')) return;
    const entryId = item.dataset.entryId;
    if (entryId) this._mostrarLikesDeEntrenamiento(entryId);
  },

  _handleLikeClickProfile(btn, e) {
    e.stopPropagation();
    const entryId = btn.dataset.entryId;
    if (entryId) this._mostrarLikesDeEntrenamiento(entryId);
  },

  async _handleDeleteClickProfile(btn, e) {
    e.stopPropagation();
    const entryId = btn.dataset.entryId;
    if (!entryId || !AppState.currentUserId) return;
    // 🔥 Texto corto (antes un párrafo de 6 ideas que nadie leía) y con el modal propio de la app en vez del confirm() nativo.
    const okEliminar = await Utils.confirm(
      'ELIMINAR ENTRENAMIENTO',
      'Se borrará de tu perfil y del muro, y se restarán sus km, XP e insignias. No se puede deshacer.'
    );
    if (!okEliminar) return;
    try {
      // Leer el documento ANTES de borrarlo: necesitamos planId/sesionIndex
      // para poder limpiar también la referencia en el plan (wallEntryId) y
      // desmarcar la sesión como realizada. Antes esto no se hacía, así que
      // el plan se quedaba apuntando a una entrada ya borrada y la sesión
      // seguía figurando como "hecha" en el calendario, sin datos reales
      // detrás — un estado inconsistente.
      const entryDoc = await firebaseServices.db.collection('globalFeed').doc(entryId).get();
      const entryData = entryDoc.exists ? entryDoc.data() : null;

      await firebaseServices.db.collection('globalFeed').doc(entryId).delete();

      // Quitarlo del DOM y avisar YA MISMO: lo que de verdad importa (el
      // borrado) ya ha ocurrido. Antes el aviso esperaba a que terminara
      // también todo lo de abajo (desmarcar en el plan, buscar la sesión
      // anterior para "última sesión", revertir gamificación...), una
      // cadena de varias llamadas a la nube una detrás de otra, y eso
      // hacía que el aviso tardase en aparecer mucho más de lo que
      // realmente hacía falta.
      const item = document.querySelector(`.wall-item[data-entry-id="${entryId}"]`);
      if (item) item.remove();
      delete this._gpsEntries[entryId];
      try { localStorage.removeItem(`mapaEstatico_${entryId}`); } catch (e) {}
      if (AppState.currentUserId) {
        localStorage.removeItem(`perfil_${AppState.currentUserId}`);
      }
      Utils.showToast('🗑️ Entrenamiento eliminado', 'success');

      if (entryData && entryData.planId && entryData.sesionIndex !== undefined && entryData.sesionIndex !== null) {
        try {
          const planRef = firebaseServices.db
            .collection('users').doc(AppState.currentUserId)
            .collection('planes').doc(entryData.planId);
          await planRef.update({
            [`wallEntryId.${entryData.sesionIndex}`]: firebaseServices.FieldValue.delete(),
            [`sesionesRealizadas.${entryData.sesionIndex}`]: firebaseServices.FieldValue.delete(),
            // 🔥 Todo vuelve a como estaba antes de marcarla: también su calificación (feedback) y la ruta GPS.
            [`feedback.${entryData.sesionIndex}`]: firebaseServices.FieldValue.delete(),
            [`gpsTrack.${entryData.sesionIndex}`]: firebaseServices.FieldValue.delete()
          });
          // Si es el plan que se está viendo ahora mismo, refrescar también
          // el estado en memoria para que el calendario lo refleje al
          // instante si el usuario va a la pestaña Plan.
          if (AppState.planActualId === entryData.planId && AppState.sesionesRealizadas) {
            delete AppState.sesionesRealizadas[entryData.sesionIndex];
            if (AppState.feedbackSesiones) delete AppState.feedbackSesiones[entryData.sesionIndex];
            // Antes solo se actualizaba el dato en memoria, pero nadie le
            // decía a la cuadrícula del calendario que se volviera a
            // dibujar -- así que si tenías el Plan abierto (o volvías a él
            // sin recargar la app entera), el día seguía viéndose en verde
            // como "realizado" aunque ya no lo estuviera.
            if (window.PlanGenerator && typeof PlanGenerator.renderizarMes === 'function') {
              PlanGenerator.renderizarMes();
            }
          }
        } catch (planErr) {
          console.warn('No se pudo desmarcar la sesión en el plan (el entrenamiento sí se borró):', planErr);
        }
      }

      // 🔥 v10.14: si se editó en profundidad al marcarla, la sesión del plan vuelve a lo planificado.
      if (entryData && entryData.planId && entryData.sesionIndex !== undefined && entryData.sesionIndex !== null
          && window.PlanGenerator && typeof PlanGenerator._restaurarSesionOriginal === 'function') {
        await PlanGenerator._restaurarSesionOriginal(entryData.planId, entryData.sesionIndex);
      }

      // 🔥 Ruta GPS guardada y cachés locales de esta sesión (mismo limpiado que al desmarcar desde el calendario).
      if (entryData && window.PlanGenerator && typeof PlanGenerator.limpiarRastroDeEntrada === 'function') {
        await PlanGenerator.limpiarRastroDeEntrada(entryId, entryData, entryData.planId, entryData.sesionIndex);
      }

      // 🔥 Sesión extra de hoy (doble sesión): el día del calendario deja de estar pintado como doble.
      if (entryData && entryData.sesionExtra && window.PlanGenerator && typeof PlanGenerator.revertirDiaDobleDeEntrada === 'function') {
        await PlanGenerator.revertirDiaDobleDeEntrada(entryData);
      }

      // Si la entrada borrada era justo la que estaba guardada como
      // "última sesión" (Inicio), hay que actualizarla: o bien a la
      // siguiente más reciente que quede, o a "ninguna" si no queda
      // ninguna. Antes se quedaba apuntando para siempre a algo ya
      // borrado -- por eso "última sesión" no cambiaba al borrar aunque
      // los km de la semana sí se descontaran bien.
      try {
        const eraUltimaSesion = AppState.currentUserData?.ultimaSesion?.entryId === entryId;
        if (eraUltimaSesion) {
          let nuevaUltima = null;
          try {
            let siguienteSnap;
            try {
              siguienteSnap = await firebaseServices.db
                .collection('globalFeed')
                .where('userId', '==', AppState.currentUserId)
                .orderBy('timestamp', 'desc')
                .limit(1)
                .get();
            } catch (indexErr) {
              // Respaldo si falta el índice compuesto userId+timestamp:
              // traer varias y quedarse con la más reciente en el navegador.
              const fallbackSnap = await firebaseServices.db
                .collection('globalFeed')
                .where('userId', '==', AppState.currentUserId)
                .limit(20)
                .get();
              let masReciente = null, fechaMasReciente = null;
              fallbackSnap.forEach(doc => {
                const d = doc.data();
                const fecha = d.timestamp?.toDate ? d.timestamp.toDate() : new Date(d.timestamp);
                if (!fechaMasReciente || fecha > fechaMasReciente) {
                  fechaMasReciente = fecha;
                  masReciente = doc;
                }
              });
              siguienteSnap = { empty: !masReciente, docs: masReciente ? [masReciente] : [] };
            }
            if (!siguienteSnap.empty) {
              const doc = siguienteSnap.docs[0];
              nuevaUltima = { ...doc.data(), entryId: doc.id };
            }
          } catch (queryErr) {
            console.warn('No se pudo buscar la sesión anterior para "última sesión":', queryErr);
          }
          await firebaseServices.db.collection('users').doc(AppState.currentUserId).update({
            ultimaSesion: nuevaUltima || firebaseServices.FieldValue.delete()
          });
          if (AppState.currentUserData) {
            AppState.currentUserData.ultimaSesion = nuevaUltima || null;
          }
          if (typeof window.actualizarUltimaSesionDashboard === 'function') {
            if (!nuevaUltima) {
              const ultEl = document.getElementById('dashboardUltimaSesionContent');
              if (ultEl) ultEl.innerHTML = 'Sin sesiones registradas aún.';
            } else {
              window.actualizarUltimaSesionDashboard();
            }
          }
        }
      } catch (ultimaErr) {
        console.warn('No se pudo sincronizar "última sesión" (el entrenamiento sí se borró):', ultimaErr);
      }
      if (typeof window.actualizarEstaSemanaDashboard === 'function') {
        window.actualizarEstaSemanaDashboard();
      }
      // Si la sesión borrada era la 'ultimaSesion', arriba se acaba de
      // recalcular (a la siguiente más reciente, o a null). La tarjeta
      // "Carga y recuperación" del dashboard usa ese mismo dato, así que
      // hay que refrescarla aquí también o se quedaría con el TSS/hora de
      // recuperación de la sesión ya borrada.
      if (typeof window.actualizarCargaRecuperacionDashboard === 'function') {
        window.actualizarCargaRecuperacionDashboard();
      }
      // Misma razón: la caché del MODAL de "Carga y recuperación" (TSS
      // total del plan, ACWR, gráfica por semana) también depende de esta
      // sesión y hay que recalcularla, o el modal se abriría con datos ya
      // desactualizados hasta la próxima apertura.
      // El histórico acaba de cambiar: se invalida la caché compartida y se recalculan de verdad la forma física
      // (CTL/ATL/TSB) y las zonas más usadas -- igual que al desmarcar la sesión desde el calendario.
      if (window.PlanGenerator && typeof PlanGenerator.invalidarHistorialGlobalFeed === 'function') {
        PlanGenerator.invalidarHistorialGlobalFeed(AppState.currentUserId);
      }
      if (typeof window.precargarCargaPlan === 'function') {
        window.precargarCargaPlan();
      }
      if (typeof window.cargarFormaFisicaDashboard === 'function') {
        window.cargarFormaFisicaDashboard(true);
      }
      if (typeof window.cargarZonasUsadasDashboard === 'function') {
        window.cargarZonasUsadasDashboard(true);
      }

      // Revertir la gamificación (XP, distancia total, nº de sesiones...)
      // ganada por este entrenamiento. Antes solo se revertía si desmarcabas
      // la sesión desde el propio calendario del plan; borrar desde el
      // perfil dejaba esos puntos "de más" para siempre.
      if (window.Gamification && entryData) {
        try {
          const distanciaRevertir = parseFloat(entryData.gpsDistanceKm || entryData.distancia || 0) || 0;
          const sesionParaRevertir = {
            tipo: entryData.trainingType || 'rodaje',
            duracion: entryData.duration || Math.round((entryData.gpsDurationMs || 0) / 60000) || 0
          };
          // Z4/Z5: los minutos que aportó esta sesión (mismo cálculo que al desmarcar desde el calendario).
          const sumaZona = (z) => (window.PlanGenerator && PlanGenerator._sumarMinutosPorZona)
            ? PlanGenerator._sumarMinutosPorZona(entryData.desglose, z) : 0;
          const metricasRevertir = { distanciaTotal: distanciaRevertir, tssTotal: 0, zone4Minutes: sumaZona('Z4'), zone5Minutes: sumaZona('Z5'),
            // 🔥 v10.14: el XP exacto que dio esta sesión al marcarla (entradas antiguas sin el dato: se estima como siempre)
            ...(Number.isFinite(entryData.xpGanada) ? { xpGanada: entryData.xpGanada } : {}),
            // zapatilla con la que se hizo (para la red de seguridad de km si falla el recálculo)
            ...(entryData.shoeId ? { zapatillaId: entryData.shoeId } : {}) };
          await Gamification.removeSession(AppState.currentUserId, sesionParaRevertir, metricasRevertir, entryData.sesionIndex, entryData.badgesGanadas || []);
        } catch (gamErr) {
          console.warn('No se pudo revertir la gamificación (el entrenamiento sí se borró):', gamErr);
        }
      }

      // Recarga el perfil para reflejar de inmediato la gamificación
      // revertida (XP, nivel, distancia total...), no solo en la próxima
      // visita a la pestaña.
      await this.cargarPerfil(true);
    } catch (error) {
      console.error('Error eliminando entrenamiento:', error);
      Utils.showToast('No se pudo eliminar el entrenamiento', 'error');
    }
  },

  async _mostrarLikesDeEntrenamiento(entryId) {
    if (!entryId) return;
    try {
      if (typeof Wall !== 'undefined' && Wall.showLikesModal) {
        await Wall.showLikesModal(entryId);
      } else {
        const doc = await firebaseServices.db.collection('globalFeed').doc(entryId).get();
        if (!doc.exists) { Utils.showToast('La publicación ya no existe', 'error'); return; }
        const likes = doc.data().likes || [];
        if (likes.length === 0) { Utils.showToast('Nadie ha dado like a esta publicación aún', 'info'); return; }
        const usersData = [];
        for (const uid of likes) {
          const userData = await Storage.getUser(uid);
          const nivel = (typeof Friends !== 'undefined' && Friends.getNivelDirecto) ? await Friends.getNivelDirecto(uid) : 1;
          usersData.push(userData ? { uid, ...userData, nivel } : { uid, username: 'Usuario desconocido', profile: {}, nivel: 1 });
        }
        this._createLikesModal(usersData);
      }
    } catch (error) {
      console.error(error);
      Utils.showToast('Error al cargar los likes', 'error');
    }
  },

  _createLikesModal(users) {
    const existingModal = document.getElementById('likesModalProfile');
    const existingOverlay = document.getElementById('likesModalOverlayProfile');
    if (existingModal) existingModal.remove();
    if (existingOverlay) existingOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'likesModalOverlayProfile';
    overlay.style.cssText = `position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.7); backdrop-filter:blur(4px); z-index:2000; display:flex; align-items:center; justify-content:center; opacity:0; transition:opacity 0.2s ease;`;
    const modal = document.createElement('div');
    modal.id = 'likesModalProfile';
    modal.style.cssText = `background:var(--bg-primary); border-radius:16px; max-width:500px; width:90%; max-height:80vh; max-height:calc(var(--ri5-vh, 1vh) * 80); overflow-y:auto; overflow-x:hidden; box-sizing:border-box; padding:20px; box-shadow:0 10px 30px rgba(0,0,0,0.3); border:1px solid var(--border-color); opacity:0; transition:opacity 0.2s ease;`;
    modal.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:10px; border-bottom:1px solid var(--border-color);"><h3 style="margin:0; color:var(--accent-yellow);">❤️ Me gusta (${users.length})</h3><button id="closeLikesModalProfileBtn" class="action-button" style="width:auto; min-width:0; height:34px; line-height:1; margin:0; padding:0 14px; font-size:11px; letter-spacing:1px; flex-shrink:0;">CERRAR</button></div><div id="likesListProfile"></div>`;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);

    const listContainer = modal.querySelector('#likesListProfile');
    listContainer.style.cssText = 'display:flex; flex-direction:column; gap:12px; width:100%; box-sizing:border-box;';
    for (const user of users) {
      const photoURL = user.profile?.photoURL;
      const colorNivel = Gamification.getColorByLevel(user.nivel || 1);
      const avatarHTML = photoURL ? `<img src="${Utils.escapeHTML(photoURL)}" style="width:48px; height:48px; flex-shrink:0; border-radius:50%; object-fit:cover; border:2px solid ${colorNivel};" onerror="Utils.avatarFallback(this)">` : `<div style="width:48px; height:48px; flex-shrink:0; background:var(--bg-secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:24px; border:2px solid ${colorNivel};">👤</div>`;
      const div = document.createElement('div');
      div.style.cssText = 'display:flex; align-items:center; gap:10px; padding:8px; border-radius:16px; background:var(--bg-secondary); cursor:pointer; width:100%; box-sizing:border-box;';
      div.innerHTML = `${avatarHTML}<div style="flex:1; min-width:0;"><div style="font-weight:600; color:var(--accent-yellow); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${Utils.escapeHTML(Utils.capitalizeUsername(user.username))}${Utils.pillEntrenador(user)}</div></div><div style="flex-shrink:0; width:60px; display:flex; justify-content:center;"><button class="view-profile-btn-profile" data-uid="${user.uid}" style="background:var(--zone-2); border:none; padding:3px 7px; border-radius:14px; color:var(--on-accent); cursor:pointer; white-space:nowrap; font-size:10px; line-height:1.4;">VER PERFIL</button></div>`;
      div.addEventListener('click', async (e) => { if (!e.target.classList.contains('view-profile-btn-profile')) { await Friends?.abrirModalAmigo(user.uid, { sinFade: true }); this._closeLikesModal(); } });
      div.querySelector('.view-profile-btn-profile')?.addEventListener('click', async (e) => { e.stopPropagation(); await Friends?.abrirModalAmigo(user.uid, { sinFade: true }); this._closeLikesModal(); });
      listContainer.appendChild(div);
    }
    document.getElementById('closeLikesModalProfileBtn')?.addEventListener('click', () => this._closeLikesModal());
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this._closeLikesModal(); });
  },

  _closeLikesModal() {
    document.getElementById('likesModalProfile')?.remove();
    document.getElementById('likesModalOverlayProfile')?.remove();
  },

  async _mostrarModalInsignias() {
    const gamificationData = await Gamification.getData(AppState.currentUserId);
    if (!gamificationData) return;
    
    const earnedBadgesIds = gamificationData.badges || [];
    const allBadges = Object.values(Gamification.BADGES);
    
    const earned = [];
    const upcoming = [];
    for (const badge of allBadges) {
      if (earnedBadgesIds.includes(badge.id)) earned.push(badge);
      else upcoming.push(badge);
    }
    earned.sort((a,b) => a.xp - b.xp);
    upcoming.sort((a,b) => a.xp - b.xp);
    
    const existingModal = document.getElementById('badgesModal');
    const existingOverlay = document.getElementById('badgesModalOverlay');
    if (existingModal) existingModal.remove();
    if (existingOverlay) existingOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'badgesModalOverlay';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.85); backdrop-filter: blur(5px);
      z-index: 30000; display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.2s ease;
    `;

    const modal = document.createElement('div');
    modal.id = 'badgesModal';
    modal.style.cssText = `
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      max-width: 600px;
      width: 90%;
      max-height: 80%;
      overflow-y: auto;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      opacity: 0;
      transition: opacity 0.2s ease;
    `;

    let content = `<h3 style="margin: 0 0 16px 0; text-align: center; color: var(--accent-yellow);">🏅 INSIGNIAS</h3>`;
    
    content += `<div style="margin-bottom: 20px;">
      <div style="font-size: 14px; font-weight: 600; color: var(--accent-blue); margin-bottom: 12px;">✓ Conseguidas (${earned.length})</div>
      <div style="display: flex; flex-wrap: wrap; gap: 12px;">`;
    for (const badge of earned) {
      content += `
        <div style="flex: 1; min-width: 140px; background: var(--bg-secondary); border-radius: 16px; padding: 8px; text-align: center;">
          <div style="font-size: 32px;">${badge.icon}</div>
          <div style="font-weight: 600; font-size: 14px;">${badge.name}</div>
          <div style="font-size: 10px; color: var(--text-secondary);">${badge.description}</div>
        </div>
      `;
    }
    content += `</div></div>`;
    
    if (upcoming.length > 0) {
      content += `<div>
        <div style="font-size: 14px; font-weight: 600; color: var(--accent-blue); margin-bottom: 12px;">🔜 Próximas</div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px;">`;
      for (const badge of upcoming) {
        content += `
          <div style="flex: 1; min-width: 140px; background: var(--bg-secondary); border-radius: 16px; padding: 8px; text-align: center; opacity: 0.8;">
            <div style="font-size: 32px; filter: grayscale(0.3);">${badge.icon}</div>
            <div style="font-weight: 600; font-size: 14px;">${badge.name}</div>
            <div style="font-size: 10px; color: var(--text-secondary);">${badge.description}</div>
          </div>
        `;
      }
      content += `</div></div>`;
    } else {
      content += `<p style="text-align:center; color: var(--text-secondary);">¡Has conseguido todas las insignias! 🎉</p>`;
    }
    
    content += `<div style="display: flex; justify-content: center; margin-top: 24px;">
      <button id="closeBadgesModalBtn" class="action-button" style="margin:0;">CERRAR</button>
    </div>`;
    
    modal.innerHTML = content;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);
    
    const closeBtn = document.getElementById('closeBadgesModalBtn');
    const closeModal = () => overlay.remove();
    if (closeBtn) closeBtn.onclick = closeModal;
    overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };
  },

  // Gestor de zapatillas: la principal (la que sale en el perfil y en el inicio) y las demás activas.
  // Al terminar cada sesión se elige con cuál se hizo (ver Calendar._elegirZapatillaSesion).
  async _mostrarModalCambiarZapatilla() {
    ['changeShoeModal', 'changeShoeOverlay'].forEach(id => { const e = document.getElementById(id); if (e) e.remove(); });
    const uid = AppState.currentUserId;
    if (!uid) return;

    const overlay = document.createElement('div');
    overlay.id = 'changeShoeOverlay';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.85); backdrop-filter: blur(5px);
      z-index: 30000; display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.2s ease;
    `;
    const modal = document.createElement('div');
    modal.id = 'changeShoeModal';
    modal.style.cssText = `
      background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 16px;
      max-width: 420px; width: 92%; padding: 22px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      max-height: 90vh; max-height: 90dvh; overflow-y: auto; -webkit-overflow-scrolling: touch; box-sizing: border-box;
      opacity: 0; transition: opacity 0.2s ease;
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    // v10.38: la ventana sale YA con sus datos y todo entra a la vez (fondo + caja con un pequeño deslizamiento), en vez de
    // oscurecer la pantalla, esperar a la lectura de Firebase y hacer aparecer la caja de golpe. Los datos se pintan desde la caché
    // de gamificación (que se mantiene al día tras cada sesión) y después se comprueba en silencio con la lectura real.
    const mostrarTodo = () => requestAnimationFrame(() => Utils.mostrarVentana(overlay, modal));

    let cambiado = false;
    const cerrar = () => { overlay.remove(); if (cambiado) Profile.cargarPerfil(true); };
    overlay.onclick = (e) => { if (e.target === overlay) cerrar(); };

    const estiloInput = 'width:100%; padding:10px; border-radius:14px; background:var(--bg-primary); border:1px solid var(--border-color); color:var(--text-primary); box-sizing:border-box; margin:0;';
    // Botones pequeños de cada zapatilla (se anulan con !important los tamaños/relieve del .action-button general).
    // «Hacer principal»: dorado de la app. «Retirar»: contorno discreto y algo más pequeño.
    const btnBase = 'display:inline-block; width:auto !important; min-width:0 !important; height:auto !important; min-height:0 !important; margin:0; font-weight:600; letter-spacing:0.3px; line-height:1.2 !important; cursor:pointer; box-shadow:none !important; background-image:none !important; box-sizing:border-box;';
    const btnPrincipal = btnBase + ' padding:5px 12px !important; font-size:11px !important; border-radius:10px !important; background:var(--gold) !important; color:var(--on-accent) !important; border:none !important;';
    const btnRetirar = btnBase + ' padding:4px 9px !important; font-size:10px !important; border-radius:9px !important; background:transparent !important; color:var(--text-secondary) !important; border:1px solid var(--border-color) !important;';

    const pintar = async (zPre) => {
      let z = zPre;
      if (!z) {
        try { z = await Gamification.getZapatillas(uid); }
        catch (e) { Utils.showToast('No se pudieron cargar las zapatillas', 'error'); cerrar(); return; }
      }
      const todas = [z.principal, ...z.extras];
      // v10.37: km por semana de cada zapatilla (últimas 4 semanas) para estimar cuándo llegará al aviso de cambio. El histórico
      // es el mismo que ya lee la carga del plan (una sola lectura compartida); si aún no está en memoria, el modal sale sin estimación.
      let kmSemanaPorZap = null;
      try {
        if (window.PlanGenerator && typeof PlanGenerator._obtenerHistorialGlobalFeed === 'function') {
          // Sin esperas: si el histórico ya está en memoria sale al instante; si no, el modal se abre sin estimación (no se retrasa).
          const hist = await Promise.race([PlanGenerator._obtenerHistorialGlobalFeed(uid), Promise.resolve(null)]);
          if (Array.isArray(hist)) kmSemanaPorZap = this._kmSemanaPorZapatilla(hist, todas);
        }
      } catch (e) { console.warn('No se pudo estimar el uso semanal de las zapatillas:', e); }
      // Color del NIVEL del usuario (el mismo del aro de su foto): tiñe la tarjeta de la zapatilla principal.
      let colorNivel = '#c0a060';
      try {
        // El nivel ya viene con las zapatillas (una sola lectura a Firebase; antes se leía otra vez y la ventana tardaba en salir).
        const c = Gamification.getColorByLevel(z.level || 1);
        if (/^#[0-9a-fA-F]{6}$/.test(c)) colorNivel = c;
      } catch (e) {}
      modal.innerHTML = '';

      const h = document.createElement('h3');
      h.style.cssText = 'margin:0 0 4px 0; text-align:center; color:var(--accent-yellow);';
      h.textContent = '👟 MIS ZAPATILLAS';
      const sub = document.createElement('p');
      sub.style.cssText = 'margin:0 0 14px 0; text-align:center; font-size:12px; color:var(--text-secondary);';
      sub.textContent = 'Al terminar una sesión eliges con cuál la has hecho.';
      modal.append(h, sub);

      todas.forEach((s, idx) => {
        const esPrincipal = idx === 0;
        const fila = document.createElement('div');
        fila.style.cssText = esPrincipal
          ? `padding:9px 11px; margin-bottom:8px; border:2px solid ${colorNivel}; border-radius:14px; background:${colorNivel}3d; background:color-mix(in srgb, ${colorNivel} 26%, var(--bg-primary));`
          : 'padding:10px 12px; margin-bottom:8px; border:1px solid var(--border-color); border-radius:14px; background:var(--bg-primary);';
        const nombre = document.createElement('div');
        nombre.setAttribute('data-no-i18n', '');
        nombre.style.cssText = 'font-weight:600; overflow-wrap:anywhere;';
        nombre.textContent = (esPrincipal ? '★ ' : '') + (s.name || 'Zapatilla');
        const km = document.createElement('div');
        km.setAttribute('data-no-i18n', '');
        km.style.cssText = 'font-size:12px; color:var(--text-secondary); margin-top:2px;';
        km.textContent = ((s.km || 0).toFixed(1)) + ' km';
        const acciones = document.createElement('div');
        acciones.style.cssText = 'display:flex; gap:8px; align-items:center; margin-top:8px; flex-wrap:wrap;';

        // Orden: «Retirar» a la izquierda y «Hacer principal» (o la etiqueta «Principal») a la derecha.
        // Retirar: la única zapatilla no se puede retirar (primero hay que añadir otra).
        if (todas.length > 1 && s.id) {
          const r = document.createElement('button');
          r.type = 'button'; r.style.cssText = btnRetirar;
          r.textContent = 'Retirar';
          r.onclick = async () => {
            const ok = await Utils.confirm('RETIRAR ZAPATILLA', '¿Retirar esta zapatilla? Pasará al historial con sus km.');
            if (!ok) return;
            const res = await Gamification.retirarZapatilla(uid, s.id);
            if (res.ok) { cambiado = true; Utils.showToast('✅ Zapatilla retirada', 'success'); }
            else if (res.motivo === 'unica') Utils.showToast('Añade otra zapatilla antes de retirar esta', 'warning');
            else Utils.showToast('Error al retirar la zapatilla', 'error');
            await pintar();
          };
          acciones.appendChild(r);
        }

        if (esPrincipal) {
          const tag = document.createElement('span');
          tag.style.cssText = 'margin-left:auto; font-size:12px; color:var(--gold); font-weight:600;';
          tag.textContent = 'Principal';
          acciones.appendChild(tag);
        } else {
          const b = document.createElement('button');
          b.type = 'button'; b.style.cssText = btnPrincipal + ' margin-left:auto;';
          b.textContent = 'Hacer principal';
          b.onclick = async () => {
            b.disabled = true;
            const ok = await Gamification.hacerPrincipal(uid, s.id);
            if (ok) { cambiado = true; Utils.showToast('✅ Zapatilla principal cambiada', 'success'); }
            else Utils.showToast('Error al cambiar la zapatilla principal', 'error');
            await pintar();
          };
          acciones.appendChild(b);
        }
        const progreso = this._progresoZapatillaEl(s, kmSemanaPorZap ? kmSemanaPorZap[idx] : null);
        fila.append(nombre, km, progreso, acciones);
        modal.appendChild(fila);
      });

      const tit = document.createElement('div');
      tit.style.cssText = 'margin:16px 0 8px 0; font-size:13px; color:var(--text-secondary); text-align:center;';
      tit.textContent = 'Añadir una zapatilla';
      const brand = document.createElement('input');
      brand.type = 'text'; brand.placeholder = 'Marca (Ej. Nike)'; brand.style.cssText = estiloInput + ' margin-bottom:8px;';
      const model = document.createElement('input');
      model.type = 'text'; model.placeholder = 'Modelo (Ej. Pegasus 40)'; model.style.cssText = estiloInput + ' margin-bottom:12px;';
      const add = document.createElement('button');
      add.type = 'button'; add.className = 'action-button'; add.style.cssText = 'display:block; width:100%; margin:0 0 8px 0;';
      add.textContent = 'AÑADIR ZAPATILLA';
      add.onclick = async () => {
        const nombre = `${brand.value.trim()} ${model.value.trim()}`.trim();
        if (!nombre) { Utils.showToast('Escribe al menos la marca o el modelo', 'warning'); return; }
        add.disabled = true;
        const res = await Gamification.anadirZapatilla(uid, nombre);
        if (res.ok) { cambiado = true; Utils.showToast('✅ Zapatilla añadida', 'success'); }
        else if (res.motivo === 'maximo') Utils.showToast('Máximo 8 zapatillas activas', 'warning');
        else Utils.showToast('Error al añadir la zapatilla', 'error');
        await pintar();
      };
      const cer = document.createElement('button');
      cer.type = 'button'; cer.className = 'action-button'; cer.style.cssText = 'display:block; width:100%; margin:0;';
      cer.textContent = 'CERRAR';
      cer.onclick = cerrar;
      modal.append(tit, brand, model, add, cer);
    };

    const zDeCache = (() => {
      try {
        const c = Gamification.getCached(uid);
        if (!c) return null;
        return {
          principal: c.currentShoe || { name: 'Zapatilla actual', km: 0 },
          extras: Array.isArray(c.extraShoes) ? c.extraShoes.filter(s => s && s.id) : [],
          level: c.level || 1
        };
      } catch (e) { return null; }
    })();
    const firma = (zz) => JSON.stringify([zz.principal, ...zz.extras].map(s => [s && s.id || '', s && s.name || '', Math.round((Number(s && s.km) || 0) * 10)]));

    if (zDeCache) {
      await pintar(zDeCache);   // sin lecturas: sale ya con sus datos
      mostrarTodo();
      // Comprobación silenciosa con la lectura real: solo se repinta si de verdad hay algo distinto.
      Gamification.getZapatillas(uid).then(zReal => {
        if (!document.body.contains(overlay) || !zReal) return;
        if (firma(zReal) !== firma(zDeCache)) pintar(zReal);
      }).catch(() => {});
    } else {
      // Sin caché (caso raro): el fondo entra primero y la caja cuando ya tiene las zapatillas dentro.
      requestAnimationFrame(() => Utils.mostrarVentana(overlay));
      await pintar();
      requestAnimationFrame(() => Utils.mostrarCaja(modal));
    }
  },

  // Botón «VER TODO MI HISTORIAL» bajo «Mis últimos entrenamientos» (se añade también si el HTML venía de caché sin él)
  // Próximo aviso de cambio de zapatilla (mismos escalones que Sponsors: 500 km y cada 100 km después) y el escalón anterior.
  _proximoUmbralZapatilla(km) {
    const ini = (window.Sponsors && Sponsors.UMBRAL_INICIAL_KM) || 500;
    const paso = (window.Sponsors && Sponsors.INTERVALO_KM) || 100;
    if (km < ini) return { prev: 0, next: ini };
    const n = Math.floor((km - ini) / paso) + 1;
    return { prev: ini + (n - 1) * paso, next: ini + n * paso };
  },

  // Km por semana de cada zapatilla en las últimas 4 semanas, a partir del histórico (cada entrada guarda su 'shoeId'; sin él,
  // la sesión es de la principal). Si hay menos de 4 semanas de historial, se divide por las semanas que de verdad hay.
  _kmSemanaPorZapatilla(hist, todas) {
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const desde = new Date(hoy); desde.setDate(desde.getDate() - 27);
    const km = todas.map(() => 0);
    let primera = null;
    hist.forEach(d => {
      const raw = d.fechaSesion || d.timestamp;
      if (!raw) return;
      const f = raw.toDate ? raw.toDate() : new Date(raw);
      if (isNaN(f.getTime())) return;
      f.setHours(0, 0, 0, 0);
      if (!primera || f < primera) primera = f;
      if (f < desde || f > hoy) return;
      if (d.trainingType === 'strength') return;
      const dist = parseFloat(d.gpsDistanceKm ?? d.distancia) || 0;
      if (!(dist > 0)) return;
      let i = 0;
      if (d.shoeId) i = todas.findIndex(s => s && s.id === d.shoeId);
      if (i >= 0) km[i] += dist;
    });
    const inicio = primera && primera > desde ? primera : desde;
    const dias = Math.round((hoy - inicio) / 86400000) + 1;
    const semanas = Math.min(4, Math.max(1, dias / 7));
    return km.map(k => k / semanas);
  },

  // Barra de progreso hacia el próximo aviso + texto con los km que faltan y, si se puede, cuándo llegará.
  _progresoZapatillaEl(s, kmSemana) {
    const km = Number(s && s.km) || 0;
    const { prev, next } = this._proximoUmbralZapatilla(km);
    const restan = Math.max(0, next - km);
    const pct = Math.max(0, Math.min(100, ((km - prev) / (next - prev)) * 100));
    const cont = document.createElement('div');
    cont.style.cssText = 'margin-top:8px;';
    const barra = document.createElement('div');
    barra.style.cssText = 'height:6px; background:var(--border-color); border-radius:3px; overflow:hidden;';
    const relleno = document.createElement('div');
    relleno.style.cssText = 'height:100%; width:' + pct.toFixed(1) + '%; border-radius:3px; background:' + (pct >= 90 ? 'var(--st-orange)' : 'var(--gold)') + ';';
    barra.appendChild(relleno);
    const txt = document.createElement('div');
    txt.style.cssText = 'margin-top:5px; font-size:11px; color:var(--text-secondary); line-height:1.35;';
    const faltan = Math.ceil(restan);
    txt.textContent = km < next && prev === 0
      ? 'Faltan ' + faltan + ' km para el aviso de cambio de los ' + next + ' km.'
      : 'Pasaste los ' + prev + ' km: el próximo aviso es a los ' + next + ' km (faltan ' + faltan + ' km).';
    cont.append(barra, txt);
    if (kmSemana !== null && kmSemana !== undefined) {
      const est = document.createElement('div');
      est.style.cssText = 'margin-top:2px; font-size:11px; color:var(--text-secondary); line-height:1.35;';
      if (kmSemana >= 1) {
        const sem = restan / kmSemana;
        const ritmo = kmSemana.toFixed(0);
        est.textContent = sem <= 1
          ? 'A tu ritmo (' + ritmo + ' km a la semana), llegarás en menos de una semana.'
          : (sem > 52
            ? 'A tu ritmo (' + ritmo + ' km a la semana), tardarás más de un año.'
            : 'A tu ritmo (' + ritmo + ' km a la semana), llegarás en unas ' + Math.max(2, Math.round(sem)) + ' semanas.');
      } else {
        est.textContent = 'Sin uso en las últimas 4 semanas: no se puede estimar cuándo llegará.';
      }
      cont.appendChild(est);
    }
    return cont;
  },

  _asegurarBotonHistorialCompleto() {
    const lista = document.getElementById('listaMisEntrenamientos');
    if (!lista || document.getElementById('btnHistorialCompleto')) return;
    const btn = document.createElement('button');
    btn.id = 'btnHistorialCompleto';
    btn.className = 'action-button';
    btn.style.cssText = 'display:block; margin:8px auto 0; width:100%;';
    btn.textContent = 'VER TODO MI HISTORIAL';
    btn.onclick = () => this._abrirHistorialCompleto();
    lista.insertAdjacentElement('afterend', btn);
  },

  // Modal con TODAS las sesiones realizadas del usuario (globalFeed), de la más reciente a la más antigua,
  // en filas compactas y con «CARGAR MÁS» (30 cada vez) para no leer todo el historial de golpe.
  async _abrirHistorialCompleto() {
    if (!AppState.currentUserId) return;
    ['histCompletoModal', 'histCompletoOverlay'].forEach(id => { const e = document.getElementById(id); if (e) e.remove(); });
    const overlay = document.createElement('div');
    overlay.id = 'histCompletoOverlay';
    overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); backdrop-filter:blur(5px); z-index:30000; display:flex; align-items:center; justify-content:center; opacity:0; transition:opacity 0.2s ease;';
    const modal = document.createElement('div');
    modal.id = 'histCompletoModal';
    modal.style.cssText = 'background:var(--bg-card); border:1px solid var(--border-color); border-radius:16px; max-width:440px; width:92%; max-height:85%; display:flex; flex-direction:column; box-shadow:var(--shadow-lg, 0 10px 30px rgba(0,0,0,0.3)); overflow:hidden;';
    modal.innerHTML = `
      <div style="padding:16px 20px; text-align:center; border-bottom:1px solid var(--border-color);">
        <h3 style="margin:0; color:var(--accent-blue);">📜 HISTORIAL DE SESIONES</h3>
        <div id="histCompletoResumen" style="font-size:12px; color:var(--text-secondary); margin-top:6px;"></div>
      </div>
      <div id="histCompletoLista" style="padding:12px 16px; overflow-y:auto; flex:1;"></div>
      <div style="padding:14px 20px; border-top:1px solid var(--border-color); display:flex; flex-direction:column; gap:10px;">
        <button id="histCompletoMas" class="action-button" style="margin:0; width:100%; display:none;">CARGAR MÁS</button>
        <button id="histCompletoCerrar" class="action-button" style="margin:0; width:100%;">CERRAR</button>
      </div>`;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);
    const cerrar = () => overlay.remove();
    document.getElementById('histCompletoCerrar').onclick = cerrar;
    overlay.onclick = (e) => { if (e.target === overlay) cerrar(); };

    const lista = document.getElementById('histCompletoLista');
    const resumen = document.getElementById('histCompletoResumen');
    const btnMas = document.getElementById('histCompletoMas');
    const POR_PAGINA = 30;
    let ultimo = null, total = 0, km = 0, min = 0, cargando = false;
    const entradas = {};
    lista.innerHTML = '<div style="text-align:center; padding:20px;">' + Utils.cargandoHTML('CARGANDO') + '</div>';

    const pintarResumen = (hayMas) => {
      resumen.textContent = `${total}${hayMas ? '+' : ''} sesiones · ${km.toFixed(1)} km · ${Math.floor(min / 60)} h ${Math.round(min % 60)} min`;
    };
    const cargarPagina = async () => {
      if (cargando) return;
      cargando = true;
      btnMas.disabled = true;
      try {
        let q = firebaseServices.db.collection('globalFeed')
          .where('userId', '==', AppState.currentUserId)
          .orderBy('timestamp', 'desc');
        if (ultimo) q = q.startAfter(ultimo);
        const snap = await q.limit(POR_PAGINA).get();
        if (!total) lista.innerHTML = '';
        if (snap.empty && !total) {
          lista.innerHTML = '<p style="text-align:center; font-size:14px; color:var(--text-secondary); margin:20px 0;">Aún no has completado ninguna sesión.</p>';
          resumen.textContent = '';
          btnMas.style.display = 'none';
          return;
        }
        let html = '';
        snap.docs.forEach(doc => {
          const e = doc.data();
          let fecha = '—';
          try {
            const d = e.timestamp && e.timestamp.toDate ? e.timestamp.toDate() : new Date(e.timestamp);
            fecha = d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
          } catch (_) {}
          const esFuerza = e.trainingType === 'strength';
          // v10.45: mismas métricas que «Última sesión» de Inicio y la tarjeta de compartir: primero la duración y la distancia del GPS
          // (gpsDurationMs / gpsDistanceKm) y, si no hay, las guardadas (duration / distancia). Así el tiempo y el ritmo medio coinciden en los tres sitios.
          const durMs = Number(e.gpsDurationMs) || (Number(e.duration) ? Number(e.duration) * 60000 : 0);
          const dur = Math.round(durMs / 60000);
          const dist = parseFloat(e.gpsDistanceKm || e.distancia || 0) || 0;
          const fmtTiempo = (ms) => { const t = Math.floor(ms / 1000), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), ss = t % 60; return h > 0 ? h + 'h ' + m + 'm' : m + ':' + String(ss).padStart(2, '0'); };
          const nombre = (e.trainingName || e.trainingType || 'Entreno').toString().toUpperCase();
          total++; min += dur; if (!esFuerza) km += dist;
          const datos = esFuerza
            ? `⏱️ ${dur}'${Number(e.calorias) > 0 ? ` · 🔥 ${Number(e.calorias)} kcal` : ''}`
            : `📏 ${dist.toFixed(2)} km · ⏱️ ${dur}' · ⚡ ${Number(e.tss) || 0} TSS${e.zone ? ' · ' + Utils.escapeHTML(e.zone) : ''}`;
          entradas[doc.id] = e;
          const tieneGPS = !!(e.hasGPS && Array.isArray(e.trackPoints) && e.trackPoints.length >= 2);
          let hora = '';
          try { const d2 = e.timestamp && e.timestamp.toDate ? e.timestamp.toDate() : new Date(e.timestamp); hora = d2.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (_) {}
          let ritmo = '';
          if (!esFuerza && dist > 0 && durMs > 0) { const r = (durMs / 60000) / dist; let rm = Math.floor(r), rs = Math.round((r - rm) * 60); if (rs === 60) { rm += 1; rs = 0; } ritmo = rm + ':' + String(rs).padStart(2, '0') + ' /km'; }
          const celda = (et, v) => `<div style="flex:1 1 45%; min-width:110px;"><div style="font-size:11px; color:var(--text-secondary);">${et}</div><div style="font-size:14px; color:var(--text-primary); font-weight:500;">${v}</div></div>`;
          const detalle = [
            hora ? celda('Hora', hora) : '',
            celda('Duración', durMs > 0 ? fmtTiempo(durMs) : dur + "'"),
            !esFuerza ? celda('Distancia', dist.toFixed(2) + ' km') : '',
            ritmo ? celda('Ritmo medio', ritmo) : '',
            !esFuerza ? celda('TSS', String(Number(e.tss) || 0)) : '',
            Number(e.calorias) > 0 ? celda('Calorías', Number(e.calorias) + ' kcal') : '',
            (!esFuerza && e.zone) ? celda('Zona', Utils.escapeHTML(e.zone)) : '',
            (typeof Wall !== 'undefined' && Wall._SENSACIONES && Wall._SENSACIONES[Number(e.sensacion)]) ? celda('Sensación', Wall._sensacionSpan(e.sensacion, false)) : '',
            (Number(e.likeCount) || 0) > 0
              ? `<div class="hist-likes" data-id="${doc.id}" style="flex:1 1 45%; min-width:110px; cursor:pointer;"><div style="font-size:11px; color:var(--text-secondary);">Me gusta</div><div style="font-size:14px; color:var(--text-primary); font-weight:500;">❤️ ${Number(e.likeCount)}</div></div>`
              : celda('Me gusta', '❤️ 0')
          ].join('');
          const badgeGPS = tieneGPS ? ' <span class="ri5-gps-pill" style="font-size:10px; font-weight:600; letter-spacing:1px; color:var(--gold); border:1px solid rgba(192,160,96,0.4); border-radius:20px; padding:1px 7px; margin-left:4px; vertical-align:1.5px;"><span style="position:relative; top:1px;">GPS</span></span>' : '';
          html += `<div class="hist-fila" data-id="${doc.id}" style="background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:14px; padding:10px 12px; margin-bottom:8px; cursor:pointer;">
            <div style="display:flex; justify-content:space-between; gap:8px; align-items:baseline;">
              <span style="font-size:13px; font-weight:600; color:var(--text-primary);">${Utils.noTr(nombre)}${badgeGPS}</span>
              <span style="font-size:12px; color:var(--text-secondary); white-space:nowrap;">${fecha} <span class="hist-flecha" style="display:inline-block; transition:transform .2s ease;">▾</span></span>
            </div>
            <div style="font-size:12px; color:var(--text-secondary); margin-top:4px;">${datos}</div>
            <div class="hist-detalle" style="display:none; margin-top:10px; padding-top:10px; border-top:1px solid var(--border-color);">
              <div style="display:flex; flex-wrap:wrap; gap:10px;">${detalle}</div>
              ${tieneGPS ? '<button class="action-button hist-gps" data-id="' + doc.id + '" style="margin:12px 0 0; width:100%;">VER RECORRIDO GPS</button>' : ''}
            </div>
          </div>`;
        });
        lista.insertAdjacentHTML('beforeend', html);
        ultimo = snap.docs[snap.docs.length - 1] || ultimo;
        const hayMas = snap.docs.length === POR_PAGINA;
        btnMas.style.display = hayMas ? 'block' : 'none';
        pintarResumen(hayMas);
      } catch (error) {
        console.warn('Error cargando historial completo:', error);
        if (!total) lista.innerHTML = '<p style="text-align:center; font-size:14px; color:var(--zone-5); margin:20px 0;">No se pudo cargar el historial</p>';
        else Utils.showToast('No se pudo cargar más', 'error');
      } finally {
        cargando = false;
        btnMas.disabled = false;
      }
    };
    btnMas.onclick = cargarPagina;
    lista.addEventListener('click', (ev) => {
      const lk = ev.target.closest('.hist-likes');
      if (lk) {
        ev.stopPropagation();
        // el modal de «Me gusta» puede crearse con un z-index menor que este historial: lo que aparezca nuevo se sube por encima
        const antes = new Set(Array.from(document.body.children));
        Promise.resolve(this._mostrarLikesDeEntrenamiento(lk.dataset.id)).then(() => {
          Array.from(document.body.children).forEach(el => { if (!antes.has(el)) el.style.zIndex = '30001'; });
        });
        return;
      }
      const gps = ev.target.closest('.hist-gps');
      if (gps) { ev.stopPropagation(); const en = entradas[gps.dataset.id]; if (en && window.GPSTrackViewer) GPSTrackViewer.open({ ...en, id: gps.dataset.id }); return; }
      const fila = ev.target.closest('.hist-fila');
      if (!fila) return;
      const det = fila.querySelector('.hist-detalle'), fl = fila.querySelector('.hist-flecha');
      const abrir = det.style.display === 'none';
      det.style.display = abrir ? 'block' : 'none';
      if (fl) fl.style.transform = abrir ? 'rotate(180deg)' : '';
    });
    cargarPagina();
  },

  async _mostrarModalHistorial() {
    const history = ((await Gamification.getShoeHistory(AppState.currentUserId)) || []).filter(e => e && !e.oculta);
    if (history.length === 0) {
      Utils.showToast('No hay historial de zapatillas aún', 'info');
      return;
    }

    const existingModal = document.getElementById('shoeHistoryModal');
    const existingOverlay = document.getElementById('shoeHistoryOverlay');
    if (existingModal) existingModal.remove();
    if (existingOverlay) existingOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'shoeHistoryOverlay';
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.85); backdrop-filter: blur(5px);
      z-index: 30000; display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.2s ease;
    `;

    const modal = document.createElement('div');
    modal.id = 'shoeHistoryModal';
    modal.style.cssText = `
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      max-width: 400px;
      width: 90%;
      max-height: 80%;
      overflow-y: auto;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      opacity: 0;
      transition: opacity 0.2s ease;
    `;

    let historyHtml = '<h3 style="margin: 0 0 16px 0; text-align: center; color: var(--accent-yellow);">📜 HISTORIAL DE ZAPATILLAS</h3>'
      + '<div id="shoeHistoryList" style="display: flex; flex-direction: column; gap: 12px;">';
    [...history].reverse().forEach(entry => {
      const date = new Date(entry.changedAt).toLocaleDateString();
      historyHtml += `
        <div class="sh-fila" data-changed="${Utils.escapeHTML(String(entry.changedAt))}" data-name="${Utils.escapeHTML(String(entry.name))}" style="background: var(--bg-secondary); border-radius: 16px; padding: 12px; border: 1px solid var(--border-color); display: flex; align-items: center; gap: 12px;">
          <div style="flex: 1; min-width: 0; word-break: break-word;">
            <div style="font-weight: 600; color: var(--accent-blue);">${Utils.escapeHTML(entry.name)}</div>
            <div style="font-size: 12px; color: var(--text-secondary);">📊 ${entry.km} km acumulados</div>
            <div style="font-size: 12px; color: var(--text-secondary);">🔄 Cambio: ${date}</div>
          </div>
          <button type="button" class="sh-del" title="Eliminar del historial" aria-label="Eliminar del historial" style="flex-shrink: 0; margin: 0;">🗑️</button>
        </div>
      `;
    });
    historyHtml += '</div><div style="display: flex; justify-content: center; margin-top: 20px;"><button id="closeHistoryModalBtn" class="action-button" style="margin:0;">CERRAR</button></div>';
    modal.innerHTML = historyHtml;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);

    const closeBtn = document.getElementById('closeHistoryModalBtn');
    const closeModal = () => overlay.remove();
    if (closeBtn) closeBtn.onclick = closeModal;
    overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };

    this._activarEliminarHistorialZapatillas(modal, closeModal);
  },

  // Papelera de cada zapatilla del historial: el botón (title «Eliminar del historial») toma el aspecto de todas las
  // papeleras de la app desde index.html. Pide confirmación con el modal de la app y, si se acepta, la zapatilla
  // desaparece de la lista (se marca como oculta, ver Gamification.ocultarEntradaHistorialZapatilla).
  _activarEliminarHistorialZapatillas(modal, cerrarModal) {
    modal.querySelectorAll('.sh-fila').forEach(fila => {
      const del = fila.querySelector('.sh-del');
      if (!del) return;
      del.addEventListener('click', async (e) => {
        e.stopPropagation();
        const ok = await Utils.confirm('ELIMINAR ZAPATILLAS', '¿Deseas eliminar estas zapatillas de tu historial?');
        if (!ok) return;
        Utils.showLoading();
        const hecho = await Gamification.ocultarEntradaHistorialZapatilla(AppState.currentUserId, fila.dataset.changed, fila.dataset.name);
        await Utils.hideLoading();
        if (!hecho) {
          Utils.showToast('No se pudo eliminar la zapatilla del historial', 'error');
          return;
        }
        fila.remove();
        Utils.showToast('Zapatilla eliminada del historial', 'success');
        if (!modal.querySelector('.sh-fila')) cerrarModal();
      });
    });
  },

  // v10.41: pasaporte flotante (se abre al pulsar el bloque NIVEL / PREMIUM de Inicio). Mismo estilo y color de nivel que el
  // pasaporte del Perfil, pero SIN zapatilla ni los botones ZAPATILLAS / HISTORIAL.
  async abrirPasaporteFlotante() {
    const uid = AppState.currentUserId;
    if (!uid || document.getElementById('pasaporteFlotanteOverlay')) return;
    let g = null;
    try { const c = sessionStorage.getItem(`gamification_${uid}`); if (c) g = JSON.parse(c); } catch (_) {}
    if (!g) { try { g = await Gamification.getData(uid); } catch (e) { console.warn('Pasaporte flotante:', e); } }
    if (!g) { Utils.showToast('No se ha podido cargar tu pasaporte', 'error'); return; }

    const levelColor = Gamification.getColorByLevel(g.level);
    let bgColor = 'transparent';
    if (levelColor.startsWith('#')) {
      const r = parseInt(levelColor.slice(1,3), 16), gg = parseInt(levelColor.slice(3,5), 16), b = parseInt(levelColor.slice(5,7), 16);
      bgColor = `rgba(${r}, ${gg}, ${b}, 0.05)`;
    } else if (levelColor.startsWith('rgb')) {
      bgColor = levelColor.replace('rgb', 'rgba').replace(')', ', 0.05)');
    }
    const dashLvl = document.getElementById('dashboardLevel'); // el número de nivel de Inicio siempre con el color de su nivel
    if (dashLvl) dashLvl.style.color = levelColor;
    const userName = Utils.capitalizeUsername(AppState.currentUserData?.username || '');
    const esPremium = !!AppState.isPremium;
    const badgesIcons = (g.badges || []).map(id => {
      const badge = Gamification.BADGES[id];
      if (!badge) return '';
      return `<span class="badge-icon" data-badge-id="${id}" style="display:inline-block; font-size:28px; margin:0 6px; cursor:pointer;" title="${Utils.escapeHTML(badge.name)}">${badge.icon}</span>`;
    }).filter(Boolean).join('');

    const overlay = document.createElement('div');
    overlay.id = 'pasaporteFlotanteOverlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 19990; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s ease;';
    // z-index 19990: POR DEBAJO de los modales informativos (ⓘ cómo subo de nivel = 100000, beneficios Premium = 20000/20001) para que se abran por delante del pasaporte y, al cerrarlos, el pasaporte siga abierto hasta pulsar CERRAR.
    const card = document.createElement('div');
    card.className = 'passport-card';
    card.style.cssText = `position:relative; width:92%; max-width:400px; max-height:90vh; overflow-y:auto; -webkit-overflow-scrolling:touch; box-sizing:border-box; border:4px solid ${levelColor}; border-radius:18px; background-color:var(--bg-card); background-image:linear-gradient(${bgColor}, ${bgColor}); box-shadow:var(--shadow-lg), 0 0 22px color-mix(in srgb, ${levelColor} 28%, transparent);`;
    card.innerHTML = `
      <div style="padding:16px 20px 12px 20px; text-align:center; border-bottom:1px solid ${levelColor}40; position:relative;">
        <span style="font-size:16px; font-weight:500; letter-spacing:1px; color:${levelColor};">${Utils.escapeHTML(userName)}</span>
      </div>
      <div style="padding:16px 20px 20px 20px;">
        <div style="text-align:center; margin-bottom:16px;">
          <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary);">Nivel</div>
          <strong style="font-size:36px; font-weight:400; color:${levelColor};">${g.level}</strong>
          <div id="pasaporteFlotantePlan" role="button" style="margin-top:4px; font-size:11px; letter-spacing:2px; cursor:pointer; color:${esPremium ? 'var(--gold)' : 'var(--text-secondary)'}; font-weight:${esPremium ? 600 : 400};">${esPremium ? 'PREMIUM' : 'STANDARD'}</div>
        </div>
        <div style="margin-bottom: 20px;">${Gamification.htmlBarraNivel(g, levelColor, 'var(--border-color)', '')}</div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin-bottom:16px; text-align:center;">
          <div style="flex:1;"><div style="font-size:10px; text-transform:uppercase; color:var(--text-secondary);">📏 DISTANCIA</div><strong style="font-size:20px;">${(g.totalDistance || 0).toFixed(1)}</strong><span style="font-size:12px;"> km</span></div>
          <div style="flex:1;"><div style="font-size:10px; text-transform:uppercase; color:var(--text-secondary);">🎯 SESIONES</div><strong style="font-size:20px;">${g.totalSessions || 0}</strong></div>
          <div style="flex:1;"><div style="font-size:10px; text-transform:uppercase; color:var(--text-secondary);">✨ XP</div><strong style="font-size:20px;">${g.totalXP || 0}</strong></div>
        </div>
        ${badgesIcons ? `<div style="border-top:1px solid ${levelColor}40; padding-top:16px;">
          <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary); margin-bottom:12px; text-align:center;">🏅 Sellos de progreso</div>
          <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px;">${badgesIcons}</div>
        </div>` : '<p style="text-align:center; font-size:12px; margin:0;">Completa entrenamientos para desbloquear sellos</p>'}
        <button id="pasaporteFlotanteCerrar" class="action-button" style="display:block; margin:20px auto 0; width:60%; min-width:140px;">CERRAR</button>
      </div>`;
    overlay.appendChild(card);
    document.body.appendChild(overlay);
    if (window.Utils && Utils.mostrarVentana) Utils.mostrarVentana(overlay, card); else overlay.style.opacity = '1';

    const cerrar = () => overlay.remove();
    overlay.onclick = (e) => { if (e.target === overlay) cerrar(); };
    card.querySelector('#pasaporteFlotanteCerrar').onclick = cerrar;
    card.querySelector('#pasaporteFlotantePlan').onclick = () => { if (typeof showPremiumBenefits === 'function') showPremiumBenefits('perfil'); };
    card.querySelectorAll('.badge-icon').forEach(el => {
      el.onclick = () => this._abrirModalInsignia(Gamification.BADGES[el.dataset.badgeId], levelColor);
    });
  },

  // v10.44: modal de UNA insignia (en vez de un aviso temporal): icono grande, nombre, descripción, XP y botón CERRAR.
  // Va por delante del pasaporte flotante (z-index mayor) y al cerrarla el pasaporte sigue abierto.
  _abrirModalInsignia(badge, color) {
    if (!badge || document.getElementById('insigniaPasaporteOverlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'insigniaPasaporteOverlay';
    overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 20005; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s ease;';
    const modal = document.createElement('div');
    modal.style.cssText = `width:86%; max-width:340px; box-sizing:border-box; text-align:center; padding:24px 20px 20px; border:2px solid ${color}; border-radius:18px; background:var(--bg-card); box-shadow:var(--shadow-lg), 0 0 18px color-mix(in srgb, ${color} 25%, transparent);`;
    modal.innerHTML = `
      <div style="font-size:64px; line-height:1; margin-bottom:12px;">${badge.icon}</div>
      <div style="font-size:20px; font-weight:600; color:${color}; margin-bottom:8px; overflow-wrap:anywhere;">${Utils.escapeHTML(badge.name)}</div>
      <div style="font-size:14px; color:var(--text-primary); line-height:1.4; margin-bottom:10px; overflow-wrap:anywhere;">${Utils.escapeHTML(badge.description || '')}</div>
      ${badge.xp ? `<div style="font-size:12px; letter-spacing:1px; color:var(--text-secondary);">✨ +${badge.xp} XP</div>` : ''}
      <button id="insigniaPasaporteCerrar" class="action-button" style="display:block; margin:20px auto 0; width:60%; min-width:140px;">CERRAR</button>`;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    requestAnimationFrame(() => { overlay.style.opacity = '1'; });
    const cerrar = () => overlay.remove();
    overlay.onclick = (e) => { if (e.target === overlay) cerrar(); };
    modal.querySelector('#insigniaPasaporteCerrar').onclick = cerrar;
  },

  abrirModal() {
    this.cargarDatosEnModal();
    this.cargarFotoActual();
    const overlay = document.getElementById('modalEditarPerfilOverlay');
    const modal = document.getElementById('modalEditarPerfil');
    if (overlay) overlay.style.display = 'block';
    // Solo se resetea el scroll INTERNO del modal (su propio
    // overflow-y:auto), no el de la página. Antes aquí también se
    // llamaba a window.forzarScrollTop() para corregir un desplazamiento
    // de la PÁGINA que dejaba el teclado virtual al tocar un campo bajo
    // el pliegue -- pero cerrarModal() YA resetea ese scroll de página
    // al cerrar, y los tres caminos de cierre (Cancelar, Guardar, tocar
    // fuera) pasan siempre por cerrarModal(). Llamar también aquí, justo
    // al mostrar elementos position:fixed nuevos, era redundante -- y en
    // móvil provocaba un salto visible: el navegador pintaba el modal en
    // su sitio "de antes de scrollear" y lo corregía medio segundo
    // después, al asentarse el scroll de la página. Al quitarlo, el
    // modal (centrado con top/left/transform, independiente del scroll)
    // nace ya en su posición final sin ningún salto.
    if (modal) { modal.style.display = 'block'; modal.scrollTop = 0; }
    document.body.classList.add('modal-open');
  },

  cerrarModal() {
    const overlay = document.getElementById('modalEditarPerfilOverlay');
    const modal = document.getElementById('modalEditarPerfil');
    // El scroll se resetea AQUÍ, al cerrar, mientras el modal todavía está
    // visible (display:block) -- un elemento oculto no tiene caja de
    // scroll real y la asignación no serviría de nada. Así, la próxima
    // vez que se abra, ya nace con scrollTop=0 sin depender de que el
    // reset al abrir llegue a tiempo.
    if (modal) modal.scrollTop = 0;
    if (overlay) overlay.style.display = 'none';
    if (modal) modal.style.display = 'none';
    // Mismo motivo que en abrirModal(): si el teclado desplazó la página
    // entera mientras el modal estaba abierto (al tocar un campo), ese
    // desplazamiento de página se queda al cerrar si no se resetea aquí
    // también.
    if (typeof window.forzarScrollTop === 'function') window.forzarScrollTop();
    document.body.classList.remove('modal-open');
  },

  cargarDatosEnModal() {
    // Ya no se pide el documento a Firestore aquí: se usa el perfil que
    // ya está en memoria (AppState.currentUserData), al día porque el
    // listener en tiempo real de app.js lo mantiene sincronizado desde
    // que se entra en la pestaña Perfil. Así los campos aparecen ya
    // rellenos en el mismo pintado del modal, sin depender de que
    // termine a tiempo una petición de red.
    try {
      const profile = AppState.currentUserData?.profile || {};

      const usernameInput = document.getElementById('editUsername');
      const bioInput = document.getElementById('editBio');
      const cityInput = document.getElementById('editCity');
      const birthDateInput = document.getElementById('editBirthDate');
      const genderSelect = document.getElementById('editGender');
      const weightInput = document.getElementById('editWeight');
      const heightInput = document.getElementById('editHeight');

      if (usernameInput) usernameInput.value = AppState.currentUserData?.username || '';
      if (bioInput) bioInput.value = profile.bio || '';
      if (cityInput) cityInput.value = profile.city || '';
      // Perfiles antiguos que aún no tienen fecha de nacimiento guardada
      // (solo el número de edad suelto) verán este campo vacío hasta que
      // la rellenen una vez -- a partir de ahí la fecha manda siempre.
      if (birthDateInput) birthDateInput.value = profile.birthDate || '';
      if (birthDateInput) birthDateInput.dispatchEvent(new Event('input')); // actualiza la etiqueta centrada de la fecha
      if (genderSelect) genderSelect.value = profile.gender || '';
      if (weightInput) weightInput.value = profile.weight || '';
      if (heightInput) heightInput.value = profile.height ? (profile.height / 100).toFixed(2) : '';
    } catch (error) {
      console.error('Error cargando datos en modal:', error);
      Utils.showToast('Error al cargar datos del perfil', 'error');
    }
  },

  // 'urlOverride' se usa justo después de subir/eliminar la foto (ver
  // seleccionarFoto/eliminarFoto), cuando ya se conoce el valor nuevo con
  // certeza y no conviene esperar a que llegue el snapshot del listener
  // en tiempo real. Sin argumento (caso normal al abrir el modal), se lee
  // profile.photoURL directamente de AppState.currentUserData -- ya
  // disponible en memoria, sin llamar a Storage.getDownloadURL() -- que
  // es la petición de red que retrasaba el pintado de la foto medio
  // segundo y provocaba el salto al recentrarse el modal.
  cargarFotoActual(urlOverride) {
    const container = document.getElementById('currentPhotoPreview');
    if (!container) return;
    const url = urlOverride !== undefined ? urlOverride : (AppState.currentUserData?.profile?.photoURL || null);
    // Solo la insignia de cámara (abajo a la derecha). Al pulsar la foto o la insignia se abre el modal «Foto de perfil»
    // (cambiar / eliminar / cancelar); el botón de eliminar del modal se desactiva si no hay foto.
    const btnEliminar = document.getElementById('btnEliminarFoto');
    if (btnEliminar) btnEliminar.disabled = !url;
    const estiloInsignia = 'position:absolute; bottom:-6px; right:-10px; width:36px; height:36px; border-radius:12px; background:var(--bg-card, #fff); border:1px solid var(--rim-color, rgba(255,255,255,0.14)); display:flex; align-items:center; justify-content:center; color:var(--gold, #c9a961); box-shadow:var(--shadow-md);';
    const insigniaCamara = `<span style="${estiloInsignia}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/></svg></span>`;
    if (url) {
      container.innerHTML = `<img src="${Utils.escapeHTML(url)}" style="width:100px; height:100px; border-radius:50%; object-fit:cover;">` + insigniaCamara;
    } else {
      container.innerHTML = `<div style="width:100px; height:100px; background:var(--bg-secondary); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:40px;">👤</div>` + insigniaCamara;
    }
  },

  abrirModalFoto() {
    const overlay = document.getElementById('modalFotoPerfilOverlay');
    const modal = document.getElementById('modalFotoPerfil');
    if (!overlay || !modal) return this.seleccionarFoto();
    const hayFoto = !!(AppState.currentUserData?.profile?.photoURL);
    const btnEliminar = document.getElementById('btnEliminarFoto');
    if (btnEliminar) btnEliminar.disabled = !hayFoto;
    overlay.style.display = 'block';
    modal.style.display = 'block';
  },

  cerrarModalFoto() {
    const overlay = document.getElementById('modalFotoPerfilOverlay');
    const modal = document.getElementById('modalFotoPerfil');
    if (overlay) overlay.style.display = 'none';
    if (modal) modal.style.display = 'none';
  },

  cambiarFotoDesdeModal() {
    this.cerrarModalFoto();
    this.seleccionarFoto();
  },

  eliminarFotoDesdeModal() {
    this.cerrarModalFoto();
    this.eliminarFoto();
  },

  // Pone (o quita) al instante la foto del avatar del Dashboard. Se llama justo después de subir o eliminar la foto,
  // tanto desde el propio avatar del Dashboard como desde «Editar perfil»: así los dos sitios cambian a la vez,
  // sin tener que cambiar de pestaña. Con foto, la precarga antes de pintar (como hace el propio Dashboard) para que no parpadee;
  // la pantalla de carga sigue visible mientras tanto, así que al cerrarse la foto nueva ya está puesta.
  async _pintarAvatarDashboard(url) {
    const avatarEl = document.getElementById('dashboardAvatar');
    if (!avatarEl) return;
    if (url) {
      if (avatarEl.querySelector('img')?.src === url) return;
      await new Promise(resolve => {
        const pre = new Image();
        pre.onload = resolve;
        pre.onerror = resolve;
        pre.src = url;
      });
      avatarEl.innerHTML = `<img src="${Utils.escapeHTML(url)}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;" onerror="Utils.avatarFallback(this)">`;
    } else {
      avatarEl.textContent = '👤';
    }
  },

  // ============================================================
  //  EDITOR DE RECORTE DE LA FOTO DE PERFIL
  // ============================================================
  // Muestra la foto elegida dentro de un círculo (como se verá el avatar en toda la app). Se arrastra para colocarla y se amplía con
  // pellizco, rueda del ratón o el control deslizante. Devuelve un File JPEG cuadrado con lo que se ve dentro del círculo, null si se
  // cancela o 'error' si la imagen no se pudo abrir. Todo ocurre en el dispositivo (canvas): nada se sube hasta pulsar GUARDAR.
  _recortarFoto(file) {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      let terminado = false;
      const fin = (res) => {
        if (terminado) return;
        terminado = true;
        try { URL.revokeObjectURL(url); } catch (_) {}
        document.removeEventListener('keydown', onKey, true);
        document.getElementById('recorteFotoOverlay')?.remove();
        resolve(res);
      };
      const onKey = (ev) => { if (ev.key === 'Escape') { ev.stopPropagation(); fin(null); } };
      img.onerror = () => fin('error');
      img.onload = () => {
        const W = img.naturalWidth, H = img.naturalHeight;
        if (!W || !H) return fin('error');
        const S = Math.max(200, Math.min(320, window.innerWidth - 88));   // lado del recuadro visible
        const base = S / Math.min(W, H);                                  // escala mínima: la foto siempre cubre el círculo
        const ZMAX = 4;
        let zoom = 1, x = 0, y = 0;                                       // x,y: desplazamiento del centro de la foto respecto al del recuadro

        const overlay = document.createElement('div');
        overlay.id = 'recorteFotoOverlay';
        overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.88); z-index:20020; display:flex; align-items:center; justify-content:center; padding:16px; box-sizing:border-box; overflow-y:auto;';
        overlay.innerHTML = `
          <div role="dialog" aria-modal="true" style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:16px; padding:18px; width:100%; max-width:380px; box-sizing:border-box; box-shadow:var(--shadow-lg); font-family:inherit; text-align:center;">
            <h3 style="margin:0 0 6px 0; color:var(--gold); font-size:16px; letter-spacing:1px;">AJUSTA TU FOTO</h3>
            <p style="margin:0 0 14px 0; font-size:12px; line-height:1.4; color:var(--text-secondary);">Arrastra para colocarla · pellizca o usa el control para ampliar</p>
            <div id="recorteFotoVista" style="position:relative; width:${S}px; height:${S}px; margin:0 auto; border-radius:50%; overflow:hidden; background:#000; box-shadow:0 0 0 2px var(--gold); touch-action:none; cursor:grab; -webkit-user-select:none; user-select:none;">
              <img id="recorteFotoImg" src="${url}" alt="" draggable="false" style="position:absolute; max-width:none; max-height:none; pointer-events:none; -webkit-user-drag:none; user-select:none;">
            </div>
            <div style="display:flex; align-items:center; gap:10px; margin:16px 4px 4px;">
              <span aria-hidden="true" style="font-size:18px; color:var(--text-secondary); line-height:1;">−</span>
              <input id="recorteFotoZoom" type="range" min="1" max="${ZMAX}" step="0.01" value="1" aria-label="Ampliar" style="flex:1; min-width:0; margin:0;">
              <span aria-hidden="true" style="font-size:18px; color:var(--text-secondary); line-height:1;">+</span>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:16px; align-items:stretch;">
              <button type="button" id="recorteFotoCancelar" style="appearance:none; -webkit-appearance:none; box-sizing:border-box; display:flex; align-items:center; justify-content:center; width:100% !important; min-width:0 !important; max-width:none !important; height:52px !important; margin:0 !important; padding:0 12px !important; border-radius:14px; font-family:inherit; font-size:16px; letter-spacing:1px; text-transform:uppercase; cursor:pointer; -webkit-tap-highlight-color:transparent; font-weight:500; background-color:var(--bg-card); background-image:var(--metal-card); border:1px solid var(--rim-color, var(--border-color)); color:var(--text-primary); box-shadow:var(--shadow-md);">CANCELAR</button>
              <button type="button" id="recorteFotoGuardar" style="appearance:none; -webkit-appearance:none; box-sizing:border-box; display:flex; align-items:center; justify-content:center; width:100% !important; min-width:0 !important; max-width:none !important; height:52px !important; margin:0 !important; padding:0 12px !important; border-radius:14px; font-family:inherit; font-size:16px; letter-spacing:1px; text-transform:uppercase; cursor:pointer; -webkit-tap-highlight-color:transparent; font-weight:600; background-color:#d9bd80; background-image:var(--gold-metal, linear-gradient(145deg,#ecd49c 0%,#d9bd80 55%,#c4a56a 100%)); border:1px solid color-mix(in srgb, #e0c58a 65%, #000); color:#4a3a1c; box-shadow:var(--shadow-md);">GUARDAR</button>
            </div>
          </div>`;
        document.body.appendChild(overlay);
        document.addEventListener('keydown', onKey, true);

        const vista = overlay.querySelector('#recorteFotoVista');
        const el = overlay.querySelector('#recorteFotoImg');
        const rango = overlay.querySelector('#recorteFotoZoom');

        const pintar = () => {
          const sc = base * zoom;
          const iw = W * sc, ih = H * sc;
          const mx = Math.max(0, (iw - S) / 2), my = Math.max(0, (ih - S) / 2);
          x = Math.max(-mx, Math.min(mx, x));
          y = Math.max(-my, Math.min(my, y));
          el.style.width = iw + 'px';
          el.style.height = ih + 'px';
          el.style.left = (S / 2 + x - iw / 2) + 'px';
          el.style.top = (S / 2 + y - ih / 2) + 'px';
          rango.value = String(zoom);
        };
        // Cambia el zoom manteniendo fijo el punto que está en el centro del recuadro.
        const ponerZoom = (z) => {
          z = Math.max(1, Math.min(ZMAX, z));
          const k = z / zoom;
          x *= k; y *= k;
          zoom = z;
          pintar();
        };
        pintar();

        // Gestos: un dedo/ratón mueve, dos dedos amplían.
        const punteros = new Map();
        let dist0 = 0, zoom0 = 1;
        const distancia = () => { const p = Array.from(punteros.values()); return Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); };
        vista.addEventListener('pointerdown', (ev) => {
          try { vista.setPointerCapture(ev.pointerId); } catch (_) {}
          punteros.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
          if (punteros.size === 2) { dist0 = distancia() || 1; zoom0 = zoom; }
          vista.style.cursor = 'grabbing';
        });
        vista.addEventListener('pointermove', (ev) => {
          const p = punteros.get(ev.pointerId);
          if (!p) return;
          if (punteros.size === 2) {
            p.x = ev.clientX; p.y = ev.clientY;
            ponerZoom(zoom0 * (distancia() / dist0));
          } else {
            x += ev.clientX - p.x;
            y += ev.clientY - p.y;
            p.x = ev.clientX; p.y = ev.clientY;
            pintar();
          }
        });
        const soltar = (ev) => {
          punteros.delete(ev.pointerId);
          if (!punteros.size) vista.style.cursor = 'grab';
        };
        vista.addEventListener('pointerup', soltar);
        vista.addEventListener('pointercancel', soltar);
        vista.addEventListener('wheel', (ev) => {
          ev.preventDefault();
          ponerZoom(zoom * Math.exp(-ev.deltaY * 0.0015));
        }, { passive: false });
        rango.addEventListener('input', () => ponerZoom(parseFloat(rango.value) || 1));

        overlay.querySelector('#recorteFotoCancelar').onclick = () => fin(null);
        overlay.querySelector('#recorteFotoGuardar').onclick = () => {
          const sc = base * zoom;
          const lado = S / sc;                                   // lado del recorte en píxeles de la foto original
          const sx = W / 2 - x / sc - lado / 2;
          const sy = H / 2 - y / sc - lado / 2;
          const OUT = Math.max(200, Math.min(1024, Math.round(lado)));
          const c = document.createElement('canvas');
          c.width = OUT; c.height = OUT;
          const ctx = c.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.fillStyle = '#000';
          ctx.fillRect(0, 0, OUT, OUT);
          ctx.drawImage(img, sx, sy, lado, lado, 0, 0, OUT, OUT);
          c.toBlob((blob) => {
            if (!blob) return fin('error');
            fin(new File([blob], 'avatar.jpg', { type: 'image/jpeg' }));
          }, 'image/jpeg', 0.92);
        };
      };
      img.src = url;
    });
  },

  async seleccionarFoto() {
    // El selector se añade al documento (oculto) y se conserva hasta que se elige o se cancela: en iOS, un <input type="file"> que solo
    // existe en memoria puede ser recogido por el navegador antes de que llegue el evento 'change', y entonces a veces no pasaba nada
    // (ni se abría el editor de recorte ni se subía la foto).
    document.getElementById('ri5FotoInput')?.remove();
    const input = document.createElement('input');
    input.id = 'ri5FotoInput';
    input.type = 'file';
    input.accept = 'image/jpeg,image/png,image/webp';
    input.style.cssText = 'position:fixed; left:-9999px; top:0; width:1px; height:1px; opacity:0; pointer-events:none;';
    document.body.appendChild(input);
    input.addEventListener('cancel', () => input.remove());
    input.onchange = async (e) => {
      const file = e.target.files[0];
      input.remove();
      if (!file) return;

      // Primero se coloca y recorta la foto (círculo); no se sube nada si se cancela.
      const recortada = await this._recortarFoto(file);
      if (recortada === null) return;
      if (recortada === 'error') { Utils.showToast('Error al procesar la imagen', 'error'); return; }

      Utils.showLoading();
      try {
        const compressedFile = await this.compressImageToTarget(recortada, 1920, 5 * 1024 * 1024);
        const url = await Storage.uploadProfilePicture(AppState.currentUserId, compressedFile);
        if (url) {
          // 🔥 FIX toast contradictorio: la foto ya está subida y guardada
          // en este punto -- lo que sigue (refrescar perfil/amigos/badge)
          // es solo housekeeping. Antes iba en el mismo try: si fallaba,
          // se veía "Error al procesar la imagen" aunque la foto SÍ se
          // hubiera subido y guardado bien.
          Utils.showToast('✅ Foto actualizada', 'success');
          if (AppState.currentUserData) {
            AppState.currentUserData.profile = { ...(AppState.currentUserData.profile || {}), photoURL: url };
          }
          this.cargarFotoActual(url);
          // La foto del Dashboard se cambia aquí mismo, sin esperar a repintar el Dashboard (antes había que cambiar de pestaña).
          await this._pintarAvatarDashboard(url);
          try {
            await Profile.cargarPerfil(true);
            if (window.Friends) Friends.cargarListaAmigos();
            if (window.Chat) Chat.updateUnreadBadge();
          } catch (refreshErr) {
            console.error('Error refrescando UI tras actualizar la foto:', refreshErr);
          }
        }
      } catch (err) {
        console.error(err);
        Utils.showToast('Error al procesar la imagen', 'error');
      } finally {
        Utils.hideLoading();
      }
    };
    input.click();
  },

  async compressImageToTarget(file, maxDimension, maxSizeBytes) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = async () => {
          let resizedBlob = await this._resizeImage(img, maxDimension, 0.92);
          if (resizedBlob.size <= maxSizeBytes) {
            resolve(new File([resizedBlob], 'avatar.jpg', { type: 'image/jpeg' }));
            return;
          }
          let qualities = [0.85, 0.8, 0.75, 0.7];
          for (let q of qualities) {
            resizedBlob = await this._resizeImage(img, maxDimension, q);
            if (resizedBlob.size <= maxSizeBytes) {
              resolve(new File([resizedBlob], 'avatar.jpg', { type: 'image/jpeg' }));
              return;
            }
          }
          const finalBlob = await this._resizeImage(img, 1600, 0.7);
          resolve(new File([finalBlob], 'avatar.jpg', { type: 'image/jpeg' }));
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  _resizeImage(img, maxDimension, quality) {
    return new Promise((resolve) => {
      let width = img.width;
      let height = img.height;
      if (width > height && width > maxDimension) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else if (height > maxDimension) {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((blob) => resolve(blob), 'image/jpeg', quality);
    });
  },

  async eliminarFoto() {
    const confirm = await Utils.confirm('Eliminar foto', '¿Eliminar tu foto de perfil?');
    if (!confirm) return;
    Utils.showLoading();
    const ok = await Storage.deleteProfilePicture(AppState.currentUserId);
    Utils.hideLoading();
    if (ok) {
      Utils.showToast('✅ Foto eliminada', 'success');
      if (AppState.currentUserData) {
        AppState.currentUserData.profile = { ...(AppState.currentUserData.profile || {}), photoURL: null };
      }
      this.cargarFotoActual(null);
      await this._pintarAvatarDashboard(null);
      await Profile.cargarPerfil(true);
      if (window.Friends) Friends.cargarListaAmigos();
      if (window.Chat) Chat.updateUnreadBadge();
    } else {
      Utils.showToast('Error al eliminar foto', 'error');
    }
  },

  // ============================================================
  //  🏆 MODAL DE RÉCORDS PERSONALES (detalle completo)
  // ============================================================
  // Se abre al pulsar la tarjeta compacta de récords del perfil. Muestra
  // el desglose por distancia estándar (con ritmo y fecha de cada marca),
  // más el resumen de racha/distancia máxima/mejor ritmo que ya se veía
  // en la tarjeta. Se construye el modal por JS (mismo patrón que
  // GPSTrackViewer) para no tener que tocar el HTML base.
  //
  // NOTA (reescrito): la versión anterior añadía el modal al overlay
  // (overlay.appendChild(modal)) y LUEGO otra vez directamente al body
  // (document.body.appendChild(modal)). Ese segundo appendChild movía el
  // modal (un nodo solo puede tener un padre) fuera del overlay y lo
  // dejaba como hijo normal de <body>, sin position:fixed ni z-index
  // propios, así que quedaba pintado por detrás del overlay a pantalla
  // completa (rgba(0,0,0,0.8)): de ahí la pantalla en negro sin modal
  // visible. Ahora solo se hace overlay.appendChild(modal) seguido de
  // document.body.appendChild(overlay), un único árbol.
  async abrirModalRecords() {
    if (!AppState.currentUserId) return;
    this.cerrarModalRecords();

    const overlay = document.createElement('div');
    overlay.id = 'recordsModalOverlay';
    overlay.style.cssText = `
      position:fixed; top:0; left:0; width:100%; height:100%;
      background:rgba(0,0,0,0.8); z-index:20002;
      display:flex; align-items:center; justify-content:center;
      opacity:0; transition:opacity 0.2s ease;
    `;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.cerrarModalRecords(); });

    const modal = document.createElement('div');
    modal.id = 'recordsModal';
    modal.style.cssText = `
      background:var(--bg-card); border:1px solid var(--border-color);
      border-radius:16px; padding:20px; max-width:480px; width:90%;
      max-height:85vh; max-height:calc(var(--ri5-vh, 1vh) * 85); overflow-y:auto; box-shadow:var(--shadow-lg);
      opacity:0;
      transition:opacity 0.2s ease;
    `;
    // Si ya hay datos en caché (sessionStorage, precargados al entrar en
    // la app o refrescados tras la última sesión marcada), se pintan
    // directamente aquí -- sin placeholder de "Cargando…" -- para que el
    // modal se abra ya relleno a la primera. Solo se muestra "Cargando…"
    // si de verdad no hay nada en caché todavía (p.ej. justo después de
    // instalar la app, antes de que termine el primer login).
    const cacheInicial = Gamification.getCached(AppState.currentUserId);
    modal.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <h3 style="margin:0; color:var(--gold);">🏆 RÉCORDS PERSONALES</h3>
      </div>
      <div id="recordsModalContenido">${cacheInicial ? this._renderRecordsContenido(cacheInicial) : '<p style="text-align:center; padding:20px 0;">' + Utils.cargandoHTML('CARGANDO') + '</p>'}</div>
      <div style="display:flex; justify-content:center; margin-top:20px;">
        <button id="closeRecordsModalBtn" class="action-button" style="margin:0;">CERRAR</button>
      </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    Utils.mostrarVentana(overlay, modal);

    document.getElementById('closeRecordsModalBtn').addEventListener('click', () => this.cerrarModalRecords());

    try {
      const gamificationData = await Gamification.getData(AppState.currentUserId);
      // Si el modal ya se pintó desde caché con exactamente los mismos
      // datos, no se vuelve a tocar el DOM (evita un parpadeo visual
      // inútil). Solo se repinta si no había caché o si los datos
      // realmente han cambiado desde entonces.
      if (cacheInicial && JSON.stringify(cacheInicial) === JSON.stringify(gamificationData)) return;
      await Utils.esperarAnimacion(document.getElementById('recordsModalContenido'));
      const contenido = document.getElementById('recordsModalContenido');
      if (!contenido) return;
      if (!gamificationData) { contenido.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">Sin datos disponibles.</p>'; return; }
      contenido.innerHTML = this._renderRecordsContenido(gamificationData);
    } catch (e) {
      console.error('Error abriendo modal de récords:', e);
      if (!cacheInicial) {
        await Utils.esperarAnimacion(document.getElementById('recordsModalContenido'));
        const contenido = document.getElementById('recordsModalContenido');
        if (contenido) contenido.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">Error al cargar los récords.</p>';
      }
    }
  },

  // Genera el HTML interior del modal de récords a partir de los datos de
  // gamificación. Separado de abrirModalRecords() para poder usarlo tanto
  // con los datos en caché (pintado instantáneo) como con los datos
  // frescos de Firestore (repintado silencioso si hay diferencias).
  _renderRecordsContenido(gamificationData) {
      const nombresDistancia = { '1': '1 km', '5': '5 km', '10': '10 km', '21.1': 'Media maratón', '42.2': 'Maratón' };
      const records = gamificationData.personalRecords || {};
      const filasRecord = Gamification.RECORD_DISTANCES.map(d => {
        const key = String(d);
        const r = records[key];
        if (!r) {
          return `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border-color); opacity:0.5;">
              <div style="font-size:14px; font-weight:600;">${nombresDistancia[key] || key + ' km'}</div>
              <span style="font-size:12px; color:var(--text-secondary);">Sin marca</span>
            </div>`;
        }
        const paceStr = r.distanciaKm > 0 ? Utils.formatTime((r.durationMs / r.distanciaKm), true) : '--:--';
        const fechaStr = r.fecha ? new Date(r.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
        return `
          <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border-color);">
            <div>
              <div style="font-size:14px; font-weight:600;">${nombresDistancia[key] || key + ' km'}</div>
              <div style="font-size:10px; color:var(--text-secondary);">${fechaStr} · ritmo ${paceStr}/km</div>
            </div>
            <strong style="font-size:16px; color:var(--gold);">${Utils.formatTime(r.durationMs, true)}</strong>
          </div>`;
      }).join('');

      const numRecords = Object.keys(records).length;
      const bestStreak = gamificationData.bestStreakDays || 0;
      const maxDistSingle = gamificationData.maxDistanceSingle || 0;
      const bestPaceGlobal = gamificationData.bestPace;

      return `
        <div style="display:flex; justify-content:space-between; gap:8px; text-align:center; margin-bottom:16px; padding-bottom:16px; border-bottom:2px solid var(--border-color);">
          ${this._renderEstadisticasRecords(bestStreak, maxDistSingle, bestPaceGlobal)}
        </div>
        <div style="font-size:10px; letter-spacing:1px; text-transform:uppercase; color:var(--text-secondary); margin-bottom:8px;">Marcas por distancia (${numRecords}/${Gamification.RECORD_DISTANCES.length})</div>
        ${filasRecord}
        <p style="text-align:center; font-size:10px; color:var(--text-secondary); margin-top:14px;">Los récords solo se registran con el GPS activado: cualquier tramo de tu recorrido que iguale esa distancia cuenta como intento (aunque sea parte de una carrera más larga), medido de verdad por el GPS. Las sesiones marcadas sin GPS no cuentan para récords.</p>
      `;
  },

  cerrarModalRecords() {
    const modal = document.getElementById('recordsModal');
    const overlay = document.getElementById('recordsModalOverlay');
    if (!overlay && !modal) return;
    if (modal) {
      modal.style.transition = 'none'; modal.style.opacity = '0';
    }
    if (overlay) {
      overlay.style.transition = 'none'; overlay.style.pointerEvents = 'none'; overlay.style.opacity = '0';
      setTimeout(() => {
        modal?.remove();
        overlay?.remove();
      }, 200);
    } else {
      modal?.remove();
    }
  },

  // ============================================================
  //  🔥 GUARDAR PERFIL CON VALIDACIONES DE PESO Y ALTURA
  // ============================================================
  // ============================================================
  //  🔥 CAMBIO DE NOMBRE DE USUARIO
  // ============================================================
  // Devuelve true si se cambió, false si no (ya ha mostrado el toast).
  // Atómico: reserva usernames/{nuevo} + libera usernames/{viejo} +
  // actualiza users/{uid} en un solo batch. Si otra persona reserva el
  // mismo nombre a la vez, el batch entero falla y no se toca nada.
  // Las reglas (reglas.js > cambioUsernameValido) lo vuelven a exigir en
  // el servidor: 3-20 caracteres, reserva propia y 30 días entre cambios.
  async _cambiarUsername(nuevo) {
    const uid = AppState.currentUserId;
    const datos = AppState.currentUserData || {};
    const actual = datos.username || '';
    const fallo = (msg) => { Utils.showToast(msg, 'error'); return false; };

    if (nuevo.length < 3 || nuevo.length > 20) return fallo('⚠️ El nombre de usuario debe tener entre 3 y 20 caracteres');
    if (!/^[\p{L}\p{N}_]+$/u.test(nuevo)) return fallo('⚠️ Solo letras, números y guión bajo en el nombre de usuario');

    // Cooldown de 30 días (las reglas lo comprueban también en servidor)
    // El admin puede cambiarse el nombre cuando quiera y las veces que quiera
    // (sin cooldown). Las reglas de Firestore (reglas.js) deben permitirlo
    // también para admins: ver nota de entrega.
    const ts = datos.usernameChangedAt;
    const ultimo = ts?.toDate ? ts.toDate() : (ts ? new Date(ts) : null);
    if (!AppState.isAdmin && ultimo && !isNaN(ultimo)) {
      const proximo = new Date(ultimo.getTime() + 30 * 24 * 60 * 60 * 1000);
      if (proximo > new Date()) {
        return fallo(`⚠️ Solo puedes cambiar el nombre una vez cada 30 días. Podrás hacerlo a partir del ${proximo.toLocaleDateString()}`);
      }
    }

    try {
      const db = firebaseServices.db;
      const normalizado = Auth._normalizeString(nuevo);

      // Nombre ocupado: por reserva exacta o por otro usuario con el mismo
      // nombre sin distinguir mayúsculas/acentos.
      const [reserva, parecidos, reservaVieja] = await Promise.all([
        db.collection('usernames').doc(nuevo).get(),
        db.collection('users').where('username_lowercase', '==', normalizado).limit(3).get(),
        actual ? db.collection('usernames').doc(actual).get() : Promise.resolve(null)
      ]);
      const ocupadoPorOtro = (reserva.exists && reserva.data().uid !== uid)
        || parecidos.docs.some(d => d.id !== uid);
      if (ocupadoPorOtro) return fallo('⚠️ Ese nombre de usuario ya está en uso. Elige otro.');

      const batch = db.batch();
      if (!reserva.exists) {
        batch.set(db.collection('usernames').doc(nuevo), { uid, createdAt: firebaseServices.Timestamp.now() });
      }
      if (reservaVieja && reservaVieja.exists && reservaVieja.data().uid === uid && actual !== nuevo) {
        batch.delete(db.collection('usernames').doc(actual));
      }
      batch.update(db.collection('users').doc(uid), {
        username: nuevo,
        username_lowercase: normalizado,
        usernameChangedAt: firebaseServices.FieldValue.serverTimestamp()
      });
      await batch.commit();

      // Estado local al día (el listener en tiempo real lo confirmará)
      if (AppState.currentUserData) {
        AppState.currentUserData.username = nuevo;
        AppState.currentUserData.username_lowercase = normalizado;
        AppState.currentUserData.usernameChangedAt = firebaseServices.Timestamp.now();
      }
      AppState.currentUser = Utils.capitalizeUsername(nuevo);

      // Propagación a muro y chats en segundo plano (se reintenta sola en
      // el próximo inicio de sesión si esto se corta a medias).
      if (window.Storage && Storage.autoSyncUsername) {
        Storage.autoSyncUsername(uid, nuevo, { force: true })
          .catch(e => console.warn('Sync de username falló:', e));
      }
      return true;
    } catch (error) {
      console.error('Error cambiando username:', error);
      if (error && error.code === 'permission-denied') {
        return fallo('No se pudo cambiar el nombre (permiso denegado). Comprueba que reglas.js está desplegado' + (AppState.isAdmin ? ' y que permite al admin cambiar el nombre sin límite.' : ' y que no has cambiado el nombre hace menos de 30 días.'));
      }
      return fallo('Error al cambiar el nombre de usuario');
    }
  },

  async guardarPerfil() {
    Utils.showLoading();
    try {
      const bio = document.getElementById('editBio')?.value.trim() || '';
      const city = document.getElementById('editCity')?.value.trim() || '';
      const birthDate = document.getElementById('editBirthDate')?.value || null;
      const gender = document.getElementById('editGender')?.value || '';
      const weight = parseFloat(document.getElementById('editWeight')?.value) || null;
      const alturaMetros = parseFloat(document.getElementById('editHeight')?.value) || null;

      // 🔥 v294: la edad ya no se escribe a mano -- se calcula a partir de
      // la fecha de nacimiento en el momento de guardar (y se recalcula
      // sola en cada visita, ver cargarPerfil). Se valida el rango 14-85
      // sobre la edad resultante, igual que antes se validaba el número
      // escrito a mano. Si se deja el campo vacío, se borra también la
      // edad (perfil "sin edad" hasta que se rellene la fecha).
      const age = birthDate ? this._calcularEdad(birthDate) : null;
      if (birthDate && age === null) {
        Utils.showToast('⚠️ Fecha de nacimiento no válida', 'error');
        Utils.hideLoading();
        return;
      }
      if (birthDate && new Date(birthDate + 'T00:00:00') > new Date()) {
        Utils.showToast('⚠️ La fecha de nacimiento no puede ser futura', 'error');
        Utils.hideLoading();
        return;
      }
      if (age !== null && (age < 14 || age > 85)) {
        Utils.showToast('⚠️ La edad debe estar entre 14 y 85 años', 'error');
        Utils.hideLoading();
        return;
      }

      // 🔥 NUEVO: Validación de peso (30-250 kg)
      if (weight !== null && (weight < 30 || weight > 250)) {
        Utils.showToast('⚠️ El peso debe estar entre 30 y 250 kg', 'error');
        Utils.hideLoading();
        return;
      }

      // Validación de altura en metros (antes decía "cm" en el mensaje de
      // error aunque el campo, mal etiquetado, mezclaba las dos unidades).
      if (alturaMetros !== null && (alturaMetros < 1.00 || alturaMetros > 2.50)) {
        Utils.showToast('⚠️ La altura debe estar entre 1.00 y 2.50 m', 'error');
        Utils.hideLoading();
        return;
      }
      // Se guarda en cm por dentro (compatible con los datos ya guardados
      // de otros usuarios, que el resto de la app ya divide entre 100 para
      // mostrar en metros), pero se introduce y valida siempre en metros.
      const height = alturaMetros !== null ? Math.round(alturaMetros * 100) : null;

      // 🔥 Cambio de nombre de usuario (opcional): si el campo cambió, se
      // valida, se reserva el nuevo nombre y se libera el viejo en UN batch
      // (ver _cambiarUsername). Si falla, se aborta el guardado entero para
      // que el usuario vea el motivo y no crea que todo se guardó.
      const nuevoUsername = (document.getElementById('editUsername')?.value || '').trim();
      const usernameActual = AppState.currentUserData?.username || '';
      if (nuevoUsername && nuevoUsername !== usernameActual) {
        const okUsername = await this._cambiarUsername(nuevoUsername);
        if (!okUsername) { Utils.hideLoading(); return; }
      }

      // 🔒 Peso, altura, nacimiento, edad y sexo se guardan en saludPrivada/{uid} (solo el dueño y
      // el admin los leen), y se borran del documento público users/{uid}. El peso se copia además a
      // perfilSocial (amigos y entrenador) porque las sesiones enviadas se personalizan con él.
      // v10.40: si los datos de salud aún no se han leído de Firestore, NO se guarda (se pisarían con vacíos).
      if (!AppState.saludCargada) {
        try { if (AppState.cargarSaludPrivada) await AppState.cargarSaludPrivada(); } catch (_) {}
        if (!AppState.saludCargada) {
          Utils.showToast('⚠️ No se han podido cargar tus datos de salud. Revisa la conexión y vuelve a intentarlo; no se ha guardado nada.', 'error', 6000);
          Utils.hideLoading();
          return;
        }
      }
      const FV = firebaseServices.FieldValue;
      const saludData = { birthDate, age, gender, weight, height };
      const updateData = {
        'profile.bio': bio,
        'profile.city': city,
        'profile.birthDate': FV.delete(),
        'profile.age': FV.delete(),
        'profile.gender': FV.delete(),
        'profile.weight': FV.delete(),
        'profile.height': FV.delete()
      };

      // Primero lo privado: si fallase, no se toca nada de lo público.
      await firebaseServices.db.collection('saludPrivada').doc(AppState.currentUserId).set(saludData, { merge: true });
      await Promise.all([
        firebaseServices.db.collection('users').doc(AppState.currentUserId).update(updateData),
        firebaseServices.db.collection('perfilSocial').doc(AppState.currentUserId).set({ bio, age, city, weight })
      ]);
      AppState.saludPrivada = { ...saludData };

      if (AppState.currentUserData) {
        AppState.currentUserData.profile = {
          ...(AppState.currentUserData.profile || {}),
          bio,
          city,
          birthDate,
          age,
          gender,
          weight,
          height
        };
      }

      Utils.showToast('✅ Perfil actualizado', 'success');
      // 🔥 FIX toast contradictorio: el perfil ya está guardado en
      // Firestore en este punto -- refrescar la vista y cerrar el modal
      // es solo housekeeping. Antes iba en el mismo try: si el refresco
      // fallaba, se veía "Error al guardar perfil" aunque SÍ se hubiera
      // guardado bien.
      try {
        await this.cargarPerfil(true);
        this.cerrarModal();
      } catch (refreshErr) {
        console.error('Error refrescando UI tras guardar el perfil:', refreshErr);
      }
    } catch (error) {
      console.error('Error guardando perfil:', error);
      Utils.showToast('Error al guardar perfil', 'error');
    } finally {
      Utils.hideLoading();
    }
  }
};

window.Profile = Profile;
console.log('✅ profile.js v10.13 - Lecturas de gamification/amigos huérfanos deduplicadas en cargarPerfil');