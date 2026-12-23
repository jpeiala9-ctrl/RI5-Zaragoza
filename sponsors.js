// Cambio (entrada de ventanas): la ventana de estadísticas entra con la entrada única de la app (Utils.mostrarVentana).
// ==================== sponsors.js ====================
// NUEVO MÓDULO. Gestiona las "tiendas patrocinadoras" que aparecen como
// banner en el Dashboard (Inicio) y dentro del aviso de kilometraje de
// zapatillas, a cambio de material/descuentos para los usuarios de RI5.
//
// Versión: 1.29
// - Al pulsar la casa de la barra el banner ya no se agranda y se encoge: la altura final se calcula una sola vez por ancho + tiendas activas
//   (antes el ajuste fino dependía de qué tienda estaba a la vista) y medir + afinar es un único cambio de altura, sin animaciones intermedias.
// Versión: 1.28
// - La altura de la tarjeta se mide DURANTE la animación de «RI5 | Running LAB» (se quita un instante la clase ri5-booting sin pintar), así que al
//   desaparecer el splash el Dashboard ya está completo y no se mueve nada.
// - Si el Dashboard aún no se ve cuando se pinta el banner, ya no queda con altura 0 (y luego «crece» de golpe): reserva el hueco con la última altura real.
// - Banner de Inicio: sin «salto» al entrar en la app. La altura definitiva (incluido el ajuste fino que antes se aplicaba un fotograma después) se calcula antes de pintar,
//   y si luego cambia algo (p. ej. carga la tipografía) la altura se anima suavemente en vez de saltar.
// Versión: 1.27
// - Banner de Inicio rediseñado como «cupón»: descuento en grande a la izquierda, línea de puntos tipo ticket y «Tu código» a la derecha
//   (al tocarlo se copia). El botón grande lleva un destello suave cada pocos segundos (se apaga con «reducir movimiento»). La tarjeta
//   compacta del aviso de zapatillas no cambia.
// Versión: 1.26
// - Tarjeta con código: la píldora dice «10 % de descuento» y a su lado, discreto, «Código XXXX 📋» (copia solo el código); el botón
//   grande pasa a «COPIAR CÓDIGO E IR A LA TIENDA» (copia el código y abre la tienda). Se quita el recuadro grande con COPIAR.
// Versión: 1.25
// - Etiqueta de la tarjeta: «🤝 Patrocinado» (antes «Tienda colaboradora»).
// - Código de descuento: campo nuevo `codigo` en el formulario de tienda; la tarjeta lo muestra con un botón COPIAR.
// - Estadísticas: se cuentan también las VISTAS del banner de Inicio (sponsors/{id}/vistas/{uid}, máx. 1 al día por persona y
//   tienda) y se muestra el porcentaje de personas que han pulsado sobre las que lo han visto. Requiere las reglas nuevas.
// Versión: 1.24
// - FIX aviso de zapatillas (500 km y cada 100 km): antes mostraba siempre la PRIMERA tienda activa (la de menor orden), por eso
//   podía salir la tienda de nutrición en vez de la de zapatillas. Ahora el admin elige qué tienda sale ahí con la casilla
//   «Mostrar en el aviso de zapatillas» del formulario de tienda (campo nuevo `avisoZapatillas`). Solo una tienda a la vez: al
//   marcarla en una, se desmarca en las demás. La tienda elegida tiene que estar activa y con enlace; si no hay ninguna elegida,
//   el aviso sale solo con el texto de cambiar de zapatillas, sin tienda. En la tarjeta del panel se ve la etiqueta de la elegida.
// Versión: 1.23
// - Banner del Dashboard: con más de una tienda salen puntitos centrados debajo (el de la tienda actual en el color de esa tienda) y se cambia
//   de tienda deslizando el dedo a izquierda/derecha, además del cambio automático. Al deslizar se reinicia el temporizador de 8 s.
// Versión: 1.22
// - (misma versión) El botón «IR A LA TIENDA» y la píldora de descuento se anclan abajo de la tarjeta: siempre en el
//   mismo sitio; la tienda con menos texto solo deja más aire bajo la descripción.
// - Banner rotatorio sin saltos y con animación: (1) todas las tarjetas ocupan la MISMA altura (la de la más alta, medida
//   con el ancho real; se recalcula al girar el móvil o al cambiar el ancho), así el resto del Dashboard no se mueve
//   aunque una tienda tenga más texto que otra. (2) El cambio es una transición de 0,6 s: la tarjeta que sale se
//   desliza un poco hacia la izquierda y se desvanece mientras la nueva entra desde la derecha. Con «reducir
//   movimiento» el cambio es directo.
// Versión: 1.21
// - Banner del Dashboard con varias tiendas: si hay más de una tienda activa, la tarjeta cambia sola de una a otra
//   cada 8 s (con un fundido corto), igual que las tarjetas de consejos. Solo rota mientras la pestaña Inicio está
//   visible y la app en primer plano. Con una sola tienda no cambia nada. Al volver a pintar el Dashboard se mantiene
//   la tienda que se estaba viendo (no vuelve siempre a la primera) y se precargan las imágenes de todas.
// Versión: 1.20
// - Modal de ESTADÍSTICAS: al terminar la animación de «CARGANDO» se ve directamente el modal. Antes se quitaba la pantalla
//   de carga, se veía un instante la pantalla de detrás y el modal entraba con su fundido. Ahora el modal se monta (sin
//   fundido, con data-no-fade) mientras la pantalla de carga sigue encima, y después se quita esa pantalla.
// Versión: 1.19
// - Panel de admin, tarjeta de tienda: (1) el botón ESTADÍSTICAS pasa a ser una cápsula cuadrada con
//   las esquinas de la app y el emoticono 📊 (acabado metálico, se hunde al pulsarla). (2) Al pulsarla sale
//   primero la animación de «CARGANDO» de la app y el modal solo se abre cuando los datos ya están leídos y la
//   animación ha terminado entera (antes el modal salía vacío con su propio «Cargando»). (3) EDITAR y ELIMINAR
//   con el estilo de la app: ELIMINAR (rojo) a la izquierda y EDITAR (dorado) a la derecha, mismo tamaño.
// Versión: 1.18
// - Banner del Dashboard más sobrio: se quitan el brillo diagonal que lo cruzaba cada 6 s y el halo que
//   respiraba (box-shadow). Ahora SOLO el borde, del color de la tienda, se aviva y se apaga muy despacio
//   (4,5 s). Sin elementos extra dentro de la tarjeta. Respeta prefers-reduced-motion (borde fijo).
// Versión: 1.17
// - Contraste: con una tienda a la que se le ha puesto color, la etiqueta "Tienda colaboradora" y el
//   texto de la píldora de descuento ya NO usan ese color (se perdían sobre el fondo teñido del mismo
//   tono, sobre todo con colores oscuros): usan el color de texto del tema (claro en tema oscuro,
//   oscuro en tema claro). El color de la tienda queda en borde, fondo, aro de imagen y píldora (borde).
//   Sin color elegido se mantiene el dorado de siempre.
// Versión: 1.16
// - El color de la tarjeta de tienda ya NO es el del nivel del usuario: lo elige el admin para cada
//   tienda (selector de color en el formulario, campo 'color' en Firestore; por defecto dorado), así
//   se puede asociar el color a la marca del patrocinador. Se aplica al banner del Dashboard, al
//   aviso de zapatillas y a la tarjeta del panel de admin.
// Versión: 1.15
// - Banner del Dashboard más vistoso: la tarjeta se tiñe con el color del NIVEL del usuario
//   (aro de la imagen, etiqueta, píldora de descuento, borde y degradado de fondo), con un
//   brillo suave que la cruza cada pocos segundos y un halo que "respira". Respeta
//   prefers-reduced-motion. El aviso de zapatillas (compacto) sigue en dorado.
// Versión: 1.14
// - FIX lectura duplicada: comprobarUmbralZapatilla() pedía el documento
//   de gamification dos veces seguidas (una vía Gamification.getCurrentShoe,
//   otra con un ref.get() suelto para zapatillaAlertaKm/zapatillaAlertaNombre).
//   Ahora se pide una sola vez con Gamification.getData() y se reutiliza
//   para ambas cosas. Se ejecuta en cada sesión completada, así que es
//   una lectura menos por cada sesión marcada.
// Versión: 1.13
// - Panel de admin (Administración → Tienda): AppState.precargarDatos()
//   (app.js) ahora llama Y ESPERA a precargarAdminLista() para la cuenta
//   de admin, junto al muro y el banner de tienda, antes de ocultar el
//   splash -- antes solo se disparaba sola al evento 'ri5:appready', sin
//   esperarse, así que si el admin navegaba muy rápido hasta esa pantalla
//   todavía la podía pillar a medias ("Cargando..."). El disparador por
//   evento se mantiene como red de seguridad, ahora normalmente en
//   silencio (ver el comentario junto a él, más abajo).
// Versión: 1.12
// - Nuevo precargarBannerInicio(): se llama desde AppState.precargarDatos
//   (app.js), en paralelo con la precarga del muro y AWAITEADA como ella
//   -- antes de que se oculte el splash de entrada. Consulta la tienda
//   activa y fuerza además la descarga de su imagen (_precargarImagen,
//   con new Image() y un timeout de seguridad de 3s) antes de devolver
//   el control. renderBannerInicio() (la que pinta de verdad la tarjeta)
//   consume ese resultado ya listo la primera vez, así que al entrar a
//   la app el banner del Dashboard -- imagen incluida -- ya está
//   completo desde el primer instante, sin ningún parpadeo ni "aparece
//   tarde". Repintados posteriores del Dashboard (cambiar de pestaña y
//   volver) siguen consultando Firestore de verdad, como antes.
// Versión: 1.11
// - Panel de admin: el contador de clics pasa de ir junto a la píldora
//   de descuento a la esquina superior derecha de la tarjeta (posición
//   absoluta), dejando la fila de abajo solo para la píldora de
//   descuento (si la tienda tiene uno configurado).
// Versión: 1.10
// - Panel de admin: la tarjeta pasa a tener el MISMO aspecto que la del
//   Dashboard (_tarjetaHTML) -- imagen grande, etiqueta "🤝 Tienda
//   colaboradora", nombre, descripción y píldora de descuento -- en vez
//   de su propio diseño más reducido. Se mantiene lo propio del admin:
//   la imagen sigue siendo el interruptor activo/inactivo (toca para
//   activar/desactivar) y, cuando está activa, tanto el aro de la
//   imagen como el fondo/borde de toda la tarjeta se tiñen con el color
//   de NIVEL del admin (igual que ya hacía la v1.6). Donde el Dashboard
//   tiene el botón "IR A LA TIENDA", aquí van EDITAR/ELIMINAR a partes
//   iguales, debajo del todo. El contador de clics se mantiene, ahora
//   junto a la píldora de descuento en vez de bajo la foto.
// Versión: 1.9
// - Panel de admin: mismo patrón de precarga+caché que ya usan otras
//   listas de la app (historial de sesiones enviadas, explorar
//   usuarios). Antes, cada vez que se abría la pestaña Administración >
//   Tienda se volvía a pedir la lista entera a Firestore, con un
//   "Cargando..." de por medio. Ahora: `precargarAdminLista()` se lanza
//   sola en segundo plano en cuanto la app está lista (evento
//   'ri5:appready', con red de seguridad por si sponsors.js carga
//   después de que ya haya disparado), deja la lista pintada en su
//   contenedor aunque la pestaña esté oculta -- igual que hace
//   session-invites.js con su historial. `cargarAdminLista()` (la que
//   dispara abrir la pestaña) ya no toca Firestore si eso ya pasó: la
//   lista aparece directa, sin carga. Solo se vuelve a pedir de verdad
//   cuando hay un cambio real -- crear/editar/eliminar una tienda
//   (`guardar()`/`eliminar()`, vía la nueva `_recargarAdminListaDesde
//   Firestore()`) -- activar/desactivar sigue sin consultar nada, como
//   ya hacía desde la v1.6. NOTA: no se ha tocado app.js (no se subió
//   en esta ronda) -- lo suyo sería que `AppState.precargarDatos()`
//   también llamara a esto para ir totalmente en línea con el patrón
//   centralizado del resto de módulos, pero enganchado directamente al
//   evento 'ri5:appready' funciona igual sin necesidad de tocarlo.
// Versión: 1.8
// - Tras ver la v1.7, tres ajustes más: (1) "editar"/"eliminar" se
//   reducen (padding y font-size menores, radio 8px) -- seguían
//   pareciendo grandes. (2) el color de nivel del admin, al ser el
//   borde/fondo de la tarjeta lo único que marca "activa", podía no
//   distinguirse bien en modo oscuro con algunos niveles -- el borde
//   pasa de 1px a 2px cuando está activa y el tinte de fondo sube de
//   ~10% a ~20% de opacidad (de '1A' a '33' en hex-alpha), más
//   contraste sin cambiar de color. (3) quitada la insignia ✓ de la
//   esquina de la foto -- ya era redundante, la tarjeta entera (fondo +
//   borde) deja claro el estado activo/inactivo.
// Versión: 1.7
// - Ajustes menores sobre la v1.6 del panel de admin, a petición del
//   usuario: "editar" y "eliminar" pasan a flex:1 (ocupan el mismo
//   ancho exacto cada uno, ya no depende de si el texto es más largo);
//   el contador de clics pierde el emoji 👆 (queda solo "N clics").
//   Cambios de index.html en la misma ronda (no en este archivo): el
//   título de la sección pasa de "TIENDAS PATROCINADORAS" a "TIENDAS
//   COLABORADORAS"; el modal de alta/edición pierde el botón de texto
//   "Elegir foto de la tienda" (la imagen ya era clicable de por sí,
//   ahora es la ÚNICA forma de cambiarla) y reduce ligeramente sus
//   márgenes para no necesitar scroll.
// Versión: 1.6
// - REVERTIDO el rediseño v1.5 (chips rellenos + píldora de estado
//   separada) a petición del usuario, volviendo a la base v1.4 (foto
//   como interruptor único, sin píldora de estado aparte) y aplicando
//   sobre ESA base los cambios que pidió tras verla:
//   (1) foto/logo más grande (44px -> 64px), con la insignia ✓ de la
//       esquina reducida (16px -> 13px) para no quedar desproporcionada.
//   (2) nombre completo: ya no se trunca con "..." (antes
//       white-space:nowrap+ellipsis), ahora salta de línea si hace falta.
//   (3) el contador de clics baja de la fila de botones a quedar debajo
//       de la foto, en su propia columna.
//   (4) "editar"/"eliminar" vuelven al estilo de botón con borde simple
//       (sin relleno de color) que ya usa el resto de la app, y el de
//       eliminar pierde también su emoji 🗑️ (pasa a texto "ELIMINAR"),
//       igual que se pidió con "editar" en la v1.4.
//   (5) al pulsar activar/desactivar ya NO se recarga la lista entera
//       desde Firestore (eso mostraba "Cargando..." un instante) --
//       toggleActivo() ahora repinta al instante desde los datos que ya
//       tiene en memoria (_pintarListaAdmin), sin ninguna consulta
//       adicional ni parpadeo.
//   (6) si la tienda está activa, la tarjeta (fondo, borde, aro de la
//       foto e insignia ✓) usa el color del NIVEL de gamificación del
//       propio admin (Gamification.getColorByLevel, el mismo que ya
//       colorea su nombre/avatar en el resto de la app) en vez de un
//       verde fijo -- se pide una vez por carga de la pestaña
//       (_obtenerColorNivelAdmin) y se cachea en memoria, así que no
//       añade ninguna consulta extra al activar/desactivar.
// Versión: 1.5
// - REDISEÑO visual (panel de admin, a petición del usuario sobre una
//   captura con anotaciones): la tarjeta gana sombra y radio mayor
//   (16px). Se añade de vuelta un indicador de estado, pero esta vez
//   como una píldora pequeña (punto de color + "ACTIVA"/"INACTIVA") en
//   la esquina superior derecha de la cabecera, en el hueco vacío junto
//   al nombre que el usuario señaló -- sigue llamando a toggleActivo, lo
//   mismo que ya hacía tocar la foto. La insignia de clics gana un
//   circulito de icono con tinte azul. Los botones de acción pasan de
//   contorno plano a "chips" rellenos: EDITAR en dorado (se mantiene sin
//   emoji de lápiz, como se pidió en la v1.4) y eliminar como círculo
//   relleno en tono rosado con su 🗑️.
// Versión: 1.4
// - REDISEÑO (panel de admin, a petición del usuario, sobre una
//   captura con anotaciones): la fila inferior de cada tarjeta se
//   reorganiza en dos grupos. (1) Los clics pasan de texto suelto a una
//   pequeña insignia redondeada (píldora con borde, número en negrita)
//   en vez de ir mezclados con el aviso de "sin enlace todavía" en la
//   misma línea de texto. (2) El botón "editar" pierde el emoji ✏️ (a
//   petición expresa) y pasa a texto "EDITAR"; el botón eliminar
//   conserva su 🗑️, que no se pidió quitar. Ambos siguen llamando
//   exactamente a lo mismo (abrirFormulario / eliminar).
// Versión: 1.3
// - REDISEÑO (panel de admin, a petición del usuario): se elimina del
//   todo el botón "ACTIVA/INACTIVA" -- el nombre de la tienda ahora
//   ocupa ese hueco entero (flex:1 ya lo tenía, simplemente ya no hay
//   nada con lo que competir por sitio). En su lugar, la propia
//   foto/logo del colaborador es el interruptor: un toque sobre ella
//   llama a lo mismo que llamaba el botón (toggleActivo), sin tocar esa
//   función. El estado se lee en dos sitios a la vez -- aro + insignia
//   ✓ en verde (var(--realizado-color), el mismo verde que ya usa la
//   app para "sesión realizada") alrededor de la foto, y un tinte verde
//   sutil en toda la tarjeta -- para que se note aunque la foto sea
//   pequeña o no tenga imagen subida todavía (queda el emoji 🏬 con el
//   mismo aro).
// Versión: 1.2
// - FIX: En el panel de admin, el botón "✅ ACTIVA / ⛔ INACTIVA" (con
//   emoji + palabra larga y max-width:45% del ancho de la fila) podía
//   quedarse con más ancho que el propio nombre de la tienda (flex:1),
//   cortándolo con "...". Se sustituye el emoji por un punto de color de
//   6px y se acortan las etiquetas a "ACTIVA"/"INACTIVA", con menos
//   padding y una fuente algo menor -- el botón ocupa ahora solo lo que
//   necesita su texto, sin un ancho mínimo artificial, dejando mucho más
//   sitio al nombre.
// - MEJORA: la tarjeta del banner del Dashboard usaba el mismo fondo
//   plano (var(--bg-secondary)) que cualquier otra tarjeta de
//   estadísticas del Dashboard, así que un patrocinador que pagara por
//   aparecer ahí se confundía visualmente con "sesiones esta semana" o
//   "calorías". Ahora lleva un tinte dorado sutil (gradiente + borde en
//   rgba(192,160,96,...)) para leerse de un vistazo como contenido
//   patrocinado, sin cambiar su estructura ni sus colores de texto. De
//   paso, la descripción pasa de 1 a 2 líneas en esta versión grande
//   (la del aviso de zapatillas, más pequeña, se queda en 1 línea).
// Versión: 1.1
// - FIX: Se ajusta el diseño de la parte inferior de la tarjeta para
//   evitar que el botón "IR A LA TIENDA" se salga de su contenedor en
//   pantallas estrechas. Antes tenía flex-shrink:0 y white-space:nowrap,
//   lo que forzaba su ancho mínimo y provocaba desbordamiento si el
//   descuento o el propio texto del botón eran largos. Ahora se permite
//   que el botón se encoja (flex-shrink:1, min-width:0) y que su texto
//   pueda partirse en varias líneas (text-align:center, word-break),
//   reduciendo además ligeramente su padding y tamaño de fuente para
//   que quede más compacto y estéticamente dentro de la tarjeta.
// - Colección Firestore 'sponsors': cada documento es una tienda
//   patrocinadora (nombre, descripción, descuento, enlace, imagen, activo,
//   orden, clics). Se permite crear una tienda SIN enlace todavía (queda
//   forzada a activo:false hasta que se rellene un enlace real) para poder
//   montar toda la ficha ahora y activarla en cuanto llegue la URL.
// - Reutiliza el sistema de zapatilla YA EXISTENTE en gamification.js
//   (currentShoe.km, ver Gamification.getCurrentShoe) en vez de duplicar
//   el cálculo de distancia -- así no se toca la lógica delicada de
//   reconciliación de km de gamification.js. El seguimiento de "a qué
//   umbral ya se avisó" vive por completo aquí, en el propio documento
//   'gamification/{uid}' pero en campos NUEVOS y separados
//   (zapatillaAlertaKm / zapatillaAlertaNombre) para no interferir con
//   nada que ya existiera.
// - El contador de clics es un único campo 'clics' por tienda (se
//   incrementa tanto desde el banner del Dashboard como desde el aviso de
//   zapatillas -- son el mismo botón, la misma tienda).
//
// IMPORTANTE (pendiente de configurar fuera de este archivo):
// - Reglas de Firestore: hay que permitir lectura de 'sponsors' a
//   cualquier usuario autenticado y escritura solo a administradores,
//   igual que ya se hace con el resto de datos de admin en tu
//   firestore.rules. Este archivo no puede tocar esas reglas.
// - Reglas de Storage: si se sube una foto de tienda, se guarda en
//   'sponsor_images/{sponsorId}.jpg' -- añade una regla equivalente a la
//   de 'profile_pictures' pero restringiendo la escritura a admin.
// ======================================================================

