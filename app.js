// VERSIÓN: 5.16 - Nueva versión de la app (service worker): ya no recarga sola. Termina la animación de entrada y sale una ventana que cae como las insignias (NUEVA VERSIÓN DISPONIBLE) con un único botón ACTUALIZAR. Al pulsar ACTUALIZAR se pone la pantalla gris y ahí mismo se hace la animación «ACTUALIZANDO» (letras de colores -> dorado; se difumina y sale «ACTUALIZADO» de colores -> dorado); al terminar recarga y se ve directamente el Dashboard. No actualiza mientras hay una sesión GPS en curso.
// VERSIÓN: 5.15 - «Tu premium ha terminado»: botones con el relieve de la app y HACERSE PREMIUM abre Instagram.
// VERSIÓN: 5.14 - Avisos de uno en uno: «Tu premium ha terminado» espera si hay otra ventana abierta.
// VERSIÓN: 5.13 - El aviso de premium caducado es una VENTANA (modal) centrada, no una franja: «Tu premium ha terminado» con CONTINUAR / HACERSE PREMIUM; sale una vez y no se cierra tocando fuera.
// VERSIÓN: 5.12 - Aviso de premium caducado: ya no es un banner dorado permanente. Sale UNA vez («has pasado a la suscripción Standard») con HACERSE PREMIUM / CONTINUAR; con CONTINUAR no vuelve a salir y solo queda la etiqueta STANDARD en tarjetas y perfil.
// VERSIÓN: 5.11 - Carga de arranque más robusta: los datos de salud privados esperan a Auth/token y reintentan (3 veces) en paralelo con la precarga (antes iban delante, hasta 4 s), saludCargada indica si llegaron, y se precargan el historial de planes y el último plan para que Plan salga ya pintado.
// VERSIÓN: 5.10 - La lista de usuarios de Comunidad se carga durante el splash «RI5 | Running LAB» y este espera a que esté lista (tope de seguridad 8 s, y nada si no hay conexión), para que al pulsar Comunidad ya esté ahí.
// VERSIÓN: 5.9 - Tope de espera del splash para la lista de usuarios de Comunidad: 5 s -> 2 s (ahora la lista sale al instante igualmente gracias a la copia local de friends.js v3.79).
// VERSIÓN: 5.8 - Comunidad › Buscar › Todos: la lista de usuarios se precarga al iniciar sesión y el splash la espera (tope 5 s), para que al tocar la pestaña salga ya pintada, sin «CARGANDO» (Friends.cargarTodosUsuarios(true, true), friends.js v3.78).
// VERSIÓN: 5.7 - las ventanas creadas por JS entran igual que las fijas (Utils.mostrarVentana: fondo 0,12 s + tarjeta opaca con ascenso 0,16 s, sin desenfoque).
// VERSIÓN: 5.06 - Las celebraciones (insignia / subida de nivel) esperan a que se quite la pantalla de carga si está puesta, en vez de salir encima de ella.
// Versión: 5.05 - Quitar el rol de entrenador (Admin.guardarEntrenador) DESVINCULA a todos sus atletas: se vacía su alumnosAceptados, se le quita de entrenadoresAceptados de cada atleta (vuelven al estado «sin entrenador»: conservan su Premium si lo tenían y, si eran Standard, quedan como cualquier otro) y se borran las invitaciones de entrenador aceptadas/pendientes que había enviado y las sesiones enviadas que sus atletas aún no habían aceptado (las ya aceptadas se conservan). El ex-entrenador pasa a cuenta de atleta normal (sin límite de atletas, verificación ni título). Antes solo cambiaba isTrainer y los atletas seguían vinculados.
// Versión: 5.04 - username_lowercase de cuentas antiguas se rellena NORMALIZADO (sin tildes) y botón admin «REVISAR NOMBRES PARECIDOS» (Admin.revisarNombresParecidos): normaliza ese campo en todos los usuarios y avisa de los nombres que solo se diferencian en tildes o mayúsculas.
// Versión: 5.03 - Admin › Control › MANTENIMIENTO: botón «LIMPIAR NOMBRES DE USUARIO SIN USO» (Admin.limpiarNombresHuerfanos): borra de usernames las reservas cuyo usuario ya no existe o ya se llama de otra forma; antes de borrar muestra la lista y pide confirmación. No toca las reservas de los últimos 10 minutos (registros en curso).
// Versión: 5.02 - ELIMINAR USUARIO borra también: su nombre de usuario reservado (usernames), su correo y prueba de consentimiento (usersPrivate), su perfil social (perfilSocial), sus solicitudes de entrenador y su rastro en las listas de alumnos/entrenadores de otros. Los REFERIDOS (código, invitaciones y comisiones) NO se tocan a propósito: el dinero que generó sigue contando.
// Versión: 5.01 - Panel admin EN VIVO: la lista de usuarios (con búsqueda y filtros) y los contadores del Dashboard (total, premium, nuevos) se actualizan al instante con un listener sobre `users` (solo cuenta admin); sin cambios no se lee nada.
// Versión: 5.00 - Al pulsar Comunidad o Configuración se precargan en segundo plano todas sus subpestañas (Solicitudes, Mis amigos, Soporte, Entrenador...) para que al tocarlas ya estén pintadas, sin cargas (AppState.precargarPestana).
// Versión: 4.99 - Aviso «Entrenador/Administrador verificado»: el icono grande ya no se desplaza hacia abajo y deja aire antes del título.
// ==================== app.js - VERSIÓN COMPLETA CON HILOS DE CONVERSACIÓN DE SOPORTE ====================
// VERSIÓN: 5.xx - Historial de planes: los planes de GIMNASIO se muestran con la etiqueta GIMNASIO.
// VERSIÓN: 5.xx - Utils.promptModal (p. ej. «MENSAJE PARA…» del panel de administración): al salir el teclado del móvil el aviso se sube y se centra en la parte visible de la pantalla, igual que el modal de editar zona, en vez de quedar tapado por el teclado (sigue el visualViewport).
// VERSIÓN: 5.xx - TODAS las animaciones de «cargando» (pantalla de carga, huecos de listas/modales, botones GUARDANDO/ENVIANDO/CARGANDO...) usan la misma paleta pastel y el mismo borde suave que el «CARGANDO» de la lista de planes (Utils.PALETA_CARGA / SOMBRA_CARGA). Los botones dorados de ACCEDIENDO/REGISTRANDO conservan su paleta más oscura para seguir siendo legibles.
// VERSIÓN: 5.05 - Celebraciones propias en lugar del confeti: la insignia y el nivel nuevo caen desde fuera al centro con un golpe (onda dorada + destello) y se quedan con su texto; terminar una sesión solo dibuja un check dorado. Utils.celebrarInsignia / celebrarNivel / celebrarSesion; se elimina launchConfetti.
// VERSIÓN: 5.04 - Soporte: los círculos de usuario vuelven a ser el div/img con border-radius en línea (relieve de la regla global), como pidió el usuario; los demás círculos de usuario se igualan a ese relieve desde index.html.
// VERSIÓN: 5.05 - Aro del color del nivel en TODOS los círculos de usuario: Utils.colorAroNivel()/aplicarAroNivel() (Soporte, destinatarios de difusión); Perfil y Sesiones en profile.js/session-invites.js.
// VERSIÓN: 5.02 - Listas del panel admin (Todos/Nuevos/Premium/Sesiones): las filas usan las clases .admin-lista-fila / -datos / -nombre / -email / -ver de index.html (relieve y píldora VER con profundidad) en vez de estilos en línea.
// VERSIÓN: 5.01 - El campo de texto de los avisos tipo «Mensaje para…» / «Nombre del plan» (Utils.promptModal) ya no lleva fondo ni borde propios en línea: toma el campo hundido de la app, con su borde oscuro y relieve.
// VERSIÓN: 5.00 - Filtros de fecha del panel admin (Desde / Hasta): al limpiar los filtros se avisa a las etiquetas de fecha para que vuelvan a mostrar «Desde» y «Hasta».
// VERSIÓN: 4.99 - Gestionar premium: al abrir el modal se avisa al campo de fecha (evento input) para que su etiqueta centrada muestre la fecha de expiración.
// VERSIÓN: 4.98 - Tiempo en tiempo real y siempre en tu ubicación actual: lluvia/nieve según los últimos 15 min medidos (minutely_15) y no el weather_code, sin caché HTTP, datos de más de 30 min no se muestran como «ahora», GPS leído de nuevo en cada apertura con 2.º intento de alta precisión y sin pintar lugares antiguos mientras llega; refresco al abrir, recargar, volver, recuperar red y cada 5 min. Tras cerrar la bienvenida se muestra el aviso de novedades.
// VERSIÓN: 4.93 - Tarjeta de Inicio: junto al nombre salen la píldora «Entrenador» y el sello de verificado (también se actualiza en tiempo real si cambia el rol).
// VERSIÓN: 4.98 - El sello de verificado (entrenador y administrador) mide lo mismo en proporción al nombre en toda la app (2/3 del tamaño de la letra, como en la tarjeta de Inicio), en vez de 16 px fijos (Utils.selloVerificado / Utils.selloAdmin + CSS .sello-ico en index.html).
// VERSIÓN: 4.97 - El administrador lleva solo el sello con la «R», sin el texto «Administrador» debajo del nombre.
// VERSIÓN: 4.96 - La lista de privilegios del panel de administración muestra también el sello con la «R» en la cuenta del administrador.
// VERSIÓN: 4.95 - El sello del administrador lleva una «R» (de RI5) recortada dentro, en vez de la V del entrenador, en el dorado de RI5.
// VERSIÓN: 4.94 - Administrador: lleva el mismo sello de verificado y una píldora «Administrador» junto al nombre, igual que el entrenador, en todos los sitios (Utils.selloAdmin / Utils.pillEntrenador). Al pulsar el sello se explica quién es.
// VERSIÓN: 4.92 - Tiempo: si el GPS no responde en 10 s (o no está disponible) ya NO se guarda «no»; solo se guarda cuando el permiso se deniega de verdad (código 1), así en iOS la primera apertura no se queda con la ciudad del perfil. Rol de entrenador: Storage.autoSyncTrainerInfo() al iniciar sesión y al cambiar el rol, para que los entrenos ya publicados lleven píldora y sello.
// VERSIÓN: 4.91 - Entrenador: la píldora «Entrenador» va siempre debajo del nombre y el sello de verificado a la derecha del nombre (Utils.pillEntrenador). Botones de los avisos (confirmar/prompt) con la altura y el redondeo del resto de la app.
// VERSIÓN: 4.90 - Admin > Privilegios: al pulsar «Entrenadores» o «Premium» la pantalla se desplaza sola hasta su lista (seleccionarFiltroPrivilegios / _scrollALista).
// VERSIÓN: 4.89 - Nieve en modo claro: copos blancos con contorno azul grisáceo (antes blanco sobre fondo claro, casi invisible), más copos (×0.85) y cielo de nieve con más cuerpo.
// VERSIÓN: 4.89 - Tiempo: la posición se lee SIEMPRE de nuevo al abrir/recargar la app, volver a ella e iniciar sesión (maximumAge 0, sin reutilizar la guardada ni depender de permissions.query); la guardada solo vale si tiene < 30 min (< 10 min para el primer pintado) y el tiempo se vuelve a pedir en cada apertura. Si el GPS falla, ciudad del perfil.
// VERSIÓN: 4.88 - Fondo del tiempo aún más discreto (cielo 0.62→0.40, nubes 0.62→0.42, lluvia/nieve 0.72→0.60, viento y niebla →0.55) y corregida la línea recta que cortaba las nubes por abajo (el sprite de nube medía 110 px y la nube central llegaba a 124).
// VERSIÓN: 4.87 - Fondo del tiempo mucho más discreto (SUAVE): cielo ~38 % más ligero, nubes más tenues/lentas y menos en nublado (7→4), lluvia/nieve/viento un 30-40 % menos densos y niebla más suave; velo del color de la tarjeta más fuerte y largo para dejar limpia la zona del texto.
// VERSIÓN: 4.86 - Línea de lugar y tiempo: «26° · Nublado» es un bloque que no se parte (si no cabe junto al lugar baja entero y desaparece el « · » suelto). Nube gris del icono con más cuerpo.
// VERSIÓN: 4.85 - El GPS se busca solo cada vez que se abre la app, al volver a ella y cada 10 min (antes solo con permiso previo o al tocar el tiempo). Primero se pinta con la última posición conocida y luego se actualiza. Posición reutilizable 2 min (antes 30).
// VERSIÓN: 4.84 - Una sola línea bajo el saludo: «Lugar · 21° · Nublado», donde el lugar es siempre el del tiempo mostrado (tu ubicación real o la ciudad del perfil). Antes: ciudad del perfil + tiempo de otro sitio.
// VERSIÓN: 4.83 - Icono del saludo en colores reales del tiempo (sol amarillo, nubes blancas/grises, gotas azules, rayo amarillo, luna crema) con contorno que se adapta al modo claro/oscuro. Sin 📍 en la ciudad.
// VERSIÓN: 4.82 - Modo claro en todos los climas: nubes de noche con sombra, niebla gris azulada (antes blanca sobre fondo claro) y estrellas con halo.
// VERSIÓN: 4.81 - Modo claro: las nubes del fondo se distinguen mejor (sombra azulada más marcada y algo más de opacidad).
// VERSIÓN: 4.80 - Icono del saludo en modo claro: más color del nivel (72 % en vez de 38 %), igual que el número de nivel.
// VERSIÓN: 4.79 - Icono del saludo sin filtros CSS (en modo claro dibujaban un recuadro blanco): el halo de contraste se dibuja en el propio SVG siguiendo la forma de cada trazo.
// VERSIÓN: 4.78 - Quitados el sol y la luna dibujados en el fondo de la tarjeta de inicio (el icono del saludo ya los indica); el cielo, estrellas, nubes, lluvia, etc. siguen.
// VERSIÓN: 4.77 - Icono del saludo monocolor con el color del nivel (más profundo en claro) y halo de contraste; nube/rayo recortan al sol/luna para que no se fundan; fix: la animación ya no pisa el transform de nube y luna menguante.
// VERSIÓN: 4.76 - WeatherFX.icono(): el saludo del Dashboard usa iconos SVG animados (sol que gira, luna con fase, nubes que flotan, gotas, copos, rayo, niebla en rayas) en vez de emojis; respeta «reducir movimiento».
// VERSIÓN: 4.75 - WeatherFX.emoji(): el icono del saludo del Dashboard (☀️/🌙 con fase lunar/☁️/🌧️…) refleja el tiempo real y la fase de la luna; emite «weatherfx:escena» al cambiar.
// VERSIÓN: 4.74 - Modo claro: cielo con más color (tintado hacia azul en vez de gris sucio), velo lateral más ligero, halo del sol más cálido. Insignia de nivel y zapatilla transparentes como en el oscuro.
// VERSIÓN: 4.73 - Sol/luna colocados midiendo la insignia de nivel y la zapatilla reales (nunca quedan tapados). Admin: el detalle de usuario abierto desde una lista ya no parpadea (sin fundido sobre el modal de detrás).
// VERSIÓN: 4.72 - WeatherFX: «nublado» con nubes de borde más definido, grandes, con sombra inferior y techo gris oscuro arriba, para distinguirlo de la niebla (velo liso) y del parcial.
// VERSIÓN: 4.71 - WeatherFX: sol/luna en el hueco libre (ya no tapan la zapatilla), lluvia en 3 intensidades claras, viento y niebla más visibles, y lluvia/nieve/viento más legibles en modo claro.
// VERSIÓN: 4.70 - WeatherFX: la lluvia/nieve y la nubosidad medidas (precipitation, rain, showers, snowfall, cloud_cover de Open-Meteo) corrigen el weather_code («nublado» con lluvia); refresco cada 10 min; en modo claro el cielo no oscurece la tarjeta.
// VERSIÓN: 4.69 - WeatherFX rediseñado (minimalista, estilo Apple Tiempo): cielo con más cuerpo en modo claro, lluvia fina y lenta, viento, niebla suave, texto «24° · Lluvia» sin emojis.
// VERSIÓN: 4.68 - FIX «sesión recién marcada no aparece en el Muro»: switchTab('comunidad') llama a Wall.init() si la
//                 subpestaña Muro ya está activa (antes solo se llamaba al tocar el botón «Muro», así que la publicación
//                 que llegó con el Muro oculto no se pintaba hasta cambiar a Amigos y volver).
// VERSIÓN: 4.67 - Utils.avatarFallback() ya no puede heredar la clase
//                 .wall-avatar-loading (fundido de entrada de las fotos de
//                 usuario del Muro, ver wall.js v4.20) con opacidad 0 sin
//                 forma de recuperarla -- se quitan esa clase y
//                 .wall-avatar-loaded del emoji de repuesto al crearlo, así
//                 nunca se queda invisible si la foto falla antes de cargar.
// VERSIÓN: 4.66 - DEDUPLICACIÓN DE LECTURAS DE FIRESTORE (sin cambios de
//                 comportamiento): (1) precargarDatos() ya no lanza
//                 Profile.cargarPerfil() sin esperar -- ese perfil se
//                 volvía a cargar por completo justo después, con await,
//                 desde auth.js (_cargarDatosYMostrarApp o
//                 _cargarDatosEnBackground), en TODOS los flujos de login/
//                 restauración de sesión actuales; era una segunda carga
//                 en paralelo totalmente redundante. (2) El listener de
//                 'conversations' (unsubscribeConversations) fusiona
//                 ahora el comportamiento del listener extra que
//                 index.html añadía sobre AppState.iniciarListeners --
//                 mismo collection()+where(), así que cada mensaje/
//                 conversación nueva disparaba Chat.updateUnreadBadge()
//                 (consulta N+1 nada barata) DOS veces. Se conserva el
//                 único efecto propio de aquel listener (refrescar "Mis
//                 amigos" si esa subpestaña está abierta) y se elimina el
//                 listener duplicado.
// VERSIÓN: 4.65 - Se cierra del todo el parpadeo "al entrar se ve cargar":
//                 (1) Wall.precargarMuro(), que este archivo ya llamaba
//                 desde la v4.63, NUNCA había existido en wall.js -- la
//                 comprobación `if (Wall.precargarMuro)` fallaba en
//                 silencio y el muro no se precargaba de verdad. Se añade
//                 la función que faltaba en wall.js v4.18. (2) Nuevo
//                 Admin.precargarEstadisticas() (con caché en memoria,
//                 reutilizada por cargarEstadisticas() salvo que se pida
//                 forzar) y (3) Sponsors.precargarAdminLista() pasa de
//                 dispararse sola al evento 'ri5:appready' a ESPERARSE de
//                 verdad -- ambas añadidas a la misma espera crítica de
//                 precargarDatos(), pero SOLO si this.isAdmin: no le
//                 cuesta ninguna lectura ni ninguna espera extra a los
//                 usuarios normales, solo a la propia cuenta de admin. Así,
//                 tanto Soporte→Admin (estadísticas) como
//                 Administración→Tienda (lista de patrocinadores) salen ya
//                 completas la primera vez que se entra.
// VERSIÓN: 4.64 - Tiempo real de "Mis alumnos"/"Entrenado por" sin
//                 depender de tener la pestaña abierta: los listeners de
//                 alumnosAceptados, invitaciones enviadas rechazadas, y
//                 friendIds ahora refrescan siempre la caché (sessionStorage,
//                 ver friends.js v3.57), no solo cuando la pestaña está
//                 visible en ese momento. Se añade seguimiento de
//                 entrenadoresAceptados (aviso + refresco de "Entrenado
//                 por" cuando un entrenador te retira) y un pre-calentado
//                 de la caché de "Mis alumnos" nada más iniciar sesión
//                 (setCurrentUser) para que ni la primera vez se note
//                 espera.
// VERSIÓN: 4.63 - FIX parpadeo del muro en la primera visita. Causa real:
//                 precargarDatos() se lanzaba SIN await desde
//                 setCurrentUser(), así que _cargarDatosYMostrarApp()
//                 terminaba y mostraba la app ANTES de que el listener
//                 del muro hubiera recibido su primer snapshot. En ese
//                 hueco (300ms-1s), si el usuario tocaba Muro, veía el
//                 contenedor vacío y luego las tarjetas apareciendo de
//                 golpe -- el parpadeo reportado. Fix: (1) setCurrentUser
//                 ahora hace `await this.precargarDatos()`, (2)
//                 precargarDatos es async y hace `await
//                 Wall.precargarMuro()`, (3) se elimina la llamada a
//                 Wall.detenerListener() de switchTab('muro') -- el
//                 listener se mantiene abierto toda la sesión, (4) se
//                 añade Wall.detenerListener() a detenerListeners() para
//                 cerrarlo correctamente en logout. La espera se solapa
//                 con la pantalla de "EN PROCESO" del login, así que no
//                 ralentiza la percepción de arranque.
// VERSIÓN: 4.62 - Precarga del muro en segundo plano (ver Wall.precargarMuro
//                 en wall.js v4.16). En precargarDatos() se añade una
//                 llamada a Wall.precargarMuro(), y en switchTab('muro')
//                 se elimina Wall.detenerListener() -- el listener del
//                 muro ya no se destruye/recrea en cada visita a su
//                 pestaña, con lo que la lista se pinta una sola vez al
//                 iniciar sesión y ya no se ve ningún parpadeo ni recarga
//                 visible al entrar. Además se ahorran lecturas de
//                 Firestore: entrar/salir de la pestaña Muro ya no cuesta
//                 nada.
// VERSIÓN: 4.61 - Nuevo panel "Mis alumnos" (entrenadorAlumnosSection):
//                 solo se muestra a un entrenador que no sea admin --
//                 un entrenador ya no puede enviar sesiones a cualquier
//                 amigo suyo, solo a los que le acepten expresamente
//                 como entrenador (ver friends.js/storage.js/
//                 session-invites.js).
// VERSIÓN: 4.60 - FIX visual: la pestaña "Administración" del perfil de
//                 admin llevaba delante el emoji "🛠️", que se renderiza en
//                 modo color-emoji (más alto que los iconos de texto de sus
//                 3 pestañas vecinas: Perfil/Entreno/Entrenador) y por eso
//                 desalineaba toda la fila. Se quita el emoji y, para que
//                 la pestaña siga distinguiéndose de un vistazo, el texto
//                 "Administración" se pinta con el color de nivel propio
//                 del admin (Gamification.getColorByLevel), en vez de un
//                 icono.
// VERSIÓN: 4.59 - (1) Hacer/quitar entrenador a un usuario ya no recarga
//                 toda la lista de administración (cargarUsuarios(true)):
//                 solo se actualiza en el sitio el botón de esa fila.
//                 (2) La etiqueta de la pestaña de Soporte ya no cambia
//                 para el entrenador (ver index.html: nueva pestaña
//                 "🎯 Entrenador" independiente, y entrenadorTab en
//                 setCurrentUser).
// VERSIÓN: 4.58 - FIX: si el admin mandaba un broadcast a 30 usuarios a la
//                 vez, el panel de Soporte mostraba las 30 conversaciones
//                 de golpe en vez de solo las 10 más recientes (con
//                 "cargar más" para el resto). Causa: _cargarTandaConversaciones
//                 solo usaba el objetivo (10) para decidir si pedir OTRA
//                 tanda a Firestore, pero nunca recortaba la lista final --
//                 si un único lote de 40 mensajes traía 30 conversaciones
//                 distintas (los 30 mensajes del broadcast, con timestamp
//                 casi idéntico), las 30 se colaban. Ahora la lista
//                 siempre se recorta al número exacto que toca mostrar; lo
//                 que sobra se queda en memoria (sin re-leer Firestore)
//                 para cuando se pulse "cargar más".
// VERSIÓN: 4.57 - El panel de Soporte del admin pasa de pedir un número
//                 fijo de MENSAJES (150, v4.56) a pedir por CONVERSACIONES:
//                 se leen tandas pequeñas (40 mensajes) hasta reunir 10
//                 usuarios distintos, en vez de un bloque grande que podía
//                 traer datos de 20-30 conversaciones aunque el admin solo
//                 fuera a abrir un par. "Cargar más" trae 10 conversaciones
//                 más cada vez, con el mismo criterio.
// VERSIÓN: 4.56 - Panel de Soporte del admin: 1) getMensajesSoporteAdmin()
//                 pasa a estar paginado (antes traía la colección entera
//                 sin límite en cada apertura) con botón "cargar
//                 conversaciones más antiguas"; 2) los datos de cada
//                 usuario (nombre/foto) se piden en paralelo y se cachean
//                 por uid, en vez de uno a uno y sin caché. Además,
//                 "ENVIAR MENSAJE A TODOS" pasa a "ENVIAR MENSAJE" con
//                 selector A TODOS / A ELEGIDOS (Admin.abrirSelectorDestinatarios),
//                 reutilizando la caché de usuarios de SessionInvites.
// VERSIÓN: 4.55 - "Eliminar usuario" (panel admin) ahora borra TODO su
//                 rastro en Firestore, no solo lo básico de antes. Antes
//                 solo se borraban: subcolecciones propias (historial,
//                 planes, cálculos, gps_tracks), gamificación,
//                 publicaciones propias del Muro y la estructura antigua
//                 de mensajes -- quedaban huérfanos: la subcolección
//                 `mensajes` (soporte, estilo nuevo), la colección
//                 `soporteMensajes` (copia global que ve el admin),
//                 `friendRequests`, `conversations`, `sessionInvites`,
//                 `sessionGroups` que hubiera creado, su membresía en
//                 grupos ajenos, sus "me gusta" en publicaciones de OTROS
//                 (quedaban como like fantasma de una cuenta inexistente),
//                 su presencia en el `friendIds` de quien le tuviera
//                 añadido como amigo, y su foto de perfil en Storage.
//                 Ahora se purga todo eso también, con avisos concretos
//                 si algún paso falla (no se detiene a la primera). IMPOR-
//                 TANTE: la cuenta de Firebase Authentication NO se borra
//                 desde el cliente (no es posible sin un backend/Cloud
//                 Function) -- el aviso de confirmación y el toast final
//                 recuerdan borrarla a mano en la consola de Firebase.
// VERSIÓN: 4.54 - Ahorro de lecturas de Firestore: los listeners en tiempo
//                 real de "mensajes de soporte propios" y "me gusta
//                 propios" (globalFeed) escuchaban TODO el historial sin
//                 límite. Cada reconexión del listener (móvil
//                 bloqueado/desbloqueado corriendo con GPS, cortes de
//                 cobertura) volvía a facturar una lectura por cada
//                 documento de ese historial completo, aunque no hubiera
//                 cambiado nada -- con pocos usuarios activos pero
//                 sesiones/mensajes acumulados, esto podía consumir gran
//                 parte de la cuota diaria gratis sin tráfico real. Ahora
//                 ambos listeners se acotan (orderBy+limit: últimos 50
//                 mensajes / últimas 30 publicaciones) -- ni el chat de
//                 soporte completo ni las publicaciones antiguas se ven
//                 afectados (se siguen cargando enteros con get() al
//                 abrir esas pantallas), solo el AVISO en vivo de fondo
//                 se limita a lo reciente.
// VERSIÓN: 4.53 - Fix: la tarjeta de soporte del usuario se quedaba en
//                 blanco (sin ningún mensaje) si currentUserId aún no
//                 estaba listo en el momento de entrar en la pestaña
//                 (p.ej. al volver la app de segundo plano) o si algo
//                 fallaba al cargar los datos. cargarSoporteUsuario()
//                 ahora: 1) muestra "Cargando…" y reintenta unas veces
//                 si el usuario todavía no está identificado, 2) envuelve
//                 la carga en try/catch y muestra un mensaje de error
//                 legible en vez de dejar el contenedor vacío.
// ====================

// ==================== CONFIGURACIÓN INICIAL ====================
if(!localStorage.getItem('ri5_initialized')) {
  const keysToRemove = [];
  for(let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if(key && (key.startsWith('ri5') || key.startsWith('historial_') || key.startsWith('ultimoCalculo_') || key.startsWith('ultimoPlan_'))) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach(key => localStorage.removeItem(key));
  localStorage.setItem('ri5_initialized', 'true');
}

// ==================== UTILS ====================
const Utils = {
  // 🔥 Insignia de entrenador verificado (la concede el admin).
  // Devuelve la píldora "Entrenador" y, si procede, el sello pulsable.
  // Solo el sello (sin la píldora "Entrenador"): para sitios donde ya se
  // sabe que es entrenador, p.ej. la tarjeta "Entrenado por".
  selloVerificado(u) {
    if (!u || !u.isTrainer || u.trainerVerified !== true) return '';
    return `<span class="badge-verificado" role="button" tabindex="0" aria-label="Entrenador verificado" data-titulo="${this.escapeHTML(u.trainerTitle || '')}" onclick="event.stopPropagation(); Utils.mostrarVerificado(this)">` +
      '<svg class="sello-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"/></svg></span>';
  },

  // v4.94: sello de verificado del ADMINISTRADOR: mismo aspecto que el del entrenador, con su propio texto al pulsarlo.
  // v4.95: mismo sello festoneado que el del entrenador, pero con una «R» (de RI5) recortada dentro en vez de la V, en el dorado de RI5.
  _svgSelloR(px, cls) {
    this._selloRid = (this._selloRid || 0) + 1;
    const id = 'ri5R' + this._selloRid;
    return `<svg${cls ? ' class="' + cls + '"' : ''} viewBox="0 0 24 24" width="${px}" height="${px}" aria-hidden="true"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#fff" d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12z"/><text x="12" y="16.4" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="12.5" fill="#000">R</text></mask></defs><path fill="currentColor" mask="url(#${id})" d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12z"/></svg>`;
  },

  selloAdmin(u) {
    if (!u || u.isAdmin !== true) return '';
    return `<span class="badge-verificado" role="button" tabindex="0" aria-label="Administrador verificado" data-tipo="admin" data-titulo="Administrador de RI5" style="color:var(--gold);" onclick="event.stopPropagation(); Utils.mostrarVerificado(this)">` +
      this._svgSelloR(16, 'sello-ico') + '</span>';
  },

  pillEntrenador(u) {
    // v4.97: el administrador va SOLO con el sello (sin la píldora de texto); tiene prioridad sobre la de entrenador.
    if (u && u.isAdmin === true) {
      return this.selloAdmin(u);
    }
    if (!u || !u.isTrainer) return '';
    // v4.91: el sello de verificado va a la DERECHA del nombre y la píldora «Entrenador» siempre en su
    // propia línea, debajo (el span exterior es un bloque, así hereda la alineación del nombre).
    return this.selloVerificado(u) + '<span class="ent-linea"><span class="badge-entrenador">Entrenador</span></span>';
  },

  mostrarVerificado(el) {
    const titulo = (el && el.dataset && el.dataset.titulo) || '';
    const esAdmin = !!(el && el.dataset && el.dataset.tipo === 'admin');
    document.getElementById('verificadoOverlay')?.remove();
    const ov = document.createElement('div');
    ov.id = 'verificadoOverlay';
    ov.style.cssText = 'position:fixed; inset:0; background:rgba(0,0,0,0.8); z-index:30000; display:flex; align-items:center; justify-content:center; padding:20px;';
    const box = document.createElement('div');
    box.style.cssText = 'background:var(--bg-card); border:1px solid var(--gold); border-radius:16px; padding:24px 20px; max-width:340px; width:100%; text-align:center;';
    box.onclick = (e) => e.stopPropagation();
    const ico = document.createElement('div');
    ico.className = 'badge-verificado';
    if (esAdmin) ico.style.color = 'var(--gold)';
    // transform:none: la clase badge-verificado baja el sello para alinearlo con un nombre; aquí es un icono suelto y quedaba pegado al título.
    ico.style.cssText = 'margin:0 auto 14px; display:block; width:48px; height:48px; transform:none; vertical-align:baseline; cursor:default;';
    ico.innerHTML = esAdmin ? this._svgSelloR(48) : '<svg viewBox="0 0 24 24" width="48" height="48"><path fill="currentColor" d="M23 12l-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82L8.6 22.5l3.4-1.47 3.4 1.46 1.89-3.19 3.61-.82-.34-3.69L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"/></svg>';
    const h = document.createElement('div');
    h.style.cssText = 'font-size:20px; font-weight:600; color:var(--gold); margin-bottom:8px;';
    h.textContent = esAdmin ? 'Administrador verificado' : 'Entrenador verificado';
    const p = document.createElement('div');
    p.style.cssText = 'font-size:14px; color:var(--text-primary); margin-bottom:6px;';
    p.textContent = esAdmin ? ('Título: ' + (titulo || 'Administrador de RI5')) : (titulo ? ('Titulación: ' + titulo) : 'Titulación acreditada');
    const n = document.createElement('div');
    n.style.cssText = 'font-size:12px; color:var(--text-secondary); margin-bottom:16px;';
    n.textContent = esAdmin ? 'Cuenta oficial del administrador de RI5.' : 'RI5 ha comprobado la titulación de este entrenador.';
    const b = document.createElement('button');
    b.className = 'action-button';
    b.style.cssText = 'width:100%; margin:0;';
    b.textContent = 'ENTENDIDO';
    b.onclick = () => ov.remove();
    box.append(ico, h, p, n, b);
    ov.appendChild(box);
    ov.onclick = () => ov.remove();
    document.body.appendChild(ov);
  },

  // Texto escrito por un usuario (mensajes, nombres/objetivos de sesiones…): se muestra tal cual, sin traducir (ver i18n.js)
  noTr(str) {
    // Los textos que la propia app rellena por defecto (sesiones sin texto escrito) sí se traducen; solo lo escrito por personas se deja tal cual
    if (this._esTextoPorDefecto(str)) return this.escapeHTML(str);
    return '<span data-no-i18n>' + this.escapeHTML(str) + '</span>';
  },
  _TEXTOS_DEFECTO: new Set([
    'Día de descanso programado. La recuperación es tan importante como el entrenamiento.',
    'Día de descanso programado por tu entrenador. La recuperación es tan importante como el entrenamiento.',
    'Sesión de fuerza complementaria.', 'Sesión de fuerza complementaria, programada por tu entrenador.',
    'Movilidad articular y activación progresiva antes de los ejercicios.',
    'Realiza los ejercicios indicados con buena técnica, priorizando la forma sobre la carga.',
    'Estiramientos suaves de la musculatura trabajada.',
    'Prepara músculos y articulaciones para el trabajo de fuerza.',
    'Es el estímulo clave de esta sesión.', 'Facilita la recuperación y mantiene la movilidad.',
    'Exigente pero controlada', 'Controlada', 'Suave y relajada', 'Cómoda, controlada', 'Exigente pero sostenible',
    'Dura, al límite de lo controlable', 'Máximo esfuerzo, muy intensa', 'Explosiva, al límite',
    'Trote suave y progresivo, subiendo el ritmo poco a poco.',
    'Mantén el ritmo objetivo de forma constante durante todo el tramo.',
    'Trote muy suave para bajar pulsaciones progresivamente.',
    'Prepara músculos y sistema cardiovascular para el esfuerzo principal.',
    'Facilita la recuperación activa y baja la frecuencia cardíaca poco a poco.',
    'Camina a un ritmo cómodo y constante, sin forzar.',
    'Suma tiempo en movimiento con muy poca carga: favorece la recuperación y la base aeróbica.'
  ]),
  _esTextoPorDefecto(str) {
    if (typeof str !== 'string') return false;
    const t = str.trim();
    return this._TEXTOS_DEFECTO.has(t) || /^Sesión de .+ en zona .+(, programada por tu entrenador)?\.$/.test(t);
  },
  // Igual que noTr, pero con un texto de la app como alternativa (ese sí se traduce) cuando no hay texto del usuario
  userTxt(val, fallback) {
    return (val !== null && val !== undefined && String(val).trim() !== '') ? this.noTr(val) : this.escapeHTML(fallback);
  },
  escapeHTML(str) {
    if (str === null || str === undefined) return '';
    const s = String(str);
    return s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  avatarFallback(imgEl) {
    if (!imgEl || !imgEl.parentNode) return;
    const placeholder = document.createElement('div');
    placeholder.className = imgEl.className;
    // 🔥 v4.67: si la imagen tenía el fundido de entrada de wall.js
    // (.wall-avatar-loading, ver wall.js/index.html) y falla ANTES de
    // llegar a cargar, el emoji de repuesto heredaría esa clase con
    // opacidad 0 -- y como este placeholder nunca recibe el evento onload
    // que añade .wall-avatar-loaded, se quedaría invisible para siempre.
    // Se quitan ambas clases; en cualquier otro avatar del proyecto que no
    // las use, esto no hace nada.
    placeholder.classList.remove('wall-avatar-loading', 'wall-avatar-loaded');
    const h = imgEl.offsetHeight || parseInt(imgEl.style.height) || 40;
    placeholder.style.cssText = imgEl.style.cssText +
      ';display:flex;align-items:center;justify-content:center;' +
      'background:var(--bg-secondary);font-size:' + Math.round(h * 0.5) + 'px;';
    placeholder.textContent = '👤';
    imgEl.replaceWith(placeholder);
  },

  // 🔥 v5.05: aro del color del NIVEL del usuario en TODOS los círculos de usuario.
  // Donde el nivel ya se conoce (Amigos, Muro, Perfil) se usa directamente. Donde solo hay uid (Soporte, listas de
  // destinatarios, invitaciones) el círculo se pinta con el aro neutro y lleva data-nivel-uid="<uid>";
  // aplicarAroNivel() pide los niveles que falten en UNA consulta por lote (Friends.getNivelesDirectos, igual que
  // ya hace Amigos), los guarda en caché de sesión y recolorea los aros. Con la caché llena no hay lecturas nuevas.
  _nivelesUsuarios: {},
  colorAroNivel(uid) {
    const n = this._nivelesUsuarios[uid];
    return n ? Gamification.getColorByLevel(n) : 'var(--border-color)';
  },
  async aplicarAroNivel(raiz) {
    try {
      if (!raiz || !raiz.querySelectorAll) return;
      const els = Array.from(raiz.querySelectorAll('[data-nivel-uid]'));
      if (!els.length) return;
      const uids = Array.from(new Set(els.map(e => e.getAttribute('data-nivel-uid')).filter(Boolean)));
      const faltan = uids.filter(u => !(u in this._nivelesUsuarios));
      if (faltan.length && typeof Friends !== 'undefined' && Friends.getNivelesDirectos) {
        const niveles = await Friends.getNivelesDirectos(faltan);
        faltan.forEach(u => { this._nivelesUsuarios[u] = (niveles && niveles[u]) || 1; });
      }
      els.forEach(el => {
        const n = this._nivelesUsuarios[el.getAttribute('data-nivel-uid')];
        // !important: una regla global de "hueco" fuerza border-color:transparent en algunos círculos.
        if (n) el.style.setProperty('border-color', Gamification.getColorByLevel(n), 'important');
      });
    } catch (e) {
      console.warn('No se pudo aplicar el aro de nivel:', e);
    }
  },

  bindTap(el, callback) {
    if (!el) return;
    let startX = 0, startY = 0, moved = false, touchFired = false;
    el.addEventListener('touchstart', (e) => {
      moved = false;
      if (e.touches && e.touches[0]) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        const dx = Math.abs(e.touches[0].clientX - startX);
        const dy = Math.abs(e.touches[0].clientY - startY);
        if (dx > 10 || dy > 10) moved = true;
      }
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!moved) {
        touchFired = true;
        e.preventDefault();
        e.stopPropagation();
        callback(e);
        setTimeout(() => { touchFired = false; }, 600);
      }
    }, { passive: false });
    el.addEventListener('click', (e) => {
      if (touchFired) { e.stopPropagation(); return; }
      e.stopPropagation();
      callback(e);
    });
  },

  parseTime(t) {
    if (!t || typeof t !== 'string') return NaN;
    t = t.trim().replace(',', ':').replace('.', ':');

    if (!t.includes(':')) {
      let minutos = parseFloat(t);
      if (isNaN(minutos)) return NaN;
      if (minutos >= 5 && minutos <= 20) {
        return minutos;
      } else {
        return NaN;
      }
    }

    const parts = t.split(':');
    let m = parseInt(parts[0]);
    let s = parts[1] ? parseInt(parts[1]) : 0;
    if (isNaN(m) || isNaN(s) || s > 59 || m > 20 || m < 5) return NaN;
    return m + s/60; 
  },

  // Formatea el tiempo del test de 2 km mientras se escribe.
  // Minutos de 1 cifra (5-9, p. ej. 8:30 -> teclear 8 3 0) o de 2 cifras
  // (10-20, o con cero delante: 0 8 3 0 -> 08:30). Si la primera cifra es
  // 3-9 se entiende un solo dígito de minutos; con 0, 1 o 2, dos dígitos.
  autoFormatearTiempo(e) {
    const input = e.target;
    const inputType = e.inputType || '';
    const borrando = inputType.indexOf('delete') === 0;

    let digitos = input.value.replace(/\D/g, '').slice(0, 4);
    const minLen = (digitos.length && parseInt(digitos[0], 10) >= 3) ? 1 : 2;
    let formateado = digitos;

    if (digitos.length > minLen) {
      formateado = digitos.slice(0, minLen) + ':' + digitos.slice(minLen, minLen + 2);
    } else if (digitos.length === minLen && !borrando) {
      formateado = digitos + ':00';
    }

    input.value = formateado;

    if (digitos.length === minLen && !borrando) {
      input.setSelectionRange(minLen + 1, minLen + 3);
    } else {
      const pos = formateado.length;
      input.setSelectionRange(pos, pos);
    }
  },

  formatR(r) {
    if(!isFinite(r)||r<=0) return "--:--";
    let m = Math.floor(r), s = Math.round((r-m)*60);
    if(s===60){ m++; s=0; }
    return m+":"+(s<10?'0':'')+s;
  },

  formatTime(secondsOrMs, isMs = false) {
    let totalSecs = isMs ? Math.floor(secondsOrMs / 1000) : Math.floor(secondsOrMs);
    if (totalSecs < 0) totalSecs = 0;
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  },

  // Letras de la animación sobre un botón dorado: los colores de siempre, un tono más oscuros (sin borde)
  // Paleta pastel y borde suave de la animación de «cargando» (la de la lista de planes): se usan en TODAS las animaciones de carga.
  PALETA_CARGA: ['#cecece', '#bfcde2', '#b2d3d0', '#bad3b4', '#c8d49e', '#decc99', '#dec5ac', '#e2b9aa', '#dcaec0', '#c5b3e2'],
  SOMBRA_CARGA: '0 0 2px rgba(0,0,0,0.4)',
  PALETA_SOBRE_DORADO: ['#868686', '#6c8bb2', '#5b9792', '#6b9967', '#8f9f59', '#ad984f', '#b08051', '#ab6951', '#a05774', '#7b5fab'],
  _animarTextoDorado(elemento, texto, colorFinal, paleta) {
    if (!elemento) return 0;
    const VELOCIDAD_MS = 90;
    const ENTRADA_MS = 320;
    const PAUSA_MS = 200;
    const COLOR_MS = 550;
    const GOLD = '#c0a060';
    const LEVEL_COLORS = ['#9e9e9e', '#7fa1c9', '#6bb3ae', '#7fb37a', '#a9bd6a', '#cbb15f', '#cf9760', '#c97b5f', '#bd6688', '#9270c9'];
    const colorFinalReal = colorFinal || GOLD;
    // En inglés, el texto se traduce entero antes de separarlo en letras (no se puede traducir letra a letra)
    if (window.I18n && I18n.lang === 'en') texto = I18n.t(texto);
    // paleta opcional (la pantalla de carga usa la misma, más luminosa, que el splash de entrada)
    // Siempre la paleta pastel única, salvo en botones dorados (PALETA_SOBRE_DORADO), donde hace falta más contraste
    const sobreDorado = (paleta === this.PALETA_SOBRE_DORADO);
    const COLORES = sobreDorado ? paleta : this.PALETA_CARGA;

    elemento.innerHTML = '';
    const letras = texto.split('');
    const spans = letras.map((ch, i) => {
      const span = document.createElement('span');
      span.textContent = (ch === ' ') ? '\u00A0' : ch;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateX(-10px)';
      span.style.color = (ch === ' ') ? colorFinalReal : COLORES[i % COLORES.length];
      if (!sobreDorado) span.style.textShadow = this.SOMBRA_CARGA;
      span.style.transition = `opacity ${ENTRADA_MS}ms ease, transform ${ENTRADA_MS}ms ease, color ${COLOR_MS}ms ease`;
      elemento.appendChild(span);
      return span;
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        spans.forEach((span, i) => {
          setTimeout(() => {
            span.style.opacity = '1';
            span.style.transform = 'translateX(0)';
          }, i * VELOCIDAD_MS);
        });
        const finEntrada = (letras.length - 1) * VELOCIDAD_MS + ENTRADA_MS;
        setTimeout(() => {
          spans.forEach(span => { span.style.color = colorFinalReal; });
        }, finEntrada + PAUSA_MS);
      });
    });

    const finEntrada = (letras.length - 1) * VELOCIDAD_MS + ENTRADA_MS;
    const total = finEntrada + PAUSA_MS + COLOR_MS;
    // Se apunta cuándo acaba la animación para que quien vaya a sustituir este texto (con los datos
    // ya cargados) pueda esperar a que termine (ver restoAnimacion / esperarAnimacion).
    elemento._ri5Fin = Date.now() + total;
    return total;
  },

  // ms que le quedan a la animación de "cargando" que haya dentro de 'raiz' (o a 'raiz' misma). 0 = ya terminó / no hay.
  restoAnimacion(raiz) {
    if (!raiz) return 0;
    let fin = raiz._ri5Fin || 0;
    if (raiz.querySelectorAll) raiz.querySelectorAll('.ri5-cargando').forEach(e => { if ((e._ri5Fin || 0) > fin) fin = e._ri5Fin; });
    return Math.max(0, fin - Date.now());
  },

  // Versión con await: espera a que la animación termine entera antes de seguir (no corta a medias).
  async esperarAnimacion(raiz) {
    const resto = this.restoAnimacion(raiz);
    if (resto > 0) await new Promise(resolve => setTimeout(resolve, resto));
  },

  // Marcador de "cargando" animado para huecos de listas/modales: se inserta con innerHTML y un
  // MutationObserver (al final de este archivo) lo anima solo, con las mismas letras de la pantalla de carga.
  cargandoHTML(texto) {
    return `<span class="ri5-cargando" data-txt="${Utils.escapeHTML(texto || 'CARGANDO')}" style="font-size:16px; font-weight:600; letter-spacing:1px;"></span>`;
  },

  // ── Nombre de la tarjeta de Inicio: que SIEMPRE se vea entero, sin «…» y sin letra diminuta ──────────────────
  // La tarjeta reserva 100 px a la derecha para la columna Nivel + plan (STANDARD/PREMIUM), que está ARRIBA a la
  // derecha. Según dónde caiga el nombre:
  //   · POR DEBAJO de esa columna: puede usar parte del hueco (hasta 76 px, igual que la zapatilla, con margin-right
  //     negativo) y así caben nombres de 20 letras a ~18 px.
  //   · A LA ALTURA de la columna (p. ej. ciudad y tiempo en una sola línea): solo usa el espacio libre a su
  //     izquierda (nunca la pisa). Si con eso la letra bajaría de 18 px, el nombre se baja unos píxeles (máx. 28)
  //     hasta quedar justo debajo de la columna y entonces sí usa todo el hueco.
  // La letra parte de 24 px y baja de medio en medio píxel hasta que cabe, con un mínimo de 16 px.
  // Se mide en cada ejecución (vale para cualquier móvil) y se repite sola cuando cambia el tamaño de la tarjeta, del
  // nombre, de la ciudad/tiempo, al girar el móvil, al cargar las fuentes y cada vez que se repinta el nombre.
  ajustarNombreDashboard() {
    const el = document.getElementById('dashboardUsername');
    if (!el) return;
    const hero = document.getElementById('dashboardHero');
    const col = document.getElementById('dashboardLevelColumn');

    if (!el._ri5Observado) {
      el._ri5Observado = true;
      el._ri5MargenSup = el.style.marginTop || '';   // margen superior original del HTML (10px)
      let pendiente = false;
      const reintentar = () => {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(() => { pendiente = false; Utils.ajustarNombreDashboard(); });
      };
      if (window.ResizeObserver) {
        const ro = new ResizeObserver(reintentar);
        [el, hero, col, document.getElementById('dashboardCity')].forEach(n => { if (n) ro.observe(n); });
      }
      window.addEventListener('resize', reintentar);
      window.addEventListener('orientationchange', reintentar);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(reintentar).catch(() => {});
    }

    // Con la pestaña de Inicio oculta no se puede medir (ancho 0): el observador lo reintenta al mostrarse.
    if (!el.offsetParent || !el.parentElement || !el.parentElement.clientWidth) return;

    const EXTRA_MAX = 76;               // mismo hueco que usa la zapatilla (#dashboardShoe)
    const TAM_MAX = 24, TAM_PREF = 18, TAM_MIN = 16;
    const BAJAR_MAX = 28;
    const hayColumna = !!(col && col.offsetParent);

    // Hueco que se puede usar a la derecha con el margen superior actual (se mide con el ancho natural).
    const huecoPermitido = () => {
      el.style.marginRight = '';
      if (!hayColumna) return EXTRA_MAX;
      const r = el.getBoundingClientRect();
      const c = col.getBoundingClientRect();
      if (r.top >= c.bottom - 2) return EXTRA_MAX;               // debajo de la columna: todo el hueco
      return Math.max(0, Math.min(EXTRA_MAX, c.left - 8 - r.right)); // a su altura: solo hasta su borde izquierdo
    };
    // Aplica el hueco y baja la letra hasta que cabe; devuelve el tamaño final.
    const ajustarLetra = (extra) => {
      el.style.marginRight = extra > 0 ? '-' + Math.floor(extra) + 'px' : '';
      let tam = TAM_MAX;
      el.style.fontSize = tam + 'px';
      while (el.scrollWidth > el.clientWidth + 0.5 && tam > TAM_MIN) {
        tam -= 0.5;
        el.style.fontSize = tam + 'px';
      }
      return tam;
    };

    el.style.marginTop = el._ri5MargenSup;                      // partir siempre del margen original
    let tam = ajustarLetra(huecoPermitido());

    if (tam < TAM_PREF && hayColumna) {
      const r = el.getBoundingClientRect();
      const c = col.getBoundingClientRect();
      if (r.top < c.bottom - 2) {
        const dy = Math.min(BAJAR_MAX, Math.ceil(c.bottom + 4 - r.top));
        el.style.marginTop = ((parseFloat(el._ri5MargenSup) || 0) + dy) + 'px';
        ajustarLetra(huecoPermitido());
      }
    }
  },

  showLoading(texto) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.classList.add('active');
    const textoEl = document.getElementById('loadingOverlayText');
    // Mismo aspecto que el splash de entrada: dorado claro final y escala de niveles luminosa
    const SPLASH_NIVELES = ['#ececec', '#8fc4ff', '#5eead4', '#86efac', '#d9f56a', '#ffe066', '#ffb35c', '#ff8a6b', '#ff7eb6', '#c9a2ff'];
    const duracionAnimacion = textoEl ? this._animarTextoDorado(textoEl, (texto || 'EN PROCESO').toUpperCase(), '#f0d9a0') : 0;
    this._loadingToken = (this._loadingToken || 0) + 1;
    this._loadingShownAt = Date.now();
    this._loadingMinDuration = duracionAnimacion + 150;
  },

  hideLoading() {
    const miToken = this._loadingToken;
    const transcurrido = Date.now() - (this._loadingShownAt || 0);
    const restante = (this._loadingMinDuration || 0) - transcurrido;
    return new Promise(resolve => {
      const ocultarYa = () => {
        if (this._loadingToken !== miToken) { resolve(); return; }
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) overlay.classList.remove('active');
        if (typeof window._ri5MarcarAppLista === 'function') window._ri5MarcarAppLista();
        resolve();
      };
      if (restante > 0) { setTimeout(ocultarYa, restante); return; }
      ocultarYa();
    });
  },

  showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    // Los avisos conservan su emoji inicial; se quitan solo restos de estilo terminal ("> ..._")
    toast.textContent = String(message == null ? '' : message)
      .replace(/^>\s*/, '')
      .replace(/_\s*$/, '')
      .trim();
    toast.style.setProperty('--toast-out', Math.max(duration - 200, 800) + 'ms');
    toast.onclick = () => toast.remove();
    container.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
  },

  // `opciones` (opcional): { si: 'TEXTO', no: 'TEXTO' } cambia el texto de los botones solo para esta llamada
  // (el «sí» es el dorado de la derecha y el «no» el metálico de la izquierda). Sin opciones, todo igual que antes.
  confirm(title, message, opciones = {}) {
    return new Promise((resolve) => {
      const overlay = document.getElementById('confirmOverlay');
      const modal = document.getElementById('confirmModal');
      const titleEl = document.getElementById('confirmTitle');
      const msgEl = document.getElementById('confirmMessage');
      const yesBtn = document.getElementById('confirmYes');
      const noBtn = document.getElementById('confirmNo');

      if (!overlay || !modal || !msgEl || !yesBtn || !noBtn) {
        resolve(false);
        return;
      }

      const siPrevio = yesBtn.textContent;
      const noPrevio = noBtn.textContent;
      if (opciones.si) yesBtn.textContent = opciones.si;
      if (opciones.no) noBtn.textContent = opciones.no;

      titleEl.textContent = title;
      msgEl.textContent = message;
      overlay.classList.add('active');
      modal.classList.add('active');

      const onYes = () => {
        overlay.classList.remove('active');
        modal.classList.remove('active');
        yesBtn.removeEventListener('click', onYes);
        noBtn.removeEventListener('click', onNo);
        if (opciones.si) yesBtn.textContent = siPrevio;
        if (opciones.no) noBtn.textContent = noPrevio;
        resolve(true);
      };
      const onNo = () => {
        overlay.classList.remove('active');
        modal.classList.remove('active');
        yesBtn.removeEventListener('click', onYes);
        noBtn.removeEventListener('click', onNo);
        if (opciones.si) yesBtn.textContent = siPrevio;
        if (opciones.no) noBtn.textContent = noPrevio;
        resolve(false);
      };

      yesBtn.addEventListener('click', onYes);
      noBtn.addEventListener('click', onNo);
    });
  },

  // Modal informativo de un solo botón (reutiliza el modal de confirmación).
  aviso(title, message, buttonText = 'ENTENDIDO') {
    return new Promise((resolve) => {
      const overlay = document.getElementById('confirmOverlay');
      const modal = document.getElementById('confirmModal');
      const titleEl = document.getElementById('confirmTitle');
      const msgEl = document.getElementById('confirmMessage');
      const yesBtn = document.getElementById('confirmYes');
      const noBtn = document.getElementById('confirmNo');
      if (!overlay || !modal || !msgEl || !yesBtn || !noBtn) {
        Utils.showToast(message, 'error');
        resolve();
        return;
      }
      const textoPrevio = yesBtn.textContent;
      const displayPrevio = noBtn.style.display;
      titleEl.textContent = title;
      msgEl.textContent = message;
      yesBtn.textContent = buttonText;
      noBtn.style.display = 'none';
      overlay.classList.add('active');
      modal.classList.add('active');
      const cerrar = () => {
        overlay.classList.remove('active');
        modal.classList.remove('active');
        yesBtn.removeEventListener('click', cerrar);
        yesBtn.textContent = textoPrevio;
        noBtn.style.display = displayPrevio;
        resolve();
      };
      yesBtn.addEventListener('click', cerrar);
    });
  },

  promptModal(titulo, { label = '', placeholder = '', valorInicial = '', textarea = false, maxLength = 500 } = {}) {
    return new Promise((resolve) => {
      document.getElementById('utilsPromptModal')?.remove();
      document.getElementById('utilsPromptOverlay')?.remove();

      const overlay = document.createElement('div');
      overlay.id = 'utilsPromptOverlay';
      overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.85); backdrop-filter: blur(5px);
        z-index: 100010; display: flex; align-items: center; justify-content: center;
        opacity: 0; transition: opacity 0.2s ease, top 0.25s ease, height 0.25s ease;
      `;

      const modal = document.createElement('div');
      modal.id = 'utilsPromptModal';
      modal.style.cssText = `
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: 16px;
        max-width: 400px;
        width: 90%;
        padding: 24px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        text-align: center;
      max-height: 90vh; max-height: 90dvh; overflow-y: auto; -webkit-overflow-scrolling: touch; box-sizing: border-box;
        opacity: 0;
        transition: opacity 0.2s ease;
      `;

      const fieldHTML = textarea
        ? `<textarea id="utilsPromptInput" maxlength="${maxLength}" placeholder="${placeholder}" style="width: 100%; min-height: 90px; padding: 10px 14px; border-radius: 14px; color: var(--text-primary); font-family: inherit; resize: vertical;"></textarea>`
        : `<input type="text" id="utilsPromptInput" maxlength="${maxLength}" placeholder="${placeholder}" style="width: 100%; padding: 0 14px; border-radius: 14px; color: var(--text-primary);">`;

      modal.innerHTML = `
        <h3 style="margin: 0 0 16px 0; color: var(--accent-yellow);">${titulo}</h3>
        <div style="margin-bottom: 24px;">
          ${label ? `<label style="display: block; text-align: left; font-size: 12px; color: var(--text-secondary); margin-bottom: 4px;">${label}</label>` : ''}
          ${fieldHTML}
        </div>
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button id="utilsPromptCancel" style="background: transparent; border: 1px solid var(--border-color); color: var(--text-primary); height: 46px; padding: 0 24px; flex: 1; border-radius: 14px; cursor: pointer;">CANCELAR</button>
          <button id="utilsPromptConfirm" style="background: var(--accent-blue); border: none; color: var(--on-accent); height: 46px; padding: 0 24px; flex: 1; border-radius: 14px; cursor: pointer;">CONFIRMAR</button>
        </div>
      `;

      overlay.appendChild(modal);
      document.body.appendChild(overlay);
      Utils.mostrarVentana(overlay, modal);

      // El teclado del móvil reduce el visualViewport (la parte visible) pero no el 100% de un elemento fixed:
      // el aviso, centrado en la pantalla entera, quedaba medio tapado (botones CANCELAR/CONFIRMAR incluidos).
      // Se ajusta el overlay a la zona visible para que el aviso se suba y se centre encima del teclado.
      const vv = window.visualViewport;
      const ajustarAlTeclado = () => {
        if (!overlay.isConnected) {
          if (vv) { vv.removeEventListener('resize', ajustarAlTeclado); vv.removeEventListener('scroll', ajustarAlTeclado); }
          return;
        }
        overlay.style.top = vv.offsetTop + 'px';
        overlay.style.height = vv.height + 'px';
        modal.style.maxHeight = Math.max(200, vv.height - 24) + 'px';
      };
      if (vv) {
        vv.addEventListener('resize', ajustarAlTeclado);
        vv.addEventListener('scroll', ajustarAlTeclado);
        ajustarAlTeclado();
      }

      const input = document.getElementById('utilsPromptInput');
      input.value = valorInicial || '';
      input.focus();
      if (!textarea) input.select();

      const cerrar = (valor) => {
        if (vv) { vv.removeEventListener('resize', ajustarAlTeclado); vv.removeEventListener('scroll', ajustarAlTeclado); }
        overlay.remove(); resolve(valor);
      };

      document.getElementById('utilsPromptConfirm').onclick = () => {
        const val = input.value.trim();
        cerrar(val ? val : null);
      };
      document.getElementById('utilsPromptCancel').onclick = () => cerrar(null);
      overlay.onclick = (e) => { if (e.target === overlay) cerrar(null); };
      if (!textarea) {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') document.getElementById('utilsPromptConfirm').click();
        });
      }
    });
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+$/.test(email);
  },

  vibrate(pattern) {
    if (window.navigator && window.navigator.vibrate) {
      window.navigator.vibrate(pattern);
    }
  },

  playSound(type) {
    if (!window.audioEnabled) return;
    if (!window.audioContext) {
      try {
        window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        return;
      }
    }
    const osc = window.audioContext.createOscillator();
    const gainNode = window.audioContext.createGain();
    osc.type = 'sine';
    osc.frequency.value = type === 'success' ? 800 : 400;
    gainNode.gain.value = 0.1;
    gainNode.gain.exponentialRampToValueAtTime(0.00001, window.audioContext.currentTime + 0.5);
    osc.connect(gainNode);
    gainNode.connect(window.audioContext.destination);
    osc.start();
    osc.stop(window.audioContext.currentTime + 0.2);
  },

  scrollToElement(elementId, offset = 0) {
    setTimeout(() => {
      const element = document.getElementById(elementId);
      if (element) {
        const y = element.getBoundingClientRect().top + window.pageYOffset + offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 100);
  },

  // ===== Celebraciones (sustituyen al confeti) =====
  // Insignia y subida de nivel: el logro llega desde fuera de la pantalla, cae en el centro con un golpe (onda dorada + destello metálico)
  // y se queda con su texto hasta que se toca o pasan unos segundos. Si caen varios a la vez van en cola, una tras otra.
  // Sesión terminada: solo un check dorado que se dibuja y se apaga (celebrarSesion). Con «reducir movimiento» activado en el móvil
  // no hay caída ni destellos: el aviso aparece con un fundido sencillo.
  _celebCola: [],
  _celebActiva: false,

  // ===== VENTANAS: ENTRADA ÚNICA (v5.07) =====
  // Todas las ventanas creadas por JS entran igual que las fijas de index.html («ri5AmigoFondo» 0,12 s + «ri5AmigoTarjeta» 0,16 s):
  // el fondo oscurece rápido y la tarjeta entra SIEMPRE opaca con un pequeño ascenso y escala. La tarjeta no se desvanece
  // porque con opacidad parcial se transparenta la pantalla de detrás (el «destello» que ya se corrigió en las estáticas).
  // El fondo no usa desenfoque (backdrop-filter): cambiarlo de golpe era otro de los parpadeos. Al cerrar no hay animación.
  //   · mostrarVentana(capa, tarjeta): capa a pantalla completa y su tarjeta (dentro de ella o aparte). Sin tarjeta, o con una
  //     capa opaca, se desvanece la capa entera (0,16 s).
  //   · mostrarCaja(tarjeta): para ventanas cuya tarjeta se muestra después que el fondo (cuando ya tiene sus datos).
  // Con «reducir movimiento» activado solo se muestra el estado final. Usa las propiedades «translate» y «scale» sueltas, así
  // que no choca con ningún transform ni zoom que la tarjeta ya tenga.
  _ventanaSinOpacidadEnTransicion(el) {
    try {
      const partes = (getComputedStyle(el).transition || '').split(/,(?![^(]*\))/).map(p => p.trim())
        .filter(p => p && !/^opacity\b/.test(p) && !/^all\b/.test(p));
      el.style.transition = partes.length ? partes.join(', ') : 'none';
    } catch (e) { el.style.transition = 'none'; }
  },
  _ventanaReducida() {
    return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  },
  _ventanaAnimarCaja(tarjeta) {
    if (Utils._ventanaReducida() || !tarjeta.animate) return;
    try {
      tarjeta.animate([{ translate: '0 8px', scale: '0.97' }, { translate: '0 0', scale: '1' }], { duration: 160, easing: 'ease-out' });
    } catch (e) {}
  },
  mostrarVentana(capa, tarjeta) {
    if (!capa) return;
    let fondo = '';
    try { fondo = getComputedStyle(capa).backgroundColor || ''; } catch (e) {}
    Utils._ventanaSinOpacidadEnTransicion(capa);
    capa.style.opacity = '1';
    try { capa.style.backdropFilter = 'none'; capa.style.webkitBackdropFilter = 'none'; } catch (e) {}
    if (tarjeta) { Utils._ventanaSinOpacidadEnTransicion(tarjeta); tarjeta.style.opacity = '1'; }
    if (Utils._ventanaReducida() || !capa.animate) return;
    const m = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/.exec(fondo);
    const alfa = m ? (m[4] === undefined ? 1 : parseFloat(m[4])) : 1;
    try {
      if (tarjeta && m && alfa > 0 && alfa < 1) {
        capa.animate([{ backgroundColor: 'rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',0)' }, { backgroundColor: fondo }], { duration: 120, easing: 'ease-out' });
      } else {
        capa.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' });
      }
    } catch (e) {}
    if (tarjeta) Utils._ventanaAnimarCaja(tarjeta);
  },
  mostrarCaja(tarjeta) {
    if (!tarjeta) return;
    Utils._ventanaSinOpacidadEnTransicion(tarjeta);
    tarjeta.style.opacity = '1';
    Utils._ventanaAnimarCaja(tarjeta);
  },

  celebrarInsignia(badge) {
    if (!badge) return;
    Utils._celebCola.push({ tipo: 'insignia', icono: badge.icon || '🏅', nombre: badge.name || '', descripcion: badge.description || '' });
    if (!Utils._celebActiva) Utils._celebSiguiente();
  },

  celebrarNivel(nivel, subtitulo) {
    nivel = parseInt(nivel, 10);
    if (!nivel) return;
    Utils._celebCola.push({ tipo: 'nivel', nivel: nivel, subtitulo: subtitulo || '' });
    if (!Utils._celebActiva) Utils._celebSiguiente();
  },

  _celebSiguiente() {
    // v5.06: si la pantalla de carga está puesta (p. ej. «GUARDANDO» al marcar una sesión editada), la celebración espera a
    // que se quite en vez de salir encima de las letras animadas. Se queda en cola; un único temporizador la relanza.
    const _carga = document.getElementById('loadingOverlay');
    if (_carga && _carga.classList.contains('active')) {
      if (!Utils._celebEsperaCarga) {
        Utils._celebEsperaCarga = setInterval(() => {
          const c = document.getElementById('loadingOverlay');
          if (c && c.classList.contains('active')) return;
          clearInterval(Utils._celebEsperaCarga);
          Utils._celebEsperaCarga = null;
          Utils._celebSiguiente();
        }, 150);
      }
      return;
    }
    const cfg = Utils._celebCola.shift();
    if (!cfg) { Utils._celebActiva = false; return; }
    Utils._celebActiva = true;

    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const esNivel = cfg.tipo === 'nivel';
    const colorNivel = esNivel
      ? ((window.Gamification && Gamification.getColorByLevel) ? Gamification.getColorByLevel(cfg.nivel) : '#d9bd80')
      : '#d9bd80';
    const D = 132;

    const medallaEstilo = esNivel
      ? `background-color:${colorNivel}; background-image:radial-gradient(circle at 32% 26%, rgba(255,255,255,.45), rgba(255,255,255,0) 55%); border:3px solid rgba(255,255,255,.35); color:rgba(20,20,20,.85); font-size:64px; font-weight:700;`
      : `background-color:#d9bd80; background-image:var(--gold-metal); border:1px solid color-mix(in srgb, #e0c58a 65%, #000); font-size:68px;`;
    const contenido = esNivel ? String(cfg.nivel) : Utils.escapeHTML(cfg.icono);

    const titulo = esNivel ? '¡Subiste de nivel!' : 'Insignia conseguida';
    const lineas = [];
    lineas.push(`<div data-celeb-txt style="font-size:${esNivel ? 24 : 13}px; font-weight:600; letter-spacing:${esNivel ? 1 : 2}px; ${esNivel ? '' : 'text-transform:uppercase;'} color:var(--gold); opacity:0;">${titulo}</div>`);
    if (!esNivel && cfg.nombre) lineas.push(`<div data-celeb-txt style="font-size:19px; font-weight:600; color:var(--text-primary); margin-top:8px; opacity:0;">${Utils.escapeHTML(cfg.nombre)}</div>`);
    if (!esNivel && cfg.descripcion) lineas.push(`<div data-celeb-txt style="font-size:13px; color:var(--text-secondary); margin-top:6px; max-width:280px; opacity:0;">${Utils.escapeHTML(cfg.descripcion)}</div>`);
    if (esNivel && cfg.subtitulo) lineas.push(`<div data-celeb-txt style="font-size:14px; color:var(--text-secondary); margin-top:8px; max-width:280px; opacity:0;">${Utils.escapeHTML(cfg.subtitulo)}</div>`);

    const ov = document.createElement('div');
    ov.id = 'ri5Celebracion';
    ov.setAttribute('data-no-fade', '1');
    ov.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; z-index:300100; display:flex; flex-direction:column; align-items:center; justify-content:center; background:rgba(0,0,0,0.72); padding:24px; box-sizing:border-box; text-align:center; overflow:hidden; cursor:pointer; -webkit-tap-highlight-color:transparent;';
    ov.innerHTML = `
      <div style="position:relative; width:${D}px; height:${D}px; margin-bottom:24px; flex:0 0 auto;">
        <span data-celeb-anillo style="position:absolute; top:0; left:0; right:0; bottom:0; border-radius:50%; border:2px solid ${colorNivel}; opacity:0; pointer-events:none;"></span>
        <div data-celeb-medalla style="position:relative; width:${D}px; height:${D}px; box-sizing:border-box; border-radius:50%; display:flex; align-items:center; justify-content:center; overflow:hidden; box-shadow:0 6px 24px rgba(0,0,0,.55), 0 0 36px rgba(217,189,128,.28); ${medallaEstilo} ${reduce ? '' : 'opacity:0;'}">
          <span data-celeb-brillo style="position:absolute; top:0; bottom:0; left:0; width:50%; background:linear-gradient(105deg, rgba(255,255,255,0) 20%, rgba(255,255,255,.55) 50%, rgba(255,255,255,0) 80%); transform:translateX(-160%); pointer-events:none;"></span>
          <span style="position:relative; line-height:1;">${contenido}</span>
        </div>
      </div>
      ${lineas.join('')}`;
    document.body.appendChild(ov);

    const medalla = ov.querySelector('[data-celeb-medalla]');
    const anillo = ov.querySelector('[data-celeb-anillo]');
    const brillo = ov.querySelector('[data-celeb-brillo]');
    const textos = ov.querySelectorAll('[data-celeb-txt]');
    const anim = (el, kf, op) => { try { return el.animate(kf, op); } catch (e) { return null; } };

    anim(ov, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'backwards' });
    let tImpacto = 0;
    if (reduce) {
      anim(medalla, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'both' });
      textos.forEach((t) => anim(t, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'both' }));
      textos.forEach((t) => { t.style.opacity = '1'; });
    } else {
      const DUR = 760;
      tImpacto = Math.round(DUR * 0.62);
      anim(medalla, [
        { transform: 'translateY(-120vh) scale(1.7) rotate(-18deg)', opacity: 1, offset: 0, easing: 'cubic-bezier(.5,0,.9,.5)' },
        { transform: 'translateY(0) scale(.9) rotate(0deg)', opacity: 1, offset: 0.62, easing: 'ease-out' },
        { transform: 'translateY(0) scale(1.07) rotate(0deg)', opacity: 1, offset: 0.8, easing: 'ease-in-out' },
        { transform: 'translateY(0) scale(1) rotate(0deg)', opacity: 1, offset: 1 }
      ], { duration: DUR, fill: 'both' });
      anim(anillo, [{ transform: 'scale(1)', opacity: 0.75 }, { transform: 'scale(2.4)', opacity: 0 }],
        { duration: 700, delay: tImpacto, easing: 'ease-out', fill: 'forwards' });
      anim(brillo, [{ transform: 'translateX(-160%)' }, { transform: 'translateX(320%)' }],
        { duration: 650, delay: tImpacto + 40, easing: 'ease-in-out' });
      textos.forEach((t, i) => {
        anim(t, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 320, delay: tImpacto - 10 + i * 80, easing: 'ease-out', fill: 'both' });
        t.style.opacity = '1';
      });
      setTimeout(() => { try { if (typeof Utils.vibrate === 'function') Utils.vibrate(30); } catch (e) {} }, tImpacto);
    }

    let cerrada = false;
    const cerrar = () => {
      if (cerrada) return;
      cerrada = true;
      clearTimeout(tAuto);
      const a = anim(ov, [{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' });
      const fin = () => { ov.remove(); setTimeout(Utils._celebSiguiente, 120); };
      if (a) a.onfinish = fin; else fin();
    };
    const tAuto = setTimeout(cerrar, tImpacto + 2400);
    const tTocar = Date.now() + tImpacto + 150;
    ov.addEventListener('click', () => { if (Date.now() >= tTocar) cerrar(); });
  },

  // Sesión terminada: un check dorado que se dibuja en el centro y se apaga solo (no tapa ni bloquea la pantalla).
  celebrarSesion() {
    document.getElementById('ri5CheckSesion')?.remove();
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const d = document.createElement('div');
    d.id = 'ri5CheckSesion';
    d.setAttribute('data-no-fade', '1');
    d.style.cssText = 'position:fixed; top:50%; left:50%; width:84px; height:84px; margin:-42px 0 0 -42px; z-index:300090; pointer-events:none; border-radius:50%; display:flex; align-items:center; justify-content:center; background-color:#d9bd80; background-image:var(--gold-metal); border:1px solid color-mix(in srgb, #e0c58a 65%, #000); box-shadow:0 6px 22px rgba(0,0,0,.5), 0 0 28px rgba(217,189,128,.3);';
    d.innerHTML = '<svg viewBox="0 0 52 52" width="46" height="46" fill="none" stroke="#4a3a1c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path data-check d="M13 27 L22 36 L40 16" stroke-dasharray="40" stroke-dashoffset="' + (reduce ? 0 : 40) + '"></path></svg>';
    document.body.appendChild(d);
    const anim = (el, kf, op) => { try { return el.animate(kf, op); } catch (e) { return null; } };
    const trazo = d.querySelector('[data-check]');
    if (reduce) {
      anim(d, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'both' });
    } else {
      anim(d, [
        { transform: 'scale(.6)', opacity: 0, offset: 0 },
        { transform: 'scale(1.08)', opacity: 1, offset: 0.5 },
        { transform: 'scale(1)', opacity: 1, offset: 1 }
      ], { duration: 420, easing: 'ease-out', fill: 'both' });
      anim(trazo, [{ strokeDashoffset: 40 }, { strokeDashoffset: 0 }], { duration: 320, delay: 180, easing: 'ease-out', fill: 'forwards' });
    }
    setTimeout(() => {
      const a = anim(d, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' });
      if (a) a.onfinish = () => d.remove(); else d.remove();
    }, reduce ? 1000 : 1150);
  },

  handleFirebaseError(error) {
    console.error('Firebase Error:', error);
    let message = '';

    switch(error.code) {
      case 'auth/email-already-in-use':
        message = 'Este correo ya está registrado';
        break;
      case 'auth/invalid-email':
        message = 'Correo electrónico no válido';
        break;
      case 'auth/weak-password':
        message = 'La contraseña debe tener al menos 6 caracteres';
        break;
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        message = 'Usuario o contraseña incorrectos';
        break;
      case 'auth/too-many-requests':
        message = 'Demasiados intentos. Intenta más tarde';
        break;
      case 'auth/network-request-failed':
        message = 'Error de conexión. Comprueba tu red';
        break;
      case 'auth/requires-recent-login':
        message = 'Esta operación requiere autenticación reciente. Vuelve a iniciar sesión';
        break;
      case 'permission-denied':
        message = 'No tienes permisos para esta acción';
        break;
      case 'unavailable':
        message = 'Servicio no disponible. Intenta más tarde';
        break;
      default:
        message = 'Error inesperado. Inténtalo de nuevo más tarde';
    }

    if (message) {
      this.showToast(message, 'error');
    }
  },

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  capitalizeUsername(str) {
    if (!str || typeof str !== 'string') return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }
};

// ==================== ESTADO GLOBAL ====================
const AppState = {
  zonasCalculadas: false,
  lastName: "", lastAge: 0, lastFC: 0, lastUL: 0,
  lastZones: [], lastPred: [], lastRitmoBase: 0, lastVam: 0, lastRitmoVam: 0,
  ultimoPlanParams: null,
  planGeneradoActual: null,
  planActualId: null,
  sesionesRealizadas: {},
  feedbackSesiones: {},
  camposTocados: { name: false, age: false, time: false },
  currentUser: null,
  currentUserId: null,
  currentUserEmail: null,
  currentUserData: null,
  currentSesionDetalle: null,
  deferredPrompt: null,
  mensajesNoLeidos: 0,
  mensajesSoporteAdminNoLeidos: 0,
  isPremium: false,
  emailVerified: false,
  premiumExpiryDate: null,
  calculosMes: 0,
  mesActual: '',
  trimestreActual: 0,
  calendarioMesActual: null,
  unsubscribeMensajes: null,
  isAdmin: false,
  isTrainer: false,

  // 🔥 solicitudesPendientesCount ahora es la SUMA en tiempo real de dos
  // contadores independientes (amistad + entrenador), cada uno alimentado
  // por su propio listener onSnapshot -- ver _recalcularSolicitudesPendientes()
  // e iniciarListeners(). Antes solo existía el de amistad, escribiendo
  // directamente sobre solicitudesPendientesCount.
  solicitudesPendientesCount: 0,
  solicitudesAmistadPendientesCount: 0,
  solicitudesEntrenadorPendientesCount: 0,
  mensajesAmigosNoLeidos: 0,
  likesNuevosCount: 0,
  // 🔥 IDs de las entradas propias (globalFeed) con "me gusta" sin leer,
  // más reciente primero. Antes solo se guardaba el TOTAL (likesNuevosCount);
  // ahora también se guarda QUÉ sesión concreta es, para poder centrarla al
  // tocar la notificación en vez de solo abrir el Muro en general.
  entriesConLikesNuevos: [],

  unsubscribeFriendRequests: null,
  unsubscribeConversations: null,
  unsubscribeMensajesSoporte: null,
  unsubscribeMisDatos: null,
  unsubscribeSolicitudesEnviadas: null,
  // 🔥 Invitaciones de entrenador: mismos dos listeners que ya existían
  // para friendRequests (recibidas para el badge/lista en vivo, enviadas
  // para el toast de "rechazada" y refrescar "Mis alumnos"), pero sobre
  // trainerRequests.
  unsubscribeSolicitudesEntrenadorRecibidas: null,
  unsubscribeSolicitudesEntrenadorEnviadas: null,
  _friendIdsPrevios: [],
  _alumnosAceptadosPrevios: [],

  historialPagination: {
    lastDoc: null,
    hasMore: true,
    loading: false
  },

  setLastCalc(d) {
    if (!d) return;
    this.lastName = d.name || "";
    this.lastAge = d.age || 0;
    this.lastFC = d.fcMax || 0;
    this.lastUL = d.ul || 0;
    this.lastZones = d.zones || [];
    this.lastPred = d.pred || [];
    this.lastRitmoBase = d.ritmoBase || 0;
    this.lastVam = d.vam || 0;
    this.lastRitmoVam = d.ritmoVam || 0;
    this.zonasCalculadas = true;
  },

  clearLastCalc() {
    this.zonasCalculadas = false;
    this.lastName = "";
    this.lastAge = 0;
    this.lastFC = 0;
    this.lastUL = 0;
    this.lastZones = [];
    this.lastPred = [];
    this.lastRitmoBase = 0;
    this.lastVam = 0;
    this.lastRitmoVam = 0;
  },

  _actualizarBadgeComunidad() {
    const badge = document.getElementById('comunidadBadge');
    if (!badge) return;
    const total = (this.solicitudesPendientesCount || 0) + (this.mensajesAmigosNoLeidos || 0) + (this.likesNuevosCount || 0);
    if (total > 0) {
      badge.textContent = total > 9 ? '9+' : total;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  },

  actualizarBadgePremium() {
    const t = document.getElementById('appLogoText');
    if (!t) return;
    t.classList.remove('premium');
  },

  // 🔥 Muestra/oculta la pestaña "🎯 Entrenador" y la sección "Mis
  // alumnos" según isAdmin/isTrainer. Se llama al hacer login
  // (setCurrentUser) y también en tiempo real desde iniciarListeners()
  // cuando el propio documento de usuario cambia -- así, si un admin
  // asciende a alguien a entrenador con la sesión ya abierta, la pestaña
  // aparece al instante, a la vez que la píldora del perfil, sin
  // necesidad de recargar ni volver a entrar.
  actualizarVisibilidadPestanaEntrenador() {
    const entrenadorTab = document.getElementById('perfilEntrenadorTab');
    if (entrenadorTab) {
      entrenadorTab.style.display = (this.isAdmin || this.isTrainer) ? '' : 'none';
    }
    // "Mis alumnos" (invitar/quitar) es solo para un entrenador que NO es
    // admin: el admin ya puede enviar sesiones a cualquier usuario sin
    // necesitar su aceptación previa, así que este panel no le aporta
    // nada y solo generaría confusión (ver index.html: entrenadorAlumnosSection).
    const alumnosSection = document.getElementById('entrenadorAlumnosSection');
    if (alumnosSection) {
      alumnosSection.style.display = (this.isTrainer && !this.isAdmin) ? '' : 'none';
    }
    // Pre-calentado: si es entrenador (no admin), se pide ya en segundo
    // plano -- sin await, sin bloquear nada -- para que la primera vez que
    // abra la pestaña "Mis alumnos" esté al instante también, en vez de
    // notarse una espera la primera vez. cargarPanelAlumnos() sin
    // forceRefresh ya comprueba sola si hace falta pedir algo (usa
    // sessionStorage si ya había).
    if (this.isTrainer && !this.isAdmin && window.Friends && Friends.cargarPanelAlumnos) {
      Friends.cargarPanelAlumnos();
    }
  },

  // ===== 🔒 DATOS FÍSICOS PRIVADOS (Paso 3 de seguridad) =====
  SALUD_CAMPOS: ['birthDate', 'age', 'gender', 'weight', 'height'],
  saludPrivada: null,

  // Mezcla los datos privados dentro de currentUserData.profile (en memoria).
  _aplicarSaludPrivada() {
    if (!this.saludPrivada || !this.currentUserData) return;
    this.currentUserData.profile = { ...(this.currentUserData.profile || {}), ...this.saludPrivada };
  },

  // Lee saludPrivada/{uid}. Una sola vez por usuario y dispositivo migra lo que aún estuviera
  // en users/{uid}.profile: 1) copia a saludPrivada, 2) copia el peso a perfilSocial (amigos y
  // entrenador), 3) SOLO si lo anterior salió bien, borra esos campos del documento público.
  // Si algo falla no borra nada y se reintenta en el siguiente inicio.
  // v5.11: cargarSaludPrivada() espera a Auth/token y reintenta (hasta 3 veces) antes de rendirse; saludCargada solo es true si
  // la lectura salió bien (Editar perfil lo usa para no guardar campos vacíos encima de datos que no llegaron a cargarse).
  saludCargada: false,
  _saludPromesa: null,
  async cargarSaludPrivada() {
    if (this._saludPromesa) return this._saludPromesa;
    const uidIni = this.currentUserId;
    this._saludPromesa = (async () => {
      for (let intento = 0; intento < 3; intento++) {
        if (!this.currentUserId || this.currentUserId !== uidIni) return;
        try {
          if (window.Friends && Friends._esperarAuthListo) await Friends._esperarAuthListo(intento > 0);
          await this._leerSaludPrivadaUnaVez();
          this.saludCargada = true;
          return;
        } catch (e) {
          console.warn('Datos de salud privados (intento ' + (intento + 1) + '):', e);
          await new Promise(r => setTimeout(r, 800 + intento * 1200));
        }
      }
    })().finally(() => { this._saludPromesa = null; });
    return this._saludPromesa;
  },
  async _leerSaludPrivadaUnaVez() {
    const uid = this.currentUserId;
    if (!uid) return;
    const db = firebaseServices.db;
    try {
      const ref = db.collection('saludPrivada').doc(uid);
      const snap = await ref.get();
      let priv = snap.exists ? (snap.data() || {}) : {};
      const flag = `ri5_salud_privada_v1_${uid}`;
      let migrado = false;
      try { migrado = localStorage.getItem(flag) === '1'; } catch (_) {}
      if (!migrado) {
        const uSnap = await db.collection('users').doc(uid).get();
        const pub = (uSnap.exists && uSnap.data().profile) || {};
        const pendientes = this.SALUD_CAMPOS.filter(k => pub[k] !== undefined);
        if (pendientes.length) {
          const copia = {};
          pendientes.forEach(k => { if (priv[k] === undefined) copia[k] = pub[k]; });
          if (Object.keys(copia).length) {
            await ref.set(copia, { merge: true });
            priv = { ...priv, ...copia };
          }
          // Peso para amigos/entrenador (y, si perfilSocial aún no existía, su copia de bio/edad/ciudad)
          const psRef = db.collection('perfilSocial').doc(uid);
          const psSnap = await psRef.get();
          if (psSnap.exists) {
            if (priv.weight !== undefined && priv.weight !== null) await psRef.set({ weight: priv.weight }, { merge: true });
          } else {
            await psRef.set({ bio: pub.bio || '', age: priv.age ?? pub.age ?? null, city: pub.city || '', ...(priv.weight != null ? { weight: priv.weight } : {}) });
          }
          const borrar = {};
          pendientes.forEach(k => { borrar['profile.' + k] = firebaseServices.FieldValue.delete(); });
          await db.collection('users').doc(uid).update(borrar);
        }
        try { localStorage.setItem(flag, '1'); } catch (_) {}
      }
      this.saludPrivada = priv;
      this._aplicarSaludPrivada();
    } catch (e) {
      console.warn('No se pudieron cargar los datos de salud privados:', e);
      throw e;
    }
  },

  async setCurrentUser(uid, email, userData = null) {
    this.currentUserId = uid;
    this.currentUserEmail = email;
    this.currentUserData = userData;
    this.currentUser = userData?.username ? Utils.capitalizeUsername(userData.username) : (email ? email.split('@')[0] : null);

    if (userData && !userData.username_lowercase && userData.username) {
      const newLowercase = (window.Auth && Auth._normalizeString) ? Auth._normalizeString(userData.username) : userData.username.toLowerCase();
      firebaseServices.db.collection('users').doc(uid).update({
        username_lowercase: newLowercase
      }).catch(e => console.warn('Error actualizando username_lowercase:', e));
      userData.username_lowercase = newLowercase;
      this.currentUserData = userData;
    }

    // 🔒 Datos físicos privados (peso, altura, nacimiento, sexo): viven en saludPrivada/{uid}.
    // Se mezclan en currentUserData.profile para que el resto de la app los lea como siempre.
    let saludEnCurso = null;
    if (!uid || userData == null) { this.saludPrivada = null; this.saludCargada = false; }
    else {
      // v5.11: se lanza YA, en paralelo con la precarga de Comunidad/Muro (antes iba delante y retrasaba todo hasta 4 s);
      // más abajo se espera (tope 4 s) antes de seguir. Si no llega a tiempo, sigue reintentando en segundo plano.
      this.saludCargada = false;
      saludEnCurso = this.cargarSaludPrivada().catch(e => console.warn('Datos de salud privados:', e));
    }

    this.isAdmin = userData?.isAdmin || false;
    // 🔥 Rol de entrenador: lo asigna el admin desde el Panel de control.
    // Un entrenador no es admin (no ve gestión de usuarios ni soporte),
    // pero sí ve el panel de "Generar sesión" para crear y enviar
    // entrenos a otros usuarios, igual que ya puede hacer el admin.
    this.isTrainer = userData?.isTrainer || false;
    // 🔥 Petición del usuario: un entrenador es premium por defecto, sin
    // que haga falta que el campo `premium` esté a true en Firestore.
    // Se calcula DESPUÉS de isTrainer (arriba) para poder usarlo aquí.
    // Ojo: esto NO basta por sí solo -- puedeVerDetalleSesion() exige
    // además premiumExpiryDate, que un entrenador nunca tiene, así que
    // tiene su propio bypass por isTrainer (ver más abajo).
    // El premium de pago solo cuenta si no ha caducado: así, al quitarle el rol
    // de entrenador a alguien cuya suscripción ya terminó, vuelve a standard.
    const premiumPropio = !!userData?.premium && !(userData?.expires && new Date(userData.expires) < new Date());
    this.isPremium = premiumPropio || this.isTrainer;
    this.premiumExpiryDate = userData?.expires ? new Date(userData.expires) : null;
    this.emailVerified = userData?.emailVerified || false;
    this.calculosMes = userData?.calculosMes || 0;
    this.mesActual = userData?.mesActual || '';

    this.limpiarDatosPlan();

    if (uid) {
      localStorage.setItem('ri5_current_user', uid);
      localStorage.setItem('ri5_user_email', email || '');
      if (this.isAdmin) {
        localStorage.setItem('ri5_is_admin', 'true');
      } else {
        localStorage.removeItem('ri5_is_admin');
      }
      if (this.isTrainer) {
        localStorage.setItem('ri5_is_trainer', 'true');
      } else {
        localStorage.removeItem('ri5_is_trainer');
      }
    } else {
      localStorage.removeItem('ri5_current_user');
      localStorage.removeItem('ri5_user_email');
      localStorage.removeItem('ri5_is_admin');
      localStorage.removeItem('ri5_is_trainer');
      if (window.Wall) {
        Wall.detenerListener();
      }
    }

    this.actualizarBadgePremium();

    if (this.currentUser) {
      const nameField = document.getElementById('name');
      if(nameField) nameField.value = this.currentUser;
    }

    const soporteTab = document.getElementById('perfilSoporteTab');
    if (soporteTab) {
      // 🔥 El entrenador ya no cambia la etiqueta de esta pestaña: tiene su
      // propia pestaña "🎯 Entrenador" (ver perfilEntrenadorTab más abajo),
      // así que aquí solo se distingue admin de usuario normal.
      if (this.isAdmin) {
        // 🔥 v4.60: se quita el emoji "🛠️" de delante de "Administración".
        // Ese emoji en concreto se renderiza en modo color-emoji (más alto
        // que el resto de iconos de estas pestañas, que son glifos de texto
        // normales), así que esta pestaña salía más alta que sus 3 vecinas
        // (Perfil/Entreno/Entrenador) y todo la fila de pestañas quedaba
        // desalineada. En su lugar, el texto se pinta con el color de
        // nivel propio del admin (mismo sistema de color por nivel que ya
        // usa el resto de la app: Gamification.getColorByLevel), para que
        // siga siendo distinguible de un vistazo sin depender de un icono.
        const nivelPropio = parseInt(localStorage.getItem('ri5_lastLevel'), 10) || 1;
        const colorAdmin = (window.Gamification && Gamification.getColorByLevel(nivelPropio)) || 'var(--gold)';
        soporteTab.innerHTML = `<span class="tab-ico">🛡️</span><span class="tab-txt" style="color:${colorAdmin};">Administración</span>`;
      } else {
        soporteTab.innerHTML = '<span class="tab-ico">💬</span><span class="tab-txt">Soporte</span>';
      }
    }
    // 🔥 Extraído a su propia función (antes vivía inline aquí) para poder
    // volver a llamarla en tiempo real desde iniciarListeners() cuando un
    // admin cambia el rol de entrenador de alguien con la sesión ya
    // abierta -- antes solo se evaluaba una vez, al hacer login, así que
    // la píldora "Entrenador" del perfil se actualizaba en caliente
    // (userChanged/onSnapshot ya la repintaba) pero la pestaña "🎯
    // Entrenador" (y "Mis alumnos" dentro de ella) se quedaba oculta o
    // visible según el rol ANTIGUO hasta recargar la app.
    this.actualizarVisibilidadPestanaEntrenador();
    if (typeof actualizarBarraSoporteAdmin === 'function') actualizarBarraSoporteAdmin();

    this.actualizarInterfazPremium();
    this.verificarExpiracionPremium();

    this.actualizarBotonCalcular();

    if (uid && userData) {
      localStorage.setItem('ri5_user_data', JSON.stringify(userData));
    } else {
      localStorage.removeItem('ri5_user_data');
    }

    if (uid) {
      this.iniciarListeners();
      // 🔥 v4.63: AWAIT en precargarDatos(). Antes se lanzaba sin esperar y
      // la app se mostraba antes de que el listener del muro hubiera
      // recibido su primer snapshot -- si el usuario tocaba Muro en ese
      // hueco (300ms-1s), veía el contenedor vacío y luego las tarjetas
      // apareciendo de golpe. Ese era el parpadeo reportado. Ahora se
      // espera a que TODO lo que precargarDatos() considera crítico (en
      // la práctica, sobre todo el muro) esté listo antes de devolver el
      // control a _cargarDatosYMostrarApp(), que es quien llama a
      // _mostrarAppYBienvenida() y oculta el splash. La espera se solapa
      // con la pantalla de "EN PROCESO" del login, así que no ralentiza
      // la percepción de arranque.
      await this.precargarDatos();
      if (saludEnCurso) {
        await Promise.race([saludEnCurso, new Promise(resolve => setTimeout(resolve, 4000))]);
      }
      if (window.UI) UI.restaurarEstado();

      if (window.Storage) {
        Storage.autoSyncPhotoURL(uid, userData?.profile?.photoURL || null)
          .catch(e => console.warn('Auto-sync de photoURL falló:', e));
        // v4.92: los entrenos ya publicados reciben el rol de entrenador (píldora y sello en el Muro).
        if (Storage.autoSyncTrainerInfo) {
          Storage.autoSyncTrainerInfo(uid, userData)
            .catch(e => console.warn('Auto-sync del rol de entrenador falló:', e));
        }
      }
    } else {
      this.detenerListeners();
    }
  },

  // 🔥 v4.63: ahora es async y AWAITEA la precarga del muro (ver
  // setCurrentUser). El resto de precargas (perfil, amigos, mensajes...) se
  // siguen lanzando sin await -- van en background, no son visibles al
  // usuario como pantalla vacía si llegan tarde. Solo el muro necesita
  // bloquear, porque es el único que el usuario puede ver "vacío" si entra
  // antes de que el listener reciba su primer snapshot.
  async precargarDatos() {
    if (!this.currentUserId) return;
    console.log('🔄 Precargando datos en segundo plano...');
    // 🔥 FIX lectura duplicada: antes aquí se lanzaba Profile.cargarPerfil()
    // sin esperar, EN PARALELO con la carga de perfil que auth.js ya hace
    // explícitamente (con await) justo después de llamar a
    // setCurrentUser() -- tanto en el login normal
    // (_cargarDatosYMostrarApp) como al restaurar sesión desde caché
    // (_cargarDatosEnBackground). cargarPerfil() hace exactamente las
    // mismas lecturas (users/{uid}, comprobación de amigos huérfanos,
    // gamification/{uid}...) sin importar su parámetro forceRefresh --
    // solo cambia cómo pinta mientras tanto -- así que esta llamada era
    // una segunda carga completa, totalmente redundante con la que
    // siempre viene justo después. Se elimina; auth.js sigue cargando el
    // perfil una sola vez, como corresponde.
    let precargaUsuarios = null;
    if (window.Friends) {
      Friends.cargarListaAmigos().catch(e => console.warn('Error precargando amigos:', e));
      // v5.8: la lista de «Buscar › Todos» se precarga AQUÍ, al iniciar sesión (silenciosa: sin animación) y el splash la espera
      // (ver preloadCriticos más abajo), para que al tocar Comunidad salga ya pintada, sin «CARGANDO».
      if (document.getElementById('todosUsuariosList')) {
        precargaUsuarios = Friends.cargarTodosUsuarios(true, true)
          .catch(e => console.warn('Error precargando explorar:', e));
        // Atletas/Entrenadores/buscador: en segundo plano, SIN que el splash lo espere (solo se espera la lista que se ve).
        precargaUsuarios.then(() => { if (Friends.precargarFiltrosRol) return Friends.precargarFiltrosRol(); })
          .catch(e => console.warn('Error precargando filtros:', e));
      }
      if (Friends.precargarPerfilesAmigos) {
        Friends.precargarPerfilesAmigos().catch(e => console.warn('Error precargando perfiles de amigos:', e));
      }
    }
    // v5.11: pestaña Plan -- historial de planes y último plan guardado, ya listos al pulsarla (antes cargaban al tocar Plan).
    if (window.UI && UI.cargarHistorialPlanes) {
      UI.cargarHistorialPlanes().catch(e => console.warn('Error precargando historial de planes:', e));
    }
    setTimeout(() => {
      try {
        if (this.currentUserId && !this.planActualId && window.PlanGenerator && PlanGenerator.mostrarUltimoPlanGuardado) {
          PlanGenerator.mostrarUltimoPlanGuardado(true).catch(e => console.warn('Error precargando último plan:', e));
        }
      } catch (e) { console.warn('Error precargando último plan:', e); }
    }, 1500);
    if (window.UI && UI.cargarSoporteUsuario) {
      UI.cargarSoporteUsuario().catch(e => console.warn('Error precargando mensajes:', e));
    }
    // 🔥 v10.13 (session-invites.js): precarga en segundo plano de "MIS
    // ÚLTIMAS SESIONES CREADAS" (panel de entrenador/admin en "Crear
    // sesión"/"Sesiones enviadas") -- solo para quien puede verlo. Para
    // cuando esa pestaña se abra de verdad, ya está lista sin esqueleto
    // ni espera.
    if (window.SessionInvites && this.isTrainer && SessionInvites.precargarHistorial) {
      SessionInvites.precargarHistorial().catch(e => console.warn('Error precargando historial de sesiones creadas:', e));
    }
    // 🔥 v4.63: AWAIT en Wall.precargarMuro() -- ver el comentario largo
    // en setCurrentUser. Con este await, cuando _cargarDatosYMostrarApp()
    // ejecute _mostrarAppYBienvenida() (y el usuario vea la app), el muro
    // ya está pintado desde antes, y al tocar la pestaña Muro no se verá
    // ningún hueco vacío ni parpadeo. En la práctica la espera se solapa
    // con el splash de entrada, así que no hay ninguna ralentización
    // perceptible en el arranque.
    // 🔥 Se suma aquí Sponsors.precargarBannerInicio() a esta misma espera
    // crítica, EN PARALELO con el muro (Promise.all, no en serie -- no
    // queremos sumar su tiempo al del muro): así, cuando se oculta el
    // splash, el banner de tienda del Dashboard -- imagen incluida -- ya
    // está completamente cargado, en vez de aparecer a destiempo una vez
    // que el usuario ya está viendo la app (ver sponsors.js).
    const preloadCriticos = [];
    if (window.Wall && Wall.precargarMuro) {
      preloadCriticos.push(Wall.precargarMuro().catch(e => console.warn('Error precargando el muro:', e)));
    }
    if (window.Sponsors && Sponsors.precargarBannerInicio) {
      preloadCriticos.push(Sponsors.precargarBannerInicio().catch(e => console.warn('Error precargando el banner de tienda:', e)));
    }
    // La cuenta de admin arranca IGUAL que la de un atleta o entrenador: aquí ya no se precarga nada de
    // administración (estadísticas de usuarios, lista de tiendas...). Eso hacía que cada vez que el admin abría la app
    // se leyeran cientos de documentos aunque solo fuera a entrenar. Ahora todo eso se carga al pulsar de verdad
    // Configuración > Administración (ver switchPerfilSubtab('perfil-soporte') y Admin.cargarEstadisticas).
    // v5.10: la lista de usuarios de Comunidad se carga DURANTE la animación de «RI5 | Running LAB» (en paralelo con el muro) y el splash
    // no se quita hasta que está lista, con un tope de seguridad de 8 s: si tarda más, la app
    // arranca igualmente y la carga sigue en segundo plano (nunca bloquea la entrada).
    // Sin conexión no se espera nada (la app entra igualmente con la copia guardada).
    if (precargaUsuarios && navigator.onLine !== false) {
      const soloExplorar = Promise.race([
        precargaUsuarios,
        new Promise(resolve => setTimeout(resolve, 8000))
      ]);
      preloadCriticos.push(soloExplorar);
    }
    if (preloadCriticos.length) await Promise.all(preloadCriticos);
  },

  limpiarDatosPlan() {
    this.planGeneradoActual = null;
    this.planActualId = null;
    this.sesionesRealizadas = {};
    this.diasDobles = {};
    this.feedbackSesiones = {};
    this.trimestreActual = 0;
  },

  actualizarInterfazPremium() {
    // No se deshabilitan los botones de plan: un <button disabled> no
    // dispara 'onclick' al tocarlo, y en móvil no hay forma de explicar
    // el motivo (no hay hover para el title). Cada acción (toggleCuestionario
    // en calendar.js, generarCalendarioEntreno, borrarPlanGuardado) ya
    // comprueba premium por sí misma y muestra el aviso con el contacto
    // de Instagram si hace falta.

    const counterDiv = document.getElementById('calculoCounter');
    if(counterDiv) {
      counterDiv.style.display = 'block';
      const restantes = this.isPremium ? 'Ilimitado' : (3 - this.calculosMes);
      counterDiv.innerHTML = `Cálculos este mes: ${this.calculosMes} (restan ${restantes} gratis)`;
    }

    // FIX: la píldora PREMIUM/STANDARD del perfil (profile.js) solo se
    // pintaba al cargar la pestaña Perfil -- si isPremium cambiaba con esa
    // pestaña ya abierta (caducidad detectada por verificarExpiracionPremium,
    // o un cambio en tiempo real desde Firestore), la píldora se quedaba
    // con el texto antiguo mientras que Auth.showPremiumBenefits (el modal
    // que abre al pulsarla) ya usaba el valor nuevo -- pudiendo verse la
    // píldora en PREMIUM y el modal decir Standard, o al revés. Si la
    // píldora está en el DOM ahora mismo, se actualiza también aquí.
    const perfilPlanBadge = document.getElementById('perfilPlanBadge');
    if (perfilPlanBadge) perfilPlanBadge.textContent = this.isPremium ? 'PREMIUM' : 'STANDARD';

    // Píldora de plan bajo el NIVEL en la tarjeta de inicio (siempre está en el DOM): mismo texto y mismo valor
    // (AppState.isPremium) que la del Perfil y que el modal que abre al pulsarla.
    const dashPlanBadge = document.getElementById('dashboardPlanBadge');
    if (dashPlanBadge) {
      dashPlanBadge.textContent = this.isPremium ? 'PREMIUM' : 'STANDARD';
      dashPlanBadge.classList.toggle('plan-premium', !!this.isPremium);
      dashPlanBadge.classList.toggle('plan-standard', !this.isPremium);
    }

    this.actualizarBotonCalcular();
  },

  verificarExpiracionPremium() {
    const banner = document.getElementById('premium-expiry-banner');
    const message = document.getElementById('expiry-message');

    // v5.12: el banner dorado ya NO es permanente. Antes, con la fecha de caducidad ya pasada, salía «Tu premium ha expirado»
    // en cada inicio de sesión para siempre. Ahora: (1) cuenta atrás de 7 días (sigue igual); (2) al perder el premium sale UNA
    // vez el aviso «has pasado a STANDARD» con HACERSE PREMIUM / CONTINUAR; (3) con CONTINUAR no vuelve a salir (queda recordado
    // por cuenta y por fecha de caducidad) y el único reflejo de ser Standard es la etiqueta STANDARD de las tarjetas y el perfil.
    // Se limpia siempre primero para que no quede un banner de otra cuenta.
    if (banner) { banner.style.display = 'none'; }

    // Un entrenador es premium por defecto y no caduca (ver comentarios históricos): no se toca.
    if (!this.isTrainer && this.premiumExpiryDate) {
      const ahora = new Date();
      const diasRestantes = Math.ceil((this.premiumExpiryDate - ahora) / (1000 * 60 * 60 * 24));

      if (diasRestantes <= 7 && diasRestantes > 0) {
        if (banner) {
          if (message) message.innerText = `Tu premium expira en ${diasRestantes} días`;
          const btn = banner.querySelector('button');
          banner.querySelectorAll('button').forEach((b, i) => { b.style.display = i === 0 ? '' : 'none'; });
          if (btn) { btn.textContent = 'CONTACTAR'; btn.onclick = () => { if (typeof contactarAdmin === 'function') contactarAdmin(); }; }
          banner.style.display = 'block';
        }
      } else if (diasRestantes <= 0) {
        this.isPremium = false;
        this.actualizarInterfazPremium();
        const clave = 'ri5_premium_expirado_visto_' + this.currentUserId;
        let visto = null;
        try { visto = localStorage.getItem(clave); } catch (_) {}
        const marca = String(this.premiumExpiryDate.getTime());
        if (visto !== marca) this._mostrarAvisoPremiumTerminado(clave, marca);
      }
    }
  },

  // v5.13: ventana (modal) de «has pasado a Standard». Se muestra una sola vez; HACERSE PREMIUM abre Instagram y
  // CONTINUAR la cierra y lo recuerda. No se cierra tocando fuera, para que el usuario elija una de las dos.
  _mostrarAvisoPremiumTerminado(clave, marca) {
    if (this._avisoPremiumTerminadoAbierto) return;
    this._avisoPremiumTerminadoAbierto = true;
    const intentar = () => {
      if (!this.currentUserId || this.isPremium || document.getElementById('premiumTerminadoOverlay')) { this._avisoPremiumTerminadoAbierto = false; return; }
      // v5.14: si hay otra ventana abierta (novedades, Instagram, sesión enviada...), espera su turno.
      if (window.ri5HayVentana && window.ri5HayVentana()) { setTimeout(intentar, 600); return; }
      const overlay = document.createElement('div');
      overlay.id = 'premiumTerminadoOverlay';
      overlay.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 100010; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s ease;';
      const modal = document.createElement('div');
      modal.style.cssText = 'background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 16px; max-width: 400px; width: 90%; padding: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); text-align: center; max-height: 90vh; overflow-y: auto; box-sizing: border-box;';
      modal.innerHTML = `
        <h3 style="margin: 0 0 16px 0; color: var(--accent-yellow);">TU PREMIUM HA TERMINADO</h3>
        <p style="margin: 0 0 24px 0; color: var(--text-primary);">Ahora tienes la suscripción <b>STANDARD</b>. Puedes hacerte premium de nuevo o continuar con Standard.</p>
        <div style="display: flex; flex-direction: column-reverse; gap: 12px;">
          <button id="premiumTerminadoContinuar" class="action-button" style="width: 100%; margin: 0;">CONTINUAR</button>
          <button id="premiumTerminadoHacerse" class="action-button" style="width: 100%; margin: 0; color: var(--gold);">HACERSE PREMIUM</button>
        </div>`;
      overlay.appendChild(modal);
      document.body.appendChild(overlay);
      if (window.Utils && Utils.mostrarVentana) Utils.mostrarVentana(overlay, modal); else overlay.style.opacity = '1';
      const cerrar = (recordar) => {
        if (recordar) { try { localStorage.setItem(clave, marca); } catch (_) {} }
        overlay.remove();
        this._avisoPremiumTerminadoAbierto = false;
      };
      document.getElementById('premiumTerminadoContinuar').onclick = () => cerrar(true);
      document.getElementById('premiumTerminadoHacerse').onclick = () => {
        cerrar(true);
        try { window.contactarAdmin(); } catch (e) { console.warn(e); }   // v5.15: abre directamente el Instagram de RI5
      };
    };
    setTimeout(intentar, 1500);
  },

  puedeVerDetalleSesion() {
    // 🔥 Petición del usuario: un entrenador es premium por defecto. A
    // diferencia del premium de pago (que siempre lleva `expires`, ver
    // Admin.guardarPremium), un entrenador no tiene fecha de caducidad --
    // exigir premiumExpiryDate aquí como para cualquier premium normal
    // hacía que esta función devolviera false SIEMPRE para un entrenador
    // sin premium de pago encima, bloqueándole el propio calendario/plan.
    if (this.isTrainer) return true;
    if (this.isPremium && this.premiumExpiryDate && new Date() <= this.premiumExpiryDate) {
      return true;
    }
    return false;
  },

  async incrementarCalculo() {
    if(!this.currentUserId) return false;

    const ahora = new Date();
    const mesActualKey = `${ahora.getFullYear()}-${ahora.getMonth() + 1}`;

    if(this.mesActual !== mesActualKey) {
      this.calculosMes = 0;
      this.mesActual = mesActualKey;
    }

    const limite = this.isPremium ? Infinity : 3;
    if (this.calculosMes >= limite) {
      Utils.showToast('Límite de 3 cálculos mensuales alcanzado. Actualiza a premium para más.', 'warning');
      return false;
    }

    try {
      await firebaseServices.db.collection('users').doc(this.currentUserId).update({
        calculosMes: firebaseServices.FieldValue.increment(1)
      });
      this.calculosMes++;
    } catch (error) {
      console.error('Error incrementando calculosMes:', error);
      if (error.code === 'permission-denied') {
        Utils.showToast('Has alcanzado el límite de cálculos mensuales. Hazte premium para seguir usando la calculadora.', 'warning');
      } else {
        Utils.showToast('Error al registrar cálculo. Intenta de nuevo.', 'error');
      }
      return false;
    }

    this.actualizarInterfazPremium();
    return true;
  },

  actualizarBotonCalcular() {
    const btn = document.getElementById("calcBtn");
    if (!btn) return;
    const ageValid = document.getElementById('age') && document.getElementById('age').value && !isNaN(parseInt(document.getElementById('age').value));
    const timeValid = document.getElementById('time') && document.getElementById('time').value && !isNaN(Utils.parseTime(document.getElementById('time').value));
    const hayCampos = ageValid && timeValid;
    if (this.isPremium || (this.calculosMes < 3)) {
      btn.disabled = !hayCampos;
      if (!hayCampos) btn.title = "Completa edad y tiempo";
      else btn.title = "";
    } else {
      btn.disabled = true;
      btn.title = "Límite de 3 cálculos mensuales alcanzado. Actualiza a premium.";
    }
  },

  resetHistorialPagination() {
    this.historialPagination = {
      lastDoc: null,
      hasMore: true,
      loading: false
    };
  },

  _panelAmigosActivo(nombre) {
    const comunidadActiva = document.getElementById('tab-comunidad')?.classList.contains('active');
    if (!comunidadActiva) return false;
    const amigosSubtabActiva = document.getElementById('subtab-amigos')?.classList.contains('active');
    if (!amigosSubtabActiva) return false;
    return !!document.getElementById(`amigos-${nombre}`)?.classList.contains('active');
  },

  _solicitudesEnviadasVisibles() {
    if (!this._panelAmigosActivo('solicitudes')) return false;
    return document.querySelector('.solicitudes-tab[data-tab].active')?.dataset.tab === 'enviadas';
  },

  // 🔥 Misma idea que _solicitudesEnviadasVisibles(), para la subpestaña
  // "🎯 Entrenador" de Solicitudes (invitaciones recibidas).
  _solicitudesEntrenadorVisibles() {
    if (!this._panelAmigosActivo('solicitudes')) return false;
    return document.querySelector('.solicitudes-tab[data-tab].active')?.dataset.tab === 'entrenador';
  },

  // 🔥 El badge/pestaña de "Solicitudes" combina invitaciones de amistad
  // Y de entrenador; cada listener onSnapshot (ver iniciarListeners)
  // actualiza SOLO su propio contador y llama aquí para recalcular el
  // total y repintar -- así ninguno de los dos pisa el conteo del otro.
  _recalcularSolicitudesPendientes() {
    this.solicitudesPendientesCount =
      (this.solicitudesAmistadPendientesCount || 0) + (this.solicitudesEntrenadorPendientesCount || 0);
    this.actualizarBadgeSolicitudes();
  },

  iniciarListeners() {
    this.detenerListeners();
    if (!this.currentUserId) return;

    this._friendIdsPrevios = [...(this.currentUserData?.friendIds || [])];
    this._alumnosAceptadosPrevios = [...(this.currentUserData?.alumnosAceptados || [])];
    this._entrenadoresAceptadosPrevios = [...(this.currentUserData?.entrenadoresAceptados || [])];
    this.unsubscribeMisDatos = firebaseServices.db
      .collection('users')
      .doc(this.currentUserId)
      .onSnapshot(async (doc) => {
        if (!doc.exists) return;
        const nuevaData = doc.data();
        const friendIdsNuevos = nuevaData.friendIds || [];
        const friendIdsAnteriores = this._friendIdsPrevios || [];

        const nuevosAmigos = friendIdsNuevos.filter(id => !friendIdsAnteriores.includes(id));
        const amigosEliminados = friendIdsAnteriores.filter(id => !friendIdsNuevos.includes(id));

        this.currentUserData = { ...this.currentUserData, ...nuevaData };
        this._aplicarSaludPrivada();
        this._friendIdsPrevios = friendIdsNuevos;

        // Premium/gratis en tiempo real: antes AppState.isPremium solo
        // se leía UNA VEZ, al iniciar sesión (setCurrentUser) -- así que
        // si el admin cambiaba el plan de alguien, o el premium caducaba/
        // se renovaba, no se reflejaba en la app hasta cerrar sesión y
        // volver a entrar. Este listener ya escucha CUALQUIER cambio en
        // el documento del usuario (lo usa para friendIds), así que se
        // aprovecha para refrescar también esto en cuanto llega, sin
        // necesitar un listener nuevo.
        const premiumAntes = this.isPremium;
        // Petición del usuario: un entrenador es premium por defecto.
        // trainerAhora usa el valor NUEVO si viene en este snapshot (por
        // si el admin lo asciende/desciende justo ahora), o el actual si
        // este campo en concreto no ha cambiado -- this.isTrainer todavía
        // no se ha reasignado en este punto (eso pasa unas líneas más
        // abajo), así que no se puede leer directamente todavía.
        const trainerAhora = nuevaData.isTrainer !== undefined ? nuevaData.isTrainer : this.isTrainer;
        const premiumPropioAhora = !!nuevaData.premium && !(nuevaData.expires && new Date(nuevaData.expires) < new Date());
        const nuevoIsPremium = premiumPropioAhora || trainerAhora;
        const nuevoExpiry = nuevaData.expires ? new Date(nuevaData.expires) : null;
        if (nuevoIsPremium !== premiumAntes || String(this.premiumExpiryDate) !== String(nuevoExpiry)) {
          this.isPremium = nuevoIsPremium;
          this.premiumExpiryDate = nuevoExpiry;
          if (nuevaData.calculosMes !== undefined) this.calculosMes = nuevaData.calculosMes;
          if (nuevaData.mesActual !== undefined) this.mesActual = nuevaData.mesActual;
          this.actualizarInterfazPremium();
          this.verificarExpiracionPremium(); // v5.12: oculta el aviso si lo renuevan y lo muestra (una vez) si lo pierde con la app abierta
          if (!premiumAntes && nuevoIsPremium) {
            Utils.showToast('¡Ya eres premium! Todo desbloqueado.', 'success');
          } else if (premiumAntes && !nuevoIsPremium) {
            Utils.showToast('Tu premium ha finalizado. Sigues teniendo acceso gratuito.', 'info');
          }
        }
        // Lo mismo para isAdmin/isTrainer: se actualizan en caliente
        // por si el admin le cambia el rol a alguien con la sesión abierta.
        // FIX: antes solo se actualizaba el valor en AppState (lo que ya
        // bastaba para que la píldora "Entrenador" del perfil se
        // repintara, porque esa vive dentro de currentUserData), pero la
        // pestaña "Entrenador" se calcula una sola vez al hacer login
        // y no se volvía a evaluar -- así que la píldora cambiaba al
        // instante pero la pestaña solo aparecía tras recargar o volver a
        // entrar. Ahora, si cualquiera de los dos roles cambia de verdad,
        // se vuelve a evaluar su visibilidad en el mismo momento.
        const rolAntes = { isAdmin: this.isAdmin, isTrainer: this.isTrainer };
        // v4.92: si cambia el rol, la verificación o el título, se actualizan también los entrenos ya publicados.
        if (window.Storage && Storage.autoSyncTrainerInfo && this.currentUserId) {
          Storage.autoSyncTrainerInfo(this.currentUserId, nuevaData)
            .catch(e => console.warn('Auto-sync del rol de entrenador falló:', e));
        }
        // v4.93: la tarjeta de Inicio (nombre + píldora «Entrenador» + sello) se actualiza en caliente con el rol.
        try {
          const dashNombre = document.getElementById('dashboardUsername');
          if (dashNombre && this.currentUserData && this.currentUserData.username) {
            dashNombre.innerHTML = Utils.escapeHTML(Utils.capitalizeUsername(this.currentUserData.username)) + Utils.pillEntrenador(this.currentUserData);
            Utils.ajustarNombreDashboard();
          }
        } catch (e) {}
        if (nuevaData.isAdmin !== undefined) this.isAdmin = nuevaData.isAdmin;
        if (nuevaData.isTrainer !== undefined) this.isTrainer = nuevaData.isTrainer;
        if (rolAntes.isAdmin !== this.isAdmin || rolAntes.isTrainer !== this.isTrainer) {
          this.actualizarVisibilidadPestanaEntrenador();
          // Si en ese momento se está viendo la propia subpestaña de
          // Perfil, se repinta también para que la píldora "Entrenador"
          // cambie exactamente a la vez que la pestaña, sin esperar a
          // salir y volver a entrar en Perfil.
          const subtabPerfilDatos = document.getElementById('subtab-perfil-datos');
          if (subtabPerfilDatos && subtabPerfilDatos.classList.contains('active') && window.Profile && Profile.cargarPerfil) {
            Profile.cargarPerfil(true).catch(e => console.warn('Error repintando perfil tras cambio de rol:', e));
          }
        }

        // alumnosAceptados en tiempo real: mismo listener que ya vigila
        // friendIds, aprovechado para detectar cuándo un amigo acepta (o
        // deja de aceptar) tu invitación de entrenador -- incluye el caso
        // de que la aceptación llegue desde OTRO dispositivo con la
        // sesión abierta, no solo la propia acción local.
        const alumnosAntes = this._alumnosAceptadosPrevios || [];
        const alumnosAhora = nuevaData.alumnosAceptados || [];
        const alumnosGanados = alumnosAhora.filter(id => !alumnosAntes.includes(id));
        const alumnosPerdidos = alumnosAntes.filter(id => !alumnosAhora.includes(id));
        this._alumnosAceptadosPrevios = alumnosAhora;

        if (alumnosGanados.length || alumnosPerdidos.length) {
          for (const uidNuevoAlumno of alumnosGanados) {
            try {
              const otroUsuario = await Storage.getUser(uidNuevoAlumno);
              const nombre = Utils.capitalizeUsername(otroUsuario?.username || 'Usuario');
              Utils.showToast(`${nombre} ahora es tu atleta`, 'success');
            } catch (e) { /* nombre opcional, no bloquea el resto */ }
          }
          // Ya no depende de tener la pestaña abierta en ese momento --
          // se refresca la CACHÉ (sessionStorage) igualmente, para que en
          // cuanto se abra la pestaña "Mis alumnos" esté al día al
          // instante, sin ningún salto de carga (ver friends.js v3.57).
          if (this.isTrainer && !this.isAdmin && window.Friends && Friends.cargarPanelAlumnos) {
            Friends.cargarPanelAlumnos(true);
          }
          // Que el nuevo alumno pueda recibir sesiones YA, sin recargar
          // ni reabrir "Generar sesión": invalida la lista cacheada de
          // destinatarios de SessionInvites (ver invalidarCacheUsuarios).
          if (this.isTrainer && !this.isAdmin && window.SessionInvites && SessionInvites.invalidarCacheUsuarios) {
            SessionInvites.invalidarCacheUsuarios();
          }
        }

        // entrenadoresAceptados en tiempo real (lado del alumno): mismo
        // patrón que alumnosAceptados justo arriba, pero para detectar
        // cuándo un entrenador te retira (o cuando tú mismo te aceptas
        // desde otro dispositivo). Alimenta la sección "Entrenado por" del
        // perfil propio (ver Friends.cargarEntrenadoPor).
        const entrenadoresAntes = this._entrenadoresAceptadosPrevios || [];
        const entrenadoresAhora = nuevaData.entrenadoresAceptados || [];
        const entrenadoresGanados = entrenadoresAhora.filter(id => !entrenadoresAntes.includes(id));
        const entrenadoresPerdidos = entrenadoresAntes.filter(id => !entrenadoresAhora.includes(id));
        this._entrenadoresAceptadosPrevios = entrenadoresAhora;

        if (entrenadoresGanados.length || entrenadoresPerdidos.length) {
          for (const uidEntrenadorPerdido of entrenadoresPerdidos) {
            try {
              const otroUsuario = await Storage.getUser(uidEntrenadorPerdido);
              const nombre = Utils.capitalizeUsername(otroUsuario?.username || 'Usuario');
              Utils.showToast(`${nombre} ya no es tu entrenador`, 'info');
            } catch (e) { /* nombre opcional, no bloquea el resto */ }
          }
          if (window.Friends && Friends.cargarEntrenadoPor) Friends.cargarEntrenadoPor();
        }

        if (nuevosAmigos.length === 0 && amigosEliminados.length === 0) return;

        if (this.currentUserId) {
          sessionStorage.removeItem(`amigos_lista_${this.currentUserId}`);
          sessionStorage.removeItem(`explorar_usuarios_${this.currentUserId}`);
        }

        if (window.Friends) {
          for (const uidNuevoAmigo of nuevosAmigos) {
            try {
              const otroUsuario = await Storage.getUser(uidNuevoAmigo);
              const nombre = Utils.capitalizeUsername(otroUsuario?.username || 'Usuario');
              Utils.showToast(`Ahora eres amigo de ${nombre}`, 'success');
            } catch (e) { /* si falla el nombre, seguimos sin bloquear el resto */ }
            if (Friends._modalAmigoUidActual === uidNuevoAmigo) {
              Friends.abrirModalAmigo(uidNuevoAmigo);
            }
          }
          for (const uidEliminado of amigosEliminados) {
            if (Friends._modalAmigoUidActual === uidEliminado) {
              Friends.abrirModalAmigo(uidEliminado);
            }
          }

          if (this._panelAmigosActivo('lista')) {
            Friends.cargarListaAmigos(true);
          }
          if (this._panelAmigosActivo('buscar')) {
            Friends.cargarTodosUsuarios(true);
            const term = document.getElementById('buscarAmigosInput')?.value.trim();
            if (term && term.length >= 2) Friends.buscarUsuarios();
          }
          // Un amigo nuevo puede ser candidato a "invitar como alumno", y
          // uno eliminado debe desaparecer de "Mis alumnos" -- se refresca
          // la caché igual que arriba, aunque la pestaña no esté abierta.
          if (this.isTrainer && !this.isAdmin && Friends.cargarPanelAlumnos) {
            Friends.cargarPanelAlumnos(true);
          }
        }
      }, (error) => {
        console.error('Error en listener de mis datos (friendIds):', error);
      });

    this.unsubscribeSolicitudesEnviadas = firebaseServices.db
      .collection('friendRequests')
      .where('from', '==', this.currentUserId)
      .onSnapshot((snapshot) => {
        snapshot.docChanges().forEach(async (change) => {
          if (change.type !== 'modified') return;
          const data = change.doc.data();
          if (data.status === 'rejected') {
            const otroUsuario = await Storage.getUser(data.to).catch(() => null);
            const nombre = Utils.capitalizeUsername(otroUsuario?.username || data.toUsername || 'El usuario');
            Utils.showToast(`${nombre} rechazó tu solicitud de amistad`, 'info');
          }
          if (window.Friends) {
            if (this._solicitudesEnviadasVisibles()) Friends.cargarSolicitudesEnviadas();
          }
        });
      }, (error) => {
        console.error('Error en listener de solicitudes enviadas:', error);
      });

    this.unsubscribeFriendRequests = firebaseServices.db
      .collection('friendRequests')
      .where('to', '==', this.currentUserId)
      .where('status', '==', 'pending')
      .onSnapshot((snapshot) => {
        const count = snapshot.size;
        if (this.solicitudesAmistadPendientesCount !== count) {
          this.solicitudesAmistadPendientesCount = count;
          this._recalcularSolicitudesPendientes();
          if (this._panelAmigosActivo('solicitudes')) {
            const solicitudesSubtab = document.querySelector('.solicitudes-tab[data-tab].active')?.dataset.tab;
            if (!solicitudesSubtab || solicitudesSubtab === 'recibidas') {
              if (window.Friends) Friends.cargarSolicitudesRecibidas();
            }
          }
        }
      }, (error) => {
        console.error('Error en listener de solicitudes:', error);
      });

    // Invitaciones de entrenador RECIBIDAS: mismo patrón exacto que el
    // listener de arriba, sobre trainerRequests en vez de friendRequests.
    // Actualiza el badge en tiempo real (aunque el usuario ni siquiera
    // sea entrenador -- cualquiera puede recibir una) y refresca la lista
    // de la subpestaña "Entrenador" si la tiene abierta ahora mismo.
    this.unsubscribeSolicitudesEntrenadorRecibidas = firebaseServices.db
      .collection('trainerRequests')
      .where('to', '==', this.currentUserId)
      .where('status', '==', 'pending')
      .onSnapshot((snapshot) => {
        const count = snapshot.size;
        if (this.solicitudesEntrenadorPendientesCount !== count) {
          this.solicitudesEntrenadorPendientesCount = count;
          this._recalcularSolicitudesPendientes();
          if (this._solicitudesEntrenadorVisibles() && window.Friends) {
            Friends.cargarSolicitudesEntrenador();
          }
        }
      }, (error) => {
        console.error('Error en listener de invitaciones de entrenador recibidas:', error);
      });

    // Invitaciones de entrenador ENVIADAS: mismo patrón que
    // unsubscribeSolicitudesEnviadas (friendRequests) -- avisa con un
    // toast si un alumno rechaza la invitación, y refresca el panel "Mis
    // alumnos" si está abierto (para que ese amigo vuelva a mostrar el
    // botón "INVITAR" en vez de quedarse en "⏳ Pendiente" para siempre).
    this.unsubscribeSolicitudesEntrenadorEnviadas = firebaseServices.db
      .collection('trainerRequests')
      .where('from', '==', this.currentUserId)
      .onSnapshot((snapshot) => {
        snapshot.docChanges().forEach(async (change) => {
          if (change.type !== 'modified') return;
          const data = change.doc.data();
          if (data.status === 'rejected') {
            const otroUsuario = await Storage.getUser(data.to).catch(() => null);
            const nombre = Utils.capitalizeUsername(otroUsuario?.username || data.toUsername || 'El usuario');
            Utils.showToast(`${nombre} rechazó tu invitación de entrenador`, 'info');
          }
          // Igual que arriba: se refresca la caché aunque la pestaña no
          // esté abierta ahora mismo (ver friends.js v3.57).
          if (this.isTrainer && !this.isAdmin && window.Friends && Friends.cargarPanelAlumnos) {
            Friends.cargarPanelAlumnos(true);
          }
        });
      }, (error) => {
        console.error('Error en listener de invitaciones de entrenador enviadas:', error);
      });

    this.unsubscribeConversations = firebaseServices.db
      .collection('conversations')
      .where('participants', 'array-contains', this.currentUserId)
      .onSnapshot(async () => {
        if (window.Chat) {
          await Chat.updateUnreadBadge();
        }
        this.actualizarBadgeChat();
        // FIX lectura duplicada: index.html tenía un SEGUNDO listener
        // onSnapshot sobre esta misma colección con este mismo filtro
        // (extendiendo AppState.iniciarListeners), así que cada cambio en
        // 'conversations' disparaba Chat.updateUnreadBadge() DOS veces --
        // y esa función no es barata: internamente relee TODAS las
        // conversaciones más sus mensajes no leídos vía
        // Chat.getConversations (implementación N+1, ver DESCARTADOS del
        // informe). Se fusiona aquí el único efecto propio de aquel
        // listener (refrescar la lista de "Mis amigos" si esa subpestaña
        // está abierta ahora mismo) y se elimina el listener duplicado
        // por completo.
        const activeTab = document.querySelector('.tab-button.active')?.textContent.toLowerCase();
        const activeAmigosTab = document.querySelector('.amigos-tab.active')?.textContent.toLowerCase();
        if (activeTab === 'amigos' && activeAmigosTab === 'mis amigos') {
          if (window.Friends) await Friends.cargarListaAmigos();
        }
      }, (error) => {
        console.error('Error en listener de conversaciones:', error);
      });

    // v4.56: se acota a los últimos 50 mensajes (orderBy+limit) en vez
    // de escuchar TODO el historial de soporte del usuario sin límite.
    // Antes, cada vez que el listener se reconectaba (el móvil se
    // bloquea/desbloquea constantemente corriendo con el GPS activo, o
    // hay un corte de cobertura) Firestore volvía a facturar una lectura
    // por CADA mensaje de todo el historial, aunque no hubiera cambiado
    // nada -- con conversaciones largas eso dispara las lecturas sin que
    // haya actividad real. El chat de soporte completo (con TODO el
    // historial) se sigue viendo entero al abrir esa pantalla -- ahí se
    // usa una lectura puntual (get()), no este listener -- solo el
    // contador de "no leídos" en segundo plano se limita a lo reciente,
    // que es donde realmente puede haber algo sin leer.
    this.unsubscribeMensajesSoporte = firebaseServices.db
      .collection('users')
      .doc(this.currentUserId)
      .collection('mensajes')
      .orderBy('timestamp', 'desc')
      .limit(50)
      .onSnapshot(async (snapshot) => {
        let noLeidos = 0;
        snapshot.forEach(doc => {
          const data = doc.data();
          if (!data.leido && data.toUid === this.currentUserId) {
            noLeidos++;
          }
        });
        if (this.mensajesNoLeidos !== noLeidos) {
          this.mensajesNoLeidos = noLeidos;
          if (window.UI) UI.actualizarBadgeMensajes();
        }
        const hayNuevosOEliminados = snapshot.docChanges()
          .some(change => change.type === 'added' || change.type === 'removed');
        const soporteTab = document.getElementById('subtab-perfil-soporte');
        if (hayNuevosOEliminados && soporteTab && soporteTab.classList.contains('active')) {
          if (window.UI) {
            if (UI._chatSoporteAbierto && UI._actualizarChatSoporteUsuarioEnVivo) {
              UI._actualizarChatSoporteUsuarioEnVivo();
            } else if (UI.cargarSoporteUsuario) {
              UI.cargarSoporteUsuario();
            }
          }
        }
      }, (error) => {
        console.error('Error en listener de mensajes de soporte:', error);
      });

    if (this.isAdmin) {
      this.unsubscribeSoporteAdmin = firebaseServices.db
        .collection('soporteMensajes')
        .where('toUid', '==', this.currentUserId)
        .where('leido', '==', false)
        .onSnapshot((snapshot) => {
          // Los mensajes que el propio admin se envió a sí mismo (fromUid ===
          // toUid, p. ej. de envíos masivos antiguos) no se pueden abrir
          // nunca, así que ni cuentan para la bolita y se marcan como
          // leídos automáticamente para limpiarlos de una vez.
          const propios = snapshot.docs.filter(d => d.data().fromUid === this.currentUserId);
          if (propios.length) {
            const batch = firebaseServices.db.batch();
            propios.forEach(d => batch.update(d.ref, { leido: true }));
            batch.commit().catch(e => console.warn('No se pudieron limpiar mensajes propios:', e));
          }
          const count = snapshot.size - propios.length;
          if (this.mensajesSoporteAdminNoLeidos !== count) {
            this.mensajesSoporteAdminNoLeidos = count;
            this.actualizarBadgeSoporteAdmin();
          }

          // Un usuario nos ha mandado un mensaje nuevo (o uno ha pasado a
          // leído desde otro sitio): la lista de conversaciones cacheada
          // ya no está actualizada. Se invalida para que la próxima vez
          // que se entre en la pestaña de soporte se recargue de verdad
          // (mostrando "CARGANDO") en vez de reutilizar la caché.
          const cambios = snapshot.docChanges();
          const hayCambios = cambios.some(change => change.type === 'added' || change.type === 'removed');
          if (hayCambios && window.Admin) {
            Admin._cacheSoporteVigente = false;
            const soportePanel = document.getElementById('adminSoportePanel');
            if (soportePanel && soportePanel.style.display === 'block') {
              Admin.cargarMensajesUsuarios(true);
            }
          }

          // Si el admin tiene ABIERTA justo la conversación de quien
          // acaba de escribir, antes el mensaje nuevo no aparecía hasta
          // cerrar y volver a abrir esa conversación -- _cargarMensajesConversacion
          // es una lectura puntual (get()), no un listener, así que no se
          // enteraba sola de nada nuevo mientras estaba abierta. Ahora, si
          // el uid de un mensaje añadido coincide con la conversación
          // abierta, se pinta al momento sin tener que cerrarla.
          if (window.Admin && Admin._conversacionAbierta) {
            cambios.forEach(change => {
              if (change.type !== 'added') return;
              const data = change.doc.data();
              if (data.fromUid === Admin._conversacionAbierta.uid) {
                Admin._pintarMensajeSoporteEnVivo(change.doc.id, data);
              }
            });
          }
        }, (error) => {
          console.error('Error en listener de soporte admin:', error);
        });
    }

    // v4.56: mismo motivo que el listener de mensajes de arriba -- se
    // acota a tus últimas 30 publicaciones (orderBy+limit) en vez de
    // escuchar TODO tu historial de sesiones publicadas sin límite, que
    // con meses de uso puede ser un listener bastante pesado y se
    // reconecta (y vuelve a facturar lecturas) cada vez que el móvil se
    // bloquea/desbloquea durante una carrera. Tus publicaciones antiguas
    // se siguen viendo igual en el Perfil/Muro -- solo el AVISO en vivo
    // de "te han dado me gusta" se limita a publicaciones recientes (si
    // alguien le da like a algo de hace meses, el like se cuenta igual,
    // simplemente puede no disparar el aviso instantáneo).
    // NOTA: esta consulta (where + orderBy en campos distintos) necesita
    // un índice compuesto en Firestore -- si no existe, la propia consola
    // del navegador mostrará un error con un enlace para crearlo en un
    // clic (gratis, tarda ~1 minuto en activarse).
    this.unsubscribeLikesPropios = firebaseServices.db
      .collection('globalFeed')
      .where('userId', '==', this.currentUserId)
      .orderBy('timestamp', 'desc')
      .limit(30)
      .onSnapshot((snapshot) => {
        let nuevos = 0;
        // Además del total, guardamos las entradas concretas con "me
        // gusta" sin leer (más reciente primero) -- así, al tocar la
        // notificación, se puede ir directo a esa sesión en el Perfil en
        // vez de solo saber "hay X nuevos" en algún sitio del Muro.
        const conNuevos = [];
        // FIX bug reportado: un "me gusta" sin leer se quedaba
        // contando en la campanita PARA SIEMPRE si la sesión dejaba de
        // ser alcanzable en cualquier sitio -- el Muro solo enseña las
        // últimas 24h, el Perfil solo las últimas 5 ("mis últimos
        // entrenamientos", misma consulta que esta pero con limit(5)) --
        // y el marcador de "leído" solo se actualiza al abrir la lista de
        // "quién le dio like" de esa sesión concreta, así que sin ningún
        // sitio desde el que abrirla, no había forma de quitar el aviso.
        // Ahora, en cuanto una sesión deja de ser alcanzable en los DOS
        // sitios a la vez, se deja de contar -- se autolimpia sola, sin
        // necesidad de haberla visto.
        const limiteMs = Date.now() - 24 * 60 * 60 * 1000;
        let idx = 0;
        snapshot.forEach(doc => {
          const d = doc.data();
          const likeCount = Number(d.likeCount) || 0;
          const likesLeidos = Number(d.likesLeidos) || 0;
          const enUltimas5DelPerfil = idx < 5;
          const enMuro24h = (d.timestamp?.toMillis?.() || 0) >= limiteMs;
          const alcanzable = enUltimas5DelPerfil || enMuro24h;
          if (likeCount > likesLeidos && alcanzable) {
            nuevos += (likeCount - likesLeidos);
            conNuevos.push({ id: doc.id, ts: d.timestamp?.toMillis?.() || 0 });
          }
          idx++;
        });
        conNuevos.sort((a, b) => b.ts - a.ts);
        // FIX: antes se guardaba solo el id (string) de cada entrada.
        // irANotificacionDeLike() (index.html) necesita también el "ts"
        // de cada una para decidir si la tarjeta sigue dentro de las 24h
        // del Muro o si ya solo es alcanzable en Perfil -- con el id
        // suelto, entrada.id daba undefined (un string no tiene esa
        // propiedad) y la función devolvía false siempre, sin navegar a
        // ningún sitio.
        this.entriesConLikesNuevos = conNuevos;
        if (this.likesNuevosCount !== nuevos) {
          this.likesNuevosCount = nuevos;
          this.actualizarBadgeLikes();
        }
      }, (error) => {
        console.error('Error en listener de likes:', error);
      });

    if (window.SessionInvites) SessionInvites.iniciarListener();
  },

  detenerListeners() {
    if (window.Admin && Admin._detenerListenerUsuarios) Admin._detenerListenerUsuarios();
    if (window.Profile && Profile.detenerListenerMisEntrenamientos) Profile.detenerListenerMisEntrenamientos();
    if (this.unsubscribeFriendRequests) {
      this.unsubscribeFriendRequests();
      this.unsubscribeFriendRequests = null;
    }
    if (this.unsubscribeConversations) {
      this.unsubscribeConversations();
      this.unsubscribeConversations = null;
    }
    if (this.unsubscribeMensajesSoporte) {
      this.unsubscribeMensajesSoporte();
      this.unsubscribeMensajesSoporte = null;
    }
    if (this.unsubscribeSoporteAdmin) {
      this.unsubscribeSoporteAdmin();
      this.unsubscribeSoporteAdmin = null;
    }
    if (this.unsubscribeLikesPropios) {
      this.unsubscribeLikesPropios();
      this.unsubscribeLikesPropios = null;
    }
    if (window.SessionInvites) SessionInvites.detenerListener();
    if (this.unsubscribeMisDatos) {
      this.unsubscribeMisDatos();
      this.unsubscribeMisDatos = null;
    }
    if (this.unsubscribeSolicitudesEnviadas) {
      this.unsubscribeSolicitudesEnviadas();
      this.unsubscribeSolicitudesEnviadas = null;
    }
    if (this.unsubscribeSolicitudesEntrenadorRecibidas) {
      this.unsubscribeSolicitudesEntrenadorRecibidas();
      this.unsubscribeSolicitudesEntrenadorRecibidas = null;
    }
    if (this.unsubscribeSolicitudesEntrenadorEnviadas) {
      this.unsubscribeSolicitudesEntrenadorEnviadas();
      this.unsubscribeSolicitudesEntrenadorEnviadas = null;
    }
    // v3.53 (friends.js): cierra el listener en tiempo real de la
    // página 1 de "Explorar usuarios" -- si no, se queda escuchando
    // cambios (y facturando lecturas) de una sesión que ya ha terminado.
    if (window.Friends && Friends.detenerListenerExplorar) {
      Friends.detenerListenerExplorar();
    }
    // v10.13 (profile.js): mismo motivo -- cierra el listener en tiempo
    // real de "Mis últimos entrenamientos", si no se queda escuchando (y
    // facturando lecturas) tras cerrar sesión.
    if (window.Profile && Profile.detenerListenerMisEntrenamientos) {
      Profile.detenerListenerMisEntrenamientos();
    }
    // v4.63: cierra también el listener del muro. Al logout ya se
    // cerraba (ver setCurrentUser), pero es más limpio tenerlo aquí
    // también, en el mismo sitio donde se cierran el resto de listeners
    // de la sesión, para que quede garantizado aunque el flujo de logout
    // cambie en el futuro.
    if (window.Wall && Wall.detenerListener) {
      Wall.detenerListener();
    }
  },

  actualizarBadgeSoporteAdmin() {
    const badge = document.getElementById('adminSoporteBadge');
    if (!badge) return;
    const count = this.mensajesSoporteAdminNoLeidos || 0;
    if (count > 0) {
      badge.textContent = count > 9 ? '9+' : count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
    // El mismo aviso sube hasta la pestaña Configuración (abajo) y la pestaña Administración (arriba): así se ve
    // desde fuera la «migaja» de bolitas Configuración > Administración > Soporte hasta el mensaje.
    if (window.UI && UI.actualizarBadgeMensajes) UI.actualizarBadgeMensajes();
  },

  actualizarBadgeSolicitudes() {
    const tab = document.querySelector('.tab-button[onclick="switchTab(\'amigos\')"]');
    if (tab) {
      if (this.solicitudesPendientesCount > 0) {
        tab.classList.add('amigos-solicitudes-unread');
        tab.setAttribute('data-count', this.solicitudesPendientesCount);
      } else {
        tab.classList.remove('amigos-solicitudes-unread');
        tab.removeAttribute('data-count');
      }
    }
    const solicitudesTab = document.querySelector('.amigos-tab[onclick*="solicitudes"]');
    if (solicitudesTab) {
      if (this.solicitudesPendientesCount > 0) {
        solicitudesTab.style.color = 'var(--accent-blue)';
        solicitudesTab.style.fontWeight = '500';
      } else {
        solicitudesTab.style.color = '';
        solicitudesTab.style.fontWeight = '';
      }
    }
    this._actualizarBadgeComunidad();
  },

  actualizarBadgeLikes() {
    const badge = document.getElementById('muroBadge');
    const count = this.likesNuevosCount || 0;
    if (badge) {
      if (count > 0) {
        badge.textContent = count > 9 ? '9+' : count;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
    this._actualizarBadgeComunidad();
  },

  actualizarBadgeChat() {
    const tab = document.querySelector('.tab-button[onclick="switchTab(\'amigos\')"]');
    if (tab) {
      if (this.mensajesAmigosNoLeidos > 0) {
        tab.classList.add('chat-unread');
        tab.setAttribute('data-chat-count', this.mensajesAmigosNoLeidos);
      } else {
        tab.classList.remove('chat-unread');
        tab.removeAttribute('data-chat-count');
      }
    }
    const listaTab = document.querySelector('.amigos-tab[onclick*="lista"]');
    if (listaTab) {
      if (this.mensajesAmigosNoLeidos > 0) {
        listaTab.style.color = 'var(--notification-color)';
        listaTab.style.fontWeight = '600';
      } else {
        listaTab.style.color = '';
        listaTab.style.fontWeight = '';
      }
    }
    this._actualizarBadgeComunidad();
  }
};

// FIX RAÍZ: AppState se declara con `const`, y una declaración `const`
// (o `let`) de nivel superior NO crea una propiedad en `window`, aunque sí
// sea accesible por su nombre desde cualquier otro script de la página
// (por eso `AppState.isPremium` a secas funcionaba en todos lados). Varios
// sitios del código (Auth.showPremiumBenefits en auth.js -- el modal de
// premium --, profile.js, session-invites.js, sponsors.js) usan
// `window.AppState && ...` como comprobación defensiva de que AppState ya
// existe. Como `window.AppState` era SIEMPRE undefined, esa comprobación
// era SIEMPRE falsa: el modal de premium (Auth.showPremiumBenefits) daba
// por hecho que nadie era premium ni entrenador y mostraba "Tu
// suscripción: Standard" pasara lo que pasara, aunque la píldora del
// perfil (que lee `AppState.isPremium` sin el `window.` de más) sí
// mostrara PREMIUM correctamente. Con esta línea, `window.AppState` pasa
// a ser una referencia real al mismo objeto, y todas esas comprobaciones
// funcionan como se pretendía sin tener que tocar cada sitio uno a uno.
window.AppState = AppState;

// ==================== MÓDULO ADMIN ====================
const Admin = {

  // El email ya no está en users/{uid} (lo leía cualquier usuario): vive
  // en usersPrivate/{uid}, solo legible por su dueño y el admin. Estos dos
  // helpers lo recuperan para las pantallas de administración.
  async _emailPrivado(uid) {
    try {
      const doc = await firebaseServices.db.collection('usersPrivate').doc(uid).get();
      return doc.exists ? (doc.data().email || '') : '';
    } catch (e) {
      console.warn('No se pudo leer el email privado:', e);
      return '';
    }
  },

  // Lee una consulta entera por páginas (antes las listas llevaban .limit(100) y, al ir ordenadas por nombre,
  // se cortaban hacia la «I» dejando fuera al resto de usuarios). Tope de seguridad: 3000 documentos.
  async _leerConsultaCompleta(consulta, pagina = 200, tope = 3000) {
    let docs = [];
    let ultimo = null;
    while (docs.length < tope) {
      let q = consulta.limit(pagina);
      if (ultimo) q = q.startAfter(ultimo);
      const snap = await q.get();
      docs = docs.concat(snap.docs);
      if (snap.docs.length < pagina) break;
      ultimo = snap.docs[snap.docs.length - 1];
    }
    return docs;
  },

  async _adjuntarEmails(usuarios) {
    const uids = [...new Set((usuarios || []).map(u => u.uid).filter(Boolean))];
    if (!uids.length) return usuarios;
    const cacheEmails = this._emailsCache || (this._emailsCache = new Map());
    const faltan = uids.filter(uid => !cacheEmails.has(uid));
    const mapa = new Map();
    try {
      for (let i = 0; i < faltan.length; i += 30) {
        const lote = faltan.slice(i, i + 30);
        const snap = await firebaseServices.db.collection('usersPrivate')
          .where(firebaseServices.FieldPath.documentId(), 'in', lote).get();
        snap.forEach(d => { mapa.set(d.id, d.data().email || ''); cacheEmails.set(d.id, d.data().email || ''); });
      }
    } catch (e) {
      console.warn('No se pudieron leer los emails privados:', e);
    }
    usuarios.forEach(u => {
      if (mapa.has(u.uid)) u.email = mapa.get(u.uid);
      else if (cacheEmails.has(u.uid)) u.email = cacheEmails.get(u.uid);
    });
    return usuarios;
  },

  // EJECUTAR UNA SOLA VEZ, como admin, desde la consola: Admin.migrarEmailsAPrivado()
  // Copia el email de cada users/{uid} a usersPrivate/{uid} y lo borra de users.
  // Se puede volver a lanzar sin problema (solo toca los que aún tengan email).
  async migrarEmailsAPrivado() {
    if (!AppState.isAdmin) { console.warn('Solo el admin puede migrar.'); return 0; }
    const db = firebaseServices.db;
    const snap = await db.collection('users').get();
    let migrados = 0, pendientes = 0;
    let batch = db.batch();
    for (const doc of snap.docs) {
      const email = doc.data().email;
      if (!email) continue;
      batch.set(db.collection('usersPrivate').doc(doc.id), { uid: doc.id, email });
      batch.update(doc.ref, { email: firebaseServices.FieldValue.delete() });
      migrados++; pendientes += 2;
      if (pendientes >= 400) { await batch.commit(); batch = db.batch(); pendientes = 0; }
    }
    if (pendientes) await batch.commit();
    console.log(`Emails migrados a usersPrivate: ${migrados}`);
    Utils.showToast(`Emails migrados: ${migrados}`, 'success');
    return migrados;
  },

  // ---- Ver privilegios: filtro (entrenador / premium), de 20 en 20 y plegable ----
  _priv: { filtro: null, lista: [], mostrados: 0, unsub: null },
  PRIV_PAGINA: 20,

  // Deja de escuchar Firestore (al plegar el panel o cambiar de filtro).
  _pararPrivilegios() {
    if (this._priv.unsub) { this._priv.unsub(); this._priv.unsub = null; }
  },

  toggleVerPrivilegios() {
    if (!AppState.isAdmin) return;
    const panel = document.getElementById('adminPrivilegiosPanel');
    const btn = document.getElementById('btnAuditarPrivilegios');
    if (!panel) return;
    const abrir = panel.style.display === 'none';
    panel.style.display = abrir ? 'block' : 'none';
    if (btn) btn.textContent = abrir ? 'PLEGAR PRIVILEGIOS ▴' : 'VER PRIVILEGIOS ▾';
    // Plegado = sin listener (no gasta lecturas); al desplegar se reanuda el filtro que hubiera.
    if (abrir) { if (this._priv.filtro) this.cargarPrivilegios(this._priv.filtro, true); }
    else this._pararPrivilegios();
    // Al desplegar, el panel nace por debajo de la barra inferior y los botones de
    // filtro quedaban cortados: se sube la pantalla hasta dejar el botón de
    // privilegios arriba (con margen para la cabecera fija) y todo el panel a la vista.
    if (abrir && btn) {
      btn.style.scrollMarginTop = '110px';
      requestAnimationFrame(() => btn.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }
  },

  // v4.90: al pulsar «Entrenadores» o «Premium» la pantalla baja sola hasta su lista (antes había
  // que hacer scroll a mano). Se repite al llegar los datos, porque la lista crece al pintarse.
  _scrollALista() {
    const cont = document.getElementById('adminPrivilegiosLista');
    if (!cont) return;
    cont.style.scrollMarginTop = '110px';          // hueco para la cabecera fija
    requestAnimationFrame(() => cont.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  },

  seleccionarFiltroPrivilegios(filtro) {
    this.cargarPrivilegios(filtro);
    this._priv.scrollPend = true;
    this._scrollALista();
  },

  // Tiempo real: en vez de una lectura puntual (.get()) se deja un listener
  // (.onSnapshot) sobre la consulta. Cualquier cambio -- hacer/quitar entrenador,
  // dar/quitar premium, cambiar un límite o una caducidad, desde este móvil o
  // desde otro -- repinta la lista sola. Al quitarle el rol a alguien, su cuenta
  // sale de la consulta y desaparece de la lista.
  cargarPrivilegios(filtro, conservarPagina = false) {
    if (!AppState.isAdmin) return;
    const cont = document.getElementById('adminPrivilegiosLista');
    if (!cont) return;
    this._pararPrivilegios();
    const cambioFiltro = this._priv.filtro !== filtro;
    this._priv.filtro = filtro;
    if (cambioFiltro || !conservarPagina) { this._priv.lista = []; this._priv.mostrados = 0; }
    [['entrenador', 'privFiltroEntrenador'], ['premium', 'privFiltroPremium']].forEach(([f, id]) => {
      const b = document.getElementById(id);
      if (!b) return;
      b.style.borderColor = f === filtro ? 'var(--gold)' : 'var(--border-color)';
      b.style.fontWeight = f === filtro ? '600' : '400';
    });
    cont.innerHTML = '<div style="text-align:center; padding:12px;">' + Utils.cargandoHTML('CARGANDO') + '</div>';
    const campo = filtro === 'entrenador' ? 'isTrainer' : 'premium';
    this._priv.unsub = firebaseServices.db.collection('users').where(campo, '==', true).onSnapshot(
      (snap) => {
        if (this._priv.filtro !== filtro) return;
        const arr = snap.docs.map(d => ({ ...d.data(), uid: d.id }));
        arr.sort((a, b) => (a.username || '').localeCompare(b.username || '', 'es', { sensitivity: 'base' }));
        const antesLista = this._priv.lista.length;
        const antesMostrados = this._priv.mostrados;
        this._priv.lista = arr;
        if (antesMostrados === 0) this._priv.mostrados = Math.min(this.PRIV_PAGINA, arr.length);     // primera carga
        else if (antesMostrados >= antesLista) this._priv.mostrados = arr.length;                   // se veían todas: entra también la nueva
        else this._priv.mostrados = Math.min(antesMostrados, arr.length);                           // conserva lo desplegado
        this._renderPrivilegios();
      },
      (e) => {
        console.error('Error escuchando privilegios:', e);
        this._pararPrivilegios();
        cont.textContent = 'Error: ' + (e.message || e);
      }
    );
  },

  masPrivilegios() {
    const { lista, mostrados } = this._priv;
    this._priv.mostrados = Math.min(mostrados + this.PRIV_PAGINA, lista.length);
    this._renderPrivilegios();
  },

  _renderPrivilegios() {
    const cont = document.getElementById('adminPrivilegiosLista');
    if (!cont) return;
    // Si el "CARGANDO" animado aún no ha terminado, se espera a que acabe antes de pintar la lista
    const restoAnim = Utils.restoAnimacion(cont);
    if (restoAnim > 0) { clearTimeout(this._privAnimT); this._privAnimT = setTimeout(() => this._renderPrivilegios(), restoAnim); return; }
    const { filtro, lista, mostrados } = this._priv;
    if (!lista.length) {
      cont.innerHTML = `<div style="font-size:14px; line-height:1.5; color:var(--text-secondary);">No hay ninguna cuenta ${filtro === 'entrenador' ? 'con rol de entrenador' : 'premium'}.</div>`;
      return;
    }
    const fmt = (iso) => { const t = new Date(iso); return isNaN(t) ? '—' : t.toLocaleDateString('es-ES'); };
    const filas = lista.slice(0, mostrados).map((u, i) => {
      let detalle;
      if (filtro === 'entrenador') {
        const n = (u.alumnosAceptados || []).length;
        detalle = `${n} atleta${n === 1 ? '' : 's'} · límite: ${u.maxAlumnos == null ? 'sin límite' : u.maxAlumnos}`;
      } else {
        const largo = u.expires && u.created && (new Date(u.expires) - new Date(u.created)) > 32 * 86400000;
        detalle = `Caduca: ${u.expires ? fmt(u.expires) : 'sin fecha'}${largo ? ' · más de 30 días desde el alta' : ''}`;
      }
      return `<div onclick="Admin.abrirDesdePrivilegios(${i})" style="padding:12px 14px; margin-bottom:8px; border:1px solid var(--border-color); border-radius:14px; cursor:pointer; overflow-wrap:anywhere; text-align:center;">
          <div style="font-weight:600; font-size:16px; line-height:1.3;">${Utils.escapeHTML(u.username || u.uid)}${Utils.selloAdmin(u) || (filtro === 'entrenador' ? Utils.selloVerificado(u) : '')}</div>
          <div style="font-size:12px; line-height:1.4; color:var(--text-secondary); margin-top:4px;">${Utils.escapeHTML(detalle)}</div>
        </div>`;
    }).join('');
    const quedan = lista.length - mostrados;
    cont.innerHTML =
      `<div style="font-size:14px; line-height:1.4; color:var(--text-secondary); margin-bottom:10px;">Mostrando ${mostrados} de ${lista.length}. Toca una cuenta para editarla.</div>`
      + filas
      + (quedan > 0
          ? `<button class="action-button" onclick="Admin.masPrivilegios()" style="height:auto; min-height:48px; line-height:1.3; padding:12px 20px; white-space:normal;">CARGAR ${Math.min(quedan, this.PRIV_PAGINA)} MÁS</button>`
          : '');
    if (this._priv.scrollPend) { this._priv.scrollPend = false; this._scrollALista(); }   // primer pintado tras pulsar el filtro
  },

  abrirDesdePrivilegios(i) {
    const u = this._priv.lista[i];
    if (!u) return;
    const nombre = u.username || u.uid;
    if (this._priv.filtro === 'entrenador') this.abrirModalEntrenador(u.uid, nombre, true, u.maxAlumnos ?? null);
    else this.abrirModalPremium(u.uid, nombre, true, u.expires || null);
  },

  // Para lanzar UNA VEZ tras subir las reglas nuevas: Admin.auditarPrivilegios()
  // Lista las cuentas con privilegios que un usuario normal nunca debería
  // tener por sí solo, para revisar a mano quién es legítimo y quién no.
  async auditarPrivilegios() {
    if (!AppState.isAdmin) { console.warn('Solo el admin puede auditar.'); return []; }
    const snap = await firebaseServices.db.collection('users').get();
    const DIA = 86400000;
    const filas = [];
    snap.forEach(doc => {
      const d = doc.data();
      const motivos = [];
      if (d.isAdmin === true) motivos.push('isAdmin');
      if (d.isTrainer === true) motivos.push('isTrainer');
      if ((d.alumnosAceptados || []).length) motivos.push(`alumnosAceptados=${d.alumnosAceptados.length}`);
      if (d.maxAlumnos) motivos.push(`maxAlumnos=${d.maxAlumnos}`);
      if (d.premium === true && d.expires && d.created
          && (new Date(d.expires) - new Date(d.created)) > 32 * DIA) motivos.push('premium > 30 días desde el alta');
      if ((d.calculosMes || 0) < 0) motivos.push('calculosMes negativo');
      if (motivos.length) filas.push({ uid: doc.id, username: d.username, creado: d.created, expira: d.expires, motivos: motivos.join(' | ') });
    });
    console.table(filas);
    return filas;
  },
  usersPagination: {
    lastDoc: null,
    hasMore: true,
    loading: false,
    searchTerm: ''
  },
  currentEditUserId: null,
  filtrosActuales: { premium: 'all', from: '', to: '', sort: 'username' },
  
  messagesPagination: {
    lastDoc: null,
    hasMore: true,
    loading: false,
    allMessagesCache: []
  },

  _unsubscribeMensajes: null,
  _unsubscribeSesionesHoy: null,
  _profileCache: {},
  _conversacionAbierta: null,

  _esPremiumReal(user) {
    if (!user) return false;
    // Un entrenador es premium por defecto (sin caducidad). Al dejar de ser
    // entrenador esta función vuelve a mirar solo su suscripción propia: si
    // ya había terminado, pasa a ser standard.
    if (user.isTrainer === true) return true;
    if (user.premium !== true) return false;
    if (user.expires && new Date(user.expires) < new Date()) return false;
    return true;
  },

  // Caché en memoria de los 3 contadores (total/premium/nuevos 7 días).
  // La rellena precargarEstadisticas() (llamada durante el arranque, solo
  // para la cuenta de admin -- ver AppState.precargarDatos) y la reutiliza
  // cargarEstadisticas() cuando el admin abre de verdad Soporte→Admin, en
  // vez de volver a consultar Firestore y hacerle ver un instante de "0"
  // antes de que lleguen los números reales.
  _statsCache: null,
  _statsPromise: null,

  // Se llama durante el arranque (solo si AppState.isAdmin, ver
  // AppState.precargarDatos: no añade ninguna espera a los usuarios
  // normales, ni les gasta esta lectura). Si ya hay caché o ya hay una
  // precarga en marcha, no repite el trabajo.
  async precargarEstadisticas() {
    if (this._statsCache || this._statsPromise) return this._statsPromise;
    this._statsPromise = (async () => {
      try {
        // FUENTE ÚNICA: los contadores salen SIEMPRE del listener en vivo de usuarios (_actualizarContadoresEnVivo),
        // el mismo que los mantiene al día al entrar en el panel. Antes la precarga usaba consultas de recuento
        // (Storage.contar*) con criterios algo distintos (p. ej. entrenadores/caducidades) y daba otro número (198);
        // al abrir el panel arrancaba el listener y el contador saltaba a su valor real (200). Ahora el listener se
        // arranca ya aquí, en el arranque del admin, y se espera a su primera lista (máx. 5 s).
        if (AppState.isAdmin) {
          this._iniciarListenerUsuarios();
          if (this._usuariosListenerUnsub && !this._usuariosLive) {
            await Promise.race([this._esperarPrimeraUsuarios(), new Promise(r => setTimeout(r, 5000))]);
          }
        }
        if (this._usuariosLive && this._usuariosMapa) {
          this._actualizarContadoresEnVivo(); // rellena this._statsCache con los mismos criterios que el panel
          return;
        }
        // Respaldo (el canal en vivo no respondió a tiempo): consultas de recuento de siempre.
        const [totalUsers, premiumUsers, newUsers] = await Promise.all([
          Storage.contarUsuarios(),
          Storage.contarUsuariosPremium(),
          Storage.contarUsuariosNuevos(7)
        ]);
        this._statsCache = { totalUsers, premiumUsers, newUsers };
      } catch (e) {
        console.warn('Error precargando estadísticas de admin:', e);
      } finally {
        this._statsPromise = null;
      }
    })();
    return this._statsPromise;
  },

  // forzar=true (el botón "🔄 Actualizar" del panel) ignora la caché y
  // vuelve a consultar Firestore de verdad; si no, y ya hay algo
  // precargado, se pinta al instante desde ahí -- sin ese parpadeo de
  // "0 / 0 / 0" mientras responde Firestore que se veía antes al entrar.
  async cargarEstadisticas(forzar = false) {
    try {
      // Contadores EN VIVO: salen del mismo listener de usuarios que la lista (sin consultas de recuento).
      if (AppState.isAdmin) this._iniciarListenerUsuarios();
      if (this._usuariosLive) {
        this._actualizarContadoresEnVivo();
        this.iniciarEscuchaSesionesHoy();
        return;
      }
      if (AppState.isAdmin) {
        // Primera apertura del panel en esta sesión (ya no se precarga al arrancar): se pinta al instante el ÚLTIMO valor
        // conocido (guardado por _actualizarContadoresEnVivo) y, en cuanto llega la primera lista del listener, ese
        // mismo método pone los números exactos. Así no se ve un «0» ni un salto entre dos fuentes distintas.
        try {
          const g = JSON.parse(localStorage.getItem('ri5_admin_stats') || 'null');
          if (g) {
            const eT = document.getElementById('statTotalUsers');
            const eP = document.getElementById('statPremiumUsers');
            const eN = document.getElementById('statNewUsers');
            if (eT) eT.textContent = g.totalUsers;
            if (eP) eP.textContent = g.premiumUsers;
            if (eN) eN.textContent = g.newUsers;
          }
        } catch (e) { /* sin valor guardado: se rellena con el primer snapshot */ }
        this.iniciarEscuchaSesionesHoy();
        return;
      }
      let datos = (!forzar && this._statsCache) ? this._statsCache : null;
      if (!datos) {
        if (!forzar && this._statsPromise) await this._statsPromise;
        datos = (!forzar && this._statsCache) ? this._statsCache : null;
      }
      if (!datos) {
        const [totalUsers, premiumUsers, newUsers] = await Promise.all([
          Storage.contarUsuarios(),
          Storage.contarUsuariosPremium(),
          Storage.contarUsuariosNuevos(7)
        ]);
        datos = { totalUsers, premiumUsers, newUsers };
        this._statsCache = datos;
      }
      const elTotal = document.getElementById('statTotalUsers');
      const elPremium = document.getElementById('statPremiumUsers');
      const elNew = document.getElementById('statNewUsers');
      if (elTotal) elTotal.textContent = datos.totalUsers;
      if (elPremium) elPremium.textContent = datos.premiumUsers;
      if (elNew) elNew.textContent = datos.newUsers;
      this.iniciarEscuchaSesionesHoy();
    } catch (e) {
      console.error('Error cargando estadísticas:', e);
    }
  },

  iniciarEscuchaSesionesHoy() {
    if (!AppState.isAdmin) return;
    this.detenerEscuchaSesionesHoy();

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const manana = new Date(hoy);
    manana.setDate(manana.getDate() + 1);

    this._unsubscribeSesionesHoy = firebaseServices.db.collection('globalFeed')
      .where('timestamp', '>=', firebaseServices.Timestamp.fromDate(hoy))
      .where('timestamp', '<', firebaseServices.Timestamp.fromDate(manana))
      .onSnapshot(snapshot => {
        const el = document.getElementById('statSessionsToday');
        if (el) el.textContent = snapshot.size;
      }, error => {
        console.warn('Error escuchando sesiones de hoy en tiempo real:', error);
      });
  },

  detenerEscuchaSesionesHoy() {
    if (this._unsubscribeSesionesHoy) {
      this._unsubscribeSesionesHoy();
      this._unsubscribeSesionesHoy = null;
    }
  },

  aplicarFiltros() {
    const premium = document.getElementById('adminFilterPremium')?.value || 'all';
    const from = document.getElementById('adminFilterDateFrom')?.value || '';
    const to = document.getElementById('adminFilterDateTo')?.value || '';
    const sort = document.getElementById('adminSortBy')?.value || 'username';
    this.filtrosActuales = { premium, from, to, sort };
    this._invalidarCacheUsuarios();
    this.usersPagination.lastDoc = null;
    this.usersPagination.hasMore = true;
    this.cargarUsuarios(true);
  },

  limpiarFiltros() {
    const elPremium = document.getElementById('adminFilterPremium');
    const elFrom = document.getElementById('adminFilterDateFrom');
    const elTo = document.getElementById('adminFilterDateTo');
    const elSort = document.getElementById('adminSortBy');
    const elSearch = document.getElementById('adminUserSearch');
    const elSearch2 = document.getElementById('adminUserSearch2');
    if (elPremium) elPremium.value = 'all';
    if (elFrom) elFrom.value = '';
    if (elTo) elTo.value = '';
    // avisa a las etiquetas de fecha (se dibujan aparte del campo nativo) para que vuelvan a «Desde» / «Hasta»
    if (elFrom) elFrom.dispatchEvent(new Event('input'));
    if (elTo) elTo.dispatchEvent(new Event('input'));
    if (elSort) elSort.value = 'username';
    if (elSearch) elSearch.value = '';
    if (elSearch2) elSearch2.value = '';
    this.filtrosActuales = { premium: 'all', from: '', to: '', sort: 'username' };
    this.usersPagination.searchTerm = '';
    this._invalidarCacheUsuarios();
    this._modoLocal = false;
    this.usersPagination.lastDoc = null;
    this.usersPagination.hasMore = true;
    this.cargarUsuarios(true);
  },

  async cargarUsuarios(reset = false, silencioso = false) {
    // silencioso = repintado por un cambio en vivo: sin animación «CARGANDO», conservando la página en la que estás.
    if (!AppState.isAdmin) return;
    if (this.usersPagination.loading) return;

    const container = document.getElementById('adminUsersList');
    if (!container) {
      this.usersPagination.loading = false;
      return;
    }

    if (reset) {
      if (!silencioso) {
        container.innerHTML = '<div style="text-align:center; padding:40px;">' + Utils.cargandoHTML('CARGANDO') + '</div>';
        this._emailsCache = null; // al entrar o buscar de nuevo se vuelven a leer los emails; en los repintados en vivo se reutilizan
      }
      this.usersPagination.lastDoc = null;
      this.usersPagination.hasMore = true;
      const searchEl = document.getElementById('adminUserSearch');
      const searchEl2 = document.getElementById('adminUserSearch2');
      this.usersPagination.searchTerm = (searchEl ? searchEl.value : '') || (searchEl2 ? searchEl2.value : '');
    }

    this.usersPagination.loading = true;

    try {
      // Lista y contadores EN VIVO: se arranca el listener de usuarios (solo admin) y se espera a su primera lista completa
      // (con respaldo a los 9 s: si falla, se sigue con la lectura de siempre).
      if (AppState.isAdmin) this._iniciarListenerUsuarios();
      if (this._usuariosListenerUnsub && !this._usuariosLive) await this._esperarPrimeraUsuarios();

      const searchTerm = this.usersPagination.searchTerm;
      let usersData = [];
      let hasMore = false;

      // MODO COMPLETO: con texto de búsqueda o con algún filtro (premium /
      // fechas) se trabaja sobre TODOS los usuarios, no sobre la página de 20
      // que estuviera cargada (antes el filtro premium solo miraba esos 20 y
      // la búsqueda solo encontraba nombres que EMPEZABAN por el texto).
      // La búsqueda ahora es por subcadena: las letras juntas y en orden
      // en cualquier parte del nombre (principio, medio o final), sin
      // distinguir mayúsculas ni tildes.
      const f = this.filtrosActuales;
      const modoCompleto = !!searchTerm || f.premium !== 'all' || !!f.from || !!f.to;
      this._modoLocal = modoCompleto;

      if (modoCompleto) {
        const todos = await this._obtenerTodosUsuarios(reset);
        const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
        const termNorm = norm(searchTerm).trim();
        usersData = termNorm
          ? todos.filter(u => norm(u.username).includes(termNorm) || norm(u.username_lowercase).includes(termNorm))
          : todos.slice();
        hasMore = false;
      } else if (this._usuariosLive && this._todosUsuariosCache) {
        // Con el listener en vivo la lista sale de memoria (sin pedir nada a Firestore): se ordena y se pagina aquí, de 20 en 20.
        const ordenados = this._todosUsuariosCache.data.slice().sort((a, b) =>
          String(a.username_lowercase || a.username || '').localeCompare(String(b.username_lowercase || b.username || '')));
        let inicio = reset ? (silencioso ? (this.usersPagination.localInicio || 0) : 0) : ((this.usersPagination.localInicio || 0) + 20);
        if (inicio >= ordenados.length) inicio = Math.max(0, Math.floor((ordenados.length - 1) / 20) * 20);
        this.usersPagination.localInicio = inicio;
        if (!ordenados.length) {
          if (!silencioso) await Utils.esperarAnimacion(container);
          container.innerHTML = '<p style="text-align:center; padding:40px; color: var(--text-secondary);">No hay usuarios</p>';
          this.usersPagination.hasMore = false;
          this.usersPagination.loading = false;
          this._actualizarBotonCargarMas();
          return;
        }
        usersData = ordenados.slice(inicio, inicio + 20).map(u => ({ ...u }));
        hasMore = inicio + 20 < ordenados.length;
        this.usersPagination.hasMore = hasMore;
      } else {
        let query = firebaseServices.db.collection('users')
          .orderBy('username_lowercase')
          .limit(20);

        if (this.usersPagination.lastDoc && !reset) {
          query = query.startAfter(this.usersPagination.lastDoc);
        }

        const snapshot = await query.get();
        if (snapshot.empty) {
          if (reset) {
            await Utils.esperarAnimacion(container);
            container.innerHTML = '<p style="text-align:center; padding:40px; color: var(--text-secondary);">No hay usuarios</p>';
          } else {
            this.usersPagination.hasMore = false;
            if (container.innerHTML && !container.innerHTML.includes('No hay más usuarios')) {
              container.innerHTML += '<p style="text-align:center; padding:20px; color: var(--text-secondary);">No hay más usuarios</p>';
            }
          }
          this.usersPagination.loading = false;
          this._actualizarBotonCargarMas();
          return;
        }

        this.usersPagination.lastDoc = snapshot.docs[snapshot.docs.length - 1];
        this.usersPagination.hasMore = snapshot.docs.length === 20;
        hasMore = this.usersPagination.hasMore;

        usersData = snapshot.docs.map(doc => {
          const user = doc.data();
          return { uid: doc.id, ...user };
        });
      }

      if (!modoCompleto) await Admin._adjuntarEmails(usersData);
      if (reset && !silencioso) await Utils.esperarAnimacion(container);

      const usuariosVistos = JSON.parse(localStorage.getItem('admin_usuarios_vistos') || '[]');
      let usersDataProcessed = usersData.map(u => {
        const user = u;
        const uid = u.uid;
        const username = Utils.capitalizeUsername(user.username) || '?';
        const email = Utils.escapeHTML(user.email || '?');
        const premium = this._esPremiumReal(user) ? 'SÍ' : 'NO';
        const expires = user.expires ? new Date(user.expires).toLocaleDateString() : '-';
        const calculos = user.calculosMes || 0;
        const created = user.created ? new Date(user.created).toLocaleDateString() : '-';
        const esNuevo = !usuariosVistos.includes(uid) && 
                       (user.created && new Date(user.created) > new Date(Date.now() - 7*24*60*60*1000));
        return { uid, username, email, premium, expires, calculos, created, esNuevo, user };
      });

      if (this.filtrosActuales.premium !== 'all') {
        const isPremium = this.filtrosActuales.premium === 'true';
        usersDataProcessed = usersDataProcessed.filter(u => this._esPremiumReal(u.user) === isPremium);
      }

      if (this.filtrosActuales.from) {
        const fromDate = new Date(this.filtrosActuales.from);
        fromDate.setHours(0,0,0,0);
        usersDataProcessed = usersDataProcessed.filter(u => {
          if (!u.user.created) return false;
          return new Date(u.user.created) >= fromDate;
        });
      }
      if (this.filtrosActuales.to) {
        const toDate = new Date(this.filtrosActuales.to);
        toDate.setHours(23,59,59,999);
        usersDataProcessed = usersDataProcessed.filter(u => {
          if (!u.user.created) return false;
          return new Date(u.user.created) <= toDate;
        });
      }

      if (this.filtrosActuales.sort === 'created') {
        usersDataProcessed.sort((a, b) => new Date(b.user.created) - new Date(a.user.created));
      } else if (this.filtrosActuales.sort === 'premium') {
        usersDataProcessed.sort((a, b) => (this._esPremiumReal(b.user) ? 1 : 0) - (this._esPremiumReal(a.user) ? 1 : 0));
      } else {
        usersDataProcessed.sort((a, b) => a.username.localeCompare(b.username));
      }

      if (modoCompleto) {
        this._resultadosLocales = usersDataProcessed;
        this._localMostrados = silencioso ? Math.max(50, this._localMostrados || 50) : 50;
        this._renderLocal();
        this.usersPagination.loading = false;
        return;
      }

      this.renderUsersList(usersDataProcessed);
      this.usersPagination.hasMore = hasMore;

      if (!reset) {
        const listContainer = document.getElementById('adminUsersList');
        if (listContainer) {
          listContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

    } catch (error) {
      console.error('Error cargando usuarios:', error);
      if (reset) {
        container.innerHTML = '<p style="text-align:center; padding:40px; color: var(--zone-5);">Error al cargar usuarios. Revisa la consola.</p>';
      } else {
        if (container.innerHTML && !container.innerHTML.includes('Error al cargar más')) {
          container.innerHTML += '<p style="text-align:center; padding:20px; color: var(--zone-5);">Error al cargar más usuarios.</p>';
        }
      }
    } finally {
      this.usersPagination.loading = false;
      this._actualizarBotonCargarMas();
    }
  },

  // ============================================================
  // USUARIOS EN VIVO (solo cuenta admin). Un listener sobre `users` mantiene en memoria TODOS los usuarios: su primer
  // snapshot es la descarga completa (una vez) y después cada alta, baja o cambio llega al momento (una lectura por
  // documento cambiado). De ahí salen la LISTA de usuarios (con búsqueda y filtros) y los CONTADORES del Dashboard
  // (total, premium, nuevos 7 días), sin consultas de recuento. Sin cambios no se lee nada y se ve lo que hay en memoria.
  // Si el canal en vivo falla, todo sigue funcionando con las lecturas de siempre. Se cierra al cerrar sesión.
  // ============================================================
  _usuariosLive: false,
  _usuariosListenerUnsub: null,
  _usuariosMapa: null,
  _usuariosPrimeraPromesa: null,
  _usuariosPrimeraResolve: null,
  _usuariosRepintarTimer: null,
  _emailsCache: null,

  _usuariosActualizarCache() {
    this._todosUsuariosCache = { data: Array.from(this._usuariosMapa.values()), ts: Date.now() };
  },

  _invalidarCacheUsuarios() {
    if (this._usuariosLive && this._usuariosMapa) this._usuariosActualizarCache();
    else this._todosUsuariosCache = null;
  },

  _esperarPrimeraUsuarios() {
    if (this._usuariosLive) return Promise.resolve();
    if (!this._usuariosPrimeraPromesa) {
      this._usuariosPrimeraPromesa = new Promise(resolve => {
        this._usuariosPrimeraResolve = resolve;
        setTimeout(resolve, 9000); // red de seguridad: si el canal en vivo está bloqueado, se sigue con la lectura normal
      });
    }
    return this._usuariosPrimeraPromesa;
  },

  _iniciarListenerUsuarios() {
    if (!AppState.isAdmin || this._usuariosListenerUnsub) return;
    this._usuariosListenerUnsub = firebaseServices.db.collection('users')
      .onSnapshot({ includeMetadataChanges: true }, (snapshot) => {
        // Primer aviso parcial desde la caché en memoria: se espera al del servidor.
        if (!this._usuariosLive && snapshot.metadata.fromCache && navigator.onLine) return;

        if (!this._usuariosLive) {
          this._usuariosMapa = new Map();
          snapshot.docs.forEach(doc => this._usuariosMapa.set(doc.id, { uid: doc.id, ...doc.data() }));
          this._usuariosLive = true;
          this._usuariosActualizarCache();
          if (this._usuariosPrimeraResolve) this._usuariosPrimeraResolve();
          this._actualizarContadoresEnVivo();
          return;
        }

        let cambio = false;
        snapshot.docChanges().forEach(change => {
          if (change.type === 'removed') {
            if (this._usuariosMapa.delete(change.doc.id)) cambio = true;
          } else {
            this._usuariosMapa.set(change.doc.id, { uid: change.doc.id, ...change.doc.data() });
            cambio = true;
          }
        });
        if (!cambio) return;
        this._usuariosActualizarCache();
        this._actualizarContadoresEnVivo();
        clearTimeout(this._usuariosRepintarTimer);
        this._usuariosRepintarTimer = setTimeout(() => this._repintarUsuariosEnVivo(), 250);
      }, (error) => {
        console.warn('Listener de usuarios del admin:', error);
        this._usuariosLive = false;
        this._usuariosListenerUnsub = null;
      });
  },

  _detenerListenerUsuarios() {
    if (this._usuariosListenerUnsub) {
      try { this._usuariosListenerUnsub(); } catch (e) {}
      this._usuariosListenerUnsub = null;
    }
    clearTimeout(this._usuariosRepintarTimer);
    this._usuariosLive = false;
    this._usuariosMapa = null;
    this._usuariosPrimeraPromesa = null;
    this._usuariosPrimeraResolve = null;
    this._emailsCache = null;
  },

  // Total / premium real / nuevos de 7 días, calculados con los mismos criterios que las consultas de recuento de antes.
  _actualizarContadoresEnVivo() {
    if (!this._usuariosLive || !this._usuariosMapa) return;
    const datos = Array.from(this._usuariosMapa.values());
    const desde = new Date();
    desde.setDate(desde.getDate() - 7);
    const desdeISO = desde.toISOString();
    const totalUsers = datos.length;
    const premiumUsers = datos.filter(u => this._esPremiumReal(u)).length;
    const newUsers = datos.filter(u => u.created && u.created >= desdeISO).length;
    this._statsCache = { totalUsers, premiumUsers, newUsers };
    try { localStorage.setItem('ri5_admin_stats', JSON.stringify(this._statsCache)); } catch (e) {}
    const elTotal = document.getElementById('statTotalUsers');
    const elPremium = document.getElementById('statPremiumUsers');
    const elNew = document.getElementById('statNewUsers');
    if (elTotal) elTotal.textContent = totalUsers;
    if (elPremium) elPremium.textContent = premiumUsers;
    if (elNew) elNew.textContent = newUsers;
  },

  // Repinta la lista si está a la vista, sin animación y conservando la página, el «cargar más» y los usuarios desplegados.
  async _repintarUsuariosEnVivo() {
    const cont = document.getElementById('adminUsersList');
    if (!cont || !cont.offsetParent) return; // oculta: se pintará al entrar, ya con los datos al día
    if (this.usersPagination.loading) {
      clearTimeout(this._usuariosRepintarTimer);
      this._usuariosRepintarTimer = setTimeout(() => this._repintarUsuariosEnVivo(), 400);
      return;
    }
    const abiertos = Array.from(cont.querySelectorAll('.usuario-item.abierto')).map(el => el.dataset.uid);
    await this.cargarUsuarios(true, true);
    abiertos.forEach(uid => {
      const el = cont.querySelector('.usuario-item[data-uid="' + uid + '"]');
      if (el) el.classList.add('abierto');
    });
  },

  // Trae TODOS los usuarios (de 500 en 500, por ID para no perder ninguno
  // aunque le falte username_lowercase) y los guarda 30 s en memoria, así
  // escribir en el buscador no vuelve a leer toda la colección en cada letra.
  async _obtenerTodosUsuarios(forzar = false) {
    if (this._usuariosLive && this._todosUsuariosCache) return this._todosUsuariosCache.data;
    const c = this._todosUsuariosCache;
    if (!forzar && c && Date.now() - c.ts < 30000) return c.data;
    if (!forzar && this._todosUsuariosPromesa) return this._todosUsuariosPromesa;
    this._todosUsuariosPromesa = (async () => {
      const data = [];
      let last = null;
      for (let guard = 0; guard < 200; guard++) {
        let q = firebaseServices.db.collection('users')
          .orderBy(firebaseServices.FieldPath.documentId()).limit(500);
        if (last) q = q.startAfter(last);
        const snap = await q.get();
        snap.forEach(d => data.push({ uid: d.id, ...d.data() }));
        if (snap.size < 500) break;
        last = snap.docs[snap.docs.length - 1];
      }
      this._todosUsuariosCache = { data, ts: Date.now() };
      return data;
    })();
    try { return await this._todosUsuariosPromesa; }
    finally { this._todosUsuariosPromesa = null; }
  },

  _renderLocal() {
    const container = document.getElementById('adminUsersList');
    if (!container) return;
    const lista = this._resultadosLocales || [];
    if (!lista.length) {
      container.innerHTML = '<p style="text-align:center; padding:40px; color: var(--text-secondary);">No hay usuarios que coincidan con la búsqueda o los filtros</p>';
      this.usersPagination.hasMore = false;
    } else {
      this.renderUsersList(lista.slice(0, this._localMostrados));
      this.usersPagination.hasMore = lista.length > this._localMostrados;
    }
    this._actualizarBotonCargarMas();
  },

  _actualizarBotonCargarMas() {
    const loadMoreBtn = document.getElementById('loadMoreUsersBtn');
    if (loadMoreBtn) {
      loadMoreBtn.style.display = this.usersPagination.hasMore ? 'block' : 'none';
    }
  },

  renderUsersList(usersData) {
    const container = document.getElementById('adminUsersList');
    if (!container) return;
    
    let html = '';
    for (const u of usersData) {
      const premiumBadge = u.premium === 'SÍ' 
        ? '<span class="usuario-premium-badge">PREMIUM</span>' 
        : '<span class="usuario-premium-badge normal">STANDARD</span>';
      html += `
        <div class="usuario-item ${u.esNuevo ? 'nuevo' : ''}" data-uid="${u.uid}">
          <div class="usuario-header" data-uid="${u.uid}">
            <span class="usuario-nombre">${Utils.escapeHTML(u.username)}</span>
            ${u.esNuevo ? '<span class="usuario-badge">NUEVO</span>' : ''}
          </div>
          <div style="margin:4px 0 6px; display:flex; gap:8px 18px; flex-wrap:wrap; align-items:center; justify-content:center;">
            ${premiumBadge}
            <span style="font-size:12px; color:var(--text-secondary);">📅 ${u.created}</span>
            <span style="font-size:12px; color:var(--text-secondary);">📊 ${u.calculos} calc</span>
          </div>
          <div class="usuario-detalle">
            <div class="usuario-info">
              <div class="info-item"><span class="info-label">Premium</span><span class="info-value">${u.premium}</span></div>
              <div class="info-item"><span class="info-label">Expira</span><span class="info-value">${u.expires}</span></div>
              <div class="info-item"><span class="info-label">Cálculos</span><span class="info-value">${u.calculos}</span></div>
              <div class="info-item"><span class="info-label">Registro</span><span class="info-value">${u.created}</span></div>
            </div>
            <div class="usuario-acciones">
              <button class="ver-perfil-btn" data-uid="${u.uid}">VER</button>
              <button class="mensaje-usuario-btn" data-uid="${u.uid}" data-username="${Utils.escapeHTML(u.username)}">MENSAJE</button>
              <button class="premium-usuario-btn" data-uid="${u.uid}" data-username="${Utils.escapeHTML(u.username)}" data-premium="${u.user.premium}" data-expires="${u.user.expires || ''}">PREMIUM</button>
              <button class="entrenador-usuario-btn" data-uid="${u.uid}" data-username="${Utils.escapeHTML(u.username)}" data-entrenador="${!!u.user.isTrainer}" data-max-alumnos="${u.user.maxAlumnos ?? ''}" style="${u.user.isTrainer ? 'border-color:var(--gold); color:var(--gold);' : ''}">${u.user.isTrainer ? `ENTRENADOR (${(u.user.alumnosAceptados || []).length}${u.user.maxAlumnos != null ? '/' + u.user.maxAlumnos : ''})` : 'HACER ENTRENADOR'}</button>
              <button class="eliminar-usuario-btn" data-uid="${u.uid}" data-username="${Utils.escapeHTML(u.username)}">ELIMINAR</button>
            </div>
          </div>
        </div>
      `;
    }
    
    container.innerHTML = html;
    
    container.querySelectorAll('.ver-perfil-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.uid;
        Admin.verPerfil(uid);
      });
    });
    container.querySelectorAll('.mensaje-usuario-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.uid;
        const username = btn.dataset.username;
        Admin.abrirMensajeUsuario(uid, username);
      });
    });
    container.querySelectorAll('.premium-usuario-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.uid;
        const username = btn.dataset.username;
        const esPremium = btn.dataset.premium === 'true';
        const expires = btn.dataset.expires;
        Admin.abrirModalPremium(uid, username, esPremium, expires);
      });
    });
    container.querySelectorAll('.entrenador-usuario-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.uid;
        const username = btn.dataset.username;
        const esEntrenador = btn.dataset.entrenador === 'true';
        const maxAlumnos = btn.dataset.maxAlumnos;
        Admin.abrirModalEntrenador(uid, username, esEntrenador, maxAlumnos === '' ? null : parseInt(maxAlumnos, 10));
      });
    });
    container.querySelectorAll('.eliminar-usuario-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const uid = btn.dataset.uid;
        const username = btn.dataset.username;
        Admin.eliminarUsuario(uid, username);
      });
    });
    
    container.querySelectorAll('.usuario-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        Admin.toggleUsuario(item, item.dataset.uid);
      });
    });
    
    this._actualizarBotonCargarMas();
  },

  toggleUsuario(element, uid) {
    if (!element) return;
    element.classList.toggle('abierto');

    if (element.classList.contains('nuevo')) {
      const usuariosVistos = JSON.parse(localStorage.getItem('admin_usuarios_vistos') || '[]');
      if (!usuariosVistos.includes(uid)) {
        usuariosVistos.push(uid);
        localStorage.setItem('admin_usuarios_vistos', JSON.stringify(usuariosVistos));
      }
      element.classList.remove('nuevo');
      const badge = element.querySelector('.usuario-badge');
      if (badge) badge.remove();
    }
  },

  cargarMasUsuarios() {
    if (this._modoLocal) {
      this._localMostrados += 50;
      this._renderLocal();
      return;
    }
    if (this.usersPagination.hasMore && !this.usersPagination.loading) {
      this.cargarUsuarios(false);
    } else if (!this.usersPagination.hasMore) {
      Utils.showToast('No hay más usuarios para cargar', 'info');
    }
  },

  buscarUsuarios: Utils.debounce(function() { 
    const searchEl = document.getElementById('adminUserSearch2');
    if (searchEl) {
      document.getElementById('adminUserSearch').value = searchEl.value;
    }
    Admin.usersPagination.lastDoc = null;
    Admin.usersPagination.hasMore = true;
    Admin.cargarUsuarios(true); 
  }, 300),

  async verPerfil(uid) {
    if (!AppState.isAdmin || !uid) return;
    try {
      const cacheKey = `profile_${uid}`;
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        try {
          const { data, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < 30000) {
            this._renderProfile(uid, data.userData, data.gam, data.entrenos);
            return;
          }
        } catch (e) {}
      }

      const [userDoc, gam, entrenosSnapshot] = await Promise.all([
        firebaseServices.db.collection('users').doc(uid).get(),
        Gamification.getData(uid),
        firebaseServices.db.collection('globalFeed')
          .where('userId', '==', uid)
          .orderBy('timestamp', 'desc')
          .limit(5)
          .get()
      ]);

      if (!userDoc.exists) {
        Utils.showToast('Usuario no encontrado', 'error');
        return;
      }

      const userData = userDoc.data();
      userData.email = await Admin._emailPrivado(uid);
      const entrenos = entrenosSnapshot;

      const cacheData = {
        userData,
        gam,
        entrenos: entrenos.docs.map(d => ({ id: d.id, ...d.data() }))
      };
      sessionStorage.setItem(cacheKey, JSON.stringify({ data: cacheData, timestamp: Date.now() }));

      this._renderProfile(uid, userData, gam, entrenos);

    } catch (error) {
      console.error('Error viendo perfil:', error);
      Utils.showToast('Error al cargar perfil', 'error');
    }
  },

  // El campo «Premium» de la ficha mostraba el flag crudo (`data.premium`): un usuario con el premium ya caducado
  // (flag aún en true porque solo se limpia cuando vuelve a iniciar sesión, ver auth.js) salía como «Sí» aquí
  // mientras en la tarjeta y en las listas salía como STANDARD / sin ⭐. Ahora usa el mismo criterio que ellas.
  _renderProfile(uid, data, gam, entrenos) {
    const html = `
      <div class="admin-modal-grid">
        <div class="item"><div class="label">Usuario</div><div class="value">${Utils.escapeHTML(data.username)}</div></div>
        <div class="item"><div class="label">Email</div><div class="value" style="font-size:14px;">${Utils.escapeHTML(data.email)}</div></div>
        <div class="item"><div class="label">Premium</div><div class="value">${this._esPremiumReal(data) ? (data.expires ? '✅ Sí' : '✅ Sí (sin fecha de caducidad)') : (data.premium === true ? '⌛ Caducado' : '❌ No')}</div></div>
        <div class="item"><div class="label">Expira</div><div class="value">${data.expires ? new Date(data.expires).toLocaleDateString() : '-'}</div></div>
        <div class="item"><div class="label">Registro</div><div class="value">${data.created ? new Date(data.created).toLocaleDateString() : '-'}</div></div>
        <div class="item"><div class="label">Último login</div><div class="value">${data.lastLogin ? new Date(data.lastLogin.toDate()).toLocaleString() : '-'}</div></div>
        <div class="item"><div class="label">Nivel</div><div class="value">${gam?.level || 1}</div></div>
        <div class="item"><div class="label">Distancia total</div><div class="value">${gam?.totalDistance?.toFixed(1) || '0'} km</div></div>
      </div>
      <div class="admin-modal-entrenos">
        <h4>📋 Últimos entrenamientos</h4>
        ${entrenos.empty ? '<p style="color:var(--text-secondary);">Sin entrenamientos</p>' : 
          entrenos.docs.map(d => `
            <div class="entreno-item">${d.data().trainingType || 'Sesión'} · ${d.data().distancia?.toFixed(2) || '0'} km · ${d.data().duration || '?'} min</div>
          `).join('')}
      </div>
    `;
    document.getElementById('adminModalContent').innerHTML = html;
    document.getElementById('adminModalTitle').textContent = `👤 ${Utils.capitalizeUsername(data.username)}`;
    const modal = document.getElementById('adminUserModal');
    // 🔧 FIX parpadeo: si se abre encima de una lista (p. ej. «Nuevos»), el fundido de entrada del
    // modal (opacidad 0 -> 1) dejaba ver un instante la lista de detrás. Sobre la lista aparece
    // directo, sin fundido; abierto solo (sin lista debajo) conserva el fundido de siempre.
    const sobreLista = document.getElementById('adminListModal')?.style.display === 'flex';
    modal.style.animation = sobreLista ? 'none' : '';
    modal.style.transition = sobreLista ? 'none' : '';
    modal.classList.add('active');
    modal.style.zIndex = '100002';
    // 🔥 FIX: se reseteaba el scroll de .admin-modal-content (la caja
    // exterior), pero desde el fix del botón CERRAR fijo esa caja ya NO
    // hace scroll -- el que de verdad se desplaza es #adminModalContent
    // (el div interior). Sin este cambio, al reabrir el modal con otro
    // usuario se veía todavía desplazado donde se había dejado la vez
    // anterior.
    const contenido = document.getElementById('adminModalContent');
    if (contenido) contenido.scrollTop = 0;
  },

  cerrarModalUsuario() {
    const modal = document.getElementById('adminUserModal');
    const contenido = document.getElementById('adminModalContent');
    if (contenido) contenido.scrollTop = 0;
    modal?.classList.remove('active');
  },

  async mostrarUsuariosPorFiltro(tipo) {
    const modal = document.getElementById('adminListModal');
    const title = document.getElementById('adminListModalTitle');
    const content = document.getElementById('adminListModalContent');
    if (!modal || !title || !content) return;
    if (this._cargandoLista) return;   // doble toque mientras carga: ignorar
    this._cargandoLista = true;

    let usuarios = [];
    let titulo = '';
    let htmlContent = '';

    Utils.showLoading();

    try {
      switch (tipo) {
        case 'total':
          titulo = '👥 Todos los usuarios';
          const totalDocs = await this._leerConsultaCompleta(
            firebaseServices.db.collection('users').orderBy('username_lowercase')
          );
          usuarios = totalDocs.map(doc => ({ uid: doc.id, ...doc.data() }));
          break;

        case 'premium':
          titulo = '⭐ Usuarios Premium';
          const premiumDocs = await this._leerConsultaCompleta(
            firebaseServices.db.collection('users')
              .where('premium', '==', true)
              .orderBy('username_lowercase')
          );
          // La consulta de Firestore solo mira el flag `premium == true`; un usuario cuyo premium ya caducó
          // (fecha `expires` pasada) conserva el flag hasta que vuelve a iniciar sesión (ahí se pone a false,
          // ver auth.js). Sin este filtro aparecía en la lista aunque el contador de la tarjeta ya no lo contara
          // y aunque en las otras listas no llevara ⭐. Mismo criterio que el contador y que la ⭐: premium vigente.
          usuarios = premiumDocs
            .map(doc => ({ uid: doc.id, ...doc.data() }))
            .filter(u => this._esPremiumReal(u));
          // Los entrenadores son premium por defecto aunque no tengan el flag.
          const trainerSnap = await firebaseServices.db.collection('users').where('isTrainer', '==', true).get();
          const yaEstan = new Set(usuarios.map(u => u.uid));
          trainerSnap.forEach(d => { if (!yaEstan.has(d.id)) usuarios.push({ uid: d.id, ...d.data() }); });
          usuarios.sort((x, y) => (x.username_lowercase || x.username || '').localeCompare(y.username_lowercase || y.username || ''));
          break;

        case 'new':
          titulo = '🆕 Usuarios nuevos (últimos 7 días)';
          const fecha = new Date();
          fecha.setDate(fecha.getDate() - 7);
          const fechaStr = fecha.toISOString();
          const newDocs = await this._leerConsultaCompleta(
            firebaseServices.db.collection('users')
              .where('created', '>=', fechaStr)
              .orderBy('created', 'desc')
          );
          usuarios = newDocs.map(doc => ({ uid: doc.id, ...doc.data() }));
          break;

        case 'sessions':
          titulo = '🏃 Usuarios con sesiones hoy';
          const hoy = new Date();
          hoy.setHours(0,0,0,0);
          const manana = new Date(hoy);
          manana.setDate(manana.getDate() + 1);
          // 🔥 FIX: .select() no existe en el SDK cliente de Firebase (solo
          // en el Admin SDK, para Node.js) -- aquí se estaba usando
          // firebase-firestore.js 8.10.1 (ver index.html), así que
          // sessionsSnap.select('userId') lanzaba un TypeError ANTES de
          // llegar siquiera a pedir los datos, y el catch de más abajo lo
          // convertía en "Error al cargar la lista" cada vez que se pulsaba
          // esta tarjeta -- aunque la propia tarjeta mostrara bien el "7"
          // (ese número sale de iniciarEscuchaSesionesHoy, una consulta
          // distinta que nunca usó .select()). Sin field-mask: se piden los
          // documentos completos, igual que en el resto del admin.
          const sessionsSnap = await firebaseServices.db.collection('globalFeed')
            .where('timestamp', '>=', firebaseServices.Timestamp.fromDate(hoy))
            .where('timestamp', '<', firebaseServices.Timestamp.fromDate(manana))
            .get();
          // 🔥 FIX: se descartan valores vacíos/undefined antes de armar el
          // 'in' -- un solo globalFeed sin userId (dato antiguo o corrupto)
          // metía `undefined` en el array y Firestore rechaza esa consulta
          // entera con una excepción, tirando abajo TODA la lista aunque el
          // resto de usuarios sí fueran válidos.
          const userIds = [...new Set(sessionsSnap.docs.map(doc => doc.data().userId).filter(Boolean))];
          if (userIds.length === 0) {
            usuarios = [];
          } else {
            const userPromises = [];
            for (let i = 0; i < userIds.length; i += 10) {
              const batch = userIds.slice(i, i + 10);
              userPromises.push(
                firebaseServices.db.collection('users')
                  // 🔥 FIX: firebaseServices.FieldPath.documentId() en vez
                  // del string suelto '__name__' -- es la forma oficial y
                  // documentada de filtrar/orderar por ID de documento en
                  // el SDK cliente de Firebase (ver firebase-config.js).
                  .where(firebaseServices.FieldPath.documentId(), 'in', batch)
                  .get()
              );
            }
            const userSnaps = await Promise.all(userPromises);
            usuarios = userSnaps.flatMap(snap => snap.docs.map(doc => ({ uid: doc.id, ...doc.data() })));
          }
          break;

        default:
          Utils.showToast('Filtro no válido', 'error');
          await Utils.hideLoading();
          this._cargandoLista = false;
          return;
      }

      await Admin._adjuntarEmails(usuarios);

      if (usuarios.length === 0) {
        htmlContent = '<p style="text-align:center; padding:20px; color:var(--text-secondary);">No hay usuarios en este grupo</p>';
      } else {
        let html = '<div style="display:flex; flex-direction:column; gap:8px;" onclick="event.stopPropagation();">';
        for (const user of usuarios) {
          const username = Utils.capitalizeUsername(user.username) || 'Usuario';
          const email = Utils.escapeHTML(user.email || '');
          // En la lista Premium todos lo son: la ⭐ solo se pone en las demás listas
          const premium = (tipo !== 'premium' && this._esPremiumReal(user)) ? '⭐' : '';
          html += `
            <div class="admin-lista-fila" onclick="event.stopPropagation(); Admin.verPerfil('${user.uid}')">
              <div class="admin-lista-datos">
                <div class="admin-lista-nombre">${Utils.escapeHTML(username)} ${premium}</div>
                <div class="admin-lista-email">${email}</div>
              </div>
              <span class="admin-lista-ver">VER</span>
            </div>
          `;
        }
        html += '</div>';
        htmlContent = html;
      }

    } catch (error) {
      console.error('Error al cargar lista de usuarios:', error);
      // 🔥 FIX: antes se mostraba siempre el mismo texto genérico
      // ("Error al cargar la lista"), así que cualquier fallo -- fuera cual
      // fuera la causa real -- se veía exactamente igual. Como este modal
      // solo lo ve el admin, no hay problema en enseñar aquí el mensaje de
      // error real (error.message): la próxima vez que algo falle se podrá
      // diagnosticar directamente desde el móvil, sin tener que abrir la
      // consola del navegador.
      htmlContent = `<p style="text-align:center; padding:20px; color:var(--zone-5);">Error al cargar la lista<br><span style="font-size:12px; opacity:0.8;">${Utils.escapeHTML(error.message || String(error))}</span></p>`;
      titulo = titulo || '⚠️ Error';
    }

    await Utils.hideLoading();

    content.innerHTML = htmlContent;
    title.textContent = titulo;
    // 🔧 FIX parpadeo: la pantalla de carga se quita justo antes de abrir este
    // modal, y como el modal entraba con fundido (de transparente a visible)
    // se veía un instante la pantalla de detrás y luego el modal "abriéndose
    // otra vez". Aquí el modal sustituye a la carga en el mismo fotograma, así
    // que aparece directo, sin fundido.
    modal.style.animation = 'none';
    modal.style.transition = 'none';
    modal.style.display = 'flex';
    modal.style.zIndex = '100001';
    content.scrollTop = 0;
    this._cargandoLista = false;
  },

  cerrarListModal() {
    const content = document.getElementById('adminListModalContent');
    if (content) content.scrollTop = 0;
    document.getElementById('adminListModal').style.display = 'none';
  },

  async abrirMensajeUsuario(uid, username) {
    const texto = await Utils.promptModal(`✉️ MENSAJE PARA ${username.toUpperCase()}`, {
      label: 'Mensaje', placeholder: 'Escribe tu mensaje…', textarea: true, maxLength: 1000
    });
    if (texto && texto.trim()) {
      this.enviarMensajeSoporteAdmin(uid, texto.trim());
    }
  },

  // 🔥 v4.55: helpers genéricos para borrar/actualizar muchos documentos
  // en lotes (Firestore permite hasta 500 operaciones por batch; se usa
  // 400 por margen de seguridad). Los usa eliminarUsuario() para purgar
  // TODO rastro del usuario en Firestore, no solo sus propias
  // subcolecciones.
  async _borrarRefsEnLotes(refs) {
    const CHUNK = 400;
    for (let i = 0; i < refs.length; i += CHUNK) {
      const batch = firebaseServices.db.batch();
      refs.slice(i, i + CHUNK).forEach(ref => batch.delete(ref));
      await batch.commit();
    }
  },

  async _actualizarRefsEnLotes(refs, datosPorRef) {
    const CHUNK = 400;
    for (let i = 0; i < refs.length; i += CHUNK) {
      const batch = firebaseServices.db.batch();
      refs.slice(i, i + CHUNK).forEach(ref => batch.update(ref, datosPorRef(ref)));
      await batch.commit();
    }
  },

  async _borrarSubcoleccionUsuario(uid, nombre) {
    const snap = await firebaseServices.db.collection('users').doc(uid).collection(nombre).get();
    await this._borrarRefsEnLotes(snap.docs.map(d => d.ref));
    return snap.size;
  },

  async _borrarColeccionPorCampo(coleccion, campo, valor) {
    const snap = await firebaseServices.db.collection(coleccion).where(campo, '==', valor).get();
    await this._borrarRefsEnLotes(snap.docs.map(d => d.ref));
    return snap.size;
  },

  async eliminarUsuario(uid, username) {
    if (!AppState.isAdmin || !uid) return;
    const confirmado = await Utils.confirm(
      'ELIMINAR USUARIO POR COMPLETO',
      `¿Eliminar PERMANENTEMENTE a "${username}"?\n\nSe borrará todo su rastro en Firestore: perfil, historial, planes, cálculos, entrenamientos GPS, pasaporte, publicaciones (y los "me gusta" que dio en publicaciones de otros), mensajes de soporte, solicitudes de amistad, conversaciones, invitaciones de sesión, grupos que creó, su foto de perfil, su nombre de usuario (queda libre), su correo y su perfil social, y sus solicitudes de entrenador. También se le quita de las listas de amigos, alumnos y entrenadores de los demás.\n\n💶 Se CONSERVAN sus datos de referidos (código, invitaciones y comisiones) para poder seguir pagando lo que generó.\n\n⚠️ La cuenta de acceso (Firebase Authentication) NO se borra desde aquí -- hay que borrarla aparte a mano en la consola de Firebase (Authentication > buscar el usuario > eliminar), o mientras exista podría volver a crear su perfil si vuelve a iniciar sesión.\n\nEsta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    Utils.showLoading();
    const db = firebaseServices.db;
    const userRef = db.collection('users').doc(uid);
    const avisos = [];

    try {
      // Subcolecciones propias del usuario
      for (const sub of ['historial', 'planes', 'calculos', 'gps_tracks', 'mensajes', 'cargas']) {
        try { await this._borrarSubcoleccionUsuario(uid, sub); }
        catch (e) { avisos.push(`subcolección ${sub}`); console.warn(`No se pudo borrar ${sub}:`, e); }
      }

      try { await db.collection('gamification').doc(uid).delete(); }
      catch (e) { avisos.push('gamificación'); console.warn('No se pudo borrar gamificación:', e); }

      // Publicaciones propias del Muro
      try { await this._borrarColeccionPorCampo('globalFeed', 'userId', uid); }
      catch (e) { avisos.push('publicaciones'); console.warn('No se pudieron borrar publicaciones:', e); }

      // Mensajes de soporte (colección global para el admin)
      try {
        await this._borrarColeccionPorCampo('soporteMensajes', 'fromUid', uid);
        await this._borrarColeccionPorCampo('soporteMensajes', 'toUid', uid);
      } catch (e) { avisos.push('mensajes de soporte'); console.warn('No se pudieron borrar mensajes de soporte:', e); }

      // Solicitudes de amistad enviadas/recibidas
      try {
        await this._borrarColeccionPorCampo('friendRequests', 'from', uid);
        await this._borrarColeccionPorCampo('friendRequests', 'to', uid);
      } catch (e) { avisos.push('solicitudes de amistad'); console.warn('No se pudieron borrar solicitudes de amistad:', e); }

      // Conversaciones (chat de amigos) donde participaba
      try {
        const convSnap = await db.collection('conversations').where('participants', 'array-contains', uid).get();
        await this._borrarRefsEnLotes(convSnap.docs.map(d => d.ref));
      } catch (e) { avisos.push('conversaciones'); console.warn('No se pudieron borrar conversaciones:', e); }

      // Invitaciones de sesión enviadas/recibidas
      try {
        await this._borrarColeccionPorCampo('sessionInvites', 'fromUid', uid);
        await this._borrarColeccionPorCampo('sessionInvites', 'toUid', uid);
      } catch (e) { avisos.push('invitaciones de sesión'); console.warn('No se pudieron borrar invitaciones de sesión:', e); }

      // Grupos de sesión que creó
      try { await this._borrarColeccionPorCampo('sessionGroups', 'createdBy', uid); }
      catch (e) { avisos.push('grupos creados'); console.warn('No se pudieron borrar grupos creados:', e); }

      // Grupos de sesión ajenos donde era miembro -- se le quita de la
      // lista en vez de borrar el grupo entero (que sigue siendo de otros).
      try {
        const gruposSnap = await db.collection('sessionGroups').where('members', 'array-contains', uid).get();
        await this._actualizarRefsEnLotes(gruposSnap.docs.map(d => d.ref), () => ({
          members: firebaseServices.FieldValue.arrayRemove(uid)
        }));
      } catch (e) { avisos.push('membresía de grupos'); console.warn('No se pudo quitar de grupos ajenos:', e); }

      // "Me gusta" que dio en publicaciones AJENAS -- se le quita del
      // array `likes` y se descuenta el contador, en vez de dejar un like
      // fantasma de una cuenta que ya no existe.
      try {
        const likesSnap = await db.collection('globalFeed').where('likes', 'array-contains', uid).get();
        await this._actualizarRefsEnLotes(likesSnap.docs.map(d => d.ref), () => ({
          likes: firebaseServices.FieldValue.arrayRemove(uid),
          likeCount: firebaseServices.FieldValue.increment(-1)
        }));
      } catch (e) { avisos.push('"me gusta" dados'); console.warn('No se pudieron quitar los "me gusta" dados:', e); }

      // Se le quita de la lista de amigos (friendIds) de quien le tuviera
      // añadido -- antes esto solo se limpiaba solo, más tarde, cuando
      // cada amigo abría su propia lista (_limpiarAmigosHuérfanos en
      // friends.js); ahora se hace ya en el momento de borrar.
      try {
        const amigosSnap = await db.collection('users').where('friendIds', 'array-contains', uid).get();
        await this._actualizarRefsEnLotes(amigosSnap.docs.map(d => d.ref), () => ({
          friendIds: firebaseServices.FieldValue.arrayRemove(uid)
        }));
      } catch (e) { avisos.push('listas de amigos ajenas'); console.warn('No se pudo quitar de amigos ajenos:', e); }

      // Nombre de usuario reservado (usernames/{nombre}): se libera para que pueda volver a usarse. Se borra el que corresponde al
      // nombre actual y, por si quedara alguna reserva antigua, cualquier documento de usernames que apunte a este uid.
      try {
        const refsNombre = new Map();
        if (username) refsNombre.set(username, db.collection('usernames').doc(username));
        const porUid = await db.collection('usernames').where('uid', '==', uid).get();
        porUid.docs.forEach(d => refsNombre.set(d.id, d.ref));
        await this._borrarRefsEnLotes(Array.from(refsNombre.values()));
      } catch (e) { avisos.push('nombre de usuario'); console.warn('No se pudo liberar el nombre de usuario:', e); }

      // Correo y prueba de consentimiento (usersPrivate) y perfil social (bio, ciudad, edad)
      try { await db.collection('usersPrivate').doc(uid).delete(); }
      catch (e) { avisos.push('correo (usersPrivate)'); console.warn('No se pudo borrar usersPrivate:', e); }
      try { await db.collection('perfilSocial').doc(uid).delete(); }
      catch (e) { avisos.push('perfil social'); console.warn('No se pudo borrar perfilSocial:', e); }
      try { await db.collection('saludPrivada').doc(uid).delete(); }
      catch (e) { avisos.push('datos de salud'); console.warn('No se pudo borrar saludPrivada:', e); }

      // Solicitudes de entrenador enviadas/recibidas
      try {
        await this._borrarColeccionPorCampo('trainerRequests', 'from', uid);
        await this._borrarColeccionPorCampo('trainerRequests', 'to', uid);
      } catch (e) { avisos.push('solicitudes de entrenador'); console.warn('No se pudieron borrar solicitudes de entrenador:', e); }

      // Se le quita de las listas de alumnos (de sus entrenadores) y de entrenadores (de sus alumnos)
      try {
        const comoAlumno = await db.collection('users').where('alumnosAceptados', 'array-contains', uid).get();
        await this._actualizarRefsEnLotes(comoAlumno.docs.map(d => d.ref), () => ({
          alumnosAceptados: firebaseServices.FieldValue.arrayRemove(uid)
        }));
        const comoEntrenador = await db.collection('users').where('entrenadoresAceptados', 'array-contains', uid).get();
        await this._actualizarRefsEnLotes(comoEntrenador.docs.map(d => d.ref), () => ({
          entrenadoresAceptados: firebaseServices.FieldValue.arrayRemove(uid)
        }));
      } catch (e) { avisos.push('listas de alumnos/entrenadores'); console.warn('No se pudo quitar de alumnos/entrenadores ajenos:', e); }

      // OJO: los referidos (codigosReferido, referidos, comisiones) NO se borran a propósito: el dinero que generó este usuario
      // (o sus invitados) sigue contando y las comisiones pendientes siguen en el panel de Invitaciones para poder pagarlas.

      // Foto de perfil en Storage
      try { await Storage.deleteProfilePicture(uid); }
      catch (e) { avisos.push('foto de perfil'); console.warn('No se pudo borrar la foto de perfil:', e); }

      // Restos de la estructura antigua de mensajes (mensajes/{uid} y
      // mensajes/admin_{uid}), previa a soporteMensajes.
      try { await db.collection('mensajes').doc(uid).delete(); } catch (e) {}
      try { await db.collection('mensajes').doc('admin_' + uid).delete(); } catch (e) {}

      // Documento principal del usuario, el último en borrarse.
      await userRef.delete();

      if (avisos.length > 0) {
        Utils.showToast(`⚠️ Usuario ${username} eliminado, pero hubo problemas con: ${avisos.join(', ')}. Revisa la consola.`, 'warning');
      } else {
        Utils.showToast(`✅ Usuario ${username} eliminado (salvo sus referidos, que se conservan). Recuerda borrar también su cuenta en Firebase Authentication.`, 'success');
      }
      this.cargarUsuarios(true);
      this.cargarEstadisticas();
    } catch (error) {
      console.error('Error eliminando usuario:', error);
      Utils.showToast('Error al eliminar usuario: ' + error.message, 'error');
    } finally {
      Utils.hideLoading();
    }
  },

  // 🔎 Revisa todos los usuarios: deja username_lowercase normalizado (minúsculas y sin tildes, que es lo que usa el registro
  // para detectar nombres repetidos) y muestra los grupos cuyo nombre solo se diferencia en tildes o mayúsculas.
  // No renombra ni borra a nadie: de esos casos decide el admin.
  async revisarNombresParecidos() {
    if (!AppState.isAdmin) return;
    Utils.showLoading();
    let grupos = [], arreglar = [];
    try {
      const snap = await firebaseServices.db.collection('users').get();
      const porNorm = {};
      snap.forEach(d => {
        const u = d.data() || {};
        if (!u.username) return;
        const n = Auth._normalizeString(u.username);
        (porNorm[n] = porNorm[n] || []).push(u.username);
        if (u.username_lowercase !== n) arreglar.push({ ref: d.ref, n });
      });
      grupos = Object.values(porNorm).filter(g => g.length > 1);
      if (arreglar.length) {
        const mapa = new Map(arreglar.map(x => [x.ref.path, x.n]));
        await this._actualizarRefsEnLotes(arreglar.map(x => x.ref), ref => ({ username_lowercase: mapa.get(ref.path) }));
      }
    } catch (e) {
      console.error('Error revisando nombres parecidos:', e);
      Utils.hideLoading();
      Utils.showToast('No se pudo revisar: ' + e.message, 'error');
      return;
    }
    Utils.hideLoading();
    const txt = grupos.length
      ? 'Nombres que solo se diferencian en tildes o mayúsculas:\n\n' + grupos.map(g => '• ' + g.join('  ≈  ')).join('\n') + '\n\nRenombra o elimina uno de cada pareja desde la lista de usuarios.'
      : 'No hay nombres parecidos. Todo correcto.';
    await Utils.confirm('REVISAR NOMBRES PARECIDOS', txt + (arreglar.length ? '\n\n(' + arreglar.length + ' registros normalizados)' : ''));
  },

  // 🧹 Barrido de nombres de usuario reservados (usernames/{nombre}) que ya no están en uso: su usuario fue eliminado, o ese usuario
  // cambió de nombre y la reserva antigua se quedó. Se comprueba contra la lista real de usuarios, se muestra qué se va a borrar
  // y solo se borra tras confirmar. Las reservas de los últimos 10 minutos se respetan (alguien puede estar registrándose ahora).
  // Una cuenta antigua sin reserva la recupera sola al iniciar sesión (Storage.asegurarReservaUsername), así que es seguro.
  async limpiarNombresHuerfanos() {
    if (!AppState.isAdmin) return;
    const db = firebaseServices.db;
    const huerfanos = [];
    Utils.showLoading();
    try {
      const [nombresSnap, usersSnap] = await Promise.all([db.collection('usernames').get(), db.collection('users').get()]);
      const nombrePorUid = {};
      usersSnap.forEach(d => { nombrePorUid[d.id] = String(d.data().username || '').trim().toLowerCase(); });
      const hace10min = Date.now() - 10 * 60 * 1000;
      nombresSnap.forEach(d => {
        const x = d.data() || {};
        const creada = x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : 0;
        if (creada > hace10min) return;
        const actual = x.uid ? nombrePorUid[x.uid] : undefined;
        if (actual === undefined) huerfanos.push({ ref: d.ref, id: d.id, motivo: 'su usuario ya no existe' });
        else if (actual !== String(d.id).trim().toLowerCase()) huerfanos.push({ ref: d.ref, id: d.id, motivo: 'ese usuario ahora se llama de otra forma' });
      });
      var total = nombresSnap.size;
    } catch (e) {
      console.error('Error buscando nombres sin uso:', e);
      Utils.showToast('No se pudieron revisar los nombres: ' + e.message, 'error');
      return;
    } finally {
      Utils.hideLoading();
    }
    if (!huerfanos.length) {
      Utils.showToast(`✅ Los ${total} nombres reservados están en uso. No hay nada que limpiar.`, 'success', 5000);
      return;
    }
    const lista = huerfanos.slice(0, 15).map(h => `• ${h.id} (${h.motivo})`).join('\n') + (huerfanos.length > 15 ? `\n… y ${huerfanos.length - 15} más` : '');
    const ok = await Utils.confirm('LIMPIAR NOMBRES SIN USO', `Hay ${huerfanos.length} nombre${huerfanos.length === 1 ? '' : 's'} reservado${huerfanos.length === 1 ? '' : 's'} sin uso (de ${total} en total):\n\n${lista}\n\nSe liberarán para que cualquiera pueda volver a registrarlos. ¿Borrar?`);
    if (!ok) return;
    Utils.showLoading();
    try {
      await this._borrarRefsEnLotes(huerfanos.map(h => h.ref));
      Utils.showToast(`✅ ${huerfanos.length} nombre${huerfanos.length === 1 ? '' : 's'} liberado${huerfanos.length === 1 ? '' : 's'}`, 'success', 5000);
    } catch (e) {
      console.error('Error liberando nombres:', e);
      Utils.showToast('No se pudieron borrar todos: ' + e.message, 'error');
    } finally {
      Utils.hideLoading();
    }
  },

  abrirModalPremium(uid, username, esPremium, expires) {
    this.currentEditUserId = uid;
    const userEl = document.getElementById('premiumManageUser');
    if (userEl) userEl.innerText = `Editando premium de: ${username}`;

    const statusEl = document.getElementById('premiumManageStatus');
    if (statusEl) statusEl.value = esPremium ? 'true' : 'false';

    const expiryEl = document.getElementById('premiumManageExpiry');
    if (expiryEl) {
      if (expires && expires !== '-') {
        const d = new Date(expires);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        expiryEl.value = `${year}-${month}-${day}`;
      } else {
        const d = new Date();
        d.setMonth(d.getMonth() + 1);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        expiryEl.value = `${year}-${month}-${day}`;
      }
      expiryEl.dispatchEvent(new Event('input')); // actualiza la etiqueta centrada de la fecha
    }

    const pagoEl = document.getElementById('premiumManagePago');
    if (pagoEl) pagoEl.value = '0';
    this._usernameEdit = username;

    // Código de invitación del usuario (referidos): se lee de su ficha
    const codEl = document.getElementById('premiumManageCodigo');
    this._codigoRefOriginal = '';
    if (codEl) {
      codEl.value = '';
      firebaseServices.db.collection('users').doc(uid).get().then(snap => {
        const c = (snap.exists && snap.data().codigoReferido) || '';
        if (this.currentEditUserId === uid) { this._codigoRefOriginal = c; codEl.value = c; }
      }).catch(() => {});
    }

    const modal = document.getElementById('premiumManageModal');
    const overlay = document.getElementById('premiumManageOverlay');
    if (modal) { modal.style.display = 'block'; modal.scrollTop = 0; }
    if (overlay) overlay.style.display = 'block';
  },

  cerrarModalPremium() {
    const modal = document.getElementById('premiumManageModal');
    const overlay = document.getElementById('premiumManageOverlay');
    if (modal) modal.scrollTop = 0;
    if (modal) modal.style.display = 'none';
    if (overlay) overlay.style.display = 'none';
    this.currentEditUserId = null;
  },

  async guardarPremium() {
    if (!this.currentEditUserId) return;

    const statusEl = document.getElementById('premiumManageStatus');
    const expiryEl = document.getElementById('premiumManageExpiry');
    const status = statusEl ? statusEl.value === 'true' : false;
    let expiry = expiryEl ? expiryEl.value : '';

    if (!expiry) {
      const d = new Date();
      d.setMonth(d.getMonth() + 1);
      expiry = d.toISOString();
    } else {
      expiry = new Date(expiry + 'T23:59:59').toISOString();
    }

    const codEl = document.getElementById('premiumManageCodigo');
    const codNuevo = codEl ? codEl.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '') : '';
    const codViejo = this._codigoRefOriginal || '';
    if (codNuevo && !/^[A-Z0-9]{3,12}$/.test(codNuevo)) {
      Utils.showToast('El código debe tener entre 3 y 12 letras o números', 'error');
      return;
    }

    Utils.showLoading();
    try {
      const db = firebaseServices.db;
      const uidEdit = this.currentEditUserId;
      const cambios = { premium: status, expires: expiry };
      const cambiaCodigo = codNuevo !== codViejo;
      if (cambiaCodigo) {
        if (codNuevo) {
          const ya = await db.collection('codigosReferido').doc(codNuevo).get();
          if (ya.exists && ya.data().uid !== uidEdit) {
            Utils.showToast('Ese código ya está asignado a otro usuario', 'error');
            return;
          }
        }
        cambios.codigoReferido = codNuevo ? codNuevo : firebaseServices.FieldValue.delete();
      }
      const batch = db.batch();
      batch.update(db.collection('users').doc(uidEdit), cambios);
      if (cambiaCodigo && codViejo) batch.delete(db.collection('codigosReferido').doc(codViejo));
      if (cambiaCodigo && codNuevo) batch.set(db.collection('codigosReferido').doc(codNuevo), { uid: uidEdit });
      await batch.commit();
      const mesesPago = parseInt((document.getElementById('premiumManagePago') || {}).value || '0', 10) || 0;
      if (mesesPago > 0 && window.Referidos) await Referidos.registrarPago(uidEdit, this._usernameEdit, mesesPago);
      Utils.showToast('✅ Estado premium actualizado', 'success');
      this.cerrarModalPremium();
      this.cargarUsuarios(true);
      this.cargarEstadisticas();
    } catch (error) { 
      console.error('Error actualizando premium:', error); 
      Utils.showToast('Error: ' + error.message, 'error'); 
    } finally { 
      Utils.hideLoading(); 
    }
  },

  // 🔧 Sustituye a la antigua toggleEntrenador (confirm() simple): ahora
  // se abre un modal (mismo patrón que abrirModalPremium) porque hacer
  // entrenador a alguien también implica decidir su límite de atletas
  // (petición del usuario). Sirve igual para editar el límite de un
  // entrenador que ya lo es, sin tener que quitarle y volver a ponerle
  // el rol.
  abrirModalEntrenador(uid, username, esEntrenador, maxAlumnos) {
    this.currentEditUserId = uid;
    const userEl = document.getElementById('entrenadorManageUser');
    if (userEl) userEl.innerText = `Editando entrenador: ${username}`;

    const statusEl = document.getElementById('entrenadorManageStatus');
    if (statusEl) statusEl.value = esEntrenador ? 'true' : 'false';

    const maxEl = document.getElementById('entrenadorManageMax');
    if (maxEl) maxEl.value = (maxAlumnos === null || maxAlumnos === undefined) ? '' : maxAlumnos;

    const verEl = document.getElementById('entrenadorManageVerified');
    const titEl = document.getElementById('entrenadorManageTitle');
    if (verEl) verEl.value = 'false';
    if (titEl) titEl.value = '';
    firebaseServices.db.collection('users').doc(uid).get().then(doc => {
      if (this.currentEditUserId !== uid || !doc.exists) return;
      const d = doc.data();
      if (verEl) verEl.value = d.trainerVerified === true ? 'true' : 'false';
      if (titEl) titEl.value = d.trainerTitle || '';
    }).catch(e => console.warn('No se pudo leer la verificación:', e));

    const modal = document.getElementById('entrenadorManageModal');
    const overlay = document.getElementById('entrenadorManageOverlay');
    if (modal) { modal.style.display = 'block'; modal.scrollTop = 0; }
    if (overlay) overlay.style.display = 'block';
  },

  cerrarModalEntrenador() {
    const modal = document.getElementById('entrenadorManageModal');
    const overlay = document.getElementById('entrenadorManageOverlay');
    if (modal) modal.scrollTop = 0;
    if (modal) modal.style.display = 'none';
    if (overlay) overlay.style.display = 'none';
    this.currentEditUserId = null;
  },

  async guardarEntrenador() {
    if (!this.currentEditUserId) return;
    const uid = this.currentEditUserId;

    const statusEl = document.getElementById('entrenadorManageStatus');
    const maxEl = document.getElementById('entrenadorManageMax');
    const nuevoEstado = statusEl ? statusEl.value === 'true' : false;
    const maxRaw = maxEl ? maxEl.value.trim() : '';
    // Campo vacío = sin límite (se guarda null, igual que un entrenador
    // sin límite fijado todavía).
    const maxAlumnos = maxRaw === '' ? null : Math.max(0, parseInt(maxRaw, 10) || 0);

    const verificado = nuevoEstado && document.getElementById('entrenadorManageVerified')?.value === 'true';
    const titulo = (document.getElementById('entrenadorManageTitle')?.value || '').trim().slice(0, 80);
    if (verificado && !titulo) {
      Utils.showToast('Para verificar escribe el título del entrenador', 'error');
      return;
    }

    // Quitar el rol: se desvinculan todos sus atletas y el usuario pasa a ser una cuenta normal.
    let alumnosADesvincular = [];
    let requestsADesvincular = [];
    let sesionesPendientes = [];
    if (!nuevoEstado) {
      try {
        const snapT = await firebaseServices.db.collection('users').doc(uid).get();
        const dT = snapT.exists ? snapT.data() : {};
        alumnosADesvincular = Array.from(new Set(dT.alumnosAceptados || []));
        if (dT.isTrainer === true || alumnosADesvincular.length) {
          const snapR = await firebaseServices.db.collection('trainerRequests').where('from', '==', uid).get();
          requestsADesvincular = snapR.docs.filter(d => ['accepted', 'pending'].includes((d.data() || {}).status)).map(d => d.ref);
          // Sesiones que envió a sus atletas y que ellos aún no han aceptado: se borran (las ya aceptadas se quedan en su calendario).
          const snapS = await firebaseServices.db.collection('sessionInvites').where('fromUid', '==', uid).get();
          sesionesPendientes = snapS.docs.filter(d => { const x = d.data() || {}; return x.status === 'pending' && x.toUid !== uid; }).map(d => d.ref);
        }
      } catch (e) {
        console.warn('No se pudo leer los atletas del entrenador:', e);
        Utils.showToast('No se pudo comprobar sus atletas. Inténtalo de nuevo', 'error');
        return;
      }
      if (alumnosADesvincular.length) {
        const n = alumnosADesvincular.length;
        const okDesv = await Utils.confirm(
          'QUITAR ENTRENADOR',
          `Este entrenador tiene ${n} atleta${n === 1 ? '' : 's'}. Al quitarle el rol se desvincular${n === 1 ? 'á' : 'án'} y volverán a no tener entrenador (conservan su Premium si lo tenían), y se borrarán las sesiones que les envió y aún no han aceptado. El usuario pasará a ser una cuenta normal. ¿Continuar?`
        );
        if (!okDesv) return;
      }
    }

    Utils.showLoading();
    try {
      const db = firebaseServices.db;
      const FV = firebaseServices.FieldValue;
      if (!nuevoEstado) {
        // Atletas: se les quita este entrenador (en lotes de 400 operaciones; el último lote incluye el propio usuario).
        const ops = [];
        alumnosADesvincular.forEach(aUid => ops.push(b => b.update(db.collection('users').doc(aUid), { entrenadoresAceptados: FV.arrayRemove(uid) })));
        // Las reglas no dejan al admin cambiar el estado de una invitación (solo borrarla), así que se borran: si luego vuelve a ser entrenador, podrá invitar de nuevo sin problema.
        requestsADesvincular.forEach(ref => ops.push(b => b.delete(ref)));
        sesionesPendientes.forEach(ref => ops.push(b => b.delete(ref)));
        for (let i = 0; i < ops.length; i += 400) {
          const batch = db.batch();
          ops.slice(i, i + 400).forEach(f => f(batch));
          await batch.commit();
        }
        await db.collection('users').doc(uid).update({
          isTrainer: false, maxAlumnos: null,
          alumnosAceptados: [],
          trainerVerified: false,
          trainerTitle: ''
        });
      } else {
        await db.collection('users').doc(uid).update({
          isTrainer: nuevoEstado, maxAlumnos,
          trainerVerified: verificado,
          trainerTitle: verificado ? titulo : ''
        });
      }
    } catch (error) {
      console.error('Error actualizando rol de entrenador:', error);
      Utils.showToast('Error: ' + error.message, 'error');
      Utils.hideLoading();
      return;
    }
    Utils.showToast(nuevoEstado ? '✅ Entrenador actualizado' : 'Entrenador desactivado', 'success');
    this.cerrarModalEntrenador();

    // 🔥 A petición del usuario (se mantiene el comportamiento de la
    // antigua toggleEntrenador): no se recarga la lista entera de
    // usuarios -- solo se actualiza en el sitio el botón de esa fila.
    // 🔥 FIX (petición del usuario): el botón ahora también muestra
    // cuántos atletas tiene YA aceptados de ese límite (no solo el
    // límite en sí) -- se relee alumnosAceptados del propio doc en vez
    // de asumirlo, porque cambiar aquí isTrainer/maxAlumnos no lo toca,
    // pero este modal no lo tenía cacheado.
    const btn = document.querySelector(`.entrenador-usuario-btn[data-uid="${uid}"]`);
    if (btn) {
      let alumnosActuales = 0;
      try {
        const freshDoc = await firebaseServices.db.collection('users').doc(uid).get();
        alumnosActuales = (freshDoc.data()?.alumnosAceptados || []).length;
      } catch (e) { /* si falla la relectura, se muestra solo el límite */ }
      btn.dataset.entrenador = nuevoEstado ? 'true' : 'false';
      btn.dataset.maxAlumnos = maxAlumnos === null ? '' : maxAlumnos;
      if (!nuevoEstado) btn.dataset.maxAlumnos = '';
      btn.textContent = nuevoEstado ? `📋 ENTRENADOR (${alumnosActuales}${maxAlumnos != null ? '/' + maxAlumnos : ''})` : 'HACER ENTRENADOR';
      btn.style.borderColor = nuevoEstado ? 'var(--gold)' : '';
      btn.style.color = nuevoEstado ? 'var(--gold)' : '';
    }
    Utils.hideLoading();
  },

  cambiarSubtab(subtab) {
    document.querySelectorAll('.admin-subpanel').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.admin-subtab').forEach(el => el.classList.remove('active'));

    if (subtab === 'control') {
      document.getElementById('adminControlPanel').style.display = 'block';
      document.querySelector('.admin-subtab[data-subtab="control"]').classList.add('active');
    } else if (subtab === 'soporte') {
      document.getElementById('adminSoportePanel').style.display = 'block';
      document.querySelector('.admin-subtab[data-subtab="soporte"]').classList.add('active');
      // Sin forzar: si la caché sigue vigente se reutiliza al instante;
      // si no, se recarga mostrando la animación "CARGANDO".
      this.cargarMensajesUsuarios();
    } else if (subtab === 'patrocinadores') {
      document.getElementById('adminPatrocinadoresPanel').style.display = 'block';
      document.querySelector('.admin-subtab[data-subtab="patrocinadores"]').classList.add('active');
      if (window.Sponsors) Sponsors.cargarAdminLista();
    } else if (subtab === 'referidos') {
      document.getElementById('adminReferidosPanel').style.display = 'block';
      document.querySelector('.admin-subtab[data-subtab="referidos"]').classList.add('active');
      if (window.Referidos) Referidos.cargarAdmin();
    }
  },

  // ============================================================
  // NUEVO SISTEMA DE HILOS DE CONVERSACIÓN DE SOPORTE (VERSIÓN CON CARGA ESTÁNDAR)
  // ============================================================

  // Caché en memoria de la lista de conversaciones de soporte del admin.
  // _cacheSoporteVigente se pone a false (desde el listener de arriba, o
  // al forzar recarga) cada vez que hay un mensaje nuevo, uno enviado o
  // uno borrado; mientras siga en true se reutiliza la lista ya calculada
  // y no se vuelve a pedir nada a Firestore ni se muestra "CARGANDO".
  _cacheSoporteUsuarios: null,
  _cacheSoporteVigente: false,
  // 🔥 v4.56: caché de nombre/foto por uid (independiente de forzarRecarga
  // y de _cacheSoporteVigente) -- una vez consultado un usuario, no se
  // vuelve a pedir su documento aunque se recargue la lista de mensajes o
  // se pida "cargar más".
  _cacheSoporteUsuariosPorUid: {},
  _soporteLastDoc: null,
  _soporteHayMas: false,

  async cargarMensajesUsuarios(forzarRecarga = false) {
    if (!AppState.isAdmin) return;
    const container = document.getElementById('adminMessagesList');
    if (!container) return;

    if (!forzarRecarga && this._cacheSoporteVigente && this._cacheSoporteUsuarios) {
      this._renderizarListaSoporte(this._cacheSoporteUsuarios, container);
      return;
    }

    // Misma animación estándar de letras doradas que usa el resto de la
    // app ("EN PROCESO"), aquí con el texto "CARGANDO". _animarTextoDorado
    // devuelve cuánto dura su propia animación (letras entrando + viraje a
    // dorado); antes ese valor se ignoraba, así que si Firestore respondía
    // rápido (p.ej. con caché local) el HTML de los chats sustituía al
    // "CARGANDO" a medio animar, cortándolo. Ahora se guarda el tiempo de
    // inicio y la duración, y justo antes de pintar el resultado (tanto si
    // hay conversaciones como si no) se espera lo que falte para que la
    // animación siempre se vea completa.
    container.innerHTML = '<div style="text-align:center; padding:40px;"><span id="adminSoporteLoadingText" style="font-size:16px; font-weight:600; letter-spacing:1px;"></span></div>';
    const loadingTextEl = document.getElementById('adminSoporteLoadingText');
    const inicioAnimacion = Date.now();
    const duracionAnimacion = loadingTextEl ? Utils._animarTextoDorado(loadingTextEl, 'CARGANDO') : 0;
    const esperarFinAnimacion = async () => {
      const restante = duracionAnimacion - (Date.now() - inicioAnimacion);
      if (restante > 0) await new Promise(resolve => setTimeout(resolve, restante));
    };

    try {
      // 🔥 v4.57: se pide por CONVERSACIONES, no por mensajes en bruto --
      // ver _cargarTandaConversaciones. Antes se pedía un número fijo de
      // mensajes (150), que podían corresponder a 30 conversaciones
      // distintas aunque el admin solo fuera a mirar 2 o 3.
      const { usuarios, lastDoc, hayMas } = await this._cargarTandaConversaciones(10, null, new Map());
      this._soporteLastDoc = lastDoc;
      this._soporteHayMas = hayMas;

      if (!usuarios.length) {
        this._cacheSoporteUsuarios = usuarios;
        this._cacheSoporteVigente = true;
        await esperarFinAnimacion();
        if (document.getElementById('adminSoporteLoadingText')) {
          container.innerHTML = '<p style="text-align:center; padding:40px; color: var(--text-secondary);">No hay mensajes de soporte</p>';
        }
        return;
      }

      this._cacheSoporteUsuarios = usuarios;
      this._cacheSoporteVigente = true;

      await esperarFinAnimacion();
      // Si el admin salió del panel de soporte mientras esperábamos, el
      // <span> de "CARGANDO" ya no está en el DOM (container.innerHTML se
      // sobrescribió al cambiar de subpestaña): no pintamos encima de otra
      // pantalla.
      if (document.getElementById('adminSoporteLoadingText')) {
        this._renderizarListaSoporte(usuarios, container);
      }

    } catch (error) {
      console.error('Error cargando mensajes de soporte:', error);
      await esperarFinAnimacion();
      if (document.getElementById('adminSoporteLoadingText')) {
        container.innerHTML = '<p style="text-align:center; padding:40px; color: var(--zone-5);">Error al cargar mensajes</p>';
      }
    }
  },

  // 🔥 v4.57: pide mensajes en tandas PEQUEÑAS (LOTE) y va agrupándolos
  // por usuario, parando en cuanto se alcanzan `objetivoMostrar`
  // conversaciones distintas (o se agota la colección). Así, para ver
  // "las últimas 10 conversaciones" no hace falta adivinar cuántos
  // mensajes en bruto hacen falta -- se lee lo justo, ronda a ronda, hasta
  // tener 10 usuarios distintos. MAX_VUELTAS es una salvaguarda: si un
  // único usuario ha mandado cientos de mensajes seguidos (spam, o mucha
  // conversación) y tapa a los demás, no se sigue leyendo sin fin.
  //
  // 🔥 v4.58: FIX del bug reportado -- un broadcast del admin a 30
  // usuarios a la vez genera 30 mensajes con timestamp casi idéntico, que
  // caen dentro del MISMO lote de 40 mensajes leído de una sola vez. Antes
  // ese lote se procesaba entero (los 30 usuarios entraban en el mapa) y
  // el objetivo (10) solo se usaba para decidir si pedir OTRA tanda a
  // Firestore -- nunca se recortaba la lista final, así que las 30
  // conversaciones se mostraban de golpe en vez de solo las 10 más
  // recientes. Ahora `objetivoMostrar` es el TOTAL absoluto de
  // conversaciones a mostrar (no "nuevas"), y el resultado SIEMPRE se
  // recorta a ese número tras ordenar por fecha del último mensaje -- el
  // resto de usuarios que se colaron en el mismo lote no se descartan,
  // se quedan en `mapPrevio` (sin volver a leerse de Firestore) para
  // cuando se pida "cargar más".
  async _cargarTandaConversaciones(objetivoMostrar, startAfterDoc, mapPrevio) {
    const adminUid = AppState.currentUserId;
    const usuariosMap = mapPrevio || new Map();
    const LOTE = 40;
    const MAX_VUELTAS = 10;
    let lastDoc = startAfterDoc;
    let hayMasFirestore = true;
    let vueltas = 0;

    // Si el mapa ya traído de una tanda anterior alcanza o supera el
    // objetivo (p.ej. porque un lote anterior trajo de golpe más
    // conversaciones de las mostradas), no hace falta pedir nada nuevo a
    // Firestore -- se reutiliza lo que ya hay.
    while (usuariosMap.size < objetivoMostrar && hayMasFirestore && vueltas < MAX_VUELTAS) {
      const { mensajes, lastDoc: siguienteLastDoc, hayMas: quedanMas } = await Storage.getMensajesSoporteAdmin(LOTE, lastDoc);
      vueltas++;
      if (!mensajes.length) { hayMasFirestore = false; break; }
      await this._agruparMensajesSoportePorUsuario(mensajes, adminUid, usuariosMap);
      lastDoc = siguienteLastDoc;
      hayMasFirestore = quedanMas;
    }

    const todos = Array.from(usuariosMap.values());
    todos.sort((a, b) => (b.ultimoMensaje?.timestamp?.toMillis?.() || 0) - (a.ultimoMensaje?.timestamp?.toMillis?.() || 0));
    const usuarios = todos.slice(0, objetivoMostrar);
    usuarios._map = usuariosMap; // se conserva COMPLETO (incluido lo que sobró) para "cargar más"
    const hayMas = todos.length > objetivoMostrar || hayMasFirestore;
    return { usuarios, lastDoc, hayMas };
  },

  // Agrupa una tanda de mensajes por usuario (el que no es admin), sobre
  // el Map que se le pase (lo muta en el sitio). Los datos de usuario
  // (nombre/foto) que aún no se conocieran se piden EN PARALELO (antes:
  // uno a uno, en serie, con un await dentro del bucle) y solo para uids
  // que no estén ya en _cacheSoporteUsuariosPorUid -- si ya se consultó a
  // alguien antes en esta sesión de admin (aquí o en una tanda anterior),
  // no se vuelve a leer su documento.
  async _agruparMensajesSoportePorUsuario(mensajes, adminUid, usuariosMap) {
    const uidsNecesarios = new Set();
    for (const msg of mensajes) {
      const uid = msg.fromUid === adminUid ? msg.toUid : msg.fromUid;
      if (uid && uid !== adminUid && !this._cacheSoporteUsuariosPorUid[uid]) uidsNecesarios.add(uid);
    }
    if (uidsNecesarios.size) {
      const uidsArr = [...uidsNecesarios];
      const datos = await Promise.all(uidsArr.map(uid => Storage.getUser(uid).catch(() => null)));
      uidsArr.forEach((uid, i) => {
        const userData = datos[i];
        this._cacheSoporteUsuariosPorUid[uid] = {
          username: userData?.username || 'Usuario',
          photoURL: userData?.profile?.photoURL || null
        };
      });
    }

    for (const msg of mensajes) {
      const uid = msg.fromUid === adminUid ? msg.toUid : msg.fromUid;
      if (!uid || uid === adminUid) continue;

      if (!usuariosMap.has(uid)) {
        const cacheado = this._cacheSoporteUsuariosPorUid[uid] || {};
        usuariosMap.set(uid, {
          uid,
          username: cacheado.username || 'Usuario',
          photoURL: cacheado.photoURL || null,
          mensajes: [],
          ultimoMensaje: null,
          noLeidos: 0
        });
      }
      const entry = usuariosMap.get(uid);
      entry.mensajes.push(msg);
      if (!entry.ultimoMensaje || (msg.timestamp?.toMillis?.() || 0) > (entry.ultimoMensaje.timestamp?.toMillis?.() || 0)) {
        entry.ultimoMensaje = msg;
      }
      if (!msg.leido && msg.toUid === adminUid) {
        entry.noLeidos++;
      }
    }
  },

  // Pide 10 conversaciones más (más antiguas) y las mezcla con las que ya
  // hay en pantalla (mismo patrón "cargar más" que ya usa el Muro).
  async cargarMasMensajesSoporte() {
    if (!this._soporteHayMas) return;
    const btn = document.getElementById('cargarMasSoporteBtn');
    if (btn) { btn.disabled = true; Utils._animarTextoDorado(btn, 'CARGANDO...', 'currentColor'); }
    try {
      const mapPrevio = this._cacheSoporteUsuarios?._map || new Map();
      // 🔥 v4.58: objetivoMostrar es ahora un TOTAL absoluto, no "nuevas" --
      // se pide lo que ya había en pantalla + 10 más.
      const objetivoMostrar = (this._cacheSoporteUsuarios?.length || 0) + 10;
      const { usuarios, lastDoc, hayMas } = await this._cargarTandaConversaciones(objetivoMostrar, this._soporteLastDoc, mapPrevio);
      this._soporteLastDoc = lastDoc;
      this._soporteHayMas = hayMas;
      this._cacheSoporteUsuarios = usuarios;
      await Utils.esperarAnimacion(btn);
      const container = document.getElementById('adminMessagesList');
      if (container) this._renderizarListaSoporte(usuarios, container);
    } catch (e) {
      console.error('Error cargando más mensajes de soporte:', e);
      Utils.showToast('Error al cargar más mensajes', 'error');
      await Utils.esperarAnimacion(btn);
      if (btn) { btn.disabled = false; btn.textContent = 'CARGAR MÁS'; }
    }
  },

  // Búsqueda en la lista de soporte. Filtra al instante lo ya cargado; si
  // no hay coincidencias y quedan conversaciones sin traer, va pidiendo
  // más tandas (máx. 5) hasta encontrarlo, para poder dar con cualquier
  // usuario aunque su conversación sea antigua.
  buscarSoporte: Utils.debounce(async function() {
    if (!AppState.isAdmin) return;
    const container = document.getElementById('adminMessagesList');
    const input = document.getElementById('adminSoporteBuscar');
    if (!container || !input || !Admin._cacheSoporteUsuarios) return;
    const term = input.value.trim().toLowerCase();
    const coincide = () => (Admin._cacheSoporteUsuarios || []).some(u => (u.username || '').toLowerCase().includes(term));
    Admin._renderizarListaSoporte(Admin._cacheSoporteUsuarios, container);
    if (!term || coincide() || !Admin._soporteHayMas) return;

    let intentos = 0;
    while (Admin._soporteHayMas && !coincide() && intentos < 5) {
      intentos++;
      try {
        const mapPrevio = Admin._cacheSoporteUsuarios?._map || new Map();
        const objetivo = (Admin._cacheSoporteUsuarios?.length || 0) + 10;
        const { usuarios, lastDoc, hayMas } = await Admin._cargarTandaConversaciones(objetivo, Admin._soporteLastDoc, mapPrevio);
        Admin._soporteLastDoc = lastDoc;
        Admin._soporteHayMas = hayMas;
        Admin._cacheSoporteUsuarios = usuarios;
      } catch (e) {
        console.error('Error buscando en soporte:', e);
        break;
      }
      // Si el admin cambió o vació el texto mientras se cargaba, se corta.
      if ((document.getElementById('adminSoporteBuscar')?.value || '').trim().toLowerCase() !== term) return;
    }
    Admin._renderizarListaSoporte(Admin._cacheSoporteUsuarios, container);
  }, 300),

  // Pinta la lista de conversaciones en el contenedor a partir de un
  // array de usuarios ya calculado (de Firestore o de la caché).
  _renderizarListaSoporte(usuarios, container) {
    // Barra de búsqueda de arriba: filtra por nombre de usuario sobre las
    // conversaciones ya cargadas (sin tocar la caché original).
    const termSoporte = (document.getElementById('adminSoporteBuscar')?.value || '').trim().toLowerCase();
    if (termSoporte && usuarios) {
      usuarios = usuarios.filter(u => (u.username || '').toLowerCase().includes(termSoporte));
    }
    if (!usuarios || usuarios.length === 0) {
      container.innerHTML = termSoporte
        ? '<p style="text-align:center; padding:40px; color: var(--text-secondary);">Sin resultados</p>'
        : '<p style="text-align:center; padding:40px; color: var(--text-secondary);">No hay conversaciones con usuarios.</p>';
      return;
    }

    let html = '';
    for (const user of usuarios) {
      const fecha = user.ultimoMensaje?.timestamp?.toDate ? user.ultimoMensaje.timestamp.toDate().toLocaleString() : '—';
      const textoPreview = user.ultimoMensaje?.texto ? Utils.noTr(user.ultimoMensaje.texto.substring(0, 60)) : '';
      const nombre = Utils.escapeHTML(Utils.capitalizeUsername(user.username));
      const iconoPapelera = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;

      // 🔥 Con notificación (mensajes no leídos): la tarjeta entera se
      // pinta del color de aviso (--notification-color) en vez del fondo
      // normal, y los textos pasan a un tono oscuro para seguir
      // leyéndose bien sobre ese naranja.
      const tieneNoLeidos = user.noLeidos > 0;
      const cardBg = tieneNoLeidos ? 'var(--notification-color)' : 'var(--bg-secondary)';
      const cardBorder = tieneNoLeidos ? 'var(--notification-color)' : 'var(--border-color)';
      const colorNombre = tieneNoLeidos ? '#241505' : 'var(--accent-yellow)';
      const colorSecundario = tieneNoLeidos ? 'rgba(0,0,0,0.65)' : 'var(--text-secondary)';
      const avatarPlaceholderBg = tieneNoLeidos ? 'rgba(0,0,0,0.18)' : 'var(--bg-secondary)';
      const iconoPapeleraColor = tieneNoLeidos ? 'rgba(0,0,0,0.55)' : 'var(--zone-5)';

      const avatar = user.photoURL ? `<img data-nivel-uid="${user.uid}" src="${Utils.escapeHTML(user.photoURL)}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;box-sizing:border-box;border:2px solid ${Utils.colorAroNivel(user.uid)};">` : `<div data-nivel-uid="${user.uid}" style="width:46px;height:46px;border-radius:50%;box-sizing:border-box;border:2px solid ${Utils.colorAroNivel(user.uid)};background:${avatarPlaceholderBg};display:flex;align-items:center;justify-content:center;font-size:20px;">👤</div>`;
      const badgeNoLeidos = tieneNoLeidos ? `<span style="background:rgba(0,0,0,0.75);color:#fff;font-size:10px;font-weight:600;padding:2px 8px;border-radius:20px;white-space:nowrap;">${user.noLeidos} nuevo${user.noLeidos > 1 ? 's' : ''}</span>` : '';

      html += `
        <div class="usuario-soporte-item" data-uid="${user.uid}" style="display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:auto auto auto;column-gap:8px;row-gap:4px;padding:12px;background:${cardBg};border:1px solid ${cardBorder};border-radius:14px;margin-bottom:8px;cursor:pointer;transition:background 0.2s, border-color 0.2s;">
          <div style="grid-column:1;grid-row:1 / 4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
            ${avatar}
            <span style="font-weight:600;font-size:14px;color:${colorNombre};text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${nombre}</span>
          </div>
          <span style="grid-column:3;grid-row:1;font-size:12px;color:${colorSecundario};align-self:start;justify-self:end;white-space:nowrap;">${fecha}</span>
          <div style="grid-column:3;grid-row:2;align-self:center;justify-self:end;">${badgeNoLeidos}</div>
          <div style="grid-column:2;grid-row:3;align-self:end;justify-self:center;font-size:14px;color:${colorSecundario};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;max-width:100%;">${textoPreview}</div>
          <button type="button" class="borrar-conversacion-soporte" data-uid="${user.uid}" title="Eliminar conversación" style="grid-column:3;grid-row:3;justify-self:end;align-self:end;width:28px;height:28px;flex-shrink:0;border:none;background:transparent;color:${iconoPapeleraColor};padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;">${iconoPapelera}</button>
        </div>
      `;
    }

    container.innerHTML = html;
    Utils.aplicarAroNivel(container);

    // 🔥 v4.56: botón "cargar más" al final de la lista si la última
    // tanda pedida a Firestore vino llena (podría haber conversaciones
    // más antiguas sin traer todavía) -- mismo patrón que ya usa el Muro.
    if (this._soporteHayMas && !termSoporte) {
      container.innerHTML += `<button id="cargarMasSoporteBtn" class="action-button" style="margin-top:8px; background:transparent; border:1px solid var(--border-color);" onclick="Admin.cargarMasMensajesSoporte()">CARGAR MÁS</button>`;
    }

    // Tarjeta entera pulsable: abre la conversación (misma función que
    // antes hacía el botón "VER").
    container.querySelectorAll('.usuario-soporte-item').forEach(el => {
      el.addEventListener('click', () => {
        const uid = el.dataset.uid;
        this.abrirConversacionSoporte(uid);
      });
    });

    // La papelera va por encima: detiene la propagación para no disparar
    // también el click de la tarjeta (que abriría el chat).
    container.querySelectorAll('.borrar-conversacion-soporte').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.eliminarConversacionSoporte(btn.dataset.uid);
      });
    });
  },

  // Borra por completo la conversación de soporte con un usuario, tras
  // confirmación, y refresca la lista (tanto en pantalla como en la caché
  // en memoria) sin necesidad de volver a pedir todo a Firestore.
  async eliminarConversacionSoporte(uid) {
    if (!uid) return;
    const usuario = (this._cacheSoporteUsuarios || []).find(u => u.uid === uid);
    const nombre = usuario ? Utils.capitalizeUsername(usuario.username) : 'este usuario';
    const confirmado = await Utils.confirm(
      'Eliminar conversación',
      `¿Eliminar por completo la conversación con ${nombre}? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    Utils.showLoading('Eliminando');
    try {
      const ok = await Storage.eliminarConversacionSoporte(uid);
      if (ok) {
        if (this._cacheSoporteUsuarios) {
          this._cacheSoporteUsuarios = this._cacheSoporteUsuarios.filter(u => u.uid !== uid);
        }
        const container = document.getElementById('adminMessagesList');
        if (container) this._renderizarListaSoporte(this._cacheSoporteUsuarios || [], container);
        Utils.showToast('✅ Conversación eliminada', 'success');
      } else {
        Utils.showToast('Error al eliminar la conversación', 'error');
      }
    } catch (e) {
      console.error('Error eliminando conversación de soporte:', e);
      Utils.showToast('Error al eliminar la conversación', 'error');
    } finally {
      await Utils.hideLoading();
    }
  },

  async abrirConversacionSoporte(uid) {
    // Mostrar la animación de carga estándar de la app
    Utils.showLoading();

    try {
      // Cargar los mensajes (ahora devuelve los datos)
      const mensajes = await this._cargarMensajesConversacion(uid);

      // Una vez cargados, crear el modal
      this._mostrarModalConversacion(uid, mensajes);
    } catch (error) {
      console.error('Error cargando conversación:', error);
      Utils.showToast('Error al cargar la conversación', 'error');
    } finally {
      // Ocultar la animación de carga
      Utils.hideLoading();
    }
  },

  // Función que carga los mensajes y los devuelve (no modifica el DOM)
  async _cargarMensajesConversacion(uid) {
    const adminUid = AppState.currentUserId;
    
    const snapshot1 = await firebaseServices.db.collection('soporteMensajes')
      .where('fromUid', '==', uid)
      .where('toUid', '==', adminUid)
      .get();
    
    const snapshot2 = await firebaseServices.db.collection('soporteMensajes')
      .where('fromUid', '==', adminUid)
      .where('toUid', '==', uid)
      .get();

    const todos = [...snapshot1.docs, ...snapshot2.docs]
      .map(doc => ({ id: doc.id, ...doc.data() }))
      .sort((a, b) => {
        const tsA = a.timestamp?.toMillis?.() || 0;
        const tsB = b.timestamp?.toMillis?.() || 0;
        return tsA - tsB;
      });

    // Marcar mensajes como leídos
    const noLeidos = todos.filter(msg => !msg.leido && msg.toUid === adminUid);
    for (const msg of noLeidos) {
      try {
        await firebaseServices.db.collection('soporteMensajes').doc(msg.id).update({ leido: true });
      } catch (e) {
        console.warn('Error marcando mensaje como leído:', e);
      }
    }

    if (noLeidos.length > 0) {
      const unreadSnap = await firebaseServices.db.collection('soporteMensajes')
        .where('toUid', '==', adminUid)
        .where('leido', '==', false)
        .get();
      AppState.mensajesSoporteAdminNoLeidos = unreadSnap.size;
      AppState.actualizarBadgeSoporteAdmin();
      this.cargarMensajesUsuarios(true);
    }

    return todos;
  },

  // Función que crea y muestra el modal con los mensajes ya cargados
  _mostrarModalConversacion(uid, mensajes) {
    // Cerrar modal anterior si existe
    document.getElementById('conversacionSoporteModal')?.remove();
    document.getElementById('conversacionSoporteOverlay')?.remove();
    this._detenerEscuchaLeidos();

    const overlay = document.createElement('div');
    overlay.id = 'conversacionSoporteOverlay';
    overlay.style.cssText = `
      position:fixed; top:0; left:0; width:100%; height:100%;
      background:rgba(0,0,0,0.85); backdrop-filter:blur(4px);
      z-index:20000; display:flex; align-items:center; justify-content:center;
      opacity:0; transition:opacity 0.2s ease;
    `;
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.cerrarConversacionSoporte();
    });

    const modal = document.createElement('div');
    modal.id = 'conversacionSoporteModal';
    modal.style.cssText = `
      background:var(--bg-card); border:1px solid var(--border-color);
      border-radius:16px; max-width:600px; width:90%;
      height:65vh; height:calc(var(--ri5-vh, 1vh) * 65); max-height:80vh; max-height:calc(var(--ri5-vh, 1vh) * 80);
      display:flex; flex-direction:column; overflow:hidden;
      box-shadow:var(--shadow-lg); opacity:0; transition:opacity 0.2s ease;
    `;

    // Cabecera centrada
    const header = document.createElement('div');
    header.style.cssText = `
      display:flex; justify-content:center; align-items:center;
      padding:16px 20px; border-bottom:1px solid var(--border-color);
      background:var(--bg-primary); flex-shrink:0;
      position:relative;
    `;
    // Obtener nombre del usuario
    let nombreUsuario = 'Usuario';
    Storage.getUser(uid).then(userData => {
      if (userData?.username) nombreUsuario = Utils.capitalizeUsername(userData.username);
      const nombreEl = document.getElementById('conversacionNombre');
      if (nombreEl) nombreEl.textContent = nombreUsuario;
    }).catch(() => {});
    header.innerHTML = `
      <span style="font-size:16px; font-weight:600; color:var(--accent-yellow); text-align:center;">
        💬 Soporte con <span id="conversacionNombre">${nombreUsuario}</span>
      </span>
    `;
    modal.appendChild(header);

    // Contenedor de mensajes
    const messagesContainer = document.createElement('div');
    messagesContainer.id = 'conversacionMensajes';
    messagesContainer.style.cssText = `
      flex:1; overflow-y:auto; padding:16px;
      display:flex; flex-direction:column; gap:8px;
      background:var(--bg-secondary);
      min-height:0;
    `;

    // Renderizar mensajes
    if (mensajes.length === 0) {
      messagesContainer.innerHTML = '<p style="text-align:center; color:var(--text-secondary); padding:20px;">No hay mensajes en esta conversación</p>';
    } else {
      const adminUid = AppState.currentUserId;
      for (const msg of mensajes) {
        const esAdmin = msg.fromUid === adminUid;
        if (esAdmin) { messagesContainer.appendChild(this._crearBurbujaAdmin(msg, uid)); continue; }
        const div = document.createElement('div');
        div.style.cssText = `
          max-width:75%; padding:8px 12px; border-radius:14px;
          ${esAdmin
            ? 'align-self:flex-end; background:var(--accent-blue); color:var(--on-accent);'
            : 'align-self:flex-start; background:var(--bg-primary); color:var(--text-primary); border:1px solid var(--border-color);'
          }
          word-wrap:break-word;
        `;
        div.textContent = msg.texto;
        div.setAttribute('data-no-i18n', '');
        
        const time = document.createElement('div');
        time.style.cssText = `
          font-size:10px; margin-top:4px; text-align:right;
          ${esAdmin ? 'color:rgba(255,255,255,0.7);' : 'color:var(--text-secondary);'}
        `;
        const fecha = msg.timestamp?.toDate ? msg.timestamp.toDate().toLocaleString() : '';
        time.textContent = fecha;
        if (esAdmin) time.appendChild(this._crearCheckLeido(msg.timestamp, msg.texto));
        div.appendChild(time);
        messagesContainer.appendChild(div);
      }
      // Scroll al final
      setTimeout(() => { messagesContainer.scrollTop = messagesContainer.scrollHeight; }, 50);
    }
    modal.appendChild(messagesContainer);

    // Pie fijo: input + botón enviar
    const footer = document.createElement('div');
    footer.style.cssText = `
      display:flex; gap:8px; padding:12px 16px;
      border-top:1px solid var(--border-color);
      background:var(--bg-primary); flex-shrink:0;
      align-items:center;
    `;
    footer.innerHTML = `
      <input type="text" id="conversacionInput" placeholder="Escribe tu respuesta..." style="
        flex:1; margin:0; padding:0 12px; height:44px;
        border-radius:14px; background:var(--bg-secondary);
        border:1px solid var(--border-color); color:var(--text-primary);
        font-size:16px;
      ">
      <button id="conversacionEnviarBtn" class="action-button" style="
        width:auto; padding:0 24px; margin:0; height:44px; border-radius:14px;
        background:var(--accent-blue); color:var(--on-accent); border:none;
        font-weight:600; cursor:pointer; font-size:16px;
        display:flex; align-items:center; justify-content:center; line-height:normal;
      ">ENVIAR</button>
    `;
    modal.appendChild(footer);

    // Botón cerrar abajo centrado
    const closeButtonContainer = document.createElement('div');
    closeButtonContainer.style.cssText = `
      padding:12px 16px;
      border-top:1px solid var(--border-color);
      background:var(--bg-primary);
      display:flex; justify-content:center;
    `;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'action-button';
    closeBtn.style.cssText = `
      width:auto; padding:0 24px; margin:0; border-radius:14px;
      background:transparent; border:1px solid var(--border-color-light);
      color:var(--text-primary); cursor:pointer; font-size:16px;
      height:44px; display:flex; align-items:center; justify-content:center;
      line-height:normal;
    `;
    closeBtn.textContent = 'CERRAR';
    closeBtn.onclick = () => this.cerrarConversacionSoporte();
    closeButtonContainer.appendChild(closeBtn);
    modal.appendChild(closeButtonContainer);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);

    // Eventos de envío
    const input = document.getElementById('conversacionInput');
    const sendBtn = document.getElementById('conversacionEnviarBtn');
    const enviar = () => {
      const texto = input.value.trim();
      if (!texto) return;
      this._enviarMensajeSoporte(uid, texto, messagesContainer);
      input.value = '';
    };
    sendBtn.addEventListener('click', enviar);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') enviar(); });

    this._conversacionAbierta = { uid, messagesContainer };
    this._escucharLeidosConversacion(uid);
  },

  // ===== Check de «leído» en los mensajes que envía el admin =====
  // El usuario marca como leídos los mensajes en SU copia
  // (users/{uid}/mensajes), no en la de soporteMensajes, así que mientras
  // el chat está abierto se escucha esa subcolección (últimos 100) y se
  // casa cada mensaje del admin por timestamp + texto (igual que ya hace
  // eliminarMensajeSoporte). ✓ = enviado, ✓✓ = leído por el usuario.
  _claveCheckLeido(ts, texto) {
    const ms = ts?.toMillis ? ts.toMillis() : 0;
    return `${ms}|${texto || ''}`;
  },

  _crearCheckLeido(ts, texto) {
    const span = document.createElement('span');
    span.dataset.chkKey = this._claveCheckLeido(ts, texto);
    span.setAttribute('data-no-i18n', '');
    const leido = !!(this._leidosConversacion && this._leidosConversacion.get(span.dataset.chkKey));
    this._estilizarCheckLeido(span, leido);
    return span;
  },

  // Mismo aspecto que el chat de amigos: clases message-status sent/read,
  // ✓ gris-marrón = enviado y ✓✓ azul (--chat-check-read) = visto.
  _estilizarCheckLeido(span, leido) {
    span.className = 'chk-leido-soporte message-status ' + (leido ? 'read' : 'sent');
    span.textContent = leido ? '✓✓' : '✓';
    span.title = leido ? 'Visto' : 'Enviado';
    span.style.cssText = 'margin-left:6px; margin-right:0; font-weight:700;' + (leido ? '' : ' color:rgba(74,58,28,0.7);');
  },

  _actualizarChecksLeido() {
    const cont = this._conversacionAbierta?.messagesContainer;
    if (!cont) return;
    cont.querySelectorAll('.chk-leido-soporte').forEach(span => {
      this._estilizarCheckLeido(span, !!this._leidosConversacion?.get(span.dataset.chkKey));
    });
  },

  _escucharLeidosConversacion(uid) {
    this._detenerEscuchaLeidos();
    this._leidosConversacion = new Map();
    const adminUid = AppState.currentUserId;
    if (!uid || uid === adminUid) return;
    this._unsubLeidosConversacion = firebaseServices.db
      .collection('users').doc(uid).collection('mensajes')
      .orderBy('timestamp', 'desc').limit(100)
      .onSnapshot((snap) => {
        const mapa = new Map();
        snap.forEach(doc => {
          const d = doc.data();
          if (d.fromUid === adminUid) mapa.set(this._claveCheckLeido(d.timestamp, d.texto), !!d.leido);
        });
        this._leidosConversacion = mapa;
        this._actualizarChecksLeido();
      }, (e) => console.warn('No se pudo escuchar el estado de lectura:', e));
  },

  _detenerEscuchaLeidos() {
    if (this._unsubLeidosConversacion) {
      try { this._unsubLeidosConversacion(); } catch (e) {}
      this._unsubLeidosConversacion = null;
    }
  },

  // ===== Burbuja de un mensaje del admin (con EDITAR / BORRAR) =====
  _crearBurbujaAdmin(msg, uid) {
    const div = document.createElement('div');
    div.style.cssText = 'max-width:75%; padding:8px 12px; border-radius:14px; align-self:flex-end; background:var(--accent-blue); color:var(--on-accent); word-wrap:break-word;';

    const textoEl = document.createElement('div');
    textoEl.setAttribute('data-no-i18n', '');
    textoEl.textContent = msg.texto;
    div.appendChild(textoEl);

    const fila = document.createElement('div');
    // Acciones encima de la fecha, alineadas a la derecha, con un respiro respecto al texto.
    fila.style.cssText = 'display:flex; flex-direction:column; align-items:flex-end; gap:3px; margin-top:12px;';

    const estiloBtn = 'background:none; border:none; box-shadow:none; padding:2px 0; margin:0; width:auto; height:auto; min-height:0; font-size:10px; font-weight:600; letter-spacing:0; text-transform:none; color:rgba(74,58,28,0.8); text-decoration:none; cursor:pointer;';
    const acciones = document.createElement('div');
    acciones.style.cssText = 'display:flex; gap:12px;';
    const btnEditar = document.createElement('button');
    btnEditar.type = 'button'; btnEditar.textContent = 'Editar'; btnEditar.style.cssText = estiloBtn;
    btnEditar.addEventListener('click', () => this._editarMensajeConversacion(msg, uid, div, textoEl, fila));
    const btnBorrar = document.createElement('button');
    btnBorrar.type = 'button'; btnBorrar.textContent = 'Borrar'; btnBorrar.style.cssText = estiloBtn;
    btnBorrar.addEventListener('click', () => this._borrarMensajeConversacion(msg, uid, div));
    acciones.append(btnEditar, btnBorrar);

    // Hora en marrón oscuro (antes blanco translúcido, ilegible sobre el dorado).
    const time = document.createElement('div');
    time.style.cssText = 'font-size:10px; text-align:right; color:rgba(74,58,28,0.8); white-space:nowrap;';
    const etiqueta = document.createElement('span');
    etiqueta.className = 'msg-editado-soporte';
    etiqueta.textContent = msg.editado ? '(editado) ' : '';
    const fecha = msg.timestamp?.toDate ? msg.timestamp.toDate().toLocaleString() : new Date().toLocaleString();
    time.append(etiqueta, document.createTextNode(fecha));
    time.appendChild(this._crearCheckLeido(msg.timestamp, msg.texto));

    fila.append(acciones, time);
    div.appendChild(fila);
    return div;
  },

  _editarMensajeConversacion(msg, uid, div, textoEl, fila) {
    if (div.querySelector('.editor-msg-soporte')) return;
    const editor = document.createElement('div');
    editor.className = 'editor-msg-soporte';
    editor.style.cssText = 'display:flex; flex-direction:column; gap:8px; margin-top:2px;';
    const ta = document.createElement('textarea');
    ta.value = msg.texto;
    ta.rows = 3;
    ta.maxLength = 1000;
    ta.style.cssText = 'width:100%; box-sizing:border-box; margin:0; padding:8px 10px; border-radius:10px; border:1px solid rgba(74,58,28,0.35); background:rgba(255,255,255,0.8); color:#2b2111; font-size:16px; font-family:inherit; min-height:70px; resize:vertical;';
    const botones = document.createElement('div');
    botones.style.cssText = 'display:flex; gap:14px; justify-content:flex-end;';
    const estiloBtn = 'background:none; border:none; box-shadow:none; padding:4px 0; margin:0; width:auto; height:auto; min-height:0; font-size:12px; font-weight:700; letter-spacing:0.3px; color:rgba(74,58,28,0.95); text-decoration:none; cursor:pointer;';
    const btnCancelar = document.createElement('button');
    btnCancelar.type = 'button'; btnCancelar.textContent = 'CANCELAR'; btnCancelar.style.cssText = estiloBtn;
    const btnGuardar = document.createElement('button');
    btnGuardar.type = 'button'; btnGuardar.textContent = 'GUARDAR'; btnGuardar.style.cssText = estiloBtn;
    botones.append(btnCancelar, btnGuardar);
    editor.append(ta, botones);

    textoEl.style.display = 'none';
    fila.style.display = 'none';
    textoEl.after(editor);
    ta.focus();

    const cerrar = () => {
      editor.remove();
      textoEl.style.display = '';
      fila.style.display = 'flex';
    };
    btnCancelar.addEventListener('click', cerrar);
    btnGuardar.addEventListener('click', async () => {
      const nuevo = ta.value.trim();
      if (!nuevo) { Utils.showToast('El mensaje no puede estar vacío', 'warning'); return; }
      if (nuevo === msg.texto) { cerrar(); return; }
      btnGuardar.disabled = true; btnCancelar.disabled = true;
      const textoViejo = msg.texto;
      const ok = await Storage.editarMensajeSoporteAdmin(msg.id, uid, msg.timestamp, textoViejo, nuevo);
      if (!ok) {
        btnGuardar.disabled = false; btnCancelar.disabled = false;
        Utils.showToast('Error al editar el mensaje', 'error');
        return;
      }
      msg.texto = nuevo;
      msg.editado = true;
      textoEl.textContent = nuevo;
      const chk = fila.querySelector('.chk-leido-soporte');
      if (chk) chk.dataset.chkKey = this._claveCheckLeido(msg.timestamp, nuevo);
      const etiqueta = fila.querySelector('.msg-editado-soporte');
      if (etiqueta) etiqueta.textContent = '(editado) ';
      cerrar();
      this._actualizarChecksLeido();
      Utils.showToast('✅ Mensaje editado', 'success');
      this.cargarMensajesUsuarios(true);
    });
  },

  async _borrarMensajeConversacion(msg, uid, div) {
    const confirmado = await Utils.confirm('BORRAR MENSAJE', '¿Borrar este mensaje? Se eliminará también de la bandeja del usuario.');
    if (!confirmado) return;
    Utils.showLoading();
    try {
      const ok = await Storage.eliminarMensajeSoporteCompleto(msg.id, uid, msg.timestamp, msg.texto);
      if (!ok) { Utils.showToast('Error al eliminar mensaje', 'error'); return; }
      const cont = this._conversacionAbierta?.messagesContainer;
      div.remove();
      if (cont && cont.children.length === 0) {
        cont.innerHTML = '<p style="text-align:center; color:var(--text-secondary); padding:20px;">No hay mensajes en esta conversación</p>';
      }
      Utils.showToast('✅ Mensaje eliminado', 'success');
      this.cargarMensajesUsuarios(true);
    } finally {
      Utils.hideLoading();
    }
  },

  async _enviarMensajeSoporte(uid, texto, container) {
    const ok = await Storage.enviarMensajeSoporte(AppState.currentUserId, uid, texto);
    if (ok) {
      if (container.children.length === 1 && container.firstElementChild?.tagName === 'P') container.innerHTML = '';
      const div = this._crearBurbujaAdmin({
        id: Storage._ultimoEnvioSoporteId,
        texto,
        timestamp: Storage._ultimoEnvioSoporteTs,
        editado: false
      }, uid);
      container.appendChild(div);
      container.scrollTop = container.scrollHeight;
      
      this.cargarMensajesUsuarios(true);
      Utils.showToast('✅ Mensaje enviado', 'success');
    } else {
      Utils.showToast('Error al enviar mensaje', 'error');
    }
  },

  // Pinta en el modal ABIERTO un mensaje que acaba de llegar del usuario
  // (ver el listener de soporte admin en iniciarListeners), y lo marca
  // como leído al momento -- el admin lo está viendo en directo, no tiene
  // sentido que se quede pendiente hasta que reabra la conversación.
  _pintarMensajeSoporteEnVivo(mensajeId, data) {
    if (!this._conversacionAbierta) return;
    const container = this._conversacionAbierta.messagesContainer;
    if (!container || !document.body.contains(container)) return;

    // El placeholder de "No hay mensajes en esta conversación" (si la
    // conversación estaba vacía) debe desaparecer con el primer mensaje.
    if (container.children.length === 1 && (container.textContent.includes('No hay mensajes') || container.textContent.includes('No messages'))) {
      container.innerHTML = '';
    }

    const div = document.createElement('div');
    div.style.cssText = `
      max-width:75%; padding:8px 12px; border-radius:14px;
      align-self:flex-start; background:var(--bg-primary); color:var(--text-primary);
      border:1px solid var(--border-color); word-wrap:break-word;
    `;
    div.textContent = data.texto || '';
    const time = document.createElement('div');
    time.style.cssText = 'font-size:10px; margin-top:4px; text-align:right; color:var(--text-secondary);';
    time.textContent = data.timestamp?.toDate ? data.timestamp.toDate().toLocaleString() : new Date().toLocaleString();
    div.appendChild(time);
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;

    if (!data.leido) {
      firebaseServices.db.collection('soporteMensajes').doc(mensajeId).update({ leido: true }).catch(() => {});
    }
  },

  cerrarConversacionSoporte() {
    const overlay = document.getElementById('conversacionSoporteOverlay');
    const modal = document.getElementById('conversacionSoporteModal');
    if (modal) { modal.style.transition = 'none'; modal.style.opacity = '0'; }
    if (overlay) {
      overlay.style.transition = 'none'; overlay.style.pointerEvents = 'none'; overlay.style.opacity = '0';
      setTimeout(() => {
        modal?.remove();
        overlay?.remove();
      }, 200);
    }
    this._conversacionAbierta = null;
    this._detenerEscuchaLeidos();
  },

  // Funciones existentes de eliminación de mensajes (sin cambios)
  async eliminarMensajeSoporte(mensajeId) {
    if (!AppState.isAdmin || !mensajeId) return;
    
    const confirmado = await Utils.confirm('ELIMINAR PARA LOS 2', '¿Eliminar este mensaje permanentemente? Se borrará tanto de tu panel como de la bandeja de soporte del usuario.');
    if (!confirmado) return;

    Utils.showLoading();
    try {
      const doc = await firebaseServices.db.collection('soporteMensajes').doc(mensajeId).get();
      if (!doc.exists) {
        Utils.showToast('El mensaje ya no existe', 'warning');
        Utils.hideLoading();
        return;
      }
      const data = doc.data();
      const fromUid = data.fromUid;
      const toUid = data.toUid;
      const adminUid = await Storage.getAdminUid();

      await firebaseServices.db.collection('soporteMensajes').doc(mensajeId).delete();

      if (fromUid && fromUid !== adminUid) {
        const snapshot = await firebaseServices.db
          .collection('users')
          .doc(fromUid)
          .collection('mensajes')
          .where('timestamp', '==', data.timestamp)
          .where('texto', '==', data.texto)
          .get();
        const batch = firebaseServices.db.batch();
        snapshot.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
      }

      if (toUid && toUid !== adminUid) {
        const snapshot = await firebaseServices.db
          .collection('users')
          .doc(toUid)
          .collection('mensajes')
          .where('timestamp', '==', data.timestamp)
          .where('texto', '==', data.texto)
          .get();
        const batch = firebaseServices.db.batch();
        snapshot.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
      }

      Utils.showToast('✅ Mensaje eliminado', 'success');
      this.cargarMensajesUsuarios(true);
    } catch (error) {
      console.error('Error eliminando mensaje:', error);
      Utils.showToast('Error al eliminar mensaje', 'error');
    } finally {
      Utils.hideLoading();
    }
  },

  async eliminarMensajeSoloAdmin(mensajeId) {
    if (!AppState.isAdmin || !mensajeId) return;
    const confirmado = await Utils.confirm('BORRAR SOLO DE MI PANEL', 'Este mensaje desaparecerá de tu panel de admin, pero seguirá existiendo en la bandeja de soporte del usuario. ¿Continuar?');
    if (!confirmado) return;
    Utils.showLoading();
    try {
      const ok = await Storage.eliminarMensajeSoporteSoloAdmin(mensajeId);
      Utils.showToast(ok ? '✅ Mensaje borrado de tu panel' : 'Error al borrar', ok ? 'success' : 'error');
      this.cargarMensajesUsuarios(true);
    } finally {
      Utils.hideLoading();
    }
  },

  async eliminarBroadcastSoloAdmin(broadcastId) {
    if (!AppState.isAdmin || !broadcastId) return;
    const confirmado = await Utils.confirm('BORRAR SOLO DE MI PANEL', 'Este mensaje desaparecerá de tu panel de admin, pero seguirá existiendo en la bandeja de cada usuario que lo recibió. ¿Continuar?');
    if (!confirmado) return;
    Utils.showLoading();
    try {
      const ok = await Storage.eliminarBroadcastSoloAdmin(broadcastId);
      Utils.showToast(ok ? '✅ Bloque borrado de tu panel' : 'Error al borrar', ok ? 'success' : 'error');
      this.cargarMensajesUsuarios(true);
    } finally {
      Utils.hideLoading();
    }
  },

  async eliminarBroadcastCompleto(broadcastId) {
    if (!AppState.isAdmin || !broadcastId) return;
    const confirmado = await Utils.confirm('BORRAR PARA TODOS', 'Este mensaje se eliminará también de la bandeja de TODOS los usuarios que lo recibieron. Esta acción no se puede deshacer. ¿Continuar?');
    if (!confirmado) return;
    Utils.showLoading();
    try {
      const ok = await Storage.eliminarBroadcastCompleto(broadcastId);
      Utils.showToast(ok ? '✅ Mensaje borrado para todos' : 'Error al borrar', ok ? 'success' : 'error');
      this.cargarMensajesUsuarios(true);
    } finally {
      Utils.hideLoading();
    }
  },

  async enviarMensajeSoporteAdmin(usuarioUid, texto) {
    if (!AppState.isAdmin || !usuarioUid || !texto) return;
    const ok = await Storage.enviarMensajeSoporte(AppState.currentUserId, usuarioUid, texto);
    if (ok) {
      Utils.showToast('✅ Mensaje enviado', 'success');
      this.cargarMensajesUsuarios(true);
    } else {
      Utils.showToast('Error al enviar mensaje', 'error');
    }
  },

  // 🔥 v4.57: el selector de destinatarios del broadcast pasa a ser el mismo
  // patrón que "Generar sesión" (SessionInvites paso 3): un único botón
  // "ELEGIR USUARIOS" (siempre visible, sin radios) que abre un modal con
  // buscador + grupos, reutilizando la MISMA caché de usuarios y la MISMA
  // colección Firestore 'sessionGroups' (SessionInvites._usuariosTodos /
  // _gruposTodos) -- así los grupos creados aquí son exactamente los mismos
  // que ya existen en "Generar sesión" y viceversa, sin duplicar nada.
  // _destinatariosSeleccionados guarda los uids marcados; si al pulsar
  // ENVIAR está vacío, se envía a todos (comportamiento por defecto).
  _destinatariosSeleccionados: new Set(),

  async abrirSelectorDestinatarios() {
    if (!window.SessionInvites) { Utils.showToast('No disponible', 'error'); return; }
    SessionInvites._asegurarEstiloHistorial(); // inyecta riSkeletonPulse/riFadeInUp si no estaban ya

    const modalId = 'broadcastDest';
    document.getElementById(modalId + 'Modal')?.remove();
    document.getElementById(modalId + 'Overlay')?.remove();

    const overlay = document.createElement('div');
    overlay.id = modalId + 'Overlay';
    overlay.style.cssText = `position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); backdrop-filter:blur(4px); z-index:60000; display:flex; align-items:center; justify-content:center; opacity:0; transition:opacity 0.2s ease;`;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this._cerrarSelectorDestinatarios(); });

    const modal = document.createElement('div');
    modal.id = modalId + 'Modal';
    modal.style.cssText = `background:var(--bg-card); border-radius:16px; width:92%; max-width:700px; max-height:88vh; max-height:calc(var(--ri5-vh, 1vh) * 88); display:flex; flex-direction:column; overflow:hidden; box-shadow:var(--shadow-lg); border:1px solid var(--border-color); font-family:inherit; opacity:0; transition:opacity 0.2s ease;`;

    const usuariosListos = !!SessionInvites._usuariosTodos;
    const gruposListos = !!SessionInvites._gruposTodos;

    modal.innerHTML = `
      <div style="padding:16px 44px; background:var(--bg-primary); border-bottom:1px solid var(--border-color); text-align:center;">
        <span style="font-size:16px; font-weight:600; letter-spacing:2px; color:var(--accent-blue);">👥 ELIGE USUARIOS</span>
        <div style="margin-top:6px;">
          <span id="broadcastDestContador" style="display:inline-block; font-size:12px; font-weight:600; letter-spacing:0.5px; color:var(--gold); background:rgba(192,160,96,0.12); border:1px solid var(--gold); border-radius:20px; padding:3px 14px;">0 elegidos</span>
        </div>
      </div>
      <div style="padding:16px 20px; overflow-y:auto; flex:1;">
        <div style="margin-bottom:16px;">
          <button onclick="Admin._abrirGestionGruposDestino()" style="display:block; width:100%; background:transparent; border:none; padding:4px 0 12px; margin:0; font-family:inherit; font-size:16px; font-weight:600; letter-spacing:1px; color:var(--text-primary); text-align:center; cursor:pointer;">GESTIONAR GRUPOS</button>
          <div id="broadcastDestGruposList" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(88px, 1fr)); gap:10px;">${gruposListos ? '' : SessionInvites._skeletonGrupos()}</div>
        </div>
        <label style="display:block; text-align:center; font-size:12px; color:var(--text-secondary); letter-spacing:1px; margin-bottom:6px;">🔎 BUSCA Y MARCA A QUIÉN ENVIAR</label>
        <input id="broadcastDestBuscar" placeholder="BUSCAR USUARIO" style="width:100%; margin-bottom:12px; text-align:center;">
        <div id="broadcastDestList">${usuariosListos ? '' : SessionInvites._skeletonUsuarios()}</div>
      </div>
      <div style="padding:16px 20px; background:var(--bg-primary); border-top:1px solid var(--border-color); display:flex; justify-content:center;">
        <button onclick="Admin._cerrarSelectorDestinatarios()" class="action-button" style="width:auto; padding:0 32px; margin:0;">LISTO</button>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);

    this._actualizarContadorDestinatarios();

    if (usuariosListos) {
      this._renderizarListaDestinatarios(SessionInvites._usuariosTodos);
    } else {
      SessionInvites._precargarUsuarios().then(() => {
        this._renderizarListaDestinatarios(SessionInvites._usuariosTodos, true);
      });
    }

    if (gruposListos) {
      this._renderizarGruposDestino();
    } else {
      SessionInvites._precargarGrupos().then(() => this._renderizarGruposDestino(true));
    }

    document.getElementById('broadcastDestBuscar')?.addEventListener('input', (e) => {
      const term = e.target.value.trim().toLowerCase();
      const todos = SessionInvites._usuariosTodos || [];
      const filtrados = !term ? todos : todos.filter(u =>
        (u.username || '').toLowerCase().includes(term)
      );
      this._renderizarListaDestinatarios(filtrados);
    });
  },

  // Mismo diseño de tarjeta (avatar/inicial + nombre + email + check) que
  // usa SessionInvites._renderizarListaUsuarios en "Generar sesión".
  _renderizarListaDestinatarios(usuarios, animar = false) {
    const container = document.getElementById('broadcastDestList');
    if (!container) return;
    if (!usuarios.length) {
      container.innerHTML = '<p style="text-align:center; color:var(--text-secondary); padding:20px;">Sin resultados</p>';
      return;
    }
    container.innerHTML = usuarios.map((u, idx) => {
      const marcado = this._destinatariosSeleccionados.has(u.uid);
      const nombreMostrado = Utils.escapeHTML(Utils.capitalizeUsername ? Utils.capitalizeUsername(u.username) : (u.username || '?'));
      const inicial = Utils.escapeHTML(((u.username || '?').trim().charAt(0) || '?').toUpperCase());
      const photoURL = u.profile?.photoURL || null;
      const avatar = photoURL
        ? `<img data-nivel-uid="${u.uid}" src="${Utils.escapeHTML(photoURL)}" style="width:34px; height:34px; border-radius:50%; object-fit:cover; flex-shrink:0; box-sizing:border-box; border:2px solid ${Utils.colorAroNivel(u.uid)};">`
        : `<div data-nivel-uid="${u.uid}" style="
            width:34px; height:34px; border-radius:50%; flex-shrink:0; box-sizing:border-box;
            background:${marcado ? 'var(--gold)' : 'var(--bg-primary)'};
            border:2px solid ${Utils.colorAroNivel(u.uid)}; border-color:${Utils.colorAroNivel(u.uid)} !important;
            color:${marcado ? '#000' : 'var(--text-secondary)'};
            display:flex; align-items:center; justify-content:center;
            font-weight:600; font-size:14px;
          ">${inicial}</div>`;
      const animStyle = animar ? `animation:riFadeInUp 0.3s ease both; animation-delay:${(Math.min(idx, 9) * 0.03).toFixed(2)}s;` : '';
      return `
        <div onclick="Admin._toggleDestinatario('${u.uid}')" style="
          display:flex; align-items:center; gap:10px; padding:10px 12px; margin-bottom:8px;
          background:${marcado ? 'rgba(192,160,96,0.12)' : 'var(--stat-bg)'};
          border:1px solid ${marcado ? 'var(--gold)' : 'var(--border-color)'};
          border-left:4px solid ${marcado ? 'var(--gold)' : 'var(--border-color-light)'};
          border-radius:14px; cursor:pointer; box-shadow:var(--shadow-sm);
          transition:all 0.15s ease; ${animStyle}
        ">
          ${avatar}
          <div style="flex:1;">
            <div style="font-size:14px; color:var(--text-primary); font-weight:${marcado ? 'bold' : 'normal'};">${nombreMostrado}</div>
          </div>
          <span style="font-size:20px; flex-shrink:0;">${marcado ? '☑️' : '⬜'}</span>
        </div>`;
    }).join('');
    Utils.aplicarAroNivel(container);
  },

  _toggleDestinatario(uid) {
    if (this._destinatariosSeleccionados.has(uid)) this._destinatariosSeleccionados.delete(uid);
    else this._destinatariosSeleccionados.add(uid);
    const term = document.getElementById('broadcastDestBuscar')?.value.trim().toLowerCase() || '';
    const todos = SessionInvites._usuariosTodos || [];
    const filtrados = !term ? todos : todos.filter(u =>
      (u.username || '').toLowerCase().includes(term)
    );
    this._renderizarListaDestinatarios(filtrados);
    this._renderizarGruposDestino();
    this._actualizarContadorDestinatarios();
  },

  // Tarjetas de grupo cuadradas, idénticas a SessionInvites._renderizarGrupos,
  // leyendo de SessionInvites._gruposTodos (misma colección 'sessionGroups').
  // Pulsar un grupo marca/desmarca de golpe a todos sus miembros.
  _renderizarGruposDestino(animar = false) {
    const cont = document.getElementById('broadcastDestGruposList');
    if (!cont) return;
    const grupos = SessionInvites._gruposTodos || [];
    const todosUsuarios = SessionInvites._usuariosTodos || [];
    if (grupos.length === 0) {
      cont.innerHTML = '<span style="font-size:12px; color:var(--text-secondary);">Aún no tienes grupos creados. Pulsa "Gestionar" para crear el primero.</span>';
      return;
    }
    cont.innerHTML = grupos.map((g, idx) => {
      const miembrosValidos = (g.members || []).filter(uid => todosUsuarios.some(u => u.uid === uid));
      const todosMarcados = miembrosValidos.length > 0 && miembrosValidos.every(uid => this._destinatariosSeleccionados.has(uid));
      const animStyle = animar ? `animation:riFadeInUp 0.3s ease both; animation-delay:${(idx * 0.05).toFixed(2)}s;` : '';
      return `
        <div onclick="Admin._toggleGrupoDestino('${g.id}')" style="
          display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px;
          cursor:pointer; text-align:center; padding:12px 6px;
          background:${todosMarcados ? 'var(--gold)' : 'var(--stat-bg)'};
          color:${todosMarcados ? '#000' : 'var(--text-primary)'};
          border:1px solid ${todosMarcados ? 'var(--gold)' : 'var(--border-color)'};
          border-radius:14px; box-shadow:var(--shadow-sm);
          transition:all 0.15s ease; ${animStyle}
        ">
          <span style="font-size:20px;">📁</span>
          <span style="font-size:12px; font-weight:600; line-height:1.2; word-break:break-word;">${Utils.escapeHTML(g.name)}</span>
          <span style="font-size:10px; opacity:0.8;">${miembrosValidos.length} miembro(s)</span>
        </div>`;
    }).join('');
  },

  _toggleGrupoDestino(id) {
    const grupo = (SessionInvites._gruposTodos || []).find(g => g.id === id);
    if (!grupo) return;
    const todosUsuarios = SessionInvites._usuariosTodos || [];
    const miembrosValidos = (grupo.members || []).filter(uid => todosUsuarios.some(u => u.uid === uid));
    const todosMarcados = miembrosValidos.length > 0 && miembrosValidos.every(uid => this._destinatariosSeleccionados.has(uid));
    if (todosMarcados) miembrosValidos.forEach(uid => this._destinatariosSeleccionados.delete(uid));
    else miembrosValidos.forEach(uid => this._destinatariosSeleccionados.add(uid));

    const term = document.getElementById('broadcastDestBuscar')?.value.trim().toLowerCase() || '';
    const filtrados = !term ? todosUsuarios : todosUsuarios.filter(u =>
      (u.username || '').toLowerCase().includes(term)
    );
    this._renderizarListaDestinatarios(filtrados);
    this._renderizarGruposDestino();
    this._actualizarContadorDestinatarios();
  },

  // Abre el MISMO modal de "Gestionar grupos" que usa "Generar sesión"
  // (crear/editar/eliminar sobre 'sessionGroups'): son literalmente los
  // mismos grupos en ambos sitios, no una copia. Un MutationObserver detecta
  // cuándo se cierra ese modal para refrescar aquí la rejilla de grupos con
  // los cambios (SessionInvites solo repinta su propia lista, con otro id).
  _abrirGestionGruposDestino() {
    SessionInvites._abrirGestionGrupos();
    if (this._obsGruposDestino) { try { this._obsGruposDestino.disconnect(); } catch(e) {} }
    this._obsGruposDestino = new MutationObserver(() => {
      if (!document.getElementById('sessGroupsModal')) {
        this._obsGruposDestino.disconnect();
        this._obsGruposDestino = null;
        this._renderizarGruposDestino();
      }
    });
    this._obsGruposDestino.observe(document.body, { childList: true });
  },

  _actualizarContadorDestinatarios() {
    const n = this._destinatariosSeleccionados.size;
    const chip = document.getElementById('broadcastDestContador');
    if (chip) chip.textContent = `${n} elegido${n === 1 ? '' : 's'}`;
    this._actualizarBotonEnvioBroadcast();
  },

  // Refleja la selección actual en el botón "ELEGIR USUARIOS (N)" y cambia
  // "ENVIAR A TODOS" por "ENVIAR A SELECCIONADOS (N)" en cuanto hay alguien
  // marcado; con la selección vacía, vuelve a "ENVIAR A TODOS".
  _actualizarBotonEnvioBroadcast() {
    const n = this._destinatariosSeleccionados.size;
    const countSpan = document.getElementById('broadcastCountElegidos');
    if (countSpan) countSpan.textContent = n;
    const enviarBtn = document.getElementById('broadcastEnviarBtn');
    if (enviarBtn) {
      enviarBtn.textContent = n > 0 ? `📢 ENVIAR A SELECCIONADOS (${n})` : '📢 ENVIAR A TODOS';
    }
  },

  _cerrarSelectorDestinatarios() {
    const modal = document.getElementById('broadcastDestModal');
    const overlay = document.getElementById('broadcastDestOverlay');
    if (modal) { modal.style.transition = 'none'; modal.style.opacity = '0'; }
    if (overlay) {
      overlay.style.transition = 'none'; overlay.style.pointerEvents = 'none'; overlay.style.opacity = '0';
      setTimeout(() => { modal?.remove(); overlay?.remove(); }, 200);
    }
  },

  async enviarMensajeATodos() {
    if (!AppState.isAdmin) return;
    const broadcastEl = document.getElementById('adminBroadcastText');
    const texto = broadcastEl ? broadcastEl.value.trim() : '';
    if (!texto) { Utils.showToast('Escribe un mensaje', 'warning'); return; }

    // Sin selección -> se envía a todos (comportamiento por defecto).
    let destinatarios = Array.from(this._destinatariosSeleccionados);
    const aElegidos = destinatarios.length > 0;
    const mensajeConfirm = aElegidos
      ? `¿Enviar este mensaje a ${destinatarios.length} usuario(s) elegido(s)?`
      : '¿Enviar este mensaje a TODOS los usuarios? (puede tardar unos segundos)';

    const confirmado = await Utils.confirm(aElegidos ? 'ENVÍO' : 'ENVÍO MASIVO', mensajeConfirm);
    if (!confirmado) return;

    Utils.showLoading();
    try {
      if (!aElegidos) {
        const snapshot = await firebaseServices.db.collection('users').get();
        destinatarios = snapshot.docs.map(doc => doc.id);
      }
      // El admin nunca se manda el mensaje a sí mismo (ni en "todos" ni si
      // se marcó en la selección): no tiene sentido y dejaba una bolita
      // de soporte sin leer imposible de quitar.
      destinatarios = destinatarios.filter(uid => uid !== AppState.currentUserId);
      if (!destinatarios.length) {
        Utils.showToast('No hay destinatarios', 'warning');
        return;
      }
      const broadcastId = firebaseServices.utils.createId();
      let enviados = 0, errores = 0;

      for (const uid of destinatarios) {
        try {
          await Storage.enviarMensajeSoporte(AppState.currentUserId, uid, texto, broadcastId);
          enviados++;
        } catch (e) {
          console.error(`Error enviando a ${uid}:`, e);
          errores++;
        }
      }
      Utils.showToast(`✅ Mensajes enviados: ${enviados} correctos, ${errores} errores`, errores === 0 ? 'success' : 'warning');
      if (broadcastEl) broadcastEl.value = '';
      this._destinatariosSeleccionados.clear();
      this._actualizarBotonEnvioBroadcast();
      this.cargarMensajesUsuarios(true);
    } catch (error) { 
      console.error('Error en envío:', error); 
      Utils.showToast('Error al enviar mensajes: ' + error.message, 'error'); 
    } finally { 
      Utils.hideLoading(); 
    }
  }
};

window.Admin = Admin;

// ==================== MÓDULO UI ====================
const UI = {
  consejos: [
    "La constancia vence al talento cuando el talento no entrena.",
    "El descanso no es pérdida de forma, es cuando el cuerpo se reconstruye.",
    "Confía en el proceso, no en la prisa.",
    "La Z2 (aeróbica) construye la base de todo corredor.",
    "Incluye fuerza 2 veces por semana; es el seguro de vida de tus articulaciones.",
    "Aumenta el kilometraje semanal no más de un 10% para evitar lesiones.",
    "El umbral de lactato es el mejor predictor de tu rendimiento en carrera.",
    "Las tiradas largas se hacen a ritmo de conversación, no de competición.",
    "Los días de series, la calidad importa más que la cantidad.",
    "El calentamiento y la vuelta a la calma no son opcionales, son parte del entreno.",
    "Dormir 8 horas es tan importante como la sesión de calidad.",
    "La hidratación empieza días antes de la carrera, no en el avituallamiento.",
    "Escucha a tu cuerpo: el dolor punzante es señal de parar, las agujetas son normales.",
    "Un masaje con rodillo de espuma puede ser tu mejor amigo (o tu peor enemigo, pero útil).",
    "Alterna zapatillas para dar tiempo a que la espuma recupere su forma.",
    "La nutrición post-entreno (ventana metabólica) acelera la recuperación.",
    "Divide la carrera en segmentos pequeños; el cerebro gestiona mejor metas cortas.",
    "Visualiza la carrera antes de correrla; el cerebro no distingue lo imaginado de lo real.",
    "Crea un mantra mental para los momentos duros. Repítelo.",
    "No salgas más rápido de lo planeado; el subidón inicial pasa factura al final.",
    "Cada entrenamiento tiene un propósito. Si no sabes cuál es, pregúntate por qué lo haces.",
    "Compara tu yo de hoy con tu yo de ayer, no con el de los demás.",
    "Los geles no se prueban el día de la carrera; entrena también tu estómago.",
    "El café 45 minutos antes de correr puede mejorar tu rendimiento (si lo toleras).",
    "No experimentes con comidas nuevas la noche antes de una competición.",
    "La cadencia ideal ronda los 180 pasos por minuto; contar durante 30 segundos y multiplicar por dos.",
    "Correr descalzo sobre césped de vez en cuando fortalece la musculatura del pie.",
    "Revisa tu pisada en una tienda especializada; unas zapatillas inadecuadas pueden causar lesiones.",
    "El éxito no se construye con un solo entrenamiento, sino con la suma de todos ellos."
  ],

  consejoIndex: 0,
  dailyInterval: null,
  consejoInterval: null,
  historialCargando: false,

  updateTip(elementId) {
    const el = document.getElementById(elementId);
    if (el) {
      el.innerHTML = '<span>' + this.consejos[this.consejoIndex] + '</span><small>pulsa para otro</small>';
      this.consejoIndex = (this.consejoIndex + 1) % this.consejos.length;
    }
  },

  changeDailyTip() { this.updateTip('dailyTip'); },
  changeConsejo() { this.updateTip('curiosity'); },

  startConsejoAutoChange() {
    if(this.dailyInterval) clearInterval(this.dailyInterval);
    if(this.consejoInterval) clearInterval(this.consejoInterval);
    this.dailyInterval = setInterval(() => { if(document.getElementById("loginPage")?.style.display !== "none") this.updateTip('dailyTip'); }, 8000);
    this.consejoInterval = setInterval(() => { if(document.getElementById("mainContent")?.style.display !== "none") this.updateTip('curiosity'); }, 8000);
  },

  marcarCampoTocado(c) {
    if (!AppState) return;
    AppState.camposTocados[c] = true;
    this.validarCampo(c);
    this.validarTodo();
  },

  validarCampo(c) {
    const el = document.getElementById(c);
    const err = document.getElementById(c + 'Error');
    if (!el || !err) return true;
    if(c === 'name') return true;
    if(!AppState || !AppState.camposTocados[c]) {
      err.classList.remove('visible');
      el.classList.remove('error');
      return true;
    }
    let ok = true;
    if(c === 'age') {
      const a = parseInt(el.value);
      ok = !isNaN(a) && a >= 14 && a <= 85;
    }
    else if(c === 'time') {
      const t = Utils.parseTime(el.value);
      ok = !isNaN(t) && t >= 5 && t <= 20;
    }
    if(!ok) {
      err.innerText = c === 'age' ? 'Edad 14-85' : 'Tiempo de tus 2 km en MM:SS (ej. 08:30)';
      err.classList.add('visible');
      el.classList.add('error');
    }
    else {
      err.classList.remove('visible');
      el.classList.remove('error');
    }
    return ok;
  },

  validarTodo() {
    const a = this.validarCampo('age'), t = this.validarCampo('time');
    const btn = document.getElementById("calcBtn");
    if(btn) btn.disabled = !(a && t);
    AppState.actualizarBotonCalcular();
  },

  async switchTab(tab) {
    if (typeof window.forzarScrollTop === 'function') window.forzarScrollTop();
    else window.scrollTo(0, 0);

    if (window.Chat && window.Chat.closeChat) {
      window.Chat.closeChat();
    }

    // 🔥 v4.63: ya NO se destruye el listener del muro al cambiar de
    // pestaña. Antes había aquí un `if (tab !== 'muro' && window.Wall) {
    // Wall.detenerListener(); }` que forzaba a reabrir el listener cada
    // vez que se volvía a la pestaña Muro -- con lo que Firestore pagaba
    // una lectura inicial de 20 documentos CADA VEZ, y además había que
    // esperar un nuevo snapshot antes de pintar. Ahora el listener se
    // mantiene abierto toda la sesión (se cierra solo en logout, ver
    // setCurrentUser/detenerListeners), y Wall.init() ya sabe si tiene
    // que pintar o no tocar nada.

    if (tab !== 'admin' && tab !== 'perfil' && window.Admin) {
      Admin.detenerEscuchaSesionesHoy();
    }

    const tabs = document.querySelectorAll('.tab-button');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(b => b.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    for(let b of tabs) {
      if(b.textContent.includes(tab === 'entreno' ? 'ENTRENO' : 
                               tab === 'plan' ? 'PLAN' : 
                               tab === 'historial' ? 'HISTORIAL' : 
                               tab === 'soporte' ? 'SOPORTE' : 
                               tab === 'perfil' ? 'PERFIL' : 
                               tab === 'amigos' ? 'AMIGOS' : 
                               tab === 'muro' ? 'MURO' : 'ADMIN')) { 
        b.classList.add('active'); 
        break; 
      }
    }

    const tabEl = document.getElementById(`tab-${tab}`);
    if (tabEl) tabEl.classList.add('active');

    try {
      if(tab === 'historial') {
        if (AppState) AppState.resetHistorialPagination();
        this.cargarHistorialCompleto(true).catch(e => console.warn('Error cargando historial:', e));
      }
      if(tab === 'plan') {
        this.cargarHistorialPlanes().catch(e => console.warn('Error cargando planes:', e));
        if (!AppState.planActualId && window.PlanGenerator) {
          PlanGenerator.mostrarUltimoPlanGuardado(true).catch(e => console.warn('Error auto-cargando último plan:', e));
        }
      }
      if(tab === 'soporte') { 
        this.cargarSoporteUsuario().catch(e => console.warn('Error cargando soporte:', e));
      }
      if(tab === 'perfil') {
        if (window.Profile) {
          Profile.cargarPerfil(false).catch(e => console.warn('Error cargando perfil:', e));
          setTimeout(() => {
            if (Profile._vincularToqueTodasLasEntradas) Profile._vincularToqueTodasLasEntradas();
          }, 50);
        }
        if (AppState.isAdmin) {
          // 🔥 FIX: antes este reset iba dentro de un setTimeout(100ms). Si
          // el admin había dejado abierto "Generar sesión" o "Soporte"
          // dentro de Administración, al volver a pulsar Configuración se
          // veía primero esa subpestaña vieja (porque su estado seguía tal
          // cual en el DOM) y justo después un parpadeo visible saltando a
          // "Panel de control". Al llamarlo aquí mismo, en el mismo tick en
          // que se activa la pestaña Perfil, el navegador solo llega a
          // pintar el estado final: entra siempre directo en Panel de
          // control, sin pasar visualmente por ningún otro subpanel.
          if (document.getElementById('soporte-admin-panel')) {
            Admin.cambiarSubtab('control');
          }
        }
      }
      if(tab === 'amigos') {
        if (window.Friends) {
          Friends.actualizarBadgeSolicitudes().catch(e => console.warn('Error actualizando badge:', e));
          const activeAmigosTab = document.querySelector('.amigos-tab.active');
          if (activeAmigosTab) {
            const tabText = activeAmigosTab.textContent.toLowerCase();
            if (tabText.includes('buscar')) {
              // 🔥 FIX: esto comprobaba Friends.todosUsuariosPagination.lastDoc,
              // que ya no existe desde que Explorar/Buscar usa _usuariosState
              // (friends.js v3.52) -- lanzaba un TypeError cada vez que se
              // volvía a esta pestaña con "Buscar" activa, y el catch de más
              // abajo lo tragaba en silencio. cargarTodosUsuarios(false) ya
              // decide solo si hace falta inicializar de cero (primera vez)
              // o si puede reutilizar el estado/caché que ya había (ver
              // friends.js v3.53: reabrir esta pantalla no cuesta lecturas
              // nuevas de Firestore salvo que de verdad haya cambiado algo).
              Friends.cargarTodosUsuarios(false).catch(e => console.warn('Error cargando usuarios:', e));
            } else if (tabText.includes('solicitudes')) {
              Friends.cargarSolicitudesRecibidas().catch(e => console.warn('Error cargando solicitudes:', e));
            } else if (tabText.includes('mis amigos')) {
              Friends.cargarListaAmigos().catch(e => console.warn('Error cargando amigos:', e));
            }
          } else {
            Friends.cargarTodosUsuarios(true).catch(e => console.warn('Error cargando usuarios:', e));
          }
        }
      }
      // 🔥 v4.68: FIX «la sesión recién marcada no aparece en el Muro hasta cambiar a Amigos y volver». El Muro es una
      // SUBPESTAÑA de Comunidad: si se marca una sesión estando en otra pestaña, el listener en vivo de Wall recibe la
      // publicación pero NO la pinta (el contenedor está oculto) y deja _renderPendiente = true. Wall.init() es quien
      // lo pinta, pero solo se llamaba al tocar el botón de subpestaña «Muro», nunca al entrar en Comunidad con el Muro
      // ya seleccionado. Ahora también se llama aquí (init() es idempotente y no cuesta lecturas).
      if (tab === 'comunidad' && window.Wall && document.getElementById('subtab-muro')?.classList.contains('active')) {
        Wall.init();
      }
      if(tab === 'muro') {
        if (window.Wall) {
          // 🔥 v4.63: ya NO se destruye el listener antes de llamar a
          // init(). init() es idempotente: si el muro ya está pintado (por
          // la precarga al iniciar sesión), no toca el DOM ni pide nada a
          // Firestore; si aún no lo estuviera (precarga falló o tardó más
          // de la cuenta), deja que el listener en vivo pinte la lista.
          Wall.init();
        }
      }
      if(tab === 'admin' && AppState && AppState.isAdmin) {
        Admin.cargarUsuarios(true).catch(e => console.warn('Error cargando usuarios admin:', e));
        Admin.cargarEstadisticas().catch(e => console.warn('Error cargando estadísticas:', e));
      }
    } catch (error) {
      console.error(`Error cargando pestaña ${tab}:`, error);
      Utils.showToast('Error al cargar contenido', 'error');
    }

    // Precarga en segundo plano el resto del contenido de esta sección (todas sus subpestañas), para que al pulsar
    // cualquiera de ellas ya esté pintado y no haya cargas (ver AppState.precargarPestana, al final de este archivo).
    try { if (AppState.precargarPestana) AppState.precargarPestana(tab); } catch (e) { console.warn('Error precargando pestaña', e); }

    this.guardarEstado();
  },

  // ============================================================
  // SOPORTE PARA USUARIO NORMAL: una única tarjeta de conversación con
  // el administrador (mismo diseño visual que usa el admin para cada
  // usuario), que al pulsarla abre el chat completo (mensajes propios y
  // del admin juntos, en orden) en vez de dos listas separadas de
  // "recibidos"/"enviados".
  // ============================================================

  _datosAdminSoporteCache: null,

  async _datosAdminSoporte() {
    if (this._datosAdminSoporteCache) return this._datosAdminSoporteCache;
    try {
      const adminUid = await Storage.getAdminUid();
      const admin = adminUid ? await Storage.getUser(adminUid) : null;
      this._datosAdminSoporteCache = {
        uid: adminUid || null,
        username: admin?.username ? Utils.capitalizeUsername(admin.username) : 'Soporte',
        photoURL: admin?.profile?.photoURL || null
      };
    } catch (e) {
      this._datosAdminSoporteCache = { uid: null, username: 'Soporte', photoURL: null };
    }
    return this._datosAdminSoporteCache;
  },

  async cargarSoporteUsuario(intento = 0) {
    const container = document.getElementById('soporteUsuarioCardContainer');
    if (!container) return;

    // Si la pestaña se abre justo cuando la app todavía está resolviendo
    // el login (p.ej. al volver de segundo plano), currentUserId puede
    // no estar listo todavía. Antes esto dejaba la tarjeta en blanco sin
    // más; ahora se reintenta un par de veces antes de rendirse.
    if (!AppState.currentUserId) {
      if (intento < 5) {
        if (!container.querySelector('.ri5-cargando')) container.innerHTML = '<p style="text-align:center; padding:40px;">' + Utils.cargandoHTML('CARGANDO') + '</p>';
        setTimeout(() => this.cargarSoporteUsuario(intento + 1), 400);
      } else {
        container.innerHTML = '<p style="text-align:center; padding:40px; color:var(--zone-5);">No se pudo identificar tu sesión. Vuelve a entrar en Soporte.</p>';
      }
      return;
    }

    try {
      const [mensajes, adminInfo] = await Promise.all([
        Storage.getMensajesSoporteUsuario(AppState.currentUserId),
        this._datosAdminSoporte()
      ]);

      let ultimoMensaje = null;
      let noLeidos = 0;
      for (const msg of mensajes) {
        if (!ultimoMensaje || (msg.timestamp?.toMillis?.() || 0) > (ultimoMensaje.timestamp?.toMillis?.() || 0)) {
          ultimoMensaje = msg;
        }
        if (!msg.leido && msg.toUid === AppState.currentUserId) noLeidos++;
      }

      this._renderizarTarjetaSoporteUsuario({
        uid: adminInfo.uid,
        username: adminInfo.username,
        photoURL: adminInfo.photoURL,
        ultimoMensaje,
        noLeidos,
        hayConversacion: mensajes.length > 0
      }, container);
    } catch (error) {
      console.error('Error cargando soporte de usuario:', error);
      if (document.getElementById('soporteUsuarioCardContainer')) {
        container.innerHTML = '<p style="text-align:center; padding:40px; color:var(--zone-5);">Error al cargar soporte. Sal y vuelve a entrar en esta pestaña.</p>';
      }
    }
  },

  // Misma tarjeta visual que usa Admin._renderizarListaSoporte (foto+
  // nombre centrados verticalmente a la izquierda, preview del último
  // mensaje centrado en la parte baja del bloque central, fecha/aviso a
  // la derecha, tarjeta entera pintada del color de notificación si hay
  // mensajes no leídos) -- aquí para una sola tarjeta fija: la
  // conversación con el administrador.
  //
  // SIN PAPELERA: a diferencia de la lista del admin, esta tarjeta no
  // lleva botón de eliminar. La conversación es con soporte (el admin),
  // así que el usuario nunca debe poder borrarla por su cuenta.
  _renderizarTarjetaSoporteUsuario(datos, container) {
    const fecha = datos.ultimoMensaje?.timestamp?.toDate ? datos.ultimoMensaje.timestamp.toDate().toLocaleString() : '—';
    const textoPreview = datos.hayConversacion
      ? (datos.ultimoMensaje?.texto ? Utils.noTr(datos.ultimoMensaje.texto.substring(0, 60)) : '')
      : 'Toca para escribirnos';
    const nombre = Utils.escapeHTML(datos.username);

    const tieneNoLeidos = datos.noLeidos > 0;
    const cardBg = tieneNoLeidos ? 'var(--notification-color)' : 'var(--bg-secondary)';
    const cardBorder = tieneNoLeidos ? 'var(--notification-color)' : 'var(--border-color)';
    const colorNombre = tieneNoLeidos ? '#241505' : 'var(--accent-yellow)';
    const colorSecundario = tieneNoLeidos ? 'rgba(0,0,0,0.65)' : 'var(--text-secondary)';
    const avatarPlaceholderBg = tieneNoLeidos ? 'rgba(0,0,0,0.18)' : 'var(--bg-secondary)';

    const avatar = datos.photoURL ? `<img data-nivel-uid="${datos.uid}" src="${Utils.escapeHTML(datos.photoURL)}" style="width:46px;height:46px;border-radius:50%;object-fit:cover;box-sizing:border-box;border:2px solid ${Utils.colorAroNivel(datos.uid)};">` : `<div data-nivel-uid="${datos.uid}" style="width:46px;height:46px;border-radius:50%;box-sizing:border-box;border:2px solid ${Utils.colorAroNivel(datos.uid)};background:${avatarPlaceholderBg};display:flex;align-items:center;justify-content:center;font-size:20px;">👤</div>`;
    const badgeNoLeidos = tieneNoLeidos ? `<span style="background:rgba(0,0,0,0.75);color:#fff;font-size:10px;font-weight:600;padding:2px 8px;border-radius:20px;white-space:nowrap;">${datos.noLeidos} nuevo${datos.noLeidos > 1 ? 's' : ''}</span>` : '';

    container.innerHTML = `
      <div id="tarjetaSoporteUsuario" style="display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:auto auto auto;column-gap:8px;row-gap:4px;padding:12px;background:${cardBg};border:1px solid ${cardBorder};border-radius:14px;cursor:pointer;transition:background 0.2s, border-color 0.2s;">
        <div style="grid-column:1;grid-row:1 / 4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">
          ${avatar}
          <span style="font-weight:600;font-size:14px;color:${colorNombre};text-align:center;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${nombre}</span>
        </div>
        <span style="grid-column:3;grid-row:1;font-size:12px;color:${colorSecundario};align-self:start;justify-self:end;white-space:nowrap;">${datos.hayConversacion ? fecha : ''}</span>
        <div style="grid-column:3;grid-row:2;align-self:center;justify-self:end;">${badgeNoLeidos}</div>
        <div style="grid-column:2;grid-row:3;align-self:end;justify-self:center;font-size:14px;color:${colorSecundario};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;max-width:100%;font-style:${datos.hayConversacion ? 'normal' : 'italic'};">${textoPreview}</div>
      </div>
    `;

    Utils.aplicarAroNivel(document.getElementById('tarjetaSoporteUsuario'));
    document.getElementById('tarjetaSoporteUsuario')?.addEventListener('click', () => this.abrirChatSoporteUsuario());
  },

  _chatSoporteAbierto: false,

  async abrirChatSoporteUsuario() {
    if (!AppState.currentUserId) return;
    Utils.showLoading();
    try {
      const adminInfo = await this._datosAdminSoporte();
      const mensajes = (await Storage.getMensajesSoporteUsuario(AppState.currentUserId))
        .sort((a, b) => (a.timestamp?.toMillis?.() || 0) - (b.timestamp?.toMillis?.() || 0));

      // Marcar como leídos los mensajes que nos mandó el admin
      const noLeidos = mensajes.filter(msg => !msg.leido && msg.toUid === AppState.currentUserId);
      for (const msg of noLeidos) {
        try {
          await firebaseServices.db.collection('users').doc(AppState.currentUserId).collection('mensajes').doc(msg.id).update({ leido: true });
        } catch (e) {
          console.warn('Error marcando mensaje de soporte como leído:', e);
        }
      }

      this._mostrarModalChatSoporteUsuario(mensajes, adminInfo);
      this._chatSoporteAbierto = true;

      if (noLeidos.length > 0) {
        this.actualizarBadgeMensajes();
        this.cargarSoporteUsuario();
      }
    } catch (error) {
      console.error('Error abriendo chat de soporte:', error);
      Utils.showToast('Error al cargar la conversación', 'error');
    } finally {
      Utils.hideLoading();
    }
  },

  // Refresca en vivo los mensajes del chat de soporte cuando ya está
  // abierto (p.ej. ha llegado una respuesta nueva del admin mientras el
  // usuario tenía el modal abierto), sin volver a abrir el modal ni
  // mostrar la animación de carga.
  async _actualizarChatSoporteUsuarioEnVivo() {
    if (!this._chatSoporteAbierto || !AppState.currentUserId) return;
    const container = document.getElementById('chatSoporteUsuarioMensajes');
    if (!container) { this._chatSoporteAbierto = false; return; }

    const mensajes = (await Storage.getMensajesSoporteUsuario(AppState.currentUserId))
      .sort((a, b) => (a.timestamp?.toMillis?.() || 0) - (b.timestamp?.toMillis?.() || 0));

    const noLeidos = mensajes.filter(msg => !msg.leido && msg.toUid === AppState.currentUserId);
    for (const msg of noLeidos) {
      try {
        await firebaseServices.db.collection('users').doc(AppState.currentUserId).collection('mensajes').doc(msg.id).update({ leido: true });
      } catch (e) {
        console.warn('Error marcando mensaje de soporte como leído:', e);
      }
    }

    container.innerHTML = '';
    if (mensajes.length === 0) {
      container.innerHTML = '<p style="text-align:center; color:var(--text-secondary); padding:20px;">Todavía no hay mensajes. Escríbenos tu consulta aquí abajo.</p>';
    } else {
      for (const msg of mensajes) {
        container.appendChild(this._crearBurbujaChatSoporteUsuario(msg));
      }
      container.scrollTop = container.scrollHeight;
    }

    if (noLeidos.length > 0) {
      this.actualizarBadgeMensajes();
      this.cargarSoporteUsuario();
    }
  },

  _mostrarModalChatSoporteUsuario(mensajes, adminInfo) {
    document.getElementById('chatSoporteUsuarioModal')?.remove();
    document.getElementById('chatSoporteUsuarioOverlay')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'chatSoporteUsuarioOverlay';
    overlay.style.cssText = `
      position:fixed; top:0; left:0; width:100%; height:100%;
      background:rgba(0,0,0,0.85); backdrop-filter:blur(4px);
      z-index:20000; display:flex; align-items:center; justify-content:center;
      opacity:0; transition:opacity 0.2s ease;
    `;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.cerrarChatSoporteUsuario(); });

    const modal = document.createElement('div');
    modal.id = 'chatSoporteUsuarioModal';
    modal.style.cssText = `
      background:var(--bg-card); border:1px solid var(--border-color);
      border-radius:16px; max-width:600px; width:90%;
      height:65vh; height:calc(var(--ri5-vh, 1vh) * 65); max-height:80vh; max-height:calc(var(--ri5-vh, 1vh) * 80);
      display:flex; flex-direction:column; overflow:hidden;
      box-shadow:var(--shadow-lg); opacity:0; transition:opacity 0.2s ease;
    `;

    const header = document.createElement('div');
    header.style.cssText = `
      display:flex; justify-content:center; align-items:center;
      padding:16px 20px; border-bottom:1px solid var(--border-color);
      background:var(--bg-primary); flex-shrink:0;
    `;
    header.innerHTML = `<span style="font-size:16px; font-weight:600; color:var(--accent-yellow); text-align:center;">💬 Soporte con ${Utils.escapeHTML(adminInfo.username)}</span>`;
    modal.appendChild(header);

    const messagesContainer = document.createElement('div');
    messagesContainer.id = 'chatSoporteUsuarioMensajes';
    messagesContainer.style.cssText = `
      flex:1; overflow-y:auto; padding:16px;
      display:flex; flex-direction:column; gap:8px;
      background:var(--bg-secondary);
      min-height:0;
    `;

    if (mensajes.length === 0) {
      messagesContainer.innerHTML = '<p style="text-align:center; color:var(--text-secondary); padding:20px;">Todavía no hay mensajes. Escríbenos tu consulta aquí abajo.</p>';
    } else {
      for (const msg of mensajes) {
        messagesContainer.appendChild(this._crearBurbujaChatSoporteUsuario(msg));
      }
      setTimeout(() => { messagesContainer.scrollTop = messagesContainer.scrollHeight; }, 50);
    }
    modal.appendChild(messagesContainer);

    const footer = document.createElement('div');
    footer.style.cssText = `
      display:flex; gap:8px; padding:12px 16px;
      border-top:1px solid var(--border-color);
      background:var(--bg-primary); flex-shrink:0;
      align-items:center;
    `;
    footer.innerHTML = `
      <input type="text" id="chatSoporteUsuarioInput" placeholder="Escribe tu mensaje..." style="
        flex:1; margin:0; padding:0 12px; height:44px;
        border-radius:14px; background:var(--bg-secondary);
        border:1px solid var(--border-color); color:var(--text-primary);
        font-size:16px;
      ">
      <button id="chatSoporteUsuarioEnviarBtn" class="action-button" style="
        width:auto; padding:0 24px; margin:0; height:44px; border-radius:14px;
        background:var(--accent-blue); color:var(--on-accent); border:none;
        font-weight:600; cursor:pointer; font-size:16px;
        display:flex; align-items:center; justify-content:center; line-height:normal;
      ">ENVIAR</button>
    `;
    modal.appendChild(footer);

    const closeButtonContainer = document.createElement('div');
    closeButtonContainer.style.cssText = `
      padding:12px 16px; border-top:1px solid var(--border-color);
      background:var(--bg-primary); display:flex; justify-content:center;
    `;
    const closeBtn = document.createElement('button');
    closeBtn.className = 'action-button';
    closeBtn.style.cssText = `
      width:auto; padding:0 24px; margin:0; border-radius:14px;
      background:transparent; border:1px solid var(--border-color-light);
      color:var(--text-primary); cursor:pointer; font-size:16px;
      height:44px; display:flex; align-items:center; justify-content:center;
      line-height:normal;
    `;
    closeBtn.textContent = 'CERRAR';
    closeBtn.onclick = () => this.cerrarChatSoporteUsuario();
    closeButtonContainer.appendChild(closeBtn);
    modal.appendChild(closeButtonContainer);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);

    const input = document.getElementById('chatSoporteUsuarioInput');
    const sendBtn = document.getElementById('chatSoporteUsuarioEnviarBtn');
    const enviar = () => {
      const texto = input.value.trim();
      if (!texto || !adminInfo.uid) return;
      this._enviarMensajeChatSoporteUsuario(adminInfo.uid, texto, messagesContainer);
      input.value = '';
    };
    sendBtn.addEventListener('click', enviar);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') enviar(); });
  },

  _crearBurbujaChatSoporteUsuario(msg) {
    const esMio = msg.fromUid === AppState.currentUserId;
    const div = document.createElement('div');
    div.style.cssText = `
      max-width:75%; padding:8px 12px; border-radius:14px;
      ${esMio
        ? 'align-self:flex-end; background:var(--accent-blue); color:var(--on-accent);'
        : 'align-self:flex-start; background:var(--bg-primary); color:var(--text-primary); border:1px solid var(--border-color);'
      }
      word-wrap:break-word;
    `;
    div.textContent = msg.texto;
    div.setAttribute('data-no-i18n', '');
    const time = document.createElement('div');
    time.style.cssText = `
      font-size:10px; margin-top:4px; text-align:right;
      ${esMio ? 'color:rgba(255,255,255,0.7);' : 'color:var(--text-secondary);'}
    `;
    time.textContent = msg.timestamp?.toDate ? msg.timestamp.toDate().toLocaleString() : (msg.fecha || '');
    div.appendChild(time);
    return div;
  },

  async _enviarMensajeChatSoporteUsuario(adminUid, texto, container) {
    const ok = await Storage.enviarMensajeSoporte(AppState.currentUserId, adminUid, texto);
    if (ok) {
      const bubble = this._crearBurbujaChatSoporteUsuario({ fromUid: AppState.currentUserId, texto, timestamp: null, fecha: new Date().toLocaleString() });
      container.appendChild(bubble);
      container.scrollTop = container.scrollHeight;
      this.cargarSoporteUsuario();
      Utils.showToast('✅ Mensaje enviado', 'success');
    } else {
      Utils.showToast('Error al enviar mensaje', 'error');
    }
  },

  cerrarChatSoporteUsuario() {
    const overlay = document.getElementById('chatSoporteUsuarioOverlay');
    const modal = document.getElementById('chatSoporteUsuarioModal');
    if (modal) { modal.style.transition = 'none'; modal.style.opacity = '0'; }
    if (overlay) {
      overlay.style.transition = 'none'; overlay.style.pointerEvents = 'none'; overlay.style.opacity = '0';
      setTimeout(() => { modal?.remove(); overlay?.remove(); }, 200);
    }
    this._chatSoporteAbierto = false;
  },

  actualizarBadgeMensajes() {
    const badge = document.getElementById('soporteBadge');
    // Mensajes sin leer que deben avisar en Configuración: los del propio usuario (respuestas de soporte) y, si es
    // admin, también los de los usuarios que le escriben a soporte. Antes los de admin solo salían dentro de
    // Administración > Soporte, así que desde fuera no había forma de saber que había un mensaje esperando.
    const conteoTotal = (AppState.mensajesNoLeidos || 0) + (AppState.isAdmin ? (AppState.mensajesSoporteAdminNoLeidos || 0) : 0);
    if (badge) {
      const count = conteoTotal;
      if (count > 0) {
        badge.textContent = count > 9 ? '9+' : count;
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    }
    // Bolita numerada sobre la pestaña Administración / Soporte de Configuración (para el admin, el atleta ya tiene
    // su aviso con el color de la pestaña). Las cuenta el mismo total que la de la barra de abajo.
    const bolitaTab = document.getElementById('perfilSoporteBadge');
    if (bolitaTab) {
      if (AppState.isAdmin && conteoTotal > 0) {
        bolitaTab.textContent = conteoTotal > 9 ? '9+' : conteoTotal;
        bolitaTab.classList.remove('hidden');
      } else {
        bolitaTab.classList.add('hidden');
      }
    }
    const tab = document.querySelector('.subtab-button[data-subtab="perfil-soporte"]');
    if (tab) {
      if (conteoTotal > 0) {
        tab.classList.add('soporte-unread');
      } else {
        tab.classList.remove('soporte-unread');
      }
    }
  },

  cerrarPlan() {
    const calendario = document.getElementById("calendarioEntreno");
    const cuestionario = document.getElementById("cuestionarioEntreno");
    if (calendario) calendario.style.display = "none";
    if (cuestionario) cuestionario.style.display = "block";
    if (AppState) AppState.limpiarDatosPlan();
    this.guardarEstado();
  },

  initDiasCheckboxes() {
    const c = document.getElementById('diasSemanaContainer');
    if (!c) return;
    const dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    let h = '';
    for(let i = 0; i < 7; i++) {
      const n = i + 1;
      const checked = (n <= 5) ? 'checked' : '';
      h += `<div class="dia-checkbox"> <input type="checkbox" id="dia${n}" value="${n}" ${checked}> <label for="dia${n}">${dias[i]}</label> </div>`;
    }
    c.innerHTML = h;
  },

  guardarEstado() {
    if (!AppState || !AppState.currentUserId) return;
    const uid = AppState.currentUserId;
    const activeTab = document.querySelector('.bottom-nav-item.active')?.dataset.tab || 'inicio';
    const calendario = document.getElementById('calendarioEntreno');
    const planVisible = calendario ? calendario.style.display === 'block' : false;
    const estado = {
      activeTab: activeTab,
      planVisible: planVisible,
      planId: AppState.planActualId,
      trimestre: AppState.trimestreActual
    };
    sessionStorage.setItem('ri5_estado', JSON.stringify(estado));
    if (planVisible && AppState.planActualId) {
      const estadoPlan = {
        planId: AppState.planActualId,
        trimestre: AppState.trimestreActual,
        visible: true
      };
      localStorage.setItem(`ri5_plan_${uid}`, JSON.stringify(estadoPlan));
    } else {
      localStorage.removeItem(`ri5_plan_${uid}`);
    }
  },

  async restaurarEstado() {
    if (!AppState || !AppState.currentUserId) return;
    const uid = AppState.currentUserId;

    const storedPlan = localStorage.getItem(`ri5_plan_${uid}`);
    if (storedPlan) {
      try {
        const { planId, trimestre, visible } = JSON.parse(storedPlan);
        if (visible && planId) {
          const planExiste = await Storage.getPlanCompleto(uid, planId);
          if (planExiste && planExiste.sesiones && planExiste.sesiones.length > 0) {
            console.log(`🔄 Restaurando plan ${planId} desde localStorage`);
            if (AppState) {
              AppState.planActualId = planId;
              AppState.trimestreActual = trimestre || 0;
              AppState.sesionesRealizadas = planExiste.sesionesRealizadas || {};
              AppState.diasDobles = planExiste.diasDobles || {};
              AppState.feedbackSesiones = planExiste.feedback || {};
              if (window.PlanGenerator && PlanGenerator._cargasFusionar) PlanGenerator._cargasFusionar(planExiste.cargas, planExiste.propios);
              AppState.planGeneradoActual = planExiste.params;
              AppState.planActualTipo = planExiste.tipo || null;
            }
            const calendario = document.getElementById("calendarioEntreno");
            const cuestionario = document.getElementById("cuestionarioEntreno");
            if (calendario) calendario.style.display = "block";
            if (cuestionario) cuestionario.style.display = "none";
            if (window.PlanGenerator) PlanGenerator.mostrarCalendario(planExiste.sesiones);
            const resumen = document.getElementById("resumenObjetivo");
            if (resumen) resumen.innerText = planExiste.resumen || 'Plan cargado';
            const nombrePlanEl = document.getElementById('nombrePlanTexto');
            if (nombrePlanEl) nombrePlanEl.textContent = window.nombrePlanVisible(planExiste);
          }
        }
      } catch (e) {
        console.warn('Error restaurando plan desde localStorage:', e);
      }
    }
  },

  async cargarHistorialCompleto(reset = false) {
    const container = document.getElementById("historialContainer");
    if(!container) return;
    if(!AppState || !AppState.currentUserId) { container.innerHTML = '<p style="text-align:center; padding:20px;">Sin historial</p>'; return; }
    if (!AppState.historialPagination) AppState.historialPagination = { lastDoc: null, hasMore: true, loading: false };
    if (AppState.historialPagination.loading) return;
    AppState.historialPagination.loading = true;
    if (reset) { container.innerHTML = '<div style="text-align:center; padding:20px;">' + Utils.cargandoHTML('CARGANDO') + '</div>'; AppState.historialPagination.lastDoc = null; AppState.historialPagination.hasMore = true; }
    try {
      const limitSelect = document.getElementById('historialLimit');
      const limit = limitSelect ? parseInt(limitSelect.value) : 10;
      const result = await Storage.getHistorial(AppState.currentUserId, limit, reset ? null : AppState.historialPagination.lastDoc);
      if (reset) { await Utils.esperarAnimacion(container); container.innerHTML = ''; }
      if (result.items.length === 0) { if (reset) container.innerHTML = '<p style="text-align:center; padding:20px;">Sin cálculos guardados</p>'; AppState.historialPagination.hasMore = false; AppState.historialPagination.loading = false; return; }
      AppState.historialPagination.lastDoc = result.lastDoc;
      AppState.historialPagination.hasMore = result.items.length === limit;
      let html = container.innerHTML;
      result.items.forEach((it) => {
        let zonas = '';
        if(it.zonasResumen && Array.isArray(it.zonasResumen)) {
          zonas = '<div class="zonas-pastillas">';
          it.zonasResumen.forEach(z => {
            if (z.max === "MÁX") zonas += `<span class="zona-pastilla ${z.zona.toLowerCase()}"><span></span> ${z.zona}: >${z.min}</span>`;
            else zonas += `<span class="zona-pastilla ${z.zona.toLowerCase()}"><span></span> ${z.zona}: ${z.min}-${z.max}</span>`;
          });
          zonas += '</div>';
        }
        const pred = it.predicciones ? `<div class="predicciones">📊 ${Utils.escapeHTML(it.predicciones)}</div>` : '';
        const hora = it.hora ? `<div class="hora-detalle">🕒 ${Utils.escapeHTML(it.hora)}</div>` : '';
        const resumen = it.resumen ? Utils.escapeHTML(it.resumen) : (it.nombre + ' · ' + it.edad + ' años');
        html += `<div class="historial-item" onclick="toggleHistorialDetalle(this)"> <div class="fecha">📅 ${it.date || ''}</div> <div class="resumen">${resumen}</div> <button class="delete-icon" onclick="event.stopPropagation(); borrarEntradaHistorial('${it.id}')">🗑️</button> <div class="detalle">${hora}${pred}${zonas}${it.fcMax ? `<div>❤️ FC Máx: ${it.fcMax} lpm</div>`: ''}${it.umbral ?`<div>⚡ Umbral: ${it.umbral} lpm</div>` : ''}</div> </div>`;
      });
      if (AppState.historialPagination.hasMore) html += `<div style="text-align:center; margin-top:20px;"><button class="action-button" onclick="cargarMasHistorial()" style="width:auto; padding:10px 20px;">CARGAR MÁS</button></div>`;
      container.innerHTML = html;
    } catch (error) { console.error('Error cargando historial:', error); if (reset) container.innerHTML = '<p style="text-align:center; padding:20px;">Error al cargar</p>'; }
    finally { if (AppState && AppState.historialPagination) AppState.historialPagination.loading = false; }
  },

  toggleHistorialDetalle(el) { if(el) el.classList.toggle('abierto'); },

  async borrarEntradaHistorial(entryId) {
    if(!AppState || !AppState.currentUserId || !entryId) return;
    const confirmed = await Utils.confirm('Eliminar entrada', '¿Eliminar esta entrada?');
    if(!confirmed) return;
    try { await Storage.deleteHistorialEntry(AppState.currentUserId, entryId); if (AppState) AppState.resetHistorialPagination(); await this.cargarHistorialCompleto(true); Utils.showToast('✅ Entrada eliminada', 'success'); }
    catch (error) { console.error('Error borrando entrada:', error); Utils.showToast('Error al eliminar', 'error'); }
  },

  async borrarHistorial() {
    if(!AppState || !AppState.currentUserId) return;
    const confirmed = await Utils.confirm('Limpiar historial', '¿Eliminar todo el historial?');
    if(!confirmed) return;
    Utils.showLoading();
    try {
      const snapshot = await firebaseServices.db.collection('users').doc(AppState.currentUserId).collection('historial').get();
      const batch = firebaseServices.db.batch();
      snapshot.docs.forEach(doc => batch.delete(doc.ref));
      await batch.commit();
      if (AppState) AppState.resetHistorialPagination();
      await this.cargarHistorialCompleto(true);
      Utils.showToast('✅ Historial limpio', 'success');
    } catch (error) { console.error('Error borrando historial:', error); Utils.showToast('Error al limpiar', 'error'); }
    finally { Utils.hideLoading(); }
  },

  async cargarHistorialPlanes() {
    const container = document.getElementById('planesHistorialContainer');
    const section = document.getElementById('planesHistorial');
    if (!container || !section) return;
    if (!AppState || !AppState.currentUserId || !AppState.isPremium) { section.style.display = 'none'; return; }
    try {
      const planes = await Storage.getHistorialPlanes(AppState.currentUserId, 5);
      if (!planes || planes.length === 0) { section.style.display = 'none'; return; }
      section.style.display = 'block';
      let html = '';
      planes.forEach((plan) => {
        const fecha = plan.fechaCreacion ? new Date(plan.fechaCreacion).toLocaleDateString() : '';
        const params = plan.params || {};
        // 🔥 v4.91: un plan "personalizado" (el calendario que se rellena con las sesiones que manda el entrenador
        // o el administrador) se guarda con distancia 'personalizado' y diasPorSemana 0. Antes caía en la rama
        // por defecto y se pintaba "MARATÓN · ? días", que no es verdad. Ahora tiene su propia etiqueta y,
        // en vez de los días por semana, cuenta cuántas sesiones tiene programadas.
        const esPersonalizado = plan.tipo === 'personalizado' || params.distancia === 'personalizado';
        const mapaDistancias = { '2k': '2K', '5k': '5K', '10k': '10K', 'medio': 'MEDIA', 'maraton': 'MARATÓN', 'gimnasio': 'GIMNASIO' };
        const distancia = esPersonalizado ? '' : (mapaDistancias[params.distancia] || '');
        const nombrePlan = window.nombrePlanVisible(plan);
        let resumenHtml;
        if (esPersonalizado) {
          const nSes = Array.isArray(plan.sesiones) ? plan.sesiones.filter(x => x && x.tipo !== 'descanso').length : 0;
          const textoSes = nSes > 0 ? `${nSes} ${nSes === 1 ? 'sesión programada' : 'sesiones programadas'}` : 'Aún sin sesiones';
          // Si el título ya dice «Tu calendario personalizado» no se repite la etiqueta; si el plan tiene un nombre propio
          // (p. ej. «14 CIA»), la etiqueta aclara de qué tipo de plan se trata.
          const etiqueta = nombrePlan === 'Tu calendario personalizado' ? '' : '<span class="plan-badge-personalizado">📅 TU CALENDARIO PERSONALIZADO</span><br>';
          resumenHtml = `${etiqueta}${textoSes}`;
        } else {
          const dias = Number(params.diasPorSemana) || 0;
          resumenHtml = Utils.escapeHTML([distancia, dias > 0 ? `${dias} días/semana` : '', params.nivel || ''].filter(Boolean).join(' · '));
        }
        html += `<div class="plan-card" data-plan-id="${plan.id}" onclick="if(!event.target.closest('button')) cargarPlanDesdeHistorial('${plan.id}')"> <div class="plan-info"> <div class="plan-titulo">${Utils.escapeHTML(nombrePlan)}</div> <div class="plan-fecha">📅 ${Utils.escapeHTML(fecha)}</div> <div class="plan-resumen">${resumenHtml}</div> </div> <button class="delete-plan" onclick="event.stopPropagation(); eliminarPlanHistorial('${plan.id}')">🗑️</button> </div>`;
      });
      container.innerHTML = html;
    } catch (error) { console.error('Error cargando historial de planes:', error); section.style.display = 'none'; }
  },

  async cargarPlanDesdeHistorial(planId) {
    if (!AppState || !AppState.currentUserId || !planId) return;
    try {
      Utils.showLoading();
      const planCompleto = await Storage.getPlanCompleto(AppState.currentUserId, planId);
      if (!planCompleto) { Utils.hideLoading(); Utils.showToast('El plan ya no existe', 'error'); return; }
      if (!planCompleto.sesiones || planCompleto.sesiones.length === 0) { Utils.hideLoading(); Utils.showToast('El plan está corrupto', 'error'); return; }
      if (AppState) {
        AppState.planGeneradoActual = planCompleto.params;
        AppState.planActualId = planId;
        AppState.planActualTipo = planCompleto.tipo || null;
        AppState.sesionesRealizadas = planCompleto.sesionesRealizadas || {};
        AppState.diasDobles = planCompleto.diasDobles || {};
        AppState.feedbackSesiones = planCompleto.feedback || {};
        if (window.PlanGenerator && PlanGenerator._cargasFusionar) PlanGenerator._cargasFusionar(planCompleto.cargas, planCompleto.propios);
        AppState.trimestreActual = 0;
      }
      const calendario = document.getElementById("calendarioEntreno");
      const cuestionario = document.getElementById("cuestionarioEntreno");
      if (calendario) calendario.style.display = "block";
      if (cuestionario) cuestionario.style.display = "none";
      if (window.PlanGenerator) PlanGenerator.mostrarCalendario(planCompleto.sesiones);
      const resumen = document.getElementById("resumenObjetivo");
      if (resumen) resumen.innerText = planCompleto.resumen || 'Plan cargado';
      const nombrePlanEl = document.getElementById('nombrePlanTexto');
      if (nombrePlanEl) nombrePlanEl.textContent = window.nombrePlanVisible(planCompleto);

      if (typeof cargarDashboard === 'function') {
        cargarDashboard();
      }

      await window.switchTab('plan');
      this.guardarEstado();
      Utils.scrollToElement('calendarioEntreno', -20);
      Utils.hideLoading();
    } catch (e) {
      console.error('Error cargando plan:', e);
      Utils.hideLoading();
      Utils.showToast('Error al cargar el plan', 'error');
    }
  },

  async eliminarPlanHistorial(planId) {
    if (!AppState || !AppState.currentUserId || !planId) return;
    const confirmed = await Utils.confirm('Eliminar plan', '¿Eliminar este plan?');
    if (!confirmed) return;
    try { await Storage.deletePlan(AppState.currentUserId, planId); await this.cargarHistorialPlanes(); if (document.getElementById('historialContent')?.classList.contains('abierto')) { if (AppState) AppState.resetHistorialPagination(); await this.cargarHistorialCompleto(true); } Utils.showToast('✅ Plan eliminado', 'success'); }
    catch (error) { console.error('Error eliminando plan:', error); Utils.showToast('Error al eliminar', 'error'); }
  }
};

// ==================== MÓDULO PWA ====================
const PWA = {
  init() {
    window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); AppState.deferredPrompt = e; if(localStorage.getItem('pwa_installed') !== 'true') { const banner = document.getElementById('pwa-banner'); if (banner) banner.style.display = 'flex'; } });
    window.addEventListener('appinstalled', () => { const banner = document.getElementById('pwa-banner'); if (banner) banner.style.display = 'none'; AppState.deferredPrompt = null; localStorage.setItem('pwa_installed', 'true'); Utils.showToast('✅ App instalada', 'success'); });
  },

  async instalarPWA() {
    if(!AppState.deferredPrompt) { Utils.showToast('Para instalar: menú del navegador → "Añadir a pantalla de inicio"', 'info'); return; }
    try { AppState.deferredPrompt.prompt(); const choiceResult = await AppState.deferredPrompt.userChoice; if(choiceResult.outcome === 'accepted') { localStorage.setItem('pwa_installed', 'true'); Utils.showToast('✅ Instalando…', 'success'); } AppState.deferredPrompt = null; const banner = document.getElementById('pwa-banner'); if (banner) banner.style.display = 'none'; } catch (error) { console.error('Error instalando PWA:', error); Utils.showToast('Error al instalar', 'error'); }
  },

  cerrarBannerPWA() { const banner = document.getElementById('pwa-banner'); if (banner) banner.style.display = 'none'; localStorage.setItem('pwa_banner_closed', 'true'); },

  // Aviso «nueva versión»: una ventana que CAE como la de una insignia (mismo golpe y onda dorada), con ACTUALIZAR y MÁS TARDE.
  // Sale cuando ya terminó la animación de entrada y no hay otra pantalla encima. «Más tarde» la esconde; vuelve a salir al volver a abrir la app.
  _updEstado: null,
  _avisarActualizacion() {
    if (!this._updEstado) {
      this._updEstado = { pendiente: true, visible: false };
      const _reaparece = () => {
        // Al volver a la app (cerrarla y abrirla de nuevo sin que se recargue) el aviso reaparece si se había dejado para más tarde.
        if (document.visibilityState === 'visible' && this._updEstado && this._updEstado.pendiente && !this._updEstado.visible) this._avisarActualizacion();
      };
      document.addEventListener('visibilitychange', _reaparece);
      window.addEventListener('pageshow', _reaparece);
      window.addEventListener('focus', _reaparece);
    }
    if (this._updEstado.visible || document.getElementById('ri5UpdVentana')) return;
    const esperar = () => {
      const _c = document.getElementById('loadingOverlay');
      const ocupado = document.body.classList.contains('ri5-booting') || document.getElementById('ri5Celebracion') || (_c && _c.classList.contains('active'));
      if (ocupado) { setTimeout(esperar, 500); return; }
      if (this._updEstado.visible || document.getElementById('ri5UpdVentana')) return;
      this._updEstado.visible = true;
      this._mostrarVentanaActualizacion();
    };
    esperar();
  },

  _mostrarVentanaActualizacion() {
    const en = !!(window.I18n && I18n.lang === 'en');
    const T = en
      ? { t: 'NEW VERSION AVAILABLE', d: 'A new version of the app is ready. Update to get the latest improvements.', ok: 'UPDATE' }
      : { t: 'NUEVA VERSIÓN DISPONIBLE', d: 'Hay una versión nueva de la app lista. Actualiza para tener las últimas mejoras.', ok: 'ACTUALIZAR' };
    const ov = document.createElement('div');
    ov.id = 'ri5UpdVentana';
    ov.setAttribute('data-no-i18n', '');
    ov.setAttribute('data-no-fade', '1');
    ov.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; z-index:2147482000; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.72); padding:20px; box-sizing:border-box;';
    ov.innerHTML = '<div style="position:relative; width:100%; max-width:340px;">'
      + '<span data-upd-anillo style="position:absolute; top:0; left:0; right:0; bottom:0; border-radius:16px; border:2px solid #d9bd80; opacity:0; pointer-events:none;"></span>'
      + '<div data-upd-tarjeta style="position:relative; background:var(--bg-card); border:1px solid var(--gold); border-radius:16px; padding:26px 20px 20px; text-align:center; box-shadow:var(--shadow-lg); font-family:inherit;">'
      + '<div style="font-size:15px; font-weight:700; letter-spacing:2px; color:var(--gold);">' + T.t + '</div>'
      + '<div style="font-size:13px; line-height:1.5; color:var(--text-secondary); margin:10px auto 18px; max-width:270px;">' + T.d + '</div>'
      + '<button type="button" data-upd-ok class="action-button button-main" style="width:100%; margin:0;">' + T.ok + '</button>'
      + '</div></div>';
    document.body.appendChild(ov);
    const tarjeta = ov.querySelector('[data-upd-tarjeta]');
    const anillo = ov.querySelector('[data-upd-anillo]');
    const anim = (el, kf, op) => { try { return el.animate(kf, op); } catch (e) { return null; } };
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    anim(ov, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: 'backwards' });
    if (reduce) {
      anim(tarjeta, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'both' });
    } else {
      // Misma caída que la insignia: entra desde arriba, golpea el centro, rebota un poco y suelta una onda dorada
      const DUR = 760, tImpacto = Math.round(DUR * 0.62);
      anim(tarjeta, [
        { transform: 'translateY(-120vh) scale(1.5) rotate(-10deg)', opacity: 1, offset: 0, easing: 'cubic-bezier(.5,0,.9,.5)' },
        { transform: 'translateY(0) scale(.95) rotate(0deg)', opacity: 1, offset: 0.62, easing: 'ease-out' },
        { transform: 'translateY(0) scale(1.04) rotate(0deg)', opacity: 1, offset: 0.8, easing: 'ease-in-out' },
        { transform: 'translateY(0) scale(1) rotate(0deg)', opacity: 1, offset: 1 }
      ], { duration: DUR, fill: 'both' });
      anim(anillo, [{ transform: 'scale(1)', opacity: 0.75 }, { transform: 'scale(1.35)', opacity: 0 }],
        { duration: 700, delay: tImpacto, easing: 'ease-out', fill: 'forwards' });
    }
    ov.querySelector('[data-upd-ok]').onclick = () => { ov.remove(); this._updEstado.visible = false; PWA._aplicarActualizacion(); };
  },

  async _aplicarActualizacion() {
    const en = !!(window.I18n && I18n.lang === 'en');
    if (window.GPSTracker && GPSTracker.isRunning) {
      Utils.showToast(en ? 'Finish your GPS session before updating' : 'Termina tu sesión GPS antes de actualizar', 'warning');
      return;
    }
    const v = document.getElementById('ri5UpdVentana');
    if (v) v.remove();
    // Se tapa la pantalla al instante con el fondo gris del splash y ahí mismo se hace la animación «ACTUALIZANDO» (letras de colores que
    // entran y viran a dorado). Al terminar se recarga; el splash de arranque muestra el mismo texto ya en dorado (sin repetir la animación)
    // hasta que el Dashboard está listo, y entonces se ve directamente el Dashboard actualizado.
    let esperaMs = 30;
    try {
      const en = !!(window.I18n && I18n.lang === 'en');
      const TEXTO = en ? 'UPDATING' : 'ACTUALIZANDO';
      const VEL = 80, ENTRADA = 320, PAUSA = 150, COLOR = 450, GOLD = '#f0d9a0';   // versión rápida: ~3 s en total
      const PALETA = ['#cecece', '#bfcde2', '#b2d3d0', '#bad3b4', '#c8d49e', '#decc99', '#dec5ac', '#e2b9aa', '#dcaec0', '#c5b3e2'];
      const t = document.createElement('div');
      t.id = 'ri5UpdCubierta';
      t.setAttribute('data-no-i18n', '');
      t.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; z-index:2147483647; display:flex; align-items:center; justify-content:center; background:linear-gradient(160deg,#5a5e65 0%,#50545b 55%,#484b52 100%);';
      const tx = document.createElement('div');
      tx.style.cssText = "font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif; font-weight:700; color:#f0d9a0; font-size:clamp(22px,6.4vw,34px); letter-spacing:2px; white-space:nowrap; min-height:1.4em; -webkit-font-smoothing:antialiased; text-shadow:0 0 2px rgba(0,0,0,0.4);";
      const spans = TEXTO.split('').map((ch, i) => {
        const s = document.createElement('span');
        s.textContent = ch;
        s.style.cssText = 'display:inline-block; opacity:0; transform:translateX(-14px); color:' + PALETA[i % PALETA.length] + '; transition: opacity ' + ENTRADA + 'ms ease, transform ' + ENTRADA + 'ms ease, color ' + COLOR + 'ms ease;';
        tx.appendChild(s);
        return s;
      });
      t.appendChild(tx);
      document.body.appendChild(t);
      const finEntrada = (spans.length - 1) * VEL + ENTRADA;
      // doble requestAnimationFrame: que se pinte el estado inicial antes de animar (igual que el splash)
      requestAnimationFrame(() => requestAnimationFrame(() => {
        spans.forEach((s, i) => setTimeout(() => { s.style.opacity = '1'; s.style.transform = 'translateX(0)'; }, i * VEL));
        setTimeout(() => spans.forEach(s => { s.style.color = GOLD; }), finEntrada + PAUSA);
        // Al terminar (ya en dorado): «ACTUALIZANDO» se difumina y sale «ACTUALIZADO» directamente con las letras de colores (fundido),
        // que viran a dorado. Luego se recarga: el splash de arranque muestra el MISMO «ACTUALIZADO» dorado (igual tamaño y posición)
        // hasta que el Dashboard está listo, y entonces se ve directamente el Dashboard actualizado.
        const t0 = finEntrada + PAUSA + COLOR + 80;
        setTimeout(() => { tx.style.transition = 'opacity 150ms ease'; tx.style.opacity = '0'; }, t0);
        setTimeout(() => {
          const fin = en ? 'UPDATED' : 'ACTUALIZADO';
          tx.textContent = '';
          fin.split('').forEach((ch, i) => {
            const s = document.createElement('span');
            s.textContent = ch;
            s.style.cssText = 'display:inline-block; color:' + PALETA[i % PALETA.length] + '; transition: color ' + COLOR + 'ms ease;';
            tx.appendChild(s);
          });
          requestAnimationFrame(() => {
            tx.style.transition = 'opacity 200ms ease'; tx.style.opacity = '1';
            setTimeout(() => Array.prototype.forEach.call(tx.children, s => { s.style.color = GOLD; }), 240);
          });
        }, t0 + 160);
      }));
      esperaMs = finEntrada + PAUSA + COLOR + 80 + 160 + 240 + COLOR + 150;
    } catch (_) {}
    try { sessionStorage.setItem('ri5_actualizando', '1'); } catch (_) {}
    setTimeout(() => location.reload(), esperaMs);
  },

  registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const teniaControllerAlRegistrar = !!navigator.serviceWorker.controller;

    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
      .then(reg => {
        console.log('✅ Service Worker (sw.js) registrado:', reg.scope);
        const comprobarActualizacion = () => reg.update().catch(() => {});
        comprobarActualizacion(); // 🔥 al abrir, sin esperar a visibilitychange/online/1 h
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') comprobarActualizacion();
        });
        window.addEventListener('online', comprobarActualizacion);
        setInterval(comprobarActualizacion, 60 * 60 * 1000);
      })
      .catch(err => console.warn('Error registrando Service Worker:', err));

    let recargando = false;
    const recargarSiProcede = (version) => {
      if (recargando) return;
      if (!teniaControllerAlRegistrar) {
        console.log('ℹ️ Service Worker instalado por primera vez (sin recarga):', version);
        return;
      }
      if (window.GPSTracker && GPSTracker.isRunning) {
        console.log('⏳ Nueva versión lista, se aplicará al terminar la sesión GPS en curso...');
        setTimeout(() => recargarSiProcede(version), 30000);
        return;
      }
      // v: ya NO se recarga solo (eso repetía la animación de RI5 en mitad de lo que se estuviera haciendo). Se espera a que termine
      // la animación de entrada y se avisa dentro de la app: al pulsar el aviso sale «ACTUALIZANDO» y entonces se recarga.
      recargando = true;
      console.log('🔄 Nueva versión detectada, se avisa al usuario...', version);
      PWA._avisarActualizacion();
    };
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data?.type === 'RI5_NEW_VERSION') recargarSiProcede(event.data.version);
    });
    // 🔥 Segunda vía: si el mensaje RI5_NEW_VERSION se pierde (la página
    // aún no tenía el listener, iOS lo descarta...), controllerchange se
    // dispara igualmente cuando el SW nuevo toma el control.
    navigator.serviceWorker.addEventListener('controllerchange', () => recargarSiProcede('controllerchange'));
  }
};

// ==================== MÓDULO DE TEMA ====================
window.toggleTheme = function(btn) {
  if (!btn || window._themeTransitioning) return;
  btn.classList.add('ripple');
  setTimeout(() => btn.classList.remove('ripple'), 600);
  Utils.vibrate(30);

  let newTheme;
  if (document.body.classList.contains('manual-light')) {
    newTheme = 'dark';
  } else if (document.body.classList.contains('manual-dark')) {
    newTheme = 'light';
  } else {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    newTheme = isDark ? 'light' : 'dark';
  }

  const applyTheme = () => {
    document.body.classList.remove('manual-light', 'manual-dark');
    document.body.classList.add(newTheme === 'light' ? 'manual-light' : 'manual-dark');
    localStorage.setItem('ri5_theme', newTheme);
    window.dispatchEvent(new Event('ri5themechange'));
  };

  applyTheme();
};

window.addEventListener('storage', (e) => {
  if (e.key !== 'ri5_theme') return;
  document.body.classList.remove('manual-light', 'manual-dark');
  if (e.newValue === 'light') document.body.classList.add('manual-light');
  else if (e.newValue === 'dark') document.body.classList.add('manual-dark');
  window.dispatchEvent(new Event('ri5themechange'));
});

window.abrirGuiaModal = function() {
  const overlay = document.getElementById('guiaModalOverlay');
  const frame = document.getElementById('guiaModalFrame');
  if (!overlay || !frame) return;
  if (!frame.dataset.loaded) {
    frame.src = 'guia.html';
    frame.dataset.loaded = '1';
  } else {
    try { frame.contentWindow.scrollTo(0, 0); } catch (e) {}
  }
  overlay.style.display = 'block';
};

window.addEventListener('ri5:appready', function precargarGuia() {
  window.removeEventListener('ri5:appready', precargarGuia);
  const frame = document.getElementById('guiaModalFrame');
  if (frame && !frame.dataset.loaded) {
    frame.src = 'guia.html';
    frame.dataset.loaded = '1';
  }
});

window.cerrarGuiaModal = function() {
  const overlay = document.getElementById('guiaModalOverlay');
  const frame = document.getElementById('guiaModalFrame');
  if (frame && frame.dataset.loaded) {
    try { frame.contentWindow.scrollTo(0, 0); } catch (e) {}
  }
  if (overlay) overlay.style.display = 'none';
};

window.togglePassword = function(inputId, element) {
  let input = null;
  if (inputId) input = document.getElementById(inputId);
  if (!input) { const wrapper = element?.closest('.password-wrapper'); input = wrapper?.querySelector('input'); }
  if (!input) { const form = element?.closest('form, .auth-form, div'); input = form?.querySelector('input[type="password"], input[type="text"]'); }
  if (input) {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    element.textContent = isPassword ? 'ocultar' : 'ver';
  } else {
    console.error('No se pudo encontrar el input');
    Utils.showToast('Error al mostrar/ocultar', 'error');
  }
};

// ============================================================
// PRECARGA POR SECCIÓN DE LA BARRA INFERIOR: al pulsar un botón (Comunidad, Configuración) se cargan en segundo plano
// TODAS sus subpestañas, para que al tocar cualquiera ya esté pintada y no haya cargas ni contenedores en blanco.
//  - Comunidad: Buscar (lista de usuarios, solo si aún no se había iniciado, y filtros Atletas/Entrenadores), Solicitudes (recibidas, enviadas y de
//    entrenador) y Mis amigos. El Muro ya se precarga al iniciar sesión y Wall.init() no cuesta lecturas.
//  - Configuración: Soporte (tarjeta de conversación), Entrenador (historial de sesiones enviadas, y «Mis alumnos» si es
//    entrenador). El panel de Administración NO se precarga a propósito: arranca un listener en vivo y estadísticas
//    pesadas que solo deben correr mientras se está dentro.
// Las tareas se escalonan (la pestaña pulsada se pinta primero) y no se repiten más de una vez cada 30 s por sección.
// Al tocar una subpestaña se sigue refrescando como antes, pero ahora sobre contenido ya pintado (no sobre un hueco).
// ============================================================
AppState._precargaPestanaTs = {};
AppState.precargarPestana = function(tab) {
  if (!this.currentUserId) return;
  const ahora = Date.now();
  if (ahora - (this._precargaPestanaTs[tab] || 0) < 30000) return;

  const tareas = [];
  if (tab === 'comunidad') {
    if (window.Friends) {
      // Primero el índice de usuarios y los niveles de los filtros Todos/Atletas/Entrenadores (lo más lento).
      if (Friends.precargarFiltrosRol) tareas.push(() => Friends.precargarFiltrosRol());
      if (!Friends._usuariosState && document.getElementById('todosUsuariosList')) {
        tareas.push(() => Friends.cargarTodosUsuarios(true));
      }
      tareas.push(() => Friends.cargarSolicitudesRecibidas());
      tareas.push(() => Friends.cargarSolicitudesEnviadas());
      tareas.push(() => Friends.cargarSolicitudesEntrenador());
      tareas.push(() => Friends.cargarListaAmigos());
    }
  } else if (tab === 'perfil') {
    if (window.UI && UI.cargarSoporteUsuario) tareas.push(() => UI.cargarSoporteUsuario());
    if (window.SessionInvites && this.isTrainer && SessionInvites.precargarHistorial) tareas.push(() => SessionInvites.precargarHistorial());
    if (this.isTrainer && !this.isAdmin && window.Friends && Friends.cargarPanelAlumnos) {
      tareas.push(() => Friends.cargarPanelAlumnos());
    }
  }
  if (!tareas.length) return;

  this._precargaPestanaTs[tab] = ahora;
  tareas.forEach((tarea, i) => {
    setTimeout(() => {
      try {
        const r = tarea();
        if (r && typeof r.catch === 'function') r.catch(e => console.warn('Error precargando ' + tab + ':', e));
      } catch (e) {
        console.warn('Error precargando ' + tab + ':', e);
      }
    }, 300 + i * 200);
  });
};

window.switchTab = async function(tab) { if (UI && UI.switchTab) await UI.switchTab(tab); };
window.toggleCuestionario = function() { if (window.PlanGenerator) PlanGenerator.toggleCuestionario(); else Utils.showToast('Cargando…', 'info'); };
window.mostrarUltimoPlanGuardado = function() { if (window.PlanGenerator) PlanGenerator.mostrarUltimoPlanGuardado(); else Utils.showToast('Cargando…', 'info'); };
window.borrarPlanGuardado = function() { if (window.PlanGenerator) PlanGenerator.borrarPlanGuardado(); else Utils.showToast('Cargando…', 'info'); };
window.generarCalendarioEntreno = function() { if (window.PlanGenerator) PlanGenerator.generarCalendarioEntreno(); else Utils.showToast('Cargando…', 'info'); };
window.validarOpcionesPlan = function() { if (window.PlanGenerator) PlanGenerator.validarOpcionesPlan(); };
window.cargarHistorial = async function() { if (UI && UI.cargarHistorialCompleto) await UI.cargarHistorialCompleto(true); };
window.cargarMasHistorial = async function() { if (UI && UI.cargarHistorialCompleto) await UI.cargarHistorialCompleto(false); };
window.borrarHistorial = async function() { if (UI && UI.borrarHistorial) await UI.borrarHistorial(); };
window.borrarEntradaHistorial = async function(entryId) { if (UI && UI.borrarEntradaHistorial) await UI.borrarEntradaHistorial(entryId); };
window.toggleHistorialDetalle = function(el) { if (UI && UI.toggleHistorialDetalle) UI.toggleHistorialDetalle(el); };
window.cargarPlanDesdeHistorial = async function(planId) { if (UI && UI.cargarPlanDesdeHistorial) await UI.cargarPlanDesdeHistorial(planId); };
window.eliminarPlanHistorial = async function(planId) { if (UI && UI.eliminarPlanHistorial) await UI.eliminarPlanHistorial(planId); };
window.cerrarPlan = function() { if (UI && UI.cerrarPlan) UI.cerrarPlan(); };
window.cerrarModalPremium = function() {
  const modal = document.getElementById('premiumManageModal');
  const overlay = document.getElementById('premiumManageOverlay');
  if (modal) modal.scrollTop = 0;
  if (modal) modal.style.display = 'none';
  if (overlay) overlay.style.display = 'none';
  if (Admin) Admin.currentEditUserId = null;
};
window.cerrarModalSesion = function() {
  const modalSesionEl = document.getElementById("detalleSesion");
  const wrapperEl = document.getElementById("modalColorWrapper");
  if (modalSesionEl) modalSesionEl.scrollTop = 0;
  if (wrapperEl) wrapperEl.scrollTop = 0;
  modalSesionEl?.classList.remove("visible");
  document.getElementById("modalOverlay")?.classList.remove("visible");
  if (AppState) AppState.currentSesionDetalle = null;
};
window.cambiarAmigosTab = function(tab) {
  const amigosTabs = document.querySelectorAll('.amigos-tab');
  const amigosPanels = document.querySelectorAll('.amigos-panel');
  amigosTabs.forEach(t => t.classList.remove('active'));
  amigosPanels.forEach(p => p.classList.remove('active'));
  const tabMap = { 'buscar': 0, 'solicitudes': 1, 'lista': 2 };
  const idx = tabMap[tab];
  if (idx !== undefined) {
    if (amigosTabs[idx]) amigosTabs[idx].classList.add('active');
    const panel = document.getElementById(`amigos-${tab}`);
    if (panel) panel.classList.add('active');
  }
  if (tab === 'solicitudes' && window.Friends) Friends.cargarSolicitudesRecibidas();
  if (tab === 'lista' && window.Friends) Friends.cargarListaAmigos();
};

const ResetPassword = {
  abrirModal() {
    const overlay = document.getElementById('resetOverlay');
    const modal = document.getElementById('resetModal');
    if (overlay) overlay.style.display = 'block';
    if (modal) { modal.style.display = 'block'; modal.scrollTop = 0; }
    const email = document.getElementById('resetEmail');
    if (email) email.value = '';
    const error = document.getElementById('resetError');
    if (error) error.classList.remove('visible');
  },
  cerrarModal() {
    const overlay = document.getElementById('resetOverlay');
    const modal = document.getElementById('resetModal');
    if (modal) modal.scrollTop = 0;
    if (overlay) overlay.style.display = 'none';
    if (modal) modal.style.display = 'none';
  },
  async enviarEmailRecuperacion() {
    const email = document.getElementById('resetEmail')?.value.trim();
    const errorEl = document.getElementById('resetError');
    if (!email) {
      if (errorEl) { errorEl.textContent = 'Introduce tu correo electrónico'; errorEl.classList.add('visible'); }
      return;
    }
    if (!Utils.isValidEmail(email)) {
      if (errorEl) { errorEl.textContent = 'Correo electrónico no válido'; errorEl.classList.add('visible'); }
      return;
    }
    Utils.showLoading();
    try {
      await firebaseServices.auth.sendPasswordResetEmail(email);
      Utils.hideLoading();
      this.cerrarModal();
      Utils.showToast('📧 Revisa tu correo para restablecer la contraseña', 'success');
    } catch (error) {
      Utils.hideLoading();
      if (error.code === 'auth/user-not-found') {
        Utils.showToast('Si el correo existe, recibirás instrucciones', 'info');
        this.cerrarModal();
      } else {
        Utils.handleFirebaseError(error);
      }
    }
  }
};

// ==================== INICIALIZACIÓN CORRECTA ====================
document.addEventListener("DOMContentLoaded", async () => {
  console.log('🚀 Iniciando RI5…');

  setTimeout(() => {
    document.querySelectorAll('.password-toggle').forEach(button => {
      if (!button.getAttribute('onclick')) {
        const wrapper = button.closest('.password-wrapper');
        const input = wrapper?.querySelector('input');
        if (input && input.id) {
          button.setAttribute('onclick', `togglePassword('${input.id}', this)`);
        }
      }
    });
  }, 500);

  if (!window.firebaseServices) {
    console.error('❌ Firebase no está configurado');
    Utils.showToast('Error de configuración', 'error');
    return;
  }

  UI.startConsejoAutoChange();

  const ageInput = document.getElementById("age");
  const timeInput = document.getElementById("time");

  if (ageInput) {
    ageInput.addEventListener("blur", () => UI.marcarCampoTocado('age'));
    ageInput.addEventListener("input", () => {
      if(AppState && AppState.camposTocados.age) UI.validarCampo('age');
      UI.validarTodo();
    });
  }

  if (timeInput) {
    timeInput.addEventListener("input", (e) => Utils.autoFormatearTiempo(e));
    timeInput.addEventListener("blur", () => UI.marcarCampoTocado('time'));
    timeInput.addEventListener("input", () => {
      if(AppState && AppState.camposTocados.time) UI.validarCampo('time');
      UI.validarTodo();
    });
  }

  UI.validarTodo();
  UI.initDiasCheckboxes();

  if(localStorage.getItem('pwa_installed') === 'true' || localStorage.getItem('pwa_banner_closed') === 'true') {
    const pwaBanner = document.getElementById('pwa-banner');
    if (pwaBanner) pwaBanner.style.display = 'none';
  }

  PWA.init();
  PWA.registerServiceWorker();

  setTimeout(() => {
    if(AppState && AppState.deferredPrompt &&
      localStorage.getItem('pwa_installed') !== 'true' &&
      localStorage.getItem('pwa_banner_closed') !== 'true') {
      const pwaBanner = document.getElementById('pwa-banner');
      if (pwaBanner) pwaBanner.style.display = 'flex';
    }
  }, 3000);

  const savedTheme = localStorage.getItem('ri5_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.body.classList.add(`manual-${savedTheme}`);
  }

  document.addEventListener('click', function enableAudio() {
    window.audioEnabled = true;
    document.removeEventListener('click', enableAudio);
  }, { once: true });

  window.addEventListener('online', () => {
    Storage.procesarCalculosPendientes();
  });

  const savedUid = localStorage.getItem('ri5_current_user');
  if (!savedUid) {
    document.getElementById("loginPage").style.display = "flex";
    document.getElementById("mainContent").style.display = "none";
    if (typeof window._ri5MarcarAppLista === 'function') window._ri5MarcarAppLista();
  } else {
    Utils.showLoading();
    Auth.checkSavedSession();
    setTimeout(() => {
      const overlay = document.getElementById('loadingOverlay');
      if (overlay && overlay.classList.contains('active')) {
        console.warn('⚠️ El overlay de carga lleva más de 15s activo. Revisa la conexión o el estado de Firebase Auth.');
      }
    }, 15000);
  }

  if (window.Training && Training._loadFromLocalStorage) {
    const savedCalc = Training._loadFromLocalStorage();
    if (savedCalc && AppState && !AppState.zonasCalculadas) {
      AppState.setLastCalc(savedCalc);
      const subtabEntreno = document.getElementById('subtab-perfil-entreno');
      if (subtabEntreno && subtabEntreno.classList.contains('active')) {
        Training.mostrarResultados(savedCalc);
      } else {
        console.log('📦 Cálculo restaurado en segundo plano desde localStorage');
      }
    }
  }

  console.log('✅ RI5 inicializado correctamente');
});

window.toggleUsuario = (element, uid) => Admin.toggleUsuario(element, uid);
window.UI = UI;

window.instalarPWA = () => PWA.instalarPWA();
window.cerrarBannerPWA = () => PWA.cerrarBannerPWA();
window.changeDailyTip = () => UI.changeDailyTip();
window.changeConsejo = () => UI.changeConsejo();
window.cerrarPremiumModal = () => {
  document.getElementById('premiumOverlay')?.classList.remove('active');
  const modal = document.getElementById('premiumModal');
  const scrollBody = modal?.querySelector('.modal-scroll-body');
  if (scrollBody) scrollBody.scrollTop = 0;
  modal?.classList.remove('active');
};
window.contactarAdmin = () => {
  window.open('https://www.instagram.com/ri5_running_lab', '_blank');
};
window.cerrarWelcomeModal = () => {
  document.getElementById('welcomeOverlay')?.classList.remove('active');
  const modal = document.getElementById('welcomeModal');
  const scrollBody = modal?.querySelector('.modal-scroll-body');
  if (scrollBody) scrollBody.scrollTop = 0;
  modal?.classList.remove('active');
  // v4.73: tras la bienvenida, se muestra el aviso de novedades (si toca)
  window.__bienvenidaActiva = false;
  try { setTimeout(() => window.mostrarModalNovedadesSiProcede && window.mostrarModalNovedadesSiProcede(), 400); } catch (_) {}
};

window.abrirResetModal = () => ResetPassword.abrirModal();
window.cerrarResetModal = () => ResetPassword.cerrarModal();
window.enviarEmailRecuperacion = () => ResetPassword.enviarEmailRecuperacion();

if (typeof PlanGenerator !== 'undefined') {
  window.cambiarTrimestre = async (delta) => { await PlanGenerator.cambiarTrimestre(delta); };
} else {
  window.cambiarTrimestre = async (delta) => {
    console.warn('PlanGenerator no disponible aún');
    Utils.showToast('Cargando planificador...', 'info');
  };
}
// ==================== BLOQUEO DE SCROLL DE FONDO EN MODALES ====================
// Con un modal abierto, arrastrar el dedo sobre él movía la página de detrás (en
// iOS el scroll "se encadena" al fondo cuando el modal no tiene scroll propio o
// ya está en su tope). Este guardián escucha touchmove a nivel de documento:
//  · si el dedo está sobre una capa fija de modal (position:fixed, z-index>=2000),
//    solo deja pasar el gesto si hay dentro un contenedor con scroll real y aún
//    le queda recorrido en esa dirección;
//  · en cualquier otro caso cancela el gesto, así que el fondo no se mueve.
// No toca nada fuera de modales (la página normal sigue haciendo scroll igual).
(function initBloqueoScrollModales() {
  if (window._ri5ScrollGuardInit) return;
  window._ri5ScrollGuardInit = true;

  const EXCLUIR_CAPA = '.landing-container, #ri5Splash, #confetti-canvas, #loadingOverlay';
  const EXCLUIR_TARGET = 'input[type="range"], canvas, .leaflet-container, [data-scroll-free]';
  let capa = null, scroller = null, startY = 0;

  const esScroller = (el) => {
    const oy = getComputedStyle(el).overflowY;
    return (oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight + 1;
  };

  document.addEventListener('touchstart', (e) => {
    capa = null; scroller = null;
    if (e.touches.length !== 1) return;
    startY = e.touches[0].clientY;
    let el = e.target;
    if (!(el instanceof Element) || el.closest(EXCLUIR_TARGET)) return;
    const candidatos = [];
    while (el && el !== document.body && el !== document.documentElement) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' && (parseInt(cs.zIndex, 10) || 0) >= 2000) {
        if (el.matches(EXCLUIR_CAPA)) return;
        capa = el;
        break;
      }
      candidatos.push(el);
      el = el.parentElement;
    }
    if (!capa) return;
    // la propia capa también puede ser el scroller (modal con overflow-y:auto)
    candidatos.push(capa);
    scroller = candidatos.find(esScroller) || null;
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!capa) return;
    if (!scroller) { if (e.cancelable) e.preventDefault(); return; }
    const dy = e.touches[0].clientY - startY;
    const enTope = scroller.scrollTop <= 0;
    const enFondo = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
    if ((dy > 0 && enTope) || (dy < 0 && enFondo)) { if (e.cancelable) e.preventDefault(); }
  }, { passive: false });

  const limpiar = () => { capa = null; scroller = null; };
  document.addEventListener('touchend', limpiar, { passive: true });
  document.addEventListener('touchcancel', limpiar, { passive: true });
})();

// ==================== FUNDIDO DE MODALES (ABRIR Y CERRAR) ====================
// Misma animación que el cambio de pestaña: un fundido rápido de opacidad.
//  · Al abrir: cualquier capa fija (position:fixed inline, z-index >= 2000) que se
//    añada al <body> sin fundido propio entra con opacidad 0 -> 1 (280 ms).
//  · Al cerrar: se cierran directamente, sin animación.
// Las capas que ya gestionan su propio fundido (opacity inline) no se tocan.
// Los modales estáticos de index.html se animan por CSS (ver «FUNDIDO AL ABRIR»).
(function initFundidoModales() {
  if (window._ri5FundidoInit) return;
  window._ri5FundidoInit = true;

  const DUR_IN = 160;   // v5.07: igual que la entrada estándar de ventanas (Utils.mostrarVentana)
  const EXCLUIR = '#ri5Splash, #confetti-canvas, #loadingOverlay, .landing-container, [data-no-fade]';

  const esCapa = (el) => {
    if (!(el instanceof HTMLElement) || el.parentElement !== document.body) return false;
    if (el.matches(EXCLUIR) || el.style.position !== 'fixed') return false;
    const cs = getComputedStyle(el);
    return (parseInt(cs.zIndex, 10) || 0) >= 2000 && cs.display !== 'none';
  };

  new MutationObserver((muts) => {
    for (const m of muts) {
      for (const n of m.addedNodes) {
        if (!esCapa(n) || n.style.opacity !== '') continue;
        if (getComputedStyle(n).animationName !== 'none') continue;
        // v5.07: si la capa es un fondo semitransparente con UNA tarjeta dentro, entra como el resto de ventanas (fondo + tarjeta
        // opaca con ascenso); si no (paneles opacos, varias piezas), se desvanece entera como antes pero con los tiempos nuevos.
        const hijo = n.children.length === 1 ? n.children[0] : null;
        const bg = getComputedStyle(n).backgroundColor;
        const alfa = (/rgba\([^)]*,\s*([\d.]+)\s*\)/.exec(bg) || [])[1];
        if (hijo && window.Utils && Utils.mostrarVentana && alfa !== undefined && parseFloat(alfa) > 0 && parseFloat(alfa) < 1
            && getComputedStyle(hijo).position !== 'fixed') {
          Utils.mostrarVentana(n, hijo);
        } else {
          n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: DUR_IN, easing: 'ease-out' });
        }
      }
    }
  }).observe(document.body, { childList: true });
})();

// ==================== FONDO DE TIEMPO REAL EN LA TARJETA DEL DASHBOARD ====================
// 🔥 FIX permiso ubicación: antes se pedía el permiso del GPS CADA vez que se abría la app,
// cada vez que se volvía a ella (visibilitychange) y cada 10 minutos (setInterval) -- porque
// obtenerPosicion() llamaba siempre a getCurrentPosition() en cuanto pasaban 2 min de la
// última lectura, y en iOS el sistema vuelve a mostrar el aviso cada vez. Ahora se guarda en
// localStorage la decisión del usuario (K_PERMISO: 'ok' | 'no'): solo se le pide la primera
// vez; después se reutiliza la última posición guardada sin tocar el GPS. Solo se vuelve a
// pedir si el propio usuario toca el tiempo para "usar mi ubicación real" (usarMiUbicacion).
const WeatherFX = (() => {
  const TTL = 5 * 60 * 1000;            // v4.71: refresco cada 5 min (Open-Meteo actualiza cada 15)
  const MAX_VIEJO = 30 * 60 * 1000;     // v4.71: un dato de más de 30 min no se muestra como «ahora»
  let horaDato = '', ultRefresco = 0;
  const K_GEO = 'ri5_wx_geo_', K_NOW = 'ri5_wx_now2', K_POS = 'ri5_wx_pos', K_PIDIO = 'ri5_wx_gps_pedido', K_LUGAR = 'ri5_wx_lugar_';
  const K_PERMISO = 'ri5_wx_permiso';       // 🔥 FIX permiso: 'ok' | 'no' | (sin valor: aún no decidido)

  let hero, canvas, ctx, cityEl;
  let W = 0, H = 0, dpr = 1, light = false, bgRGB = [26, 26, 26];
  let scene = { kind: 'clear', n: 1, day: true, slant: 0, wind: 0 };
  let drops = [], flakes = [], clouds = [], stars = [], streaks = [], astro = null, tAstro = 0;
  let enPantalla = false, raf = 0, tPrev = 0, t = 0, flash = 0, proxRayo = 3, rayoX = 0, doble = 0;
  let ciudad = '', coords = null, temp = null, iniciado = false, origen = 'reloj', resolviendo = false, pendiente = false, lugar = '';

  const rnd = (a, b) => a + Math.random() * (b - a);
  const reducido = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const leer = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };

  async function pedirJSON(url) {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(url, { signal: ctl.signal, cache: 'no-store' });   // v4.71: nunca caché HTTP: siempre el dato actual
      return r.ok ? await r.json() : null;
    } catch (_) { return null; } finally { clearTimeout(to); }
  }

  // ---------- datos ----------
  function escenaDe(code, isDay, windKmh, x) {
    x = x || {};
    const v = windKmh || 0;
    const wind = v >= 55 ? 3 : v >= 38 ? 2 : v >= 24 ? 1 : 0;      // 0 calma · 1 ventoso · 2 viento · 3 viento fuerte
    const slant = Math.max(-0.3, Math.min(0.3, v / 110));
    let kind = 'cloudy', n = 1;
    if (code === 0) { kind = 'clear'; }
    else if (code === 1) { kind = 'partly'; n = 1; }
    else if (code === 2) { kind = 'partly'; n = 2; }
    else if (code === 3) { kind = 'cloudy'; }
    else if (code === 45 || code === 48) { kind = 'fog'; }
    else if ([51, 53, 55, 56, 57, 61, 80].includes(code)) { kind = 'rain'; n = 1; }
    else if ([63, 66, 81].includes(code)) { kind = 'rain'; n = 2; }
    else if ([65, 67, 82].includes(code)) { kind = 'rain'; n = 3; }
    else if ([71, 77, 85].includes(code)) { kind = 'snow'; n = 1; }
    else if (code === 73) { kind = 'snow'; n = 2; }
    else if (code === 75 || code === 86) { kind = 'snow'; n = 3; }
    else if (code >= 95) { kind = 'storm'; n = 3; }

    // v4.71: LO QUE CAE AHORA MANDA sobre el weather_code (que es una foto del modelo).
    // Se usa la precipitación de los ÚLTIMOS 15 MIN (minutely_15), convertida a mm/h. Si no
    // llegara, se cae al valor «current» (que es la acumulada de la hora previa).
    const hay15 = typeof x.p15 === 'number' && Number.isFinite(x.p15);
    const aguaH = hay15 ? x.p15 * 4 : Math.max(+x.precipitation || 0, +x.rain || 0, +x.showers || 0);
    const nieveH = hay15 ? (+x.s15 || 0) * 4 : (+x.snowfall || 0);       // cm/h
    const llueve = aguaH >= 0.3, nieva = nieveH >= 0.2;
    const nub = +x.cloud_cover;
    const porNubes = () => {                                              // cielo sin precipitación según la nubosidad medida
      if (!isFinite(nub)) return { kind: (code === 0 ? 'clear' : 'cloudy'), n: 1 };
      if (nub < 25) return { kind: 'clear', n: 1 };
      if (nub < 50) return { kind: 'partly', n: 1 };
      if (nub < 85) return { kind: 'partly', n: 2 };
      return { kind: 'cloudy', n: 1 };
    };
    if (kind !== 'storm' && kind !== 'fog') {
      if (nieva && (aguaH < 0.4 || nieveH >= 0.2)) { kind = 'snow'; n = nieveH < 0.6 ? 1 : nieveH < 2.5 ? 2 : 3; }
      else if (llueve) { kind = 'rain'; n = aguaH < 0.5 ? 1 : aguaH < 2.5 ? 2 : 3; }
      else if (kind === 'rain' || kind === 'snow') { const c = porNubes(); kind = c.kind; n = c.n; }   // el modelo dice lluvia/nieve pero no cae nada
      else {                                                              // cielo sin precipitación: la nubosidad afina el icono
        if (isFinite(nub)) {
          if (kind === 'clear' && nub >= 45) { kind = 'partly'; n = 1; }
          if (kind === 'partly' && n === 1 && nub >= 70) n = 2;
          if (kind === 'partly' && n === 2 && nub >= 92) kind = 'cloudy';
        }
      }
    }
    return { kind, n, day: !!isDay, slant, wind };
  }

  const escenaCur = (c) => escenaDe(c.weather_code, c.is_day, c.wind_speed_10m, c);

  function escenaReloj() {
    const h = new Date().getHours();
    return { kind: 'clear', n: 1, day: h >= 7 && h < 20, slant: 0, wind: 0 };
  }

  // Texto corto de la condición (sin emojis: la tarjeta se queda limpia)
  function etiqueta(s) {
    const k = s.kind, w = s.wind || 0;
    if (w >= 1 && (k === 'clear' || k === 'partly' || k === 'cloudy')) return w >= 3 ? 'Viento fuerte' : (w === 2 ? 'Viento' : 'Ventoso');
    if (k === 'clear') return 'Despejado';
    if (k === 'partly') return s.n === 1 ? 'Poco nuboso' : 'Algo nuboso';
    if (k === 'cloudy') return 'Nublado';
    if (k === 'fog') return 'Niebla';
    if (k === 'rain') return ['', 'Llovizna', 'Lluvia', 'Lluvia fuerte'][s.n] || 'Lluvia';
    if (k === 'snow') return ['', 'Nieve ligera', 'Nieve', 'Nevada fuerte'][s.n] || 'Nieve';
    if (k === 'storm') return 'Tormenta';
    return '';
  }

  function aplicarEscena(s, grados) {
    scene = s;
    temp = (typeof grados === 'number' && isFinite(grados)) ? Math.round(grados) : null;
    generar();
    pintarTexto();
    if (canvas) canvas.classList.add('listo');
    if (reducido()) dibujar(); else arrancar();
    try { window.dispatchEvent(new CustomEvent('weatherfx:escena')); } catch (_) {}
  }

  // ---------- emoji del saludo ----------
  // Fase lunar aproximada (ciclo sinódico de 29,53 días desde la luna nueva del 6-ene-2000).
  function emojiLuna() {
    const dias = (Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
    const f = ((dias % 29.530588853) + 29.530588853) % 29.530588853 / 29.530588853;
    return ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'][Math.round(f * 8) % 8];
  }

  // ---------- icono animado del saludo (SVG + CSS) ----------
  function faseLuna() {
    const dias = (Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
    return ((dias % 29.530588853) + 29.530588853) % 29.530588853 / 29.530588853;
  }
  function estilosIcono() {
    if (document.getElementById('wxIconCss')) return;
    const st = document.createElement('style'); st.id = 'wxIconCss';
    st.textContent =
      '.wx-ic{width:20px;height:20px;display:inline-block;vertical-align:-5px;margin-right:6px;overflow:visible;--wxh:rgba(20,28,48,.5)}' +
      'body.manual-light .wx-ic{--wxh:rgba(52,76,122,.62)}' +
      '.wx-ic .h{fill:none;stroke:var(--wxh);stroke-linecap:round;stroke-linejoin:round}' +
      '.wx-ic .hf{stroke:var(--wxh);stroke-width:2.4;stroke-linejoin:round;paint-order:stroke}' +
      '.wx-ic *{transform-box:fill-box}' +
      '.wx-spin{transform-origin:center;animation:wxSpin 16s linear infinite}' +
      '.wx-pulse{transform-origin:center;animation:wxPulse 3.2s ease-in-out infinite}' +
      '.wx-drift{animation:wxDrift 4s ease-in-out infinite}' +
      '.wx-drop{animation:wxDrop 1.1s linear infinite}' +
      '.wx-flake{animation:wxFlake 2.2s linear infinite}' +
      '.wx-bolt{animation:wxBolt 2.6s linear infinite}' +
      '.wx-fogl{animation:wxFogL 4.5s ease-in-out infinite}' +
      '.wx-fogr{animation:wxFogR 4.5s ease-in-out infinite}' +
      '.wx-tw{animation:wxTw 2.4s ease-in-out infinite}' +
      '@keyframes wxSpin{to{transform:rotate(360deg)}}' +
      '@keyframes wxPulse{50%{opacity:.72;transform:scale(1.1)}}' +
      '@keyframes wxDrift{0%,100%{transform:translateX(-1px)}50%{transform:translateX(1.6px)}}' +
      '@keyframes wxDrop{0%{transform:translateY(-2px);opacity:0}25%{opacity:1}100%{transform:translateY(5px);opacity:0}}' +
      '@keyframes wxFlake{0%{transform:translate(-1px,-2px);opacity:0}20%{opacity:1}100%{transform:translate(1.5px,5px);opacity:0}}' +
      '@keyframes wxBolt{0%,55%,100%{opacity:.25}60%,70%{opacity:1}65%{opacity:.4}}' +
      '@keyframes wxFogL{0%,100%{transform:translateX(-1.5px)}50%{transform:translateX(2px)}}' +
      '@keyframes wxFogR{0%,100%{transform:translateX(1.5px)}50%{transform:translateX(-2px)}}' +
      '@keyframes wxTw{50%{opacity:.25}}' +
      '@media (prefers-reduced-motion:reduce){.wx-ic *{animation:none!important}}';
    document.head.appendChild(st);
  }
  const C = { sol: '#FFC21A', rayo: '#FF9A1F', luna: '#F7EAB0', lunaSombra: '#7F8BB0', nube: '#F4F7FC', nubeGris: '#9DB0CE', nubeOscura: '#8393B0', gota: '#3E8EF7', copo: '#FFFFFF', rayoTor: '#FFD02B', niebla: '#C3CCDA' };
  const NUBE = 'M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.2 9.2 4.4 4.4 0 0 0 7 18z';
  // Icono a colores reales del tiempo. La animación va en el <path>/<g> interno y el
  // desplazamiento fijo en un <g> exterior: una animación CSS pisaría el atributo transform.
  // Cada trazo lleva debajo una copia ancha y translúcida (clase h/hf) que hace de halo de contraste.
  const lin = (x1, y1, x2, y2, w, extra) => {
    const col = (extra && extra.col) || '#000';
    const c = extra && extra.cls ? ` class="${extra.cls}"` : '', st = extra && extra.style ? ` style="${extra.style}"` : '', op = extra && extra.op ? ` opacity="${extra.op}"` : '';
    return `<g${c}${st}${op}><line class="h" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${w + 2.4}"/>` +
           `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/></g>`;
  };
  function svgSol(cx, cy, r) {
    let rayos = '';
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, c = Math.cos(a), sn = Math.sin(a);
      rayos += lin((cx + c * (r + 1.8)).toFixed(2), (cy + sn * (r + 1.8)).toFixed(2), (cx + c * (r + 3.6)).toFixed(2), (cy + sn * (r + 3.6)).toFixed(2), 1.7, { col: C.rayo });
    }
    return `<g class="wx-spin">${rayos}</g>` +
           `<circle class="wx-pulse hf" cx="${cx}" cy="${cy}" r="${r}" fill="${C.sol}"/>`;
  }
  function svgLuna(cx, cy, r, f) {
    const cosf = Math.cos(2 * Math.PI * f), rx = Math.abs(cosf) * r;
    const sweep = cosf >= 0 ? 0 : 1;
    const lit = `M0,${-r} A${r},${r} 0 0 1 0,${r} A${rx.toFixed(2)},${r} 0 0 ${sweep} 0,${-r}Z`;
    const flip = f > 0.5 ? ' scale(-1,1)' : '';
    return `<g transform="translate(${cx},${cy})"><circle class="wx-pulse" r="${r}" fill="${C.lunaSombra}" opacity=".45"/>` +
           `<g transform="${flip.trim()}"><path class="wx-pulse hf" d="${lit}" fill="${C.luna}"/></g></g>`;
  }
  function svgNube(tr, col) {
    return `<g transform="${tr || ''}"><path class="wx-drift hf" d="${NUBE}" fill="${col || C.nube}"/></g>`;
  }
  // Máscara que recorta un hueco alrededor de la nube para que el sol/luna/rayo no se fundan con ella
  function mascaraNube(tr) {
    return `<defs><mask id="wxM" maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">` +
           `<rect x="-6" y="-6" width="36" height="36" fill="#fff"/>` +
           `<path d="${NUBE}" transform="${tr}" fill="#000" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/></mask></defs>`;
  }
  function iconoSVG() {
    const s = scene, k = s.kind, f = faseLuna();
    let d;
    if (k === 'storm') {
      const tr = 'translate(0,-3)';
      d = svgNube(tr, C.nubeOscura) + mascaraNube(tr) +
          `<g mask="url(#wxM)"><polygon class="wx-bolt hf" points="12.8,13.5 9.2,19.5 12,19.5 10.8,23.5 15.2,17.5 12.4,17.5 14.2,13.5" fill="${C.rayoTor}"/></g>`;
    } else if (k === 'rain') {
      const dr = [[8.5, 0], [12.5, .35], [16.5, .7]].map(([x, dl]) =>
        lin(x, 17.5, x - .8, 20, 1.9, { cls: 'wx-drop', style: `animation-delay:${dl}s`, col: C.gota })).join('');
      d = svgNube('translate(0,-3)', C.nubeGris) + dr;
    } else if (k === 'snow') {
      const fl = [[8.5, 0], [12.5, .7], [16.5, 1.4]].map(([x, dl]) =>
        `<circle class="wx-flake hf" style="animation-delay:${dl}s" cx="${x}" cy="18.5" r="1.25" fill="${C.copo}"/>`).join('');
      d = svgNube('translate(0,-3)', C.nubeGris) + fl;
    } else if (k === 'fog') {
      d = lin(5, 8, 18, 8, 2.1, { cls: 'wx-fogl', col: C.niebla }) +
          lin(3, 12.5, 20, 12.5, 2.1, { cls: 'wx-fogr', col: C.niebla }) +
          lin(6, 17, 17, 17, 2.1, { cls: 'wx-fogl', op: .8, col: C.niebla });
    } else if (k === 'cloudy') {
      d = svgNube('', C.nubeGris);
    } else if (k === 'partly') {
      const tr = 'translate(4,3.5) scale(.82)';
      const astro = s.day ? svgSol(8.5, 8.5, 3.2) : svgLuna(8.5, 8.5, 4, f);
      d = mascaraNube(tr) + `<g mask="url(#wxM)">${astro}</g>` + svgNube(tr, s.n >= 2 ? C.nubeGris : C.nube);
    } else {
      d = s.day ? svgSol(12, 12, 4.6) : svgLuna(12, 12, 7, f)
        + `<circle class="wx-tw hf" cx="20" cy="4.5" r="1.1" fill="${C.luna}"/>`;
    }
    return `<svg class="wx-ic" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  }
  function icono() { estilosIcono(); return iconoSVG(); }

  // Icono según el tiempo y si es de día o de noche (versión emoji, de respaldo)
  function emojiActual() {
    const s = scene, k = s.kind;
    if (k === 'storm') return '⛈️';
    if (k === 'rain') return '🌧️';
    if (k === 'snow') return '🌨️';
    if (k === 'fog') return '🌫️';
    if (k === 'cloudy') return '☁️';
    if (k === 'partly') {
      if (s.n >= 2) return s.day ? '⛅' : '☁️';
      return s.day ? '🌤️' : emojiLuna();
    }
    return s.day ? '☀️' : emojiLuna();
  }

  const norm = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[,;(]/)[0].trim().toLowerCase();
  function mismoLugar(a, b) { a = norm(a); b = norm(b); return !!a && !!b && (a === b || a.includes(b) || b.includes(a)); }

  // Una sola línea bajo el saludo: «Lugar · 21° · Nublado».
  // Lugar = donde estás (GPS) o, si no hay ubicación, la ciudad del perfil: siempre el sitio del tiempo mostrado.
  function pintarTexto() {
    if (!cityEl) return;
    let nom = document.getElementById('dashboardCityName');
    if (!nom) {                                    // sin ciudad en el perfil o marcado antiguo: se crea aquí
      nom = document.createElement('span'); nom.id = 'dashboardCityName';
      const t = cityEl.firstChild;
      if (t && t.nodeType === 3) { nom.dataset.perfil = (t.textContent || '').replace('📍', '').trim(); cityEl.removeChild(t); }
      cityEl.insertBefore(nom, cityEl.firstChild);
    }
    let el = document.getElementById('dashboardWeatherTemp');
    if (!el) { el = document.createElement('span'); el.id = 'dashboardWeatherTemp'; cityEl.appendChild(el); }
    let sep = document.getElementById('dashboardWeatherSep');
    if (!sep) { sep = document.createElement('span'); sep.id = 'dashboardWeatherSep'; sep.textContent = ' · '; cityEl.insertBefore(sep, el); }
    const miCiudad = leerCiudad() || ciudad;
    const nombre = origen === 'gps' ? (lugar || 'Tu ubicación') : miCiudad;
    nom.textContent = nombre || '';
    nom.style.cssText = 'cursor:pointer;';
    // «26° · Nublado» va en un bloque que no se parte: si no cabe junto al lugar, baja entero a la 2.ª línea
    el.style.cssText = 'cursor:pointer; letter-spacing:0.2px; display:inline-block; white-space:nowrap;';
    el.textContent = '';
    sep.style.display = (temp !== null && nombre) ? '' : 'none';
    sep.style.visibility = 'visible';
    if (temp !== null) {
      const g = document.createElement('span');
      g.textContent = temp + '°';
      g.style.cssText = 'font-weight:600; color:var(--text-primary);';
      el.appendChild(g);
      el.appendChild(document.createTextNode(' · ' + etiqueta(scene)));
    }
    // si el tiempo ha saltado de línea, se oculta el « · » que habría quedado suelto al final de la 1.ª
    const ajustar = () => { sep.style.visibility = (el.offsetTop > nom.offsetTop + 4) ? 'hidden' : 'visible'; };
    requestAnimationFrame(ajustar); setTimeout(ajustar, 400);
    const tip = (origen === 'gps' ? 'Tiempo en tu ubicación' : 'Tiempo en tu ciudad (toca para usar tu ubicación real)') + ' · Open-Meteo.com' + (horaDato ? ' · actualizado ' + horaDato : '');
    nom.title = tip; el.title = tip;
  }

  // Nombre del lugar donde estás (geocodificación inversa, OpenStreetMap Nominatim).
  // Se guarda por coordenadas redondeadas (~1 km): casi nunca se vuelve a consultar.
  async function nombreDeLugar(c) {
    const key = K_LUGAR + c.lat.toFixed(2) + ',' + c.lon.toFixed(2);
    const g = leer(key);
    if (g && g.n) return g.n;
    const r = await pedirJSON(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${c.lat}&lon=${c.lon}&zoom=10&addressdetails=1&accept-language=es`);
    const a = r && r.address;
    const n = a && (a.city || a.town || a.village || a.municipality || a.county || '');
    const limpio = (n || '').split('/')[0].trim();   // nombres oficiales bilingües: «Alicante/Alacant» -> «Alicante»
    if (limpio) guardar(key, { n: limpio });
    return limpio;
  }

  async function geocodificar(nombre) {
    const norm = nombre.trim().toLowerCase();
    const c = leer(K_GEO + norm);
    if (c && isFinite(c.lat) && isFinite(c.lon)) return c;
    const intentos = [...new Set([nombre.split(/[,;(]/)[0].trim(), nombre.trim()])].filter(Boolean);
    for (const q of intentos) {
      const r = await pedirJSON(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=es&format=json`);
      const g = r && r.results && r.results[0];
      if (g) { const out = { lat: g.latitude, lon: g.longitude }; guardar(K_GEO + norm, out); return out; }
    }
    return null;
  }

  // Posición real. pedir=true permite que el sistema muestre el aviso de permiso.
  function leerGPS(alta) {
    return new Promise((res) => {
      try {
        navigator.geolocation.getCurrentPosition(
          (pos) => res({ lat: +pos.coords.latitude.toFixed(2), lon: +pos.coords.longitude.toFixed(2) }),
          // v4.92: se devuelve el motivo del fallo (1 = permiso denegado, 2 = no disponible, 3 = tiempo agotado)
          (err) => res({ error: err && err.code ? err.code : 2 }),
          { maximumAge: 0, timeout: alta ? 15000 : 8000, enableHighAccuracy: !!alta });   // v4.72: 2.º intento con alta precisión
      } catch (_) { res({ error: 2 }); }
    });
  }

  // 🔥 FIX permiso: obtención de la posición con memoria de la decisión del usuario.
  //  - Si ya hay una posición guardada MUY reciente (< 2 min), se usa sin tocar el GPS.
  //  - Si ya se resolvió el permiso antes ('ok' o 'no'), NO se vuelve a llamar a
  //    getCurrentPosition automáticamente: en iOS el sistema volvería a mostrar el aviso
  //    en cada arranque / vuelta a la app / cada 10 min. Solo se vuelve a llamar si el
  //    usuario lo pide a propósito (forzar=true, desde usarMiUbicacion()).
  //  - La primera vez (sin K_PERMISO todavía): se llama al GPS, y se guarda 'ok' o 'no'
  //    según el resultado. v4.92: 'no' solo si el permiso se deniega de verdad; un timeout no guarda nada.
  async function obtenerPosicion(forzar) {
    // v4.89: la posición se lee SIEMPRE de nuevo (al abrir, recargar, volver a la app o iniciar
    // sesión). Ya no se reutiliza la guardada de hace < 2 min ni se confía en 'permissions.query'
    // para decidir si leer: antes, si el navegador no informaba bien del permiso (iOS), se
    // quedaba la última posición (p. ej. Murcia estando ya en Elche).
    if (!navigator.geolocation) return null;
    const c = leer(K_POS);
    const decision = leer(K_PERMISO);
    let estado = 'desconocido';
    try { if (navigator.permissions) estado = (await navigator.permissions.query({ name: 'geolocation' })).state; } catch (_) {}
    if (estado === 'denied') { guardar(K_PERMISO, 'no'); return null; }

    // Solo se evita llamar al GPS si el usuario ya dijo que no y el sistema no confirma el permiso
    // (así no reaparece el aviso). En cualquier otro caso se lee la posición actual.
    const puedeLeer = forzar || estado === 'granted' || decision === 'ok' || !decision;
    if (puedeLeer) {
      let p = await leerGPS(false);
      if (p && p.error && p.error !== 1) p = await leerGPS(true);   // v4.72: timeout / no disponible (típico al abrir en iOS): se reintenta una vez con alta precisión
      if (p && !p.error) { guardar(K_POS, { ...p, t: Date.now() }); guardar(K_PERMISO, 'ok'); return p; }
      // v4.92: 'no' SOLO si el permiso se deniega de verdad (código 1). Un timeout o «posición no disponible»
      // (típico en iOS en la primera apertura) no guarda nada: se vuelve a intentar solo en la próxima lectura.
      if (p && p.error === 1) guardar(K_PERMISO, 'no');
    }
    // Sin lectura nueva: la última posición solo vale si es reciente (< 30 min); si no, ciudad del perfil.
    return (c && isFinite(c.lat) && Date.now() - c.t < 15 * 60 * 1000) ? { lat: c.lat, lon: c.lon } : null;   // v4.72: respaldo solo si es de hace < 15 min
  }

  const hhmm = (ms) => new Date(ms).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const URL_TIEMPO = (c, minutely) => `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,weather_code,is_day,wind_speed_10m,precipitation,rain,showers,snowfall,cloud_cover`
    + (minutely ? '&minutely_15=precipitation,snowfall&past_minutely_15=2&forecast_minutely_15=1' : '') + '&timezone=auto';

  // Precipitación del último tramo de 15 min cerrado hasta la hora del dato «current»
  function fusionar(r) {
    const cur = Object.assign({}, r.current);
    try {
      const m = r.minutely_15;
      if (m && Array.isArray(m.time) && m.time.length) {
        let i = m.time.indexOf(cur.time);
        if (i < 0) { for (let k = 0; k < m.time.length; k++) if (m.time[k] <= cur.time) i = k; }
        const pp = (m.precipitation || [])[i], ss = (m.snowfall || [])[i];
        if (i >= 0 && typeof pp === 'number' && Number.isFinite(pp)) {   // null = sin dato: NO se cuenta como «0 mm»
          cur.p15 = pp;
          cur.s15 = (typeof ss === 'number' && Number.isFinite(ss)) ? ss : 0;
        }
      }
    } catch (_) {}
    return cur;
  }

  async function actualizar(forzar) {
    if (!coords) { aplicarEscena(escenaReloj(), null); return; }
    const key = coords.lat.toFixed(2) + ',' + coords.lon.toFixed(2);
    const c = leer(K_NOW);
    if (!forzar && c && c.key === key && Date.now() - c.t < TTL) {
      horaDato = hhmm(c.t);
      aplicarEscena(escenaCur(c.cur), c.cur.temperature_2m);
      return;
    }
    let r = await pedirJSON(URL_TIEMPO(coords, true));
    if (!(r && r.current && typeof r.current.weather_code === 'number')) r = await pedirJSON(URL_TIEMPO(coords, false));   // respaldo sin minutely
    if (r && r.current && typeof r.current.weather_code === 'number') {
      const cur = fusionar(r);
      guardar(K_NOW, { key, t: Date.now(), cur });
      horaDato = hhmm(Date.now());
      aplicarEscena(escenaCur(cur), cur.temperature_2m);
    } else if (c && c.key === key && Date.now() - c.t < MAX_VIEJO) {   // sin red: último dato solo si es reciente
      horaDato = hhmm(c.t);
      aplicarEscena(escenaCur(c.cur), c.cur.temperature_2m);
    } else {                                                           // sin red y dato viejo: no se muestra un tiempo que ya no es el actual
      horaDato = '';
      aplicarEscena(escenaReloj(), null);
    }
  }

  // Cada vez que se abre la app (y al volver a ella, y cada 10 min) se busca el GPS directamente
  // la PRIMERA vez; en adelante se reutiliza la última posición guardada sin volver a molestar
  // con el aviso del permiso (ver obtenerPosicion). Para no esperar a que responda, primero se pinta
  // con la última posición conocida (o la ciudad del perfil) y en cuanto llega la posición actual
  // (o si ya la teníamos) se actualizan lugar y tiempo.
  // 🔥 FIX permiso: el parámetro forzarPermiso que recibe ahora SÍ se usa -- antes se pasaba
  // siempre 'true' a obtenerPosicion(), así que el parámetro no servía para nada y el permiso
  // se pedía en cada arranque / vuelta a la app / cada 10 minutos.
  async function resolverUbicacion(forzarPermiso) {
    if (resolviendo) { pendiente = true; return; }   // v4.89: si llega otra petición (p. ej. login) mientras se resuelve, se repite al acabar
    resolviendo = true;
    try {
      if (!coords) {                                        // primer pintado rápido
        const u = leer(K_POS);
        // v4.72: SIEMPRE el lugar donde estás ahora. Solo se pinta de antemano una posición de hace < 3 min
        // (recarga rápida). Con permiso de ubicación NO se pinta la ciudad del perfil mientras llega el GPS
        // (evita el destello de un lugar equivocado); la ciudad solo se usa de entrada si el permiso está denegado.
        let c0 = (u && isFinite(u.lat) && Date.now() - u.t < 3 * 60 * 1000) ? { lat: u.lat, lon: u.lon } : null;
        if (c0) origen = 'gps';
        else if (leer(K_PERMISO) === 'no' || !navigator.geolocation) {
          const mc = leerCiudad() || ciudad;
          if (mc) c0 = await geocodificar(mc);
          origen = c0 ? 'ciudad' : 'reloj';
        }
        if (c0) {
          coords = c0;
          lugar = (origen === 'gps') ? (leer(K_LUGAR + c0.lat.toFixed(2) + ',' + c0.lon.toFixed(2)) || {}).n || '' : '';
          await actualizar(false);
        }
      }
      let c = await obtenerPosicion(!!forzarPermiso);       // 🔥 FIX permiso: solo forzar si lo pide el usuario
      origen = c ? 'gps' : 'ciudad';
      const miCiudad = leerCiudad() || ciudad;
      if (!c && miCiudad) c = await geocodificar(miCiudad);
      if (!c) origen = 'reloj';
      coords = c;
      lugar = (origen === 'gps') ? (leer(K_LUGAR + c.lat.toFixed(2) + ',' + c.lon.toFixed(2)) || {}).n || '' : '';
      await actualizar(true);                       // v4.89: el tiempo se vuelve a pedir en cada apertura/recarga/login
      if (origen === 'gps' && !lugar) {            // el nombre llega después, sin retrasar el fondo
        nombreDeLugar(c).then((n) => { if (n && coords === c) { lugar = n; pintarTexto(); } });
      }
    } finally {
      resolviendo = false;
      if (pendiente) { pendiente = false; setTimeout(() => resolverUbicacion(), 0); }
    }
    return origen;
  }

  async function usarMiUbicacion() {
    // 🔥 FIX permiso: al tocar el tiempo, se limpia también la decisión guardada para
    // permitir que el navegador vuelva a preguntar (por si el usuario había dicho "no"
    // antes, o quiere refrescar la posición exacta). Es el único camino que vuelve a
    // pedir el permiso de forma explícita.
    try {
      localStorage.removeItem(K_POS);
      localStorage.removeItem(K_PERMISO);
    } catch (_) {}
    const o = await resolverUbicacion(true);
    if (window.Utils && Utils.showToast) {
      Utils.showToast(o === 'gps' ? '📍 Usando tu ubicación real' : 'No se pudo obtener tu ubicación; se usa la ciudad del perfil', o === 'gps' ? 'success' : 'info');
    }
  }

  function leerCiudad() {
    if (!cityEl) return '';
    const nom = document.getElementById('dashboardCityName');
    if (nom) return (nom.dataset.perfil || '').trim();   // ciudad del perfil (el texto visible puede ser tu ubicación real)
    const n = cityEl.firstChild;
    return ((n && n.nodeType === 3 ? n.textContent : '') || '').replace('📍', '').trim();
  }

  // ---------- escena ----------
  // Estilo minimalista: cielo en degradado suave, nubes difuminadas, pocas partículas
  // finas y lentas. Cada tiempo se distingue por su forma de moverse, no por la cantidad.
  const FACT_LLUVIA = [0, 0.6, 1, 1.35];
  const spriteCache = {};
  function spriteNube(rgb, firme) {
    const kc = rgb + (firme ? 'f' : '');
    if (spriteCache[kc]) return spriteCache[kc];
    const c = document.createElement('canvas'); c.width = 240; c.height = 130;   // 130: la nube central llega a y=124 y con 110 se cortaba en seco (línea recta visible)
    const x = c.getContext('2d');
    const puffs = [[44, 78, 30], [78, 66, 40], [116, 52, 48], [156, 62, 44], [190, 74, 32], [120, 78, 46]];
    for (const [px, py, pr] of puffs) {
      const g = x.createRadialGradient(px, py, 0, px, py, pr);
      if (firme) { g.addColorStop(0, `rgba(${rgb},.9)`); g.addColorStop(.62, `rgba(${rgb},.55)`); g.addColorStop(1, `rgba(${rgb},0)`); }
      else { g.addColorStop(0, `rgba(${rgb},.5)`); g.addColorStop(.55, `rgba(${rgb},.2)`); g.addColorStop(1, `rgba(${rgb},0)`); }
      x.fillStyle = g; x.beginPath(); x.arc(px, py, pr, 0, 6.2832); x.fill();
    }
    return (spriteCache[kc] = c);
  }

  function colorNube() {
    const k = scene.kind;
    if (!scene.day) return k === 'storm' ? '40,44,72' : '104,116,156';
    return { clear: '240,244,250', partly: '246,248,252', cloudy: '150,160,176', fog: '200,205,212', rain: '98,114,142', storm: '48,54,82', snow: '214,224,238' }[k] || '240,244,250';
  }

  function generar() {
    drops = []; flakes = []; clouds = []; stars = []; streaks = [];
    if (!W || !H) return;
    const k = scene.kind, esc = Math.min(1.5, Math.max(0.7, W / 340));
    const nNubes = { clear: 0, partly: scene.n, cloudy: 4, fog: 0, rain: 3, snow: 3, storm: 4 }[k] || 0;
    for (let i = 0; i < nNubes; i++) {
      const w = (k === 'cloudy' ? rnd(0.7, 1.15) : rnd(0.55, 0.9)) * W;
      clouds.push({ x: (i / Math.max(1, nNubes)) * W * 1.2 - w * 0.4 + rnd(-20, 20), y: (k === 'cloudy' ? rnd(-0.22, 0.28) : rnd(-0.08, 0.34)) * H, w, v: rnd(3, 6.5) * (1 + (scene.wind || 0) * 0.7), a: rnd(0.6, 1) });
    }
    if (!scene.day && (k === 'clear' || k === 'partly')) {
      const nEst = k === 'clear' ? 28 : 12;
      for (let i = 0; i < nEst; i++) stars.push({ x: rnd(0, W), y: rnd(0, H * 0.75), r: rnd(0.4, 1.1), ph: rnd(0, 6.28), sp: rnd(0.5, 1.4) });
    }
    if (k === 'rain' || k === 'storm') {
      const f = FACT_LLUVIA[scene.n] || 1, n = Math.round([0, 16, 40, 78][scene.n] * esc * 0.6);
      for (let i = 0; i < n; i++) {
        const lejos = Math.random() < 0.45;
        drops.push({
          x: rnd(-0.4 * H, W + 20), y: rnd(-H, H),
          v: H * (lejos ? rnd(0.8, 1.1) : rnd(1.2, 1.7)) * f,
          len: H * (lejos ? rnd(0.04, 0.06) : rnd(0.065, 0.09)) * (0.8 + 0.1 * scene.n),
          a: lejos ? rnd(0.12, 0.22) : rnd(0.24, 0.4), w: lejos ? 0.7 : 1
        });
      }
    }
    if (k === 'snow') {
      const n = Math.round([0, 28, 48, 76][scene.n] * esc * (light ? 0.85 : 0.6));
      for (let i = 0; i < n; i++) flakes.push({ x: rnd(0, W), y: rnd(0, H), r: rnd(0.7, 1.7), v: H * rnd(0.12, 0.26), ph: rnd(0, 6.28), sw: rnd(4, 12), a: rnd(0.55, 0.9) });
    }
    if (scene.wind && (k === 'clear' || k === 'partly' || k === 'cloudy' || k === 'fog')) {
      const n = Math.round([0, 8, 11, 15][scene.wind] * 0.6);
      for (let i = 0; i < n; i++) {
        streaks.push({ x: rnd(-W, W), y: rnd(0.12, 0.88) * H, len: rnd(0.18, 0.4) * W, v: W * rnd(0.35, 0.6) * (0.75 + 0.4 * scene.wind), amp: rnd(2, 6), ph: rnd(0, 6.28), a: rnd(0.6, 1) });
      }
    }
    proxRayo = t + rnd(2, 5); doble = 0;
  }

  function colorFondo() {
    try {
      const m = getComputedStyle(hero).backgroundColor.match(/[\d.]+/g);
      if (m && m.length >= 3) bgRGB = [+m[0], +m[1], +m[2]];
    } catch (_) {}
    light = (0.299 * bgRGB[0] + 0.587 * bgRGB[1] + 0.114 * bgRGB[2]) > 140;
  }

  // [arriba rgb, abajo rgb, alfa arriba, alfa abajo]
  const CIELO = {
    day: {
      clear:  [[88, 160, 236], [150, 202, 246], .30, .12],
      partly: [[110, 160, 216], [160, 192, 222], .26, .12],
      cloudy: [[112, 124, 144], [146, 156, 172], .46, .22],
      fog:    [[168, 174, 182], [186, 190, 197], .36, .22],
      rain:   [[66, 90, 126], [94, 116, 148], .42, .20],
      storm:  [[40, 46, 78], [60, 66, 98], .58, .30],
      snow:   [[168, 190, 216], [200, 214, 232], .34, .18]
    },
    night: {
      clear:  [[12, 20, 56], [30, 34, 86], .60, .30],
      partly: [[18, 26, 60], [34, 38, 80], .56, .28],
      cloudy: [[30, 34, 52], [44, 48, 66], .58, .32],
      fog:    [[52, 56, 68], [64, 68, 80], .46, .26],
      rain:   [[20, 28, 50], [30, 40, 64], .58, .30],
      storm:  [[14, 16, 34], [26, 28, 50], .66, .36],
      snow:   [[36, 48, 80], [56, 70, 104], .50, .26]
    }
  };
  // Intensidad del fondo del tiempo (1 = antiguo, más llamativo). Suave por defecto: el protagonista es el contenido de la tarjeta.
  const SUAVE = { cielo: 0.4, nubes: 0.42, precip: 0.6, viento: 0.55, niebla: 0.55 };
  function cielo() {
    let [c1, c2, a1, a2] = (CIELO[scene.day ? 'day' : 'night'][scene.kind]) || CIELO.day.clear;
    if (light) {
      // modo claro: los grises neutros sobre el fondo claro se ven sucios; se tiñen hacia azul cielo y el
      // cielo luminoso (despejado, parcial, nieve) gana color; el de noche se queda suave para no ensuciar
      const mez = (c, t) => c.map((v, i) => Math.round(v * 0.76 + t[i] * 0.24));
      const t = scene.day ? [132, 184, 244] : [128, 138, 220];
      c1 = mez(c1, t); c2 = mez(c2, t);
    }
    const lum = scene.kind === 'clear' || scene.kind === 'partly' || scene.kind === 'snow';
    const m = light ? (scene.day ? (lum ? 1.75 : 1.3) : 0.6) : 1;
    const cap = light ? (scene.day ? (lum ? 0.64 : 0.52) : 0.32) : 0.85;
    const f = (light && scene.kind === 'snow') ? 0.85 : SUAVE.cielo;   // nieve en claro: el cielo necesita más cuerpo o el copo blanco no se ve
    return [c1, c2, Math.min(cap, a1 * m) * f, Math.min(cap, a2 * m) * f];
  }

  function paso(dt) {
    t += dt;
    for (const c of clouds) { c.x += c.v * dt; if (c.x > W + 10) { c.x = -c.w; c.y = rnd(-0.08, 0.34) * H; } }
    for (const d of drops) {
      d.y += d.v * dt; d.x += d.v * dt * scene.slant;
      if (d.y > H + d.len) { d.y = -d.len; d.x = rnd(-0.4 * H, W + 20); }
    }
    for (const f of flakes) {
      f.y += f.v * dt; f.x += scene.slant * H * 0.8 * dt;
      if (f.y > H + 4) { f.y = -4; f.x = rnd(0, W); }
      if (f.x > W + 10) f.x = -10;
    }
    for (const s of streaks) { s.x += s.v * dt; if (s.x > W + 10) { s.x = -s.len - rnd(0, W * 0.5); s.y = rnd(0.12, 0.88) * H; } }
    if (scene.kind === 'storm') {
      flash = Math.max(0, flash - dt * 2.6);
      if (t > proxRayo) { flash = 1; proxRayo = t + rnd(6, 11); rayoX = rnd(0.3, 0.85) * W; doble = t + 0.2; }
      if (doble && t > doble) { flash = Math.max(flash, 0.65); doble = 0; }
    }
  }

  // Hueco libre de la columna derecha: entre la insignia de nivel (arriba) y la zapatilla (abajo,
  // que puede invadir esa columna). Se mide sobre el DOM real, así sirve en cualquier móvil y con
  // cualquier nombre de zapatilla (más larga = más baja). Sin insignia/zapatilla usa un valor fijo.
  function ubicarAstro() {
    tAstro = t;
    let x = W * 0.87, y = H * 0.55, r = H * 0.10;
    try {
      const hr = hero.getBoundingClientRect();
      const vis = (el) => el && el.offsetParent !== null ? el.getBoundingClientRect() : null;
      const bR = vis(document.getElementById('dashboardLevelBadge'));
      const sR = vis(document.getElementById('dashboardShoe'));
      if (bR && bR.width) {
        const top = bR.bottom - hr.top + 3;
        let bottom = H - 3;
        if (sR && sR.width && sR.right > bR.left - 16) bottom = sR.top - hr.top - 3;
        const gap = bottom - top;
        r = Math.max(5, Math.min(H * 0.10, gap / 2 - 3));
        y = top + gap / 2;
        x = bR.left + bR.width / 2 - hr.left;
      }
    } catch (_) {}
    astro = { x: Math.max(r + 6, Math.min(W - r - 6, x)), y, r };
  }

  function dibujar() {
    if (!ctx || !W || !H) return;
    ctx.clearRect(0, 0, W, H);
    const k = scene.kind, d = scene.day;
    // cielo
    const [a, b, aa, ab] = cielo();
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, `rgba(${a[0]},${a[1]},${a[2]},${aa})`);
    g.addColorStop(1, `rgba(${b[0]},${b[1]},${b[2]},${ab})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // estrellas
    if (stars.length) {
      ctx.fillStyle = '#e6ebff';
      if (light) { ctx.shadowColor = 'rgba(40,52,120,.8)'; ctx.shadowBlur = 2.5; }
      for (const s of stars) {
        ctx.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph));
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    }
    // (sol y luna del fondo eliminados: ahora los indica el icono animado del saludo)
    // nubes difuminadas
    if (clouds.length) {
      const cub = k === 'cloudy';
      const sp = spriteNube(colorNube(), cub), sombra = cub ? spriteNube(d ? '84,96,120' : '24,28,46', true) : ((light && k !== 'storm') ? spriteNube(d ? '84,112,164' : '40,50,104') : null);
      const base = (light ? 0.7 : 0.5) * ((k === 'cloudy' || k === 'rain' || k === 'storm') ? 1 : 0.8) * (d ? 1 : 0.85) * (cub ? 1.45 : 1) * ((light && !cub) ? (d ? 1.2 : 1.3) : 1) * SUAVE.nubes;
      for (const c of clouds) {
        const h = c.w * 130 / 240;
        if (sombra) { ctx.globalAlpha = (cub ? (light ? 0.5 : 0.38) : (light ? 0.46 : 0.22)) * c.a * SUAVE.nubes; ctx.drawImage(sombra, c.x, c.y + h * (cub ? 0.18 : (light ? 0.17 : 0.1)), c.w, h); }
        ctx.globalAlpha = Math.min(1, base * c.a); ctx.drawImage(sp, c.x, c.y, c.w, h);
      }
      ctx.globalAlpha = 1;
    }
    if (k === 'cloudy') {
      const tg = ctx.createLinearGradient(0, 0, 0, H * 0.7);
      const tc = d ? (light ? '70,82,104' : '20,24,36') : '10,12,24';
      tg.addColorStop(0, `rgba(${tc},${(light ? .22 : .34) * SUAVE.nubes})`); tg.addColorStop(1, `rgba(${tc},0)`);
      ctx.fillStyle = tg; ctx.fillRect(0, 0, W, H);
    }
    // niebla: bandas anchas y suaves a la deriva
    if (k === 'fog') {
      const col = d ? (light ? '112,134,170' : '226,230,236') : (light ? '92,104,152' : '150,156,172'), al = (light ? .5 : .36) * SUAVE.niebla;
      ctx.fillStyle = `rgba(${col},${(light ? .16 : .12) * SUAVE.niebla})`; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 3; i++) {
        const rx = W * 0.6, span = W * 1.7;
        const cx = ((t * (5 + i * 2.5) + i * span / 3) % span) - W * 0.35, cy = H * (0.28 + i * 0.27);
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.26);
        const fg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
        fg.addColorStop(0, `rgba(${col},${al})`); fg.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = fg; ctx.fillRect(-rx, -rx, rx * 2, rx * 2); ctx.restore();
      }
    }
    // viento: hilos finos que cruzan la tarjeta
    if (streaks.length) {
      const wc = d ? (light ? '38,70,130' : '255,255,255') : (light ? '70,84,140' : '200,214,255');
      ctx.lineWidth = light ? 1.4 : 1.2; ctx.lineCap = 'round';
      for (const s of streaks) {
        const x0 = s.x, x1 = s.x + s.len;
        if (x1 < 0 || x0 > W) continue;
        const sg = ctx.createLinearGradient(x0, 0, x1, 0);
        sg.addColorStop(0, `rgba(${wc},0)`); sg.addColorStop(.55, `rgba(${wc},${Math.min(1, s.a * (light ? 1 : .85) * SUAVE.viento)})`); sg.addColorStop(1, `rgba(${wc},0)`);
        ctx.strokeStyle = sg; ctx.beginPath();
        for (let px = 0; px <= s.len; px += 8) {
          const yy = s.y + Math.sin(px * 0.028 + s.ph + t * 1.1) * s.amp;
          px === 0 ? ctx.moveTo(x0 + px, yy) : ctx.lineTo(x0 + px, yy);
        }
        ctx.stroke();
      }
    }
    // lluvia: trazos finos y cortos
    if (drops.length) {
      ctx.lineCap = 'round';
      const rc = light ? '38,70,130' : '190,212,255';
      for (const p of drops) {
        ctx.lineWidth = p.w + (light ? 0.35 : 0); ctx.strokeStyle = `rgba(${rc},${Math.min(.9, p.a * (light ? 1.9 : 1) * SUAVE.precip)})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.len * scene.slant, p.y - p.len); ctx.stroke();
      }
    }
    // nieve
    if (flakes.length) {
      if (light) {
        // modo claro: copo blanco con contorno azul grisáceo (un copo blanco sobre fondo claro no se ve)
        ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(58,92,150,.7)'; ctx.lineWidth = 1;
        for (const f of flakes) {
          ctx.globalAlpha = Math.min(1, f.a + .25);
          ctx.beginPath(); ctx.arc(f.x + Math.sin(t * 0.7 + f.ph) * f.sw, f.y, f.r * 1.45, 0, 6.2832); ctx.fill(); ctx.stroke();
        }
      } else {
        ctx.fillStyle = '#fff';
        for (const f of flakes) { ctx.globalAlpha = Math.min(1, f.a * (0.5 + 0.5 * SUAVE.precip)); ctx.beginPath(); ctx.arc(f.x + Math.sin(t * 0.7 + f.ph) * f.sw, f.y, f.r, 0, 6.2832); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    }
    // tormenta: destello suave (sin rayo dibujado)
    if (k === 'storm' && flash > 0) {
      const R = H * 1.3, fg = ctx.createRadialGradient(rayoX, 0, 0, rayoX, 0, R);
      fg.addColorStop(0, `rgba(225,233,255,${flash * .42})`); fg.addColorStop(1, 'rgba(225,233,255,0)');
      ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = `rgba(225,233,255,${flash * .08})`; ctx.fillRect(0, 0, W, H);
    }
    // velo del color de la tarjeta a la izquierda: el texto se lee siempre
    const sc = ctx.createLinearGradient(0, 0, W, 0);
    sc.addColorStop(0, `rgba(${bgRGB},${light ? .72 : .68})`); sc.addColorStop(.45, `rgba(${bgRGB},${light ? .64 : .6})`); sc.addColorStop(.75, `rgba(${bgRGB},${light ? .42 : .38})`); sc.addColorStop(1, `rgba(${bgRGB},${light ? .16 : .14})`);
    ctx.fillStyle = sc; ctx.fillRect(0, 0, W, H);
  }

  // ---------- bucle ----------
  function frame(ts) {
    raf = 0;
    if (!enPantalla || document.hidden) return;
    if (ts - tPrev < 33) { raf = requestAnimationFrame(frame); return; }   // ~30 fps
    const dt = Math.min(0.05, (ts - tPrev) / 1000);
    tPrev = ts; paso(dt); dibujar();
    raf = requestAnimationFrame(frame);
  }
  function arrancar() {
    if (reducido()) { dibujar(); return; }
    if (!raf && enPantalla && !document.hidden) { tPrev = performance.now(); raf = requestAnimationFrame(frame); }
  }

  function medir() {
    if (!hero || !canvas) return;
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h || (w === W && h === H)) return;
    W = w; H = h; astro = null; dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    generar(); dibujar();
  }

  function init() {
    if (iniciado) return;
    hero = document.getElementById('dashboardHero');
    canvas = document.getElementById('dashboardWeatherCanvas');
    cityEl = document.getElementById('dashboardCity');
    if (!hero || !canvas || !canvas.getContext) return;
    iniciado = true;
    ctx = canvas.getContext('2d');
    colorFondo(); medir();

    // primer pintado inmediato: último tiempo guardado (si es de hace < 3 h) o la hora del móvil
    const c = leer(K_NOW);
    if (c && c.cur && Date.now() - c.t < 3 * 60 * 1000) aplicarEscena(escenaCur(c.cur), c.cur.temperature_2m);
    else aplicarEscena(escenaReloj(), null);

    if ('ResizeObserver' in window) new ResizeObserver(medir).observe(hero);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => {
        enPantalla = es[0].isIntersecting;
        if (enPantalla) { medir(); arrancar(); }
      }).observe(hero);
    } else { enPantalla = true; }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) return;
      colorFondo(); refrescarSuave(); arrancar();        // ← ahora no fuerza el permiso del GPS
    });
    // v4.71: también al volver desde la caché del navegador, al recuperar la red y al enfocar la ventana
    window.addEventListener('pageshow', (e) => { if (e.persisted) refrescarSuave(true); });
    window.addEventListener('online', () => refrescarSuave(true));
    window.addEventListener('focus', () => refrescarSuave());
    new MutationObserver(() => { colorFondo(); if (reducido() || !raf) dibujar(); })
      .observe(document.body, { attributes: true, attributeFilter: ['class'] });
    if (cityEl) {
      new MutationObserver(() => {
        const nueva = leerCiudad(); pintarTexto();
        if (nueva !== ciudad) { ciudad = nueva; if (origen !== 'gps') resolverUbicacion(); }
      }).observe(cityEl, { childList: true });
      cityEl.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('#dashboardWeatherTemp, #dashboardCityName')) usarMiUbicacion();
      });
    }
    window.addEventListener('resize', () => pintarTexto());
    setInterval(() => { if (!document.hidden) refrescarSuave(true); }, TTL);   // ← ahora no fuerza el permiso
    ciudad = leerCiudad();
    ultRefresco = Date.now();
    resolverUbicacion();                              // ← ahora no fuerza el permiso
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  // v4.71: evita ráfagas (visibilitychange + focus + pageshow disparan a la vez) sin perder refrescos reales
  function refrescarSuave(ignorar) { const n = Date.now(); if (!ignorar && n - ultRefresco < 20000) return; if (n - ultRefresco < 3000) return; ultRefresco = n; resolverUbicacion(); }
  function refrescar() { return resolverUbicacion(); }   // v4.89: llamado al iniciar sesión
  return { init, usarMiUbicacion, refrescar, emoji: emojiActual, icono, _t: { aplicarEscena, escenaDe, dibujar, paso, medir, generar } };
})();
window.WeatherFX = WeatherFX;

// 🔥 v4.92: nombre que se muestra de un plan. Un plan "personalizado" (el calendario que se va llenando con las
// sesiones que manda el entrenador o el administrador, o las que se crea uno mismo) NO es de una distancia
// concreta ni tiene un nº fijo de días: hoy puede servir para un maratón y mañana para un 10K. Por eso su nombre
// por defecto es siempre «Tu calendario personalizado». Si el plan tiene un nombre propio, se respeta.
window.nombrePlanVisible = function (plan) {
  const n = ((plan && plan.nombrePlan) || '').trim();
  const esPers = !!plan && (plan.tipo === 'personalizado' || (plan.params && plan.params.distancia === 'personalizado'));
  if (esPers && (!n || n.toLowerCase() === 'plan de entrenamiento personalizado')) return 'Tu calendario personalizado';
  return n || 'Mi plan';
};

// ===== "Cargando" animado en huecos de listas y modales =====
// Cualquier <span class="ri5-cargando" data-txt="CARGANDO"> que aparezca en la página se anima solo
// (letras entrando con los colores de nivel y virando a dorado), igual que la pantalla de carga.
(function () {
  function animar(raiz) {
    if (!raiz || raiz.nodeType !== 1) return;
    var lista = raiz.matches && raiz.matches('.ri5-cargando') ? [raiz] : [];
    if (raiz.querySelectorAll) lista = lista.concat([].slice.call(raiz.querySelectorAll('.ri5-cargando')));
    lista.forEach(function (el) {
      if (el.getAttribute('data-anim')) return;
      el.setAttribute('data-anim', '1');
      Utils._animarTextoDorado(el, el.getAttribute('data-txt') || 'CARGANDO', 'var(--gold)');
    });
  }
  new MutationObserver(function (muts) {
    muts.forEach(function (m) { m.addedNodes.forEach(animar); });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();

// ===== Foto de usuario en grande =====
// Al tocar el avatar redondo de cualquier usuario (listas, muro, chat, perfil, amigos...) se abre un modal con la foto,
// CANCELAR y (si procede) AGREGAR en dorado, que lanza el mismo flujo de «agregar amigo» con mensaje.
// Un solo listener delegado en fase de captura: no hace falta tocar cada lugar donde se pinta un avatar.
(function () {
  var css = document.createElement('style');
  css.textContent =
    '#ri5FotoOverlay{position:fixed;inset:0;z-index:120002;background:rgba(0,0,0,0.6);opacity:0;transition:opacity .2s ease;}' +
    '#ri5FotoModal{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:120003;width:90%;max-width:400px;box-sizing:border-box;' +
    'background:var(--bg-card);border:1px solid var(--border-color);border-radius:16px;padding:var(--space-lg,20px);box-shadow:var(--shadow-lg);text-align:center;opacity:0;transition:opacity .2s ease;}' +
    '#ri5FotoModal h3{color:var(--accent-blue);margin:0 0 var(--space-md,14px);}' +
    '#ri5FotoModal img{display:block;width:100%;aspect-ratio:1/1;max-height:55vh; max-height:calc(var(--ri5-vh, 1vh) * 55);object-fit:cover;border-radius:14px;border:1px solid var(--rim-color,var(--border-color));box-shadow:var(--shadow-md);margin:0 0 var(--space-lg,20px);}' +
    '#ri5FotoModal .ri5-foto-btns{display:flex;gap:10px;justify-content:center;}' +
    '#ri5FotoModal button{flex:1;min-width:100px;height:46px;padding:0 var(--space-md,14px);border-radius:14px;font-weight:400;cursor:pointer;}' +
    '#ri5FotoModal .ri5-foto-no{color:var(--text-primary);background-color:transparent;background-image:var(--metal-card);border:1px solid var(--rim-color);box-shadow:var(--shadow-md);}' +
    '#ri5FotoModal .ri5-foto-si{color:#4a3a1c;background-color:#d9bd80;background-image:var(--gold-metal);border:1px solid color-mix(in srgb,var(--gold) 70%,#000);box-shadow:var(--shadow-md);}';
  document.head.appendChild(css);

  function esAvatar(img) {
    if (!img || img.tagName !== 'IMG' || img.closest('#ri5FotoModal')) return false;
    var src = img.currentSrc || img.src || '';
    if (!src || src.indexOf('data:') === 0) return false;
    var w = img.offsetWidth;
    if (w < 24 || w > 140) return false;
    var r = getComputedStyle(img).borderTopLeftRadius || '';
    var v = parseFloat(r);
    if (isNaN(v)) return false;
    return r.indexOf('%') > -1 ? v >= 45 : v >= w / 2 - 1;
  }
  // uid / nombre del usuario al que pertenece el avatar, buscándolo en la propia imagen o en su tarjeta
  function datosUsuario(img) {
    var uid = img.getAttribute('data-nivel-uid') || '', nombre = '';
    var el = img;
    for (var i = 0; i < 5 && el && el !== document.body; i++, el = el.parentElement) {
      if (!uid) uid = el.getAttribute('data-uid') || el.getAttribute('data-user-id') || '';
      if (!nombre) nombre = el.getAttribute('data-username') || '';
      if (uid && nombre) break;
      // Botón de la misma tarjeta: solo se acepta si en esa tarjeta hay UN único usuario (si no, podría ser otro)
      if ((!uid || !nombre) && el.querySelectorAll) {
        var bs = el.querySelectorAll('[data-friend-action="agregar"], [data-uid][data-username]');
        var ids = {}, n = 0;
        for (var k = 0; k < bs.length; k++) { var u = bs[k].getAttribute('data-uid'); if (u && !ids[u]) { ids[u] = 1; n++; } }
        if (n === 1) { var b = bs[0]; uid = uid || b.getAttribute('data-uid') || ''; nombre = nombre || b.getAttribute('data-username') || ''; }
        if (n >= 1) break;
      }
    }
    return { uid: uid, nombre: nombre };
  }
  // ¿es mi propia foto? (avatar del Dashboard/perfil, o mi uid, o la misma URL de mi foto sin uid de otro usuario)
  function esMia(img, d) {
    if (img.closest('#dashboardAvatar, .perfil-avatar-wrapper, #perfilAvatarContainer')) return true;
    if (d.uid) return d.uid === AppState.currentUserId;
    var mia = AppState.currentUserData && AppState.currentUserData.profile && AppState.currentUserData.profile.photoURL;
    return !!mia && (img.currentSrc || img.src) === mia;
  }
  function cerrar() {
    ['ri5FotoOverlay', 'ri5FotoModal'].forEach(function (id) {
      var m = document.getElementById(id);
      if (!m) return;
      m.style.opacity = '0';
      setTimeout(function () { if (m.parentNode) m.parentNode.removeChild(m); }, 200);
    });
  }
  async function puedeAgregar(uid) {
    try {
      if (!uid || !AppState.currentUserId || uid === AppState.currentUserId) return false;
      if ((AppState.currentUserData && AppState.currentUserData.friendIds || []).indexOf(uid) > -1) return false;
      if (window.Friends && Friends.obtenerSolicitudesPendientes) {
        var p = await Friends.obtenerSolicitudesPendientes();
        if (p.enviadas.some(function (s) { return s.to === uid; }) || p.recibidas.some(function (s) { return s.from === uid; })) return false;
      }
      return true;
    } catch (e) { return false; }
  }
  async function abrir(img) {
    cerrar();
    var d = datosUsuario(img);
    var src = img.currentSrc || img.src;
    var mia = esMia(img, d);
    if (mia) d.uid = AppState.currentUserId;
    var agregar = mia ? false : await puedeAgregar(d.uid);
    if (agregar && !d.nombre) {
      try {
        var doc = await firebaseServices.db.collection('users').doc(d.uid).get();
        d.nombre = (doc.exists && doc.data().username) || '';
      } catch (e) {}
      if (!d.nombre) agregar = false;
    }
    var ov = document.createElement('div');
    ov.id = 'ri5FotoOverlay';
    var m = document.createElement('div');
    m.id = 'ri5FotoModal';
    if (d.nombre) { var h = document.createElement('h3'); h.textContent = d.nombre; m.appendChild(h); }
    var g = document.createElement('img');
    g.src = src; g.alt = '';
    m.appendChild(g);
    var bt = document.createElement('div');
    bt.className = 'ri5-foto-btns';
    var no = document.createElement('button');
    no.className = 'ri5-foto-no'; no.textContent = 'CANCELAR';
    no.onclick = cerrar;
    bt.appendChild(no);
    if (mia && img.closest('#dashboardAvatar') && window.Profile && Profile.seleccionarFoto) {
      var cf = document.createElement('button');
      cf.className = 'ri5-foto-si'; cf.textContent = 'CAMBIAR FOTO';
      cf.onclick = function () { cerrar(); Profile.seleccionarFoto(); };
      bt.appendChild(cf);
    }
    if (agregar) {
      var si = document.createElement('button');
      si.className = 'ri5-foto-si'; si.textContent = 'AGREGAR';
      si.onclick = function () { cerrar(); Friends.enviarSolicitud(d.uid, d.nombre); };
      bt.appendChild(si);
    }
    m.appendChild(bt);
    ov.addEventListener('click', cerrar);
    document.body.appendChild(ov);
    document.body.appendChild(m);
    Utils.mostrarVentana(ov, m);
  }
  document.addEventListener('click', function (e) {
    var img = e.target;
    if (!esAvatar(img)) return;
    e.preventDefault();
    e.stopPropagation();
    abrir(img);
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
})();