const Sponsors = {
  COLECCION: 'sponsors',

  // A partir de este kilometraje se considera razonable empezar a pensar
  // en cambiar de zapatillas, y a partir de ahí se recuerda otra vez cada
  // INTERVALO_KM (500, 600, 700...). Son constantes fáciles de ajustar si
  // alguna vez quieres mover el umbral.
  UMBRAL_INICIAL_KM: 500,
  INTERVALO_KM: 100,

  // Caché en memoria (no persistida) de las últimas tiendas cargadas,
  // indexadas por id -- así los botones "Ver oferta" solo necesitan el id
  // (evita tener que escapar la URL entera dentro de un atributo onclick).
  _mapaSponsors: {},
  _ultimaListaAdmin: {},
  _adminListaRenderizada: false,
  _cargandoAdminListaPromise: null,
  _colorNivelAdmin: null,
  _imagenPendiente: null,
  _editandoId: null,

  // Resultado de precargarBannerInicio() (llamada durante el arranque
  // desde AppState.precargarDatos, ver más abajo): la tienda activa que
  // le toca mostrar al Dashboard, con su imagen ya descargada por el
  // navegador. renderBannerInicio() la consume UNA sola vez -- la
  // primera vez que pinta de verdad el Dashboard -- y a partir de ahí
  // vuelve a consultar Firestore en cada llamada, como siempre.
  _sponsorPrecargado: null,
  _bannerYaPrecargado: false,
  _activosPrecargados: null,   // v1.21: lista completa de tiendas activas precargada al arrancar
  _bannerLista: [],            // v1.21: tiendas que rotan en el banner del Dashboard
  _bannerIdx: 0,
  _bannerTimer: null,
  _bannerToken: 0,            // v1.22: invalida animaciones pendientes si se repinta el banner
  _bannerAnimando: false,
  _bannerAncho: 0,
  _bannerRO: null,
  _bannerROEl: null,

  // ================== LECTURA / BANNER PÚBLICO ==================

  async getActivos() {
    try {
      const snap = await firebaseServices.db.collection(this.COLECCION)
        .where('activo', '==', true)
        .get();
      const lista = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Orden en el cliente (no en la query) a propósito: así no hace
      // falta crear ningún índice compuesto en Firestore para esto.
      lista.sort((a, b) => (a.orden || 0) - (b.orden || 0));
      lista.forEach(sp => { this._mapaSponsors[sp.id] = sp; });
      return lista;
    } catch (error) {
      console.error('Error cargando tiendas patrocinadoras:', error);
      return [];
    }
  },

  async getTodos() {
    try {
      const snap = await firebaseServices.db.collection(this.COLECCION).get();
      const lista = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      lista.sort((a, b) => (a.orden || 0) - (b.orden || 0));
      return lista;
    } catch (error) {
      console.error('Error cargando lista completa de tiendas:', error);
      return [];
    }
  },

  // Se llama desde el botón "Ir a la tienda", tanto en el banner del
  // Dashboard como dentro del aviso de zapatillas. Busca la tienda en la
  // caché de la última carga (getActivos ya la rellenó) para no depender
  // de escapar el enlace dentro del HTML.
  abrir(id, origen = 'inicio') {
    const sp = this._mapaSponsors[id];
    if (!sp) return;
    const enlace = (sp.enlace || '').trim();
    if (!/^https?:\/\//i.test(enlace)) {
      Utils.showToast('El enlace de esta tienda todavía no está configurado', 'info');
      return;
    }
    // v1.26: si la tienda tiene código, «COPIAR CÓDIGO E IR A LA TIENDA»: se copia ANTES de abrir la web.
    const codigo = sp.codigo ? String(sp.codigo) : '';
    if (codigo && this._copiarTexto(codigo)) Utils.showToast('✅ Código copiado: ' + codigo, 'success', 2500);
    window.open(enlace, '_blank');
    this._registrarVisita(sp.id, origen);
  },

  // Registra el clic de ESTE usuario en sponsors/{id}/visitantes/{uid}: un documento por persona con su número de
  // clics y de dónde vienen ('inicio' = banner de Inicio, 'aviso' = aviso de cambio de zapatillas). Así el panel de
  // admin cuenta personas distintas y clics totales, y se actualiza en tiempo real (onSnapshot). Los clics del propio
  // admin no se cuentan (son pruebas, no gente real). Las reglas de Firestore solo dejan a cada usuario escribir su
  // propio documento y solo sumando 1 cada vez.
  async _registrarVisita(sponsorId, origen) {
    try {
      const uid = AppState.currentUserId;
      if (!uid || AppState.isAdmin === true) return;
      const esAviso = origen === 'aviso';
      const FV = firebaseServices.FieldValue;
      const ref = firebaseServices.db.collection(this.COLECCION).doc(sponsorId).collection('visitantes').doc(uid);
      try {
        await ref.update({
          clics: FV.increment(1),
          clicsInicio: FV.increment(esAviso ? 0 : 1),
          clicsAviso: FV.increment(esAviso ? 1 : 0),
          ultimo: FV.serverTimestamp()
        });
      } catch (err) {
        // Si el documento aún no existe, el update falla como 'not-found' o como 'permission-denied' (las reglas no
        // pueden evaluar un documento inexistente): en ambos casos se intenta crearlo. Cualquier otro error se propaga.
        if (err && err.code !== 'not-found' && err.code !== 'permission-denied') throw err;
        // Primera vez que esta persona pulsa en esta tienda: se crea su documento.
        await ref.set({
          uid,
          clics: 1,
          clicsInicio: esAviso ? 0 : 1,
          clicsAviso: esAviso ? 1 : 0,
          primero: FV.serverTimestamp(),
          ultimo: FV.serverTimestamp()
        });
      }
    } catch (err) {
      console.warn('No se pudo registrar el clic:', err);
    }
  },

  // Construye la tarjeta (imagen/emoji + nombre + descuento + botón).
  // 'compacta' se usa dentro del aviso de zapatillas, donde hay menos
  // espacio disponible que en el banner grande del Dashboard.
  // v1.22: 'fija' = la tarjeta rellena la altura que le da el banner rotatorio: la parte de arriba (imagen, nombre y
  // descripción) queda arriba y el bloque de descuento + botón «IR A LA TIENDA» se ancla ABAJO, así el botón está
  // siempre en el mismo sitio y solo cambia el aire que queda bajo la descripción.
  _tarjetaHTML(sp, compacta = false, fija = false) {
    const nombre = Utils.escapeHTML(sp.nombre || 'Tienda colaboradora');
    const descripcion = sp.descripcion ? Utils.escapeHTML(sp.descripcion) : '';
    let descuento = sp.descuento ? Utils.escapeHTML(sp.descuento) : '';
    // v1.26: si el texto es solo un porcentaje («10 %»), se muestra «10 % de descuento».
    if (/^\s*\d+([.,]\d+)?\s*%\s*$/.test(sp.descuento || '')) descuento += ' de descuento';
    const imagen = sp.imagenUrl
      ? `<img src="${Utils.escapeHTML(sp.imagenUrl)}" style="width:100%; height:100%; object-fit:cover;" onerror="this.parentElement.innerHTML='🏬';">`
      : `<span style="font-size:${compacta ? '26px' : '30px'};">🏬</span>`;
    const tamañoImg = 56;
    // v1.16: color propio de la tienda (lo elige el admin en el formulario). Si no tiene, dorado.
    const ac = this._colorValido(sp.color);
    const varsColor = ac ? `--sp-accent:${ac}; --sp-accent-soft:${ac}26; --sp-accent-border:${ac}73; --sp-label:var(--text-secondary); --sp-pilltext:var(--text-primary);` : '';

    // FIX: La píldora de descuento ahora puede encogerse (flex-shrink:1,
    // min-width:0) y su texto puede partirse en varias líneas, para no
    // forzar el ancho del contenedor flex en pantallas pequeñas.
    const pillDescuento = descuento
      ? `<div style="display:inline-flex; align-items:center; padding:4px 10px; background:var(--sp-accent-soft, rgba(192,160,96,0.12)); border:1px solid var(--sp-accent-border, rgba(192,160,96,0.35)); border-radius:20px; font-size:10px; color:var(--sp-pilltext, var(--gold)); white-space:normal; overflow:hidden; text-overflow:ellipsis; max-width:100%; flex-shrink:1; min-width:0; word-break:break-word;">${descuento}</div>`
      : `<span></span>`;

    // v1.31: vuelta al diseño de píldoras (sin cupón/ticket y sin emojis): píldora de descuento + «Código XXX» discreto
    // (se copia al tocarlo) y un único botón «VISITAR WEB» con relieve, como los botones de la app. El botón copia el
    // código internamente antes de abrir la tienda (ver abrir()).
    const codigoTxt = sp.codigo ? Utils.escapeHTML(String(sp.codigo)) : '';
    const estiloBoton = `box-sizing:border-box; padding:${compacta ? '9px 12px' : '9px 14px'}; border-radius:14px; background:var(--gold); color:var(--on-accent); font-weight:700; font-size:${compacta ? '10px' : '11px'}; line-height:1.2; letter-spacing:1px; border:1px solid var(--rim-color, rgba(255,255,255,0.12)); box-shadow:var(--shadow-md); cursor:pointer; text-align:center; word-break:break-word; -webkit-text-size-adjust:100%; text-size-adjust:100%;`;
    const onclickIr = `Sponsors.abrir('${sp.id}', '${compacta ? 'aviso' : 'inicio'}')`;
    // v1.34: la píldora usa fondo --bg-primary + borde + radio, que la regla global de index.html convierte en «hueco hundido» (campo metálico con relieve interior), como la píldora de zapatillas de Inicio.
    // v1.32: el código va DENTRO de la misma píldora que el descuento («10 % de descuento · Código RI5»); tocarla copia el código.
    const textoPildora = [descuento ? `<span style="white-space:nowrap;">${descuento}</span>` : '', codigoTxt ? `<span style="white-space:nowrap;">Código <b style="letter-spacing:1px; color:var(--text-primary);">${codigoTxt}</b></span>` : ''].filter(Boolean).join('<span style="opacity:0.5; margin:0 7px;">·</span>');
    const pildoraUnica = textoPildora
      ? `<div ${codigoTxt ? `role="button" onclick="Sponsors.copiarCodigo('${sp.id}')" title="Copiar código"` : ''} style="display:inline-flex; flex-wrap:wrap; align-items:center; justify-content:center; padding:4px 12px; background:var(--bg-primary); border:1px solid var(--border-color); border-radius:20px; font-size:11px; color:var(--text-primary); white-space:normal; max-width:100%; box-sizing:border-box; min-width:0; word-break:break-word; ${codigoTxt ? 'cursor:pointer; ' : ''}-webkit-tap-highlight-color:transparent;">${textoPildora}</div>`
      : '';

    return `
      <div style="${varsColor}${fija ? ' flex:1 1 auto; min-height:0; display:flex; flex-direction:column;' : ''}">
      <div style="display:flex; align-items:center; gap:12px;${fija ? ' margin-bottom:' + (compacta ? '10px' : '14px') + ';' : ''}">
        <div style="width:${tamañoImg}px; height:${tamañoImg}px; flex-shrink:0; border-radius:14px; overflow:hidden; background:var(--bg-primary); border:2px solid var(--sp-accent, var(--border-color)); box-shadow:0 0 14px var(--sp-accent-soft, transparent); display:flex; align-items:center; justify-content:center;">
          ${imagen}
        </div>
        <div style="flex:1; min-width:0;">
          <div style="font-size:${compacta ? '10px' : '9px'}; letter-spacing:${compacta ? '1px' : '1.4px'}; color:var(--sp-label, var(--gold)); text-transform:uppercase; margin-bottom:${compacta ? '3px' : '2px'};">Marca colaboradora</div>
          <div style="font-size:${compacta ? '14px' : '15px'}; font-weight:600; color:var(--text-primary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${nombre}</div>
          ${descripcion ? `<div style="font-size:12px; line-height:1.3; color:var(--text-secondary); margin-top:1px; overflow:hidden; text-overflow:ellipsis; ${compacta ? 'white-space:nowrap;' : 'display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;'}">${descripcion}</div>` : ''}
        </div>
      </div>
      <div style="margin-top:${fija ? 'auto' : '10px'}; width:100%;">
        ${pildoraUnica ? `<div style="display:flex; justify-content:${compacta ? 'flex-start' : 'center'}; margin-bottom:${compacta ? '8px' : '10px'}; width:100%;">${pildoraUnica}</div>` : ''}
        <button class="sp-cta" onclick="${onclickIr}" style="display:block; width:100%; ${estiloBoton}">${codigoTxt ? (descuento ? 'USAR MI DESCUENTO' : 'USAR MI CÓDIGO') : 'IR A LA TIENDA'}</button>
      </div>
      </div>
    `;
  },

  // v1.26: copia texto al portapapeles SIN esperar (hace falta que ocurra dentro del toque, y justo después se abre la
  // tienda). Si la API moderna falla se usa el método antiguo.
  _copiarTexto(texto) {
    const antiguo = () => {
      try {
        const t = document.createElement('textarea');
        t.value = texto; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed; top:-1000px; opacity:0;';
        document.body.appendChild(t); t.select(); t.setSelectionRange(0, 99999);
        const ok = document.execCommand('copy'); t.remove(); return ok;
      } catch (_) { return false; }
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).catch(() => antiguo());
        return true;
      }
    } catch (_) {}
    return antiguo();
  },

  // Botón pequeño «Código … 📋»: solo copia el código.
  copiarCodigo(id) {
    const sp = this._mapaSponsors[id];
    const codigo = sp && sp.codigo ? String(sp.codigo) : '';
    if (!codigo) return;
    const ok = this._copiarTexto(codigo);
    Utils.showToast(ok ? '✅ Código copiado: ' + codigo : 'No se pudo copiar. Código: ' + codigo, ok ? 'success' : 'info', ok ? 2500 : 5000);
  },

  // v1.25: cuenta que ESTA persona ha visto el banner de esta tienda (máx. 1 vez al día por persona y tienda) en
  // sponsors/{id}/vistas/{uid}. Junto con los clics (visitantes) da el porcentaje de personas que pulsan. Las vistas
  // del propio admin no se cuentan.
  async _registrarVista(sponsorId) {
    try {
      const uid = AppState.currentUserId;
      if (!uid || AppState.isAdmin === true || !sponsorId || document.hidden) return;
      const d = new Date();
      const hoy = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      const clave = 'ri5_sp_vista_' + uid + '_' + sponsorId;
      try { if (localStorage.getItem(clave) === hoy) return; } catch (_) {}
      try { localStorage.setItem(clave, hoy); } catch (_) {}
      const FV = firebaseServices.FieldValue;
      const ref = firebaseServices.db.collection(this.COLECCION).doc(sponsorId).collection('vistas').doc(uid);
      try {
        await ref.update({ vistas: FV.increment(1), ultimo: FV.serverTimestamp() });
      } catch (err) {
        if (err && err.code !== 'not-found' && err.code !== 'permission-denied') throw err;
        await ref.set({ uid, vistas: 1, primero: FV.serverTimestamp(), ultimo: FV.serverTimestamp() });
      }
    } catch (err) {
      console.warn('No se pudo registrar la vista del banner:', err);
    }
  },

  // Se llama automáticamente al arrancar la app (ver AppState.precargarDatos
  // en app.js), EN PARALELO con la precarga del muro y AWAITEADA igual que
  // ella: para cuando se oculta el splash y el usuario entra a la app, la
  // tienda patrocinadora ya está consultada Y su imagen ya está descargada
  // por el navegador (ver _precargarImagen más abajo) -- así
  // renderBannerInicio(), la que de verdad pinta la tarjeta, no tiene que
  // esperar a nada y no hay ningún parpadeo ni "aparece tarde" de la
  // imagen. Si algo falla aquí, no pasa nada grave: renderBannerInicio()
  // simplemente hará su propia consulta a Firestore como haría sin esta
  // precarga.
  async precargarBannerInicio() {
    try {
      const activos = await this.getActivos();
      this._sponsorPrecargado = activos[0] || null;
      this._activosPrecargados = activos;
      // v1.21: se descargan las imágenes de todas las tiendas (en paralelo) para que al rotar no haya parpadeo.
      await Promise.all(activos.map(a => this._precargarImagen(a.imagenUrl)));
      this._bannerYaPrecargado = true;
    } catch (error) {
      console.error('Error precargando el banner de tienda:', error);
      this._sponsorPrecargado = null;
      this._activosPrecargados = null;
      this._bannerYaPrecargado = false;
    }
  },

  // Fuerza al navegador a descargar y decodificar la imagen antes de
  // devolver el control, para que cuando el HTML de la tarjeta se inserte
  // de verdad en el Dashboard, la imagen salga ya de la caché del propio
  // navegador en vez de pedirse por red en ese momento -- eso era lo que
  // causaba el parpadeo (tarjeta ya visible, hueco de imagen en blanco un
  // instante, foto apareciendo con retraso).
  _precargarImagen(url) {
    return new Promise((resolve) => {
      if (!url) { resolve(); return; }
      const img = new Image();
      let resuelto = false;
      const terminar = () => { if (!resuelto) { resuelto = true; resolve(); } };
      img.onload = terminar;
      img.onerror = terminar;
      img.src = url;
      // Salvaguarda: una imagen que tarde demasiado (red muy lenta) no
      // debe retrasar el arranque de la app para siempre -- además, el
      // splash ya tiene su propio timeout general de seguridad (8s).
      setTimeout(terminar, 3000);
    });
  },

  // Devuelve el color si es un #rrggbb válido; si no, null (= dorado por defecto).
  _colorValido(c) {
    return (typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c.trim())) ? c.trim() : null;
  },

  _inyectarEstilosFx() {
    if (document.getElementById('sponsorFxStyle')) return;
    const st = document.createElement('style');
    st.id = 'sponsorFxStyle';
    st.textContent = `
      .sp-card-fx { position: relative; animation: spBorde 4.5s ease-in-out infinite; }
      @keyframes spBorde { 0%, 100% { border-color: var(--sp-accent-lo, rgba(192,160,96,0.25)); } 50% { border-color: var(--sp-accent-hi, rgba(192,160,96,0.9)); } }
      @media (prefers-reduced-motion: reduce) { .sp-card-fx { animation: none; } }
      .sp-cta { position: relative; overflow: hidden; transition: transform 0.15s ease, box-shadow 0.15s ease; }
      .sp-cta:active { transform: translateY(1px); box-shadow: var(--shadow-press) !important; }
      .sp-cta::after { content: ''; position: absolute; top: 0; bottom: 0; left: -60%; width: 36%; background: linear-gradient(100deg, transparent, rgba(255,255,255,0.5), transparent); transform: skewX(-20deg); animation: spBrillo 6s ease-in-out infinite; pointer-events: none; }
      @keyframes spBrillo { 0%, 62% { left: -60%; } 100% { left: 135%; } }
      @media (prefers-reduced-motion: reduce) { .sp-cta::after { animation: none; display: none; } }
    `;
    document.head.appendChild(st);
  },

  // Se llama al cargar/refrescar el Dashboard. No bloquea nada del resto
  // de la carga: si falla o no hay tiendas activas, simplemente oculta la
  // tarjeta sin mostrar ningún error al usuario.
  async renderBannerInicio() {
    const container = document.getElementById('dashboardSponsorCard');
    if (!container) return;
    try {
      // Si ya se precargó al arrancar (ver precargarBannerInicio, llamada
      // desde AppState.precargarDatos junto con el muro), se reutilizan esas
      // tiendas YA CONSULTADAS -- con sus imágenes ya descargadas por el
      // navegador -- en vez de volver a pedirlas a Firestore. Así esta
      // llamada, la que de verdad pinta la tarjeta en el Dashboard, es
      // instantánea la primera vez y no hay ningún parpadeo. Solo se
      // consume una vez: cualquier repintado posterior (reabrir la
      // pestaña Dashboard, o tras activar/desactivar/guardar/eliminar
      // desde el panel de admin) vuelve a consultar Firestore de verdad.
      let activos;
      if (this._bannerYaPrecargado) {
        this._bannerYaPrecargado = false;
        activos = this._activosPrecargados || (this._sponsorPrecargado ? [this._sponsorPrecargado] : []);
      } else {
        activos = await this.getActivos();
      }
      this._pararRotacionBanner();
      this._bannerToken++;
      this._bannerAnimando = false;
      if (!activos.length) {
        this._bannerLista = [];
        container.style.display = 'none';
        container.innerHTML = '';
        return;
      }
      // v1.21: se conserva la tienda que se estaba viendo si sigue activa; si no, se empieza por la primera.
      const idAnterior = this._bannerLista[this._bannerIdx]?.id;
      this._bannerLista = activos;
      const pos = activos.findIndex(x => x.id === idAnterior);
      this._bannerIdx = pos >= 0 ? pos : 0;
      this._inyectarEstilosFx();

      // v1.22: el contenedor pasa a ser solo un «escenario» de altura fija; cada tienda es una capa
      // con su propio fondo y borde (así se pueden animar una sobre otra sin mover el resto de la pantalla).
      container.innerHTML = '';
      container.className = '';
      container.style.display = 'block';
      container.style.position = 'relative';
      container.style.background = 'none';
      container.style.border = 'none';
      container.style.padding = '0';
      container.style.opacity = '1';
      this._bannerAncho = 0;
      // v1.28: la capa se añade ANTES de medir: así el ajuste fino de la altura se hace en el mismo cuadro y la tarjeta
      // ya sale con su altura definitiva (antes se recortaba un fotograma después y se veía un pequeño salto).
      container.appendChild(this._crearCapaBanner(this._bannerLista[this._bannerIdx]));
      this._ajustarAlturaBanner(container);
      this._observarAnchoBanner(container);
      // v1.29: solo si la tipografía aún se está cargando (antes se volvía a medir y animar en CADA repintado, p. ej. al pulsar la casa).
      if (document.fonts && document.fonts.ready && document.fonts.status !== 'loaded') {
        const tk = this._bannerToken;
        document.fonts.ready.then(() => { if (tk === this._bannerToken) this._ajustarAlturaBanner(container, true); }).catch(() => {});
      }
      if (this._bannerLista.length > 1) {
        this._pintarPuntosBanner(container);
        this._activarDeslizarBanner(container);
        this._iniciarRotacionBanner();
      }
    } catch (error) {
      console.error('Error pintando el banner de tienda:', error);
      container.style.display = 'none';
    }
  },

  // v1.22: capa de UNA tienda (tarjeta completa con su color), en posición absoluta sobre el escenario.
  _crearCapaBanner(sp) {
    this._registrarVista(sp && sp.id);
    const capa = document.createElement('div');
    capa.className = 'sp-card-fx';
    capa.innerHTML = this._tarjetaHTML(sp, false, true);
    // v1.16: la tarjeta toma el color que el ADMIN eligió para esa tienda (campo 'color'). v1.18: su borde
    // se aviva y se apaga despacio (spBorde) para que se note que es contenido patrocinado.
    const acento = this._colorValido(sp.color) || '#c0a060';
    capa.style.cssText = 'position:absolute; top:0; left:0; right:0; bottom:' + (this._bannerLista.length > 1 ? '20px' : '0') + '; box-sizing:border-box; padding:16px; border-radius:16px; display:flex; flex-direction:column;';
    capa.style.setProperty('--sp-accent', acento);
    capa.style.setProperty('--sp-accent-soft', acento + '26');
    capa.style.setProperty('--sp-accent-border', acento + '73');
    capa.style.setProperty('--sp-accent-lo', acento + '40');   // ~25 %
    capa.style.setProperty('--sp-accent-hi', acento + 'e6');   // ~90 %
    // v1.37: la tarjeta vuelve a ir EN RELIEVE como las demás de la app (metal + sombra), con un tinte suave del color de la tienda.
    capa.style.backgroundColor = 'var(--bg-secondary)';
    capa.style.backgroundImage = `linear-gradient(135deg, ${acento}26, transparent 70%), var(--metal-card, linear-gradient(135deg, ${acento}2e, var(--bg-secondary) 62%))`;
    capa.style.boxShadow = 'var(--shadow-md, none), inset 0 1px 0 var(--metal-hi, rgba(255,255,255,0.12))';
    capa.style.border = `1px solid ${acento}73`;
    return capa;
  },

  // v1.22: fija la altura del escenario a la de la tarjeta MÁS ALTA (se mide cada una, fuera de pantalla,
  // con el ancho real), de modo que todas ocupan lo mismo y nada del Dashboard se mueve al cambiar de tienda.
  // Si el Dashboard no está visible (ancho 0) no se puede medir: se mide al aparecer (ver _observarAnchoBanner).
  _ajustarAlturaBanner(container, forzar = false) {
    const w = container.offsetWidth;
    // v1.28: durante la animación de «RI5 | Running LAB» el body tiene la clase ri5-booting y TODO lo demás está en display:none,
    // así que el ancho sale 0 y no se podía medir: la tarjeta se medía justo al quitarse el splash y se veía cómo se ajustaba.
    // Aquí se quita esa clase un instante (sin pintar nada: todo ocurre dentro de la misma tarea de JavaScript), se mide la
    // tarjeta con su ancho real y se vuelve a poner. Así llega al splash con su altura definitiva y el Dashboard no se mueve.
    if (!w && this._bannerLista.length && !this._midiendoArranque && document.body && document.body.classList.contains('ri5-booting')) {
      this._midiendoArranque = true;
      document.body.classList.remove('ri5-booting');
      try { this._ajustarAlturaBanner(container, forzar); }
      finally { document.body.classList.add('ri5-booting'); this._midiendoArranque = false; }
      return;   // (si ni así se pudo medir, la llamada de dentro ya dejó el hueco reservado)
    }
    if (!w || !this._bannerLista.length) {
      // v1.28: si el Dashboard aún no está a la vista (ancho 0) no se puede medir. Antes el banner se quedaba con altura 0 y,
      // al aparecer el Dashboard, «crecía» de golpe empujando todo lo de debajo (el salto al entrar en la app). Ahora se reserva
      // ya el hueco con la última altura real conocida (guardada del arranque anterior) o una estimada, y luego se afina suave.
      if (this._bannerLista.length && !container.style.height) {
        let h = 0;
        try { h = parseInt(localStorage.getItem('ri5_sp_alto') || '0', 10) || 0; } catch (_) {}
        container.style.height = (h >= 80 && h <= 400 ? h : 174) + 'px';
        container._spProv = true;
      }
      return;
    }
    if (!forzar && w === this._bannerAncho) return;
    // v1.29: la altura final se calcula UNA vez por (ancho + tiendas activas) y se reutiliza. Antes cada vez que se repintaba el
    // banner (p. ej. al pulsar la casa de la barra) se volvía a medir y el ajuste fino dependía de qué tienda estaba a la vista:
    // con la más alta salía unos píxeles menos que con las otras, y la tarjeta se agrandaba y se encogía al volver a Inicio.
    const firma = this._bannerLista.map(x => x.id).join('|');
    const c0 = container._spAlto;
    if (!forzar && c0 && c0.w === w && c0.firma === firma) {
      this._bannerAncho = w;
      if (container.style.height !== c0.h + 'px') { container.style.transition = 'none'; container.style.height = c0.h + 'px'; }
      return;
    }
    const antesH = container.style.height;
    // v1.33: se mide DENTRO del propio banner (mismos estilos heredados que la tarjeta real); antes se medía en el padre y
    // en algunos móviles salía ~30 px más alto de lo necesario (hueco de más sobre la píldora y bajo el botón).
    const padre = container;
    const med = document.createElement('div');
    med.style.cssText = `position:absolute; left:-9999px; top:0; visibility:hidden; pointer-events:none; box-sizing:border-box; width:${w}px; padding:16px; border:1px solid transparent;`;
    padre.appendChild(med);
    let max = 0, hVisible = 0;
    this._bannerLista.forEach((sp, i) => {
      med.innerHTML = this._tarjetaHTML(sp, false, true);
      max = Math.max(max, med.offsetHeight);
      if (i === this._bannerIdx) hVisible = med.offsetHeight;
    });
    med.remove();
    if (max > 0) {
      const extra = this._bannerLista.length > 1 ? 20 : 0;
      container._spProv = false;
      container.style.transition = 'none';     // medir y afinar es UN solo cambio de altura: sin animaciones intermedias
      container.style.height = (Math.ceil(max) + extra) + 'px';
      this._bannerAncho = w;
      // v1.36: ajuste fino con lo que se ve de verdad: si la tarjeta que está en pantalla es la más alta y bajo el botón queda
      // más aire que arriba (el relleno de 16 px), se recorta ese sobrante. Así no depende de cómo mida cada móvil.
      (() => {
        try {
          const capa = container.querySelector('.sp-card-fx');
          if (!capa || hVisible < max - 1) return;
          const cs = getComputedStyle(capa);
          const finCapa = capa.getBoundingClientRect().bottom - parseFloat(cs.paddingBottom || 16) - parseFloat(cs.borderBottomWidth || 1);
          const boton = capa.querySelector('button.sp-cta');
          if (!boton) return;
          const sobra = Math.floor(finCapa - boton.getBoundingClientRect().bottom);
          if (sobra > 2 && sobra < 60) container.style.height = (Math.ceil(max) + extra - sobra) + 'px';
        } catch (_) {}
      })();
      const hf = parseInt(container.style.height, 10);
      container._spAlto = { w, firma, h: hf };
      try { if (hf >= 80 && hf <= 400) localStorage.setItem('ri5_sp_alto', String(hf)); } catch (_) {}
      // Si esto es un re-medido forzado (p. ej. al cargar la tipografía) y la altura cambia, se anima UNA vez de la anterior
      // a la nueva; en cualquier otro caso se queda sin animar.
      if (forzar && antesH && antesH !== hf + 'px') {
        container.style.height = antesH; void container.offsetHeight;
        container.style.transition = 'height 0.25s ease';
        container.style.height = hf + 'px';
      } else {
        container._spTrans = true;
        requestAnimationFrame(() => { container.style.transition = 'height 0.25s ease'; });
      }
    }
  },

  // v1.22: vigila el ancho del banner (giro del móvil, Dashboard que pasa de oculto a visible) y vuelve a medir.
  _observarAnchoBanner(container) {
    if (typeof ResizeObserver === 'undefined') return;
    if (this._bannerRO && this._bannerROEl === container) return;
    if (this._bannerRO) this._bannerRO.disconnect();
    this._bannerROEl = container;
    this._bannerRO = new ResizeObserver(() => {
      if (!this._bannerLista.length) return;
      const w = container.offsetWidth;
      if (w && w !== this._bannerAncho) this._ajustarAlturaBanner(container);
    });
    this._bannerRO.observe(container);
  },

  _pararRotacionBanner() {
    if (this._bannerTimer) { clearInterval(this._bannerTimer); this._bannerTimer = null; }
  },

  // v1.21: con más de una tienda activa, el banner cambia solo cada 8 s (como los consejos), solo mientras
  // la pestaña Inicio esté a la vista y la app en primer plano.
  _iniciarRotacionBanner() {
    this._pararRotacionBanner();
    this._bannerTimer = setInterval(() => {
      const container = document.getElementById('dashboardSponsorCard');
      const tab = document.getElementById('tab-inicio');
      if (!container || this._bannerLista.length < 2) { this._pararRotacionBanner(); return; }
      if (document.hidden || !tab || !tab.classList.contains('active')) return;
      this._siguienteTiendaBanner(container);
    }, 8000);
  },

  // v1.23: puntitos centrados bajo la tarjeta: uno por tienda; el de la tienda actual va relleno con el color de esa tienda.
  _pintarPuntosBanner(container) {
    let barra = container.querySelector('.sp-puntos');
    if (!barra) {
      barra = document.createElement('div');
      barra.className = 'sp-puntos';
      barra.style.cssText = 'position:absolute; left:0; right:0; bottom:0; height:20px; display:flex; align-items:center; justify-content:center; gap:7px; pointer-events:none;';
      container.appendChild(barra);
    }
    const acento = this._colorValido(this._bannerLista[this._bannerIdx]?.color) || '#c0a060';
    barra.innerHTML = this._bannerLista.map((_, i) => i === this._bannerIdx
      ? `<span style="width:18px; height:7px; border-radius:4px; background:${acento}; transition:all .3s;"></span>`
      : `<span style="width:7px; height:7px; border-radius:50%; background:var(--text-secondary); opacity:.35; transition:all .3s;"></span>`
    ).join('');
  },

  // v1.23: deslizar a izquierda = siguiente tienda; a derecha = anterior. Solo cuenta un gesto claramente horizontal
  // (el scroll vertical de la pantalla no se ve afectado). Se registra una vez por contenedor.
  _activarDeslizarBanner(container) {
    if (container._spSwipe) return;
    container._spSwipe = true;
    container.style.touchAction = 'pan-y';
    let x0 = 0, y0 = 0, activo = false, horizontal = false;
    container.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) { activo = false; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; activo = true; horizontal = false;
    }, { passive: true });
    container.addEventListener('touchmove', (e) => {
      if (!activo) return;
      const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
      if (!horizontal && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2) horizontal = true;
    }, { passive: true });
    container.addEventListener('touchend', (e) => {
      if (!activo) return;
      activo = false;
      if (!horizontal || this._bannerLista.length < 2) return;
      const dx = (e.changedTouches[0]?.clientX ?? x0) - x0;
      if (Math.abs(dx) < 40) return;
      this._siguienteTiendaBanner(container, dx < 0 ? 1 : -1);
      this._iniciarRotacionBanner();   // reinicia los 8 s para que no cambie justo después
    }, { passive: true });
  },

  // v1.22: transición entre tiendas: la que sale se desliza a la izquierda y se desvanece; la nueva entra desde
  // la derecha. Ambas ocupan la misma altura, así que el resto de la pantalla no se mueve.
  _siguienteTiendaBanner(container, dir = 1) {
    if (this._bannerAnimando) return;
    const vieja = container.querySelector('.sp-card-fx');
    const n = this._bannerLista.length;
    this._bannerIdx = (this._bannerIdx + (dir >= 0 ? 1 : -1) + n) % n;
    this._pintarPuntosBanner(container);
    const nueva = this._crearCapaBanner(this._bannerLista[this._bannerIdx]);
    const reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducir || !vieja) {
      container.querySelectorAll('.sp-card-fx').forEach(c => c.remove());
      container.appendChild(nueva);
      return;
    }
    const tk = this._bannerToken;
    this._bannerAnimando = true;
    const T = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 0.61, 0.36, 1)';
    nueva.style.opacity = '0';
    nueva.style.transform = 'translateX(' + (dir >= 0 ? 36 : -36) + 'px)';
    nueva.style.pointerEvents = 'none';
    container.appendChild(nueva);
    void nueva.offsetWidth; // fuerza el estado inicial antes de animar
    vieja.style.transition = T;
    nueva.style.transition = T;
    vieja.style.pointerEvents = 'none';
    vieja.style.opacity = '0';
    vieja.style.transform = 'translateX(' + (dir >= 0 ? -36 : 36) + 'px)';
    nueva.style.opacity = '1';
    nueva.style.transform = 'translateX(0)';
    setTimeout(() => {
      if (tk !== this._bannerToken) return; // se repintó el banner mientras tanto
      vieja.remove();
      nueva.style.transition = '';
      nueva.style.transform = '';
      nueva.style.pointerEvents = '';
      this._bannerAnimando = false;
    }, 650);
  },

  // ================== AVISO DE KILOMETRAJE DE ZAPATILLAS ==================

  // Se llama justo después de marcar una sesión como completada (ver
  // calendar.js). No debe interrumpir ni ralentizar ese flujo si algo
  // falla aquí -- por eso quien llama la envuelve en try/catch.
  async comprobarUmbralZapatilla(uid, shoeId = null) {
    if (!uid || !window.Gamification) return;
    // 🔥 FIX lectura duplicada: antes se pedía el documento de
    // gamification DOS veces seguidas -- una a través de
    // Gamification.getCurrentShoe(uid) (que internamente hace su propio
    // getData()) y otra con un ref.get() suelto aquí mismo, solo para
    // sacar zapatillaAlertaKm/zapatillaAlertaNombre del MISMO documento.
    // Se pide una sola vez con Gamification.getData(uid) y se reutiliza
    // para las dos cosas -- se llama en cada sesión completada, así que
    // es una lectura menos por cada sesión marcada.
    const data = await Gamification.getData(uid);
    // Varias zapatillas: se comprueba la que se ha usado en esta sesión (si no se indica, la principal).
    const lista = data ? [data.currentShoe, ...(Array.isArray(data.extraShoes) ? data.extraShoes : [])] : [];
    const shoe = (shoeId && lista.find(s => s && s.id === shoeId)) || (data ? data.currentShoe : null);
    if (!shoe || !isFinite(shoe.km)) return;

    const ref = firebaseServices.db.collection('gamification').doc(uid);

    // Zapatilla con id (modo varias zapatillas): el último aviso se guarda POR zapatilla, para que cada una
    // avise por su cuenta y no se pisen entre ellas.
    if (shoe.id) {
      const previa = (data.zapatillaAlertasPorId && data.zapatillaAlertasPorId[shoe.id])
        ?? (data.zapatillaAlertaNombre === shoe.name ? (data.zapatillaAlertaKm || 0) : 0);
      const cruzado = this._calcularUmbralCruzado(previa, shoe.km);
      if (cruzado) {
        await ref.set({ zapatillaAlertasPorId: { [shoe.id]: cruzado } }, { merge: true });
        await this.mostrarAlertaZapatillas(shoe, cruzado);
      }
      return;
    }

    let alertaKmPrevia = data.zapatillaAlertaKm || 0;
    const alertaNombrePrevio = data.zapatillaAlertaNombre || null;

    // Si ha cambiado de zapatilla desde el último aviso (o es la primera
    // vez), el seguimiento se reinicia: los km de la zapatilla nueva
    // empiezan desde 0, así que no tendría sentido conservar el umbral
    // de la anterior.
    if (alertaNombrePrevio !== shoe.name) {
      alertaKmPrevia = 0;
    }

    const umbralCruzado = this._calcularUmbralCruzado(alertaKmPrevia, shoe.km);

    if (umbralCruzado) {
      await ref.set({ zapatillaAlertaKm: umbralCruzado, zapatillaAlertaNombre: shoe.name }, { merge: true });
      await this.mostrarAlertaZapatillas(shoe, umbralCruzado);
    } else if (alertaNombrePrevio !== shoe.name) {
      // Solo hubo cambio de zapatilla, sin llegar todavía a cruzar el
      // primer umbral: se guarda igualmente el reinicio para que la
      // próxima comprobación parta de 0, no del valor de la zapatilla
      // anterior.
      await ref.set({ zapatillaAlertaKm: 0, zapatillaAlertaNombre: shoe.name }, { merge: true });
    }
  },

  // Devuelve el escalón (500, 600, 700...) que se ha cruzado por primera
  // vez entre 'previo' y 'actual', o null si no se ha cruzado ninguno
  // nuevo todavía.
  _calcularUmbralCruzado(previo, actual) {
    if (actual < this.UMBRAL_INICIAL_KM) return null;
    const pasos = Math.floor((actual - this.UMBRAL_INICIAL_KM) / this.INTERVALO_KM);
    const umbralActual = this.UMBRAL_INICIAL_KM + pasos * this.INTERVALO_KM;
    return umbralActual > previo ? umbralActual : null;
  },

  async mostrarAlertaZapatillas(shoe, umbral) {
    const overlay = document.getElementById('zapatillaAlertaOverlay');
    const modal = document.getElementById('zapatillaAlertaModal');
    const contenido = document.getElementById('zapatillaAlertaContenido');
    if (!overlay || !modal || !contenido) return;

    const nombre = Utils.escapeHTML(shoe.name || 'tu zapatilla actual');
    let promoHTML = '';
    try {
      const activos = await this.getActivos();
      // v1.24: solo la tienda que el admin marcó para este aviso (activa y con enlace válido). Si no hay ninguna, sin tienda.
      const elegida = activos.find(sp => sp.avisoZapatillas === true && /^https?:\/\//i.test((sp.enlace || '').trim()));
      if (elegida) {
        promoHTML = `
          <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border-color);">
            ${this._tarjetaHTML(elegida, true)}
          </div>
        `;
      }
    } catch (e) { /* si falla la promo, se muestra igualmente el aviso */ }

    contenido.innerHTML = `
      <div style="text-align:center; font-size:40px; margin-bottom:8px;">👟</div>
      <h3 style="margin:0 0 10px; text-align:center; color:var(--gold);">HORA DE PENSAR EN UNAS ZAPATILLAS NUEVAS</h3>
      <p style="text-align:center; color:var(--text-secondary); font-size:14px; line-height:1.5; margin:0;">
        <strong style="color:var(--text-primary);">${nombre}</strong> ya lleva <strong style="color:var(--gold);">${umbral} km</strong>.
        A partir de aquí la amortiguación empieza a perder efectividad y aumenta el riesgo de lesión.
      </p>
      ${promoHTML}
    `;

    overlay.style.display = 'block';
    modal.style.display = 'block';
  },

  cerrarAlertaZapatillas() {
    const overlay = document.getElementById('zapatillaAlertaOverlay');
    const modal = document.getElementById('zapatillaAlertaModal');
    if (overlay) overlay.style.display = 'none';
    if (modal) modal.style.display = 'none';
  },

  // ================== PANEL DE ADMINISTRACIÓN ==================
  // Mismo patrón ya usado en otras listas de la app (historial de
  // sesiones enviadas, explorar usuarios): se precarga en segundo plano
  // en cuanto la app está lista (evento 'ri5:appready'), y la pestaña
  // solo pide a Firestore de verdad la PRIMERA vez que no hay nada
  // todavía. A partir de ahí, abrir la pestaña es instantáneo -- solo se
  // vuelve a consultar cuando hay un cambio real (crear/editar/eliminar
  // una tienda; activar/desactivar no consulta nada, se repinta desde lo
  // que ya se sabe).

  // Se llama automáticamente al arrancar la app (ver el listener de
  // 'ri5:appready' al final del archivo). Si ya se había precargado o
  // pintado antes en esta sesión, no hace nada.
  async precargarAdminLista() {
    if (!AppState.isAdmin) return;
    if (this._adminListaRenderizada || this._cargandoAdminListaPromise) return;
    this._cargandoAdminListaPromise = this._recargarAdminListaDesdeFirestore()
      .finally(() => { this._cargandoAdminListaPromise = null; });
    return this._cargandoAdminListaPromise;
  },

  // Se llama al abrir de verdad la pestaña Administración > Tienda. Si
  // ya está todo pintado (precarga ya hecha), no toca nada -- aparece
  // directo, sin "Cargando..." ni parpadeo.
  async cargarAdminLista() {
    if (!AppState.isAdmin) return;
    const container = document.getElementById('adminPatrocinadoresList');
    if (!container) return;
    if (this._adminListaRenderizada) return;
    if (this._cargandoAdminListaPromise) { await this._cargandoAdminListaPromise; return; }
    // Solo se llega aquí si la precarga automática todavía no ha
    // terminado (o no llegó a dispararse) -- primera vez de verdad,
    // esqueleto breve mientras se pide a Firestore.
    container.innerHTML = '<div style="text-align:center; color:var(--text-secondary); padding:20px; font-size:14px;">' + Utils.cargandoHTML('CARGANDO') + '</div>';
    try {
      await this._recargarAdminListaDesdeFirestore();
    } catch (e) {
      // Antes, un fallo al pintar dejaba «CARGANDO» para siempre; ahora se avisa y se puede reintentar entrando de nuevo.
      console.error('Error pintando la lista de tiendas:', e);
      container.innerHTML = '<div style="text-align:center; color:var(--text-secondary); padding:20px; font-size:14px;">No se pudo cargar la lista de tiendas. Sal y vuelve a entrar en esta pestaña.</div>';
    }
  },

  // Única función que de verdad consulta Firestore para esta lista.
  async _recargarAdminListaDesdeFirestore() {
    const lista = await this.getTodos();
    this._ultimaListaAdmin = {};
    lista.forEach(sp => { this._ultimaListaAdmin[sp.id] = sp; });
    // Color de nivel del propio admin (para teñir las tarjetas activas).
    // Se pide UNA vez aquí y se guarda en memoria -- toggleActivo() la
    // reutiliza sin volver a pedir nada, para que activar/desactivar sea
    // instantáneo.
    this._colorNivelAdmin = await this._obtenerColorNivelAdmin();
    this._pintarListaAdmin(lista);
    this._adminListaRenderizada = true;
  },

  // Se puede llamar al cerrar sesión (si algún día se engancha en
  // app.js, junto a los demás Xxx.detenerListenerYyy() de
  // AppState.detenerListeners()) para que un admin distinto que entre
  // después en el mismo navegador no vea la lista de otro cacheada.
  // No es indispensable: como no hay ningún listener en tiempo real
  // abierto (solo caché en memoria), no hay nada que "se quede pegado"
  // salvo recargar la página, que ya limpia toda la memoria de por sí.
  resetCachePanelAdmin() {
    this._adminListaRenderizada = false;
    this._cargandoAdminListaPromise = null;
    this._colorNivelAdmin = null;
  },

  // Color hexadecimal (p.ej. '#c0a060') del nivel de gamificación del
  // propio admin, usando el mismo Gamification.getColorByLevel que ya
  // colorea el nombre/avatar/insignias en el resto de la app. Si algo
  // falla (doc inexistente, módulo no cargado todavía), cae al dorado
  // fijo de la app para no romper nada.
  async _obtenerColorNivelAdmin() {
    try {
      const doc = await firebaseServices.db.collection('gamification').doc(AppState.currentUserId).get();
      const nivel = doc.exists ? (doc.data().level || 1) : 1;
      return (window.Gamification && Gamification.getColorByLevel) ? Gamification.getColorByLevel(nivel) : '#c0a060';
    } catch (error) {
      console.error('Error obteniendo color de nivel del admin:', error);
      return '#c0a060';
    }
  },

  // Pinta la lista completa a partir de datos YA EN MEMORIA (sin tocar
  // Firestore ni mostrar "Cargando..."). La usan tanto cargarAdminLista()
  // tras su única consulta real, como toggleActivo() para refrescar al
  // instante después de activar/desactivar.
  _pintarListaAdmin(lista) {
    const container = document.getElementById('adminPatrocinadoresList');
    if (!container) return;
    if (!lista.length) {
      container.innerHTML = '<div style="text-align:center; color:var(--text-secondary); padding:20px; font-size:14px;">Todavía no has añadido ninguna tienda.</div>';
      return;
    }
    const colorNivelAdmin = this._colorNivelAdmin || '#c0a060';
    container.innerHTML = lista.map(sp => this._tarjetaAdminHTML(sp, colorNivelAdmin)).join('');
  },

  // Mismo aspecto que la tarjeta del Dashboard (_tarjetaHTML): imagen +
  // etiqueta "🤝 Tienda colaboradora" + nombre + descripción + píldora de
  // descuento. Se le añaden dos cosas propias del panel de admin: (1) la
  // imagen sigue siendo el interruptor activo/inactivo (toca para llamar
  // a toggleActivo), con su aro y el fondo/borde de toda la tarjeta
  // tiñéndose con el color de NIVEL del admin cuando está activa -- igual
  // que antes, para que el estado se note de un vistazo; (2) donde el
  // Dashboard tiene el botón "IR A LA TIENDA", aquí van EDITAR/ELIMINAR a
  // partes iguales (flex:1 cada uno).
  _tarjetaAdminHTML(sp, colorNivelAdmin) {
    this._inyectarEstilosAdmin();
    colorNivelAdmin = this._colorValido(sp.color) || colorNivelAdmin; // se ve el color elegido para la tienda
    const nombre = Utils.escapeHTML(sp.nombre || '(sin nombre)');
    const descripcion = sp.descripcion ? Utils.escapeHTML(sp.descripcion) : '';
    const descuento = sp.descuento ? Utils.escapeHTML(sp.descuento) : '';
    const sinEnlace = !/^https?:\/\//i.test(sp.enlace || '');
    const activo = !!sp.activo;
    const imagen = sp.imagenUrl
      ? `<img src="${Utils.escapeHTML(sp.imagenUrl)}" style="width:100%; height:100%; object-fit:cover;" onerror="this.parentElement.innerHTML='🏬';">`
      : `<span style="font-size:30px;">🏬</span>`;

    const pillDescuento = descuento
      ? `<div style="display:inline-flex; align-items:center; padding:4px 10px; background:rgba(192,160,96,0.12); border:1px solid rgba(192,160,96,0.35); border-radius:20px; font-size:10px; color:var(--gold); white-space:normal; overflow:hidden; text-overflow:ellipsis; max-width:100%; flex-shrink:1; min-width:0; word-break:break-word;">${descuento}</div>`
      : `<span></span>`;

    return `
      <div style="position:relative; background:${activo ? colorNivelAdmin + '33' : 'var(--bg-secondary)'}; border:${activo ? '2px' : '1px'} solid ${activo ? colorNivelAdmin : 'var(--border-color)'}; border-radius:16px; padding:14px; margin-bottom:10px; transition:background 0.2s ease, border-color 0.2s ease;">
        <button type="button" class="sp-admin-btn sp-admin-stats" onclick="Sponsors.abrirEstadisticas('${sp.id}')" aria-label="Estadísticas" title="Estadísticas">📊</button>
        <div style="display:flex; align-items:flex-start; gap:14px; padding-right:50px;">
          <div onclick="Sponsors.toggleActivo('${sp.id}')" style="width:68px; height:68px; flex-shrink:0; border-radius:14px; overflow:hidden; background:var(--bg-primary); border:2px solid ${activo ? colorNivelAdmin : 'var(--border-color)'}; display:flex; align-items:center; justify-content:center; cursor:pointer;">
            ${imagen}
          </div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:10px; letter-spacing:1px; color:var(--gold); text-transform:uppercase; margin-bottom:3px;">🤝 Tienda colaboradora</div>
            <div style="font-size:16px; font-weight:600; color:var(--text-primary); white-space:normal; word-break:break-word; line-height:1.25;">${nombre}</div>
            ${descripcion ? `<div style="font-size:12px; color:var(--text-secondary); margin-top:2px; overflow:hidden; text-overflow:ellipsis; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;">${descripcion}</div>` : ''}
            ${sinEnlace ? '<div style="font-size:12px; color:var(--danger-text); margin-top:4px;">sin enlace todavía</div>' : ''}
          </div>
        </div>
        ${descuento ? `<div style="margin-top:14px;">${pillDescuento}</div>` : ''}
        ${sp.avisoZapatillas ? `<div style="margin-top:${descuento ? '8px' : '14px'};"><div style="display:inline-flex; align-items:center; padding:4px 10px; background:rgba(192,160,96,0.12); border:1px solid rgba(192,160,96,0.35); border-radius:20px; font-size:10px; color:var(--gold); letter-spacing:0.3px;">👟 Aviso de zapatillas</div></div>` : ''}
        <div style="display:flex; gap:10px; margin-top:12px;">
          <button type="button" class="sp-admin-btn sp-admin-del" onclick="Sponsors.eliminar('${sp.id}')">ELIMINAR</button>
          <button type="button" class="sp-admin-btn sp-admin-edit" onclick="Sponsors.abrirFormulario('${sp.id}')">EDITAR</button>
        </div>
      </div>
    `;
  },

  // Estilos de los botones de la tarjeta de admin (cápsula 📊, ELIMINAR rojo, EDITAR dorado). Van en una hoja
  // propia (inyectada una sola vez) para poder tener el efecto de «hundirse» al pulsar (:active).
  _inyectarEstilosAdmin() {
    if (document.getElementById('sponsorAdminBtnStyles')) return;
    const st = document.createElement('style');
    st.id = 'sponsorAdminBtnStyles';
    st.textContent = `
      .sp-admin-btn { box-sizing:border-box; border-radius:14px; font-family:inherit; cursor:pointer; -webkit-tap-highlight-color:transparent; transition:box-shadow 0.15s ease; text-align:center; white-space:nowrap; }
      .sp-admin-stats { position:absolute; top:10px; right:12px; width:34px; height:34px; padding:0; display:flex; align-items:center; justify-content:center; font-size:16px; line-height:1; color:var(--text-primary); background-color:var(--bg-secondary); background-image:var(--metal-card, none); border:1px solid var(--rim-color, var(--border-color)); box-shadow:var(--shadow-sm); }
      .sp-admin-del, .sp-admin-edit { flex:1; height:38px; padding:0 10px; font-size:12px; font-weight:600; letter-spacing:1px; box-shadow:var(--shadow-sm); }
      .sp-admin-del { color:#fff; background-color:#c0392b; background-image:linear-gradient(145deg, #e0594a 0%, #c0392b 55%, #9b2c20 100%); border:1px solid #7d2118; text-shadow:0 1px 2px rgba(0,0,0,0.45); }
      .sp-admin-edit { color:var(--on-accent, #1b1b1b); background-color:var(--gold); background-image:var(--gold-metal, none); border:1px solid color-mix(in srgb, var(--gold) 70%, #000); }
      .sp-admin-btn:active { box-shadow:var(--shadow-press); }
    `;
    document.head.appendChild(st);
  },

  async toggleActivo(id) {
    const sp = this._ultimaListaAdmin[id];
    if (!sp) return;
    const nuevoEstado = !sp.activo;
    if (nuevoEstado && !/^https?:\/\//i.test(sp.enlace || '')) {
      Utils.showToast('Añade primero un enlace válido antes de activarla', 'error');
      return;
    }
    try {
      await firebaseServices.db.collection(this.COLECCION).doc(id).update({ activo: nuevoEstado });
      sp.activo = nuevoEstado;
      // Sin recarga ni "Cargando...": se repinta al instante desde los
      // datos que ya están en memoria (_pintarListaAdmin), sin volver a
      // pedir nada a Firestore -- a petición expresa del usuario.
      const lista = Object.values(this._ultimaListaAdmin).sort((a, b) => (a.orden || 0) - (b.orden || 0));
      this._pintarListaAdmin(lista);
      this.renderBannerInicio();
    } catch (error) {
      console.error('Error cambiando estado de la tienda:', error);
      Utils.showToast('Error: ' + error.message, 'error');
    }
  },

  abrirFormulario(id = null) {
    const overlay = document.getElementById('sponsorFormOverlay');
    const modal = document.getElementById('sponsorFormModal');
    if (!overlay || !modal) return;

    this._editandoId = id;
    this._imagenPendiente = null;

    const sp = id ? this._ultimaListaAdmin[id] : null;
    document.getElementById('sponsorFormTitulo').textContent = id ? 'EDITAR TIENDA' : 'NUEVA TIENDA';
    document.getElementById('sponsorFormNombre').value = sp?.nombre || '';
    document.getElementById('sponsorFormDescripcion').value = sp?.descripcion || '';
    document.getElementById('sponsorFormDescuento').value = sp?.descuento || '';
    // v1.25: campo «Código de descuento» (se crea aquí si el formulario aún no lo tiene).
    let inpCodigo = document.getElementById('sponsorFormCodigo');
    if (!inpCodigo) {
      const ref = document.getElementById('sponsorFormDescuento');
      inpCodigo = document.createElement('input');
      inpCodigo.type = 'text'; inpCodigo.id = 'sponsorFormCodigo'; inpCodigo.maxLength = 30;
      inpCodigo.placeholder = 'Código de descuento (opcional, se podrá copiar)';
      inpCodigo.autocomplete = 'off'; inpCodigo.autocapitalize = 'characters';
      inpCodigo.style.cssText = 'width:100%; margin-bottom:10px;';
      ref.insertAdjacentElement('afterend', inpCodigo);
    }
    inpCodigo.value = sp?.codigo || '';
    document.getElementById('sponsorFormEnlace').value = sp?.enlace || '';
    document.getElementById('sponsorFormActivo').checked = !!sp?.activo;
    const chkZap = document.getElementById('sponsorFormZapatillas');
    if (chkZap) chkZap.checked = sp?.avisoZapatillas === true;
    const inpColor = document.getElementById('sponsorFormColor');
    if (inpColor) inpColor.value = this._colorValido(sp?.color) || '#c0a060';
    this._pintarPreviewImagen(sp?.imagenUrl || null);

    overlay.style.display = 'block';
    modal.style.display = 'block';
  },

  cerrarFormulario() {
    const overlay = document.getElementById('sponsorFormOverlay');
    const modal = document.getElementById('sponsorFormModal');
    if (overlay) overlay.style.display = 'none';
    if (modal) modal.style.display = 'none';
    this._editandoId = null;
    this._imagenPendiente = null;
  },

  _pintarPreviewImagen(url) {
    const preview = document.getElementById('sponsorFormImagenPreview');
    if (!preview) return;
    preview.innerHTML = url
      ? `<img src="${Utils.escapeHTML(url)}" style="width:100%; height:100%; object-fit:cover; border-radius:14px;">`
      : `<span style="font-size:24px;">🏬</span>`;
  },

  seleccionarImagen() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/jpeg,image/png,image/webp';
    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const comprimida = (window.Profile && Profile.compressImageToTarget)
          ? await Profile.compressImageToTarget(file, 1200, 1.5 * 1024 * 1024)
          : file;
        this._imagenPendiente = comprimida;
        const urlLocal = URL.createObjectURL(comprimida);
        this._pintarPreviewImagen(urlLocal);
      } catch (error) {
        console.error('Error procesando la imagen de la tienda:', error);
        Utils.showToast('Error al procesar la imagen', 'error');
      }
    };
    input.click();
  },

  async guardar() {
    if (!AppState.isAdmin) return;
    const nombre = document.getElementById('sponsorFormNombre').value.trim();
    if (!nombre) {
      Utils.showToast('Ponle un nombre a la tienda', 'error');
      return;
    }
    const descripcion = document.getElementById('sponsorFormDescripcion').value.trim();
    const descuento = document.getElementById('sponsorFormDescuento').value.trim();
    const codigo = (document.getElementById('sponsorFormCodigo')?.value || '').trim().replace(/\s+/g, '').slice(0, 30);
    let enlace = document.getElementById('sponsorFormEnlace').value.trim();
    if (enlace && !/^https?:\/\//i.test(enlace)) enlace = 'https://' + enlace;
    let activo = document.getElementById('sponsorFormActivo').checked;
    const color = this._colorValido(document.getElementById('sponsorFormColor')?.value) || '#c0a060';
    const avisoZapatillas = !!document.getElementById('sponsorFormZapatillas')?.checked;

    if (activo && !enlace) {
      activo = false;
      Utils.showToast('Se guarda como inactiva: todavía no tiene enlace', 'info');
    }

    Utils.showLoading();
    try {
      const ref = this._editandoId
        ? firebaseServices.db.collection(this.COLECCION).doc(this._editandoId)
        : firebaseServices.db.collection(this.COLECCION).doc();

      const datos = {
        nombre, descripcion, descuento, codigo, enlace, activo, color, avisoZapatillas,
        actualizadoEn: firebaseServices.Timestamp.now()
      };
      if (!this._editandoId) {
        datos.orden = 0;
        datos.clics = 0;
        datos.creadoEn = firebaseServices.Timestamp.now();
      }
      await ref.set(datos, { merge: true });

      // v1.24: solo una tienda a la vez en el aviso de zapatillas -- se desmarca en las demás.
      if (avisoZapatillas) {
        const otras = await firebaseServices.db.collection(this.COLECCION).where('avisoZapatillas', '==', true).get();
        const batch = firebaseServices.db.batch();
        let hayCambios = false;
        otras.docs.forEach(d => {
          if (d.id !== ref.id) { batch.update(d.ref, { avisoZapatillas: false }); hayCambios = true; }
        });
        if (hayCambios) await batch.commit();
      }

      if (this._imagenPendiente) {
        const storageRef = firebaseServices.storage.ref(`sponsor_images/${ref.id}.jpg`);
        await storageRef.put(this._imagenPendiente);
        const imagenUrl = await storageRef.getDownloadURL();
        await ref.update({ imagenUrl });
      }

      Utils.hideLoading();
      Utils.showToast('✅ Tienda guardada', 'success');
      this.cerrarFormulario();
      // Cambio real de datos: aquí SÍ hay que volver a preguntarle a
      // Firestore de verdad (cargarAdminLista() ya no haría nada, cree
      // que ya está todo pintado).
      this._recargarAdminListaDesdeFirestore();
      this.renderBannerInicio();
    } catch (error) {
      Utils.hideLoading();
      console.error('Error guardando la tienda:', error);
      Utils.showToast('Error: ' + error.message, 'error');
    }
  },

  // ================== ESTADÍSTICAS (solo admin, en tiempo real) ==================
  _unsubStats: null,

  // Al pulsar 📊: primero sale la pantalla de «CARGANDO» de la app, se esperan los datos (primera lectura de
  // Firestore) y la animación entera, y SOLO entonces se abre el modal ya con las cifras. Después el modal
  // sigue en directo (el mismo listener repinta cada cambio).
  async abrirEstadisticas(id) {
    if (this._abriendoStats) return; // evita doble toque mientras carga
    this._abriendoStats = true;
    this.cerrarEstadisticas();
    const sp = this._ultimaListaAdmin[id] || this._mapaSponsors[id] || {};
    Utils.showLoading('CARGANDO');

    let modalAbierto = false;
    let resolverPrimera, rechazarPrimera;
    const primera = new Promise((res, rej) => { resolverPrimera = res; rechazarPrimera = rej; });

    // v1.25: además de los clics, se leen las VISTAS del banner (sponsors/{id}/vistas). Si las reglas nuevas aún no están
    // publicadas, esa lectura falla y simplemente se muestra «—» en las vistas (los clics siguen funcionando).
    this._statsVistas = null;
    this._ultimaSnapClics = null;
    const refVistas = firebaseServices.db.collection(this.COLECCION).doc(id).collection('vistas');
    const primeraVistas = refVistas.get().then(s => { this._statsVistas = s; }).catch(() => { this._statsVistas = null; });
    this._unsubStats2 = refVistas.onSnapshot(s => {
      this._statsVistas = s;
      if (modalAbierto && this._ultimaSnapClics) this._pintarEstadisticas(this._ultimaSnapClics);
    }, () => {});

    this._unsubStats = firebaseServices.db.collection(this.COLECCION).doc(id).collection('visitantes')
      .onSnapshot(snap => {
        this._ultimaSnapClics = snap;
        if (!modalAbierto) { resolverPrimera(snap); return; }
        this._pintarEstadisticas(snap);
      }, err => {
        if (!modalAbierto) { rechazarPrimera(err); return; }
        console.warn('Error leyendo las estadísticas:', err);
        const c = document.getElementById('sponsorStatsContenido');
        if (c) c.textContent = 'No se pudieron cargar las estadísticas. ¿Están publicadas las reglas nuevas de Firestore?';
      });

    try {
      const primeraSnap = await primera;
      await primeraVistas;
      // El modal se monta y se pinta MIENTRAS la pantalla de carga sigue encima (su z-index, 40000, es mayor que el del
      // modal) y solo entonces se quita la pantalla de carga: al terminar la animación se ve directamente el modal,
      // sin que aparezca un instante la pantalla de detrás.
      modalAbierto = true;
      this._montarModalEstadisticas(sp);
      this._pintarEstadisticas(primeraSnap);
      await Utils.hideLoading(); // espera a que la animación termine entera y quita la pantalla de carga
    } catch (err) {
      console.warn('Error leyendo las estadísticas:', err);
      await Utils.hideLoading();
      this.cerrarEstadisticas();
      Utils.showToast('No se pudieron cargar las estadísticas. ¿Están publicadas las reglas nuevas de Firestore?', 'error');
    } finally {
      this._abriendoStats = false;
    }
  },

  _montarModalEstadisticas(sp) {
    const overlay = document.createElement('div');
    overlay.id = 'sponsorStatsOverlay';
    overlay.setAttribute('data-no-fade', ''); // sin el fundido de 280 ms de los modales: ya aparece tras la pantalla de carga
    overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:30000;';
    overlay.onclick = () => this.cerrarEstadisticas();
    const modal = document.createElement('div');
    modal.id = 'sponsorStatsModal';
    modal.setAttribute('data-no-fade', '');
    modal.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%, -50%); background:var(--bg-card); border:1px solid var(--border-color); border-radius:16px; padding:20px; z-index:30001; max-width:380px; width:88%; max-height:82vh; max-height:calc(var(--ri5-vh, 1vh) * 82); overflow-y:auto; box-sizing:border-box; box-shadow:var(--shadow-lg);';
    modal.innerHTML = `
      <h3 style="margin:0 0 4px 0; text-align:center; color:var(--accent-blue); font-size:20px; letter-spacing:1px; font-weight:400;">ESTADÍSTICAS</h3>
      <div style="text-align:center; font-size:13px; color:var(--text-secondary); margin-bottom:14px;">${Utils.escapeHTML(sp.nombre || 'Tienda')}</div>
      <div id="sponsorStatsContenido" style="color:var(--text-secondary); font-size:13px; text-align:center; padding:0;"></div>
      <button class="action-button" onclick="Sponsors.cerrarEstadisticas()" style="width:100%; max-width:none; margin:14px 0 0 0;">CERRAR</button>`;
    document.body.appendChild(overlay);
    document.body.appendChild(modal);
    Utils.mostrarVentana(overlay, modal);
  },

  _pintarEstadisticas(snap) {
    const c = document.getElementById('sponsorStatsContenido');
    if (!c) return;
    const ahora = Date.now();
    const inicioHoy = new Date(); inicioHoy.setHours(0, 0, 0, 0);
    let clics = 0, inicio = 0, aviso = 0, hoy = 0, sieteDias = 0, ultimoMs = 0;
    snap.forEach(d => {
      const v = d.data();
      clics += v.clics || 0;
      inicio += v.clicsInicio || 0;
      aviso += v.clicsAviso || 0;
      const u = v.ultimo && v.ultimo.toMillis ? v.ultimo.toMillis() : 0;
      if (u > ultimoMs) ultimoMs = u;
      if (u >= inicioHoy.getTime()) hoy++;
      if (u >= ahora - 7 * 86400000) sieteDias++;
    });
    const personas = snap.size;
    // v1.25: vistas del banner. personasVieron = personas distintas que lo han visto; vistasTotal = suma (máx. 1 al día por persona).
    let personasVieron = null, vistasTotal = 0, vistasHoy = 0;
    if (this._statsVistas) {
      personasVieron = this._statsVistas.size;
      this._statsVistas.forEach(d => {
        const v = d.data();
        vistasTotal += v.vistas || 0;
        const u = v.ultimo && v.ultimo.toMillis ? v.ultimo.toMillis() : 0;
        if (u >= inicioHoy.getTime()) vistasHoy++;
      });
    }
    const ctr = (personasVieron && personasVieron > 0) ? Math.min(100, Math.round(personas * 100 / personasVieron)) + ' %' : '';
    // Porcentaje sobre los clics totales; con 0 clics no hay nada que repartir, así que no se muestra (antes salía «—»).
    const pct = (n) => clics ? Math.round(n * 100 / clics) + ' %' : '';
    const fila = (etiqueta, valor, extra = '') => `
      <div style="display:flex; justify-content:space-between; align-items:baseline; padding:9px 0; border-bottom:1px solid var(--border-color);">
        <span style="color:var(--text-secondary); font-size:13px; text-align:left;">${etiqueta}</span>
        <span style="color:var(--text-primary); font-size:16px; font-weight:600;">${valor}${extra ? ` <span style="font-size:11px; font-weight:400; color:var(--text-secondary);">${extra}</span>` : ''}</span>
      </div>`;
    let ultimoTxt = '—';
    if (ultimoMs) {
      const min = Math.max(0, Math.round((ahora - ultimoMs) / 60000));
      ultimoTxt = min < 1 ? 'ahora mismo' : min < 60 ? `hace ${min} min` : min < 1440 ? `hace ${Math.round(min / 60)} h` : `hace ${Math.round(min / 1440)} d`;
    }
    c.style.textAlign = 'left';
    c.style.padding = '0';
    c.innerHTML =
      `<div style="font-size:11px; color:var(--text-secondary); text-align:center; margin-bottom:6px; letter-spacing:1px;">EN DIRECTO · se actualiza solo</div>` +
      fila('Personas que han visto el banner', personasVieron === null ? '—' : personasVieron) +
      fila('Visualizaciones (máx. 1 al día por persona)', personasVieron === null ? '—' : vistasTotal) +
      fila('Personas que lo vieron hoy', personasVieron === null ? '—' : vistasHoy) +
      fila('Personas distintas que han entrado', personas, ctr ? ctr + ' de quienes lo vieron' : '') +
      fila('Clics totales', clics) +
      fila('Desde el banner de Inicio', inicio, pct(inicio)) +
      fila('Desde el aviso de zapatillas', aviso, pct(aviso)) +
      fila('Personas que entraron hoy', hoy) +
      fila('Personas en los últimos 7 días', sieteDias) +
      fila('Último clic', ultimoTxt) +
      `<div style="font-size:11px; color:var(--text-secondary); margin-top:10px; line-height:1.4;">No se cuentan tus propios clics ni vistas de administrador. Solo se cuenta a partir de ahora. Las vistas no cuentan hasta que las reglas de Firestore nuevas estén publicadas.</div>`;
  },

  cerrarEstadisticas() {
    if (this._unsubStats) { try { this._unsubStats(); } catch (e) {} this._unsubStats = null; }
    if (this._unsubStats2) { try { this._unsubStats2(); } catch (e) {} this._unsubStats2 = null; }
    ['sponsorStatsOverlay', 'sponsorStatsModal'].forEach(i => { const el = document.getElementById(i); if (el) el.remove(); });
  },

  async eliminar(id) {
    const sp = this._ultimaListaAdmin[id];
    const confirmado = await Utils.confirm(
      'ELIMINAR TIENDA',
      `¿Eliminar "${sp?.nombre || 'esta tienda'}" de forma permanente? Se perderá también su contador de clics.`
    );
    if (!confirmado) return;

    Utils.showLoading();
    try {
      try {
        const vis = await firebaseServices.db.collection(this.COLECCION).doc(id).collection('visitantes').limit(500).get();
        if (!vis.empty) {
          const batch = firebaseServices.db.batch();
          vis.docs.forEach(d => batch.delete(d.ref));
          await batch.commit();
        }
      } catch (e) { console.warn('No se pudieron borrar las estadísticas de la tienda:', e); }
      try {
        const vs = await firebaseServices.db.collection(this.COLECCION).doc(id).collection('vistas').limit(500).get();
        if (!vs.empty) {
          const batch2 = firebaseServices.db.batch();
          vs.docs.forEach(d => batch2.delete(d.ref));
          await batch2.commit();
        }
      } catch (e) { console.warn('No se pudieron borrar las vistas de la tienda:', e); }
      await firebaseServices.db.collection(this.COLECCION).doc(id).delete();
      try { await firebaseServices.storage.ref(`sponsor_images/${id}.jpg`).delete(); } catch (e) { /* puede no tener imagen */ }
      Utils.hideLoading();
      Utils.showToast('Tienda eliminada', 'success');
      this._recargarAdminListaDesdeFirestore();
      this.renderBannerInicio();
    } catch (error) {
      Utils.hideLoading();
      console.error('Error eliminando la tienda:', error);
      Utils.showToast('Error: ' + error.message, 'error');
    }
  }
};

window.Sponsors = Sponsors;

// La lista de tiendas del panel de admin YA NO se precarga al arrancar (ni al disparar 'ri5:appready'): se carga al
// abrir Administración > Tienda (cargarAdminLista). Así la cuenta de admin arranca como la de un atleta o entrenador,
// sin lecturas extra.

console.log('✅ sponsors.js v1.44 - banner en relieve, código en el color de la tienda, botón USAR MI DESCUENTO / IR A LA TIENDA con relieve y vistas; el aviso de zapatillas muestra la tienda que elige el admin');