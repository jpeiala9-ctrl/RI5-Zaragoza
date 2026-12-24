// Versión: 6.xx - Bump de caché (v1155 -> v1156): la tarjeta de COMPARTIR espera a que termine la animación de «PREPARANDO» antes de mostrarse (share-card.js v1.3).
// Versión: 6.xx - Bump de caché (v1154 -> v1155): la ventana de COMPARTIR entrenamiento sale al instante con «PREPARANDO» y la imagen se funde dentro cuando está lista, sin saltos (share-card.js v1.2).
// Versión: 6.xx - Bump de caché (v1153 -> v1154): todas las ventanas creadas por JS usan la misma entrada (referidos: retirada/historial/invitados, compartir tarjeta, estadísticas de patrocinadores, editar zona, subir GPX).
// Versión: 6.xx - Bump de caché (v1152 -> v1153): las ventanas del panel de administración entran con el mismo ritmo que el resto (fondo 0,22 s, tarjeta 0,26 s) (index.html).
// Versión: 6.xx - Bump de caché (v1151 -> v1152): todas las ventanas entran algo más suaves, igual entre sí (fondo 0,22 s, tarjeta 0,26 s) (app.js v5.19, index.html).
// Versión: 6.xx - Bump de caché (v1150 -> v1151): la ficha de la sesión entra igual que el resto de ventanas (fondo 0,12 s + tarjeta opaca con ascenso 0,16 s) en vez del fundido lento de pestañas (index.html).
// Versión: 6.xx - Bump de caché (v1149 -> v1150): se elimina la animación de «día realizado» del calendario (calendar.js v2.113).
// Versión: 6.xx - Bump de caché (v1148 -> v1149): la animación de «día realizado» del calendario es la misma que al elegir un día en el generador de sesiones (calendar.js v2.112).
// Versión: 6.xx - Bump de caché (v1147 -> v1148): animación de «día realizado» del calendario mucho más visible (la celda crece con un anillo verde, 0,9 s) y empieza al cerrar la ficha (calendar.js v2.111).
// Versión: 6.xx - Bump de caché (v1146 -> v1147): la animación de «día realizado» del calendario se reproduce al cerrar la ficha de la sesión (cuando ya se ve el calendario), no tapada por ella (calendar.js v2.110).
// Versión: 6.xx - Bump de caché (v1145 -> v1146): EDITAR EN PROFUNDIDAD › CANCELAR vuelve directo a «Datos de la sesión» tal cual estaba, sin que se vea antes la ficha de la sesión (calendar.js).
// Versión: 6.xx - Bump de caché (v1144 -> v1145): calendario: animación (pop + destello de brillo) al marcar un día como realizado (calendar.js).
// Versión: 6.xx - Bump de caché (v1143 -> v1144): las pantallas del generador de sesiones tienen siempre la misma altura (sin saltos entre pasos) (session-invites.js).
// Versión: 6.xx - Bump de caché (v1142 -> v1143): cambio entre pasos del generador de sesiones más suave: el marco no parpadea, el contenido hace fundido y la altura se anima (session-invites.js).
// Versión: 6.xx - Bump de caché (v1141 -> v1142): bloque nuevo aparece igual que desaparece (hueco + fundido, sin transparencias raras) y pop de día/atleta más visible (session-invites.js).
// Versión: 6.xx - Bump de caché (v1140 -> v1141): animaciones sobrias en el generador de sesiones: bloque nuevo entra con fundido, pop al marcar día o atleta (session-invites.js).
// Versión: 6.xx - Bump de caché (v1139 -> v1140): eliminar bloque en el generador: desvanecer y cerrar hueco, sin clon ni efectos (session-invites.js).
// Versión: 6.xx - Bump de caché (v1138 -> v1139): al eliminar un bloque del generador, animación suave (desvanecer + cerrar hueco) en lugar del efecto brusco anterior (session-invites.js).
// Versión: 6.xx - Bump de caché (v1137 -> v1138): generador de sesiones: el bloque eliminado explota con partículas (respeta «reducir movimiento») y el selector min/km se ve entero (session-invites.js).
// Versión: 6.xx - Bump de caché (v1136 -> v1137): botones que crecen a dos líneas en pantallas estrechas (red de seguridad en .action-button/.btn-dlg/.sgb), fundido también en paneles de soporte, admin y login, pulso del aviso de soporte legible en modo claro (index.html, session-invites.js, calendar.js).
// Versión: 6.xx - Bump de caché (v1135 -> v1136): EDITAR EN PROFUNDIDAD (datos de la sesión) ya no se sale del botón: botones de dos en fila bajan a dos líneas (calendar.js, index.html, session-invites.js).
// Versión: 6.xx - Bump de caché (v1134 -> v1135): ✕ de eliminar bloque cuadrado redondeado; ritmo/tiempo GPS legibles en modo claro (session-invites.js, gps-tracker.js, gps-track-viewer.js).
// Versión: 6.xx - Bump de caché (v1133 -> v1134): modo claro: los bordes de los días del calendario (hecha, perdida, no realizada, completada) se oscurecen para que se vean como en el modo oscuro (index.html).
// Versión: 6.xx - Bump de caché (v1132 -> v1133): ELIMINAR MI CUENTA pasa a rojo intenso (blanco sobre rojo oscuro), distinto del tinte suave de CERRAR SESIÓN (index.html).
// Versión: 6.xx - Bump de caché (v1131 -> v1132): el botón de eliminar bloque del generador de sesiones es más pequeño (24 px) y va pegado a la esquina superior derecha de la tarjeta, con más aire respecto a la fila de debajo (session-invites.js v18.au)
// Versión: 6.xx - Bump de caché (v1130 -> v1131): en el generador de sesiones, el botón de eliminar bloque sube arriba a la derecha, enfrente de los puntitos de mover y a su misma altura (session-invites.js v18.at)
// Versión: 6.xx - Bump de caché (v1129 -> v1130): vuelven los candados 🔒/🔓 de BLOQUEAR/DESBLOQUEAR en el GPS (indican el estado de la pantalla); «🔒 CUPO COMPLETO» se queda (gps-tracker.js)
// Versión: 6.xx - Bump de caché (v1128 -> v1129): revisión completa de botones y textos: el lápiz pasa a ser el texto EDITAR, sin flechas ni emojis en botones, «×» de Me gusta -> CERRAR, tamaños y colores unificados también en referidos, entrenamiento, consentimiento y perfil (session-invites.js v18.as, index.html, calendar.js, gps-tracker.js, profile.js, wall.js, referidos.js, consent.js, training.js, auth.js, privacidad.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1127 -> v1128): el botón «+» de los días del calendario: símbolo dibujado y centrado en el círculo, y el círculo en la esquina superior derecha con el mismo margen arriba y a la derecha (calendar.js)
// Versión: 6.xx - Bump de caché (v1126 -> v1127): botones de TODA la app con un solo estilo (placa metálica, dorado = acción principal, rojo = eliminar/salir): generador de sesiones, avisos y diálogos, amigos y solicitudes, GPS, orientación, calendario, admin, perfil (index.html, app.js, calendar.js, friends.js, gps-tracker.js, orientacion.js, wall.js, session-invites.js v18.ar)
// Versión: 6.xx - Bump de caché (v1125 -> v1126): estilo único de botones en el generador de sesiones (dorado relleno = acción principal, borde dorado = añadir/mover, gris = atrás/cancelar/cerrar, rojo = eliminar), semana antes/después y mes antes/después sin flechas (session-invites.js v18.aq, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1124 -> v1125): coherencia total en los botones del generador de sesiones: ATRÁS/CANCELAR/CERRAR con el mismo borde y todos los botones de pie (también grupos e historial) con el mismo tamaño (session-invites.js v18.ap)
// Versión: 6.xx - Bump de caché (v1123 -> v1124): sin flechas en los botones del generador de sesiones y botones de pie (ATRÁS/CANCELAR/CONTINUAR/ENVIAR/AÑADIR) del mismo tamaño (session-invites.js v18.ao, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1122 -> v1123): pack de sesiones: los botones para mover el pack de semana se entienden mejor («← SEMANA ANTES» / «SEMANA DESPUÉS →», con título y explicación) (session-invites.js v18.an, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1121 -> v1122): al pulsar la casa de la barra la tarjeta de tienda del Dashboard ya no se agranda y se encoge: la altura se calcula una sola vez y no se vuelve a medir en cada repintado (sponsors.js v1.29)
// Versión: 6.xx - Bump de caché (v1120 -> v1121): la tarjeta de tienda del Dashboard ya no se agranda al terminar la animación de RI5: su altura se calcula durante el splash y llega definitiva (sponsors.js v1.28)
// Versión: 6.xx - Bump de caché (v1119 -> v1120): sin saltos: (1) el banner de tienda del Dashboard ya no «crece» de golpe al entrar en la app (reserva su altura y la afina suave; sponsors.js v1.28); (2) en el pack de sesiones el cambio entre pasos es directo, sin vaciar la ventana ni dejar ver el fondo (session-invites.js v18.am)
// Versión: 6.xx - Bump de caché (v1118 -> v1119): «CARGAR MÁS» del selector del pack igual que el del historial: ancho completo y centrado (session-invites.js v18.al)
// Versión: 6.xx - Bump de caché (v1117 -> v1118): pack de sesiones › historial: las pestañas ENVIADAS / RECIBIDAS del selector del pack tienen el mismo estilo que las del historial de sesiones (session-invites.js v18.aj, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1116 -> v1117): pack de sesiones › historial: se quita el emoji del lápiz de las tarjetas del historial del pack (session-invites.js v18.aj, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1115 -> v1116): pack de sesiones › historial: tocar la tarjeta de una sesión la abre para editarla antes de añadirla (el círculo marca), y textos de la lista y de las pestañas centrados (session-invites.js v18.aj, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1114 -> v1115): pack de sesiones › historial: al desplegar un pack enviado sale la animación de carga estándar «CARGANDO» (session-invites.js v18.ai)
// Versión: 6.xx - Bump de caché (v1113 -> v1114): pack de sesiones: el botón pasa a «📚 AÑADIR DESDE MI HISTORIAL» y también lee las sesiones RECIBIDAS (con «MARCAR TODO» para los packs de otro entrenador) para reenviarlas a tus atletas (session-invites.js v18.ai, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1112 -> v1113): pack de sesiones: nuevo botón «📤 AÑADIR DESDE ENVIADAS» para añadir al pack sesiones ya enviadas (sueltas o de packs anteriores) y solo elegir su día (session-invites.js v18.ah, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1111 -> v1112): la tarjeta de tienda patrocinadora se traduce al inglés: «Marca colaboradora», «USAR MI DESCUENTO», «USAR MI CÓDIGO», «Código», «Copiar código», «… de descuento» y los avisos de código copiado (i18n-en.js)
// Versión: 6.xx - Bump de caché (v1110 -> v1111): guía: nuevo tema «Carrera de orientación» (solo el admin la crea; los entrenadores que la reciben pueden reenviarla) y referencia en «Sesiones enviadas» (guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1109 -> v1110): estreno de la tarjeta mensual: la primera vez solo se anota la versión y la siguiente actualización del mes en curso ya enseña «Actualización de <Mes> <Año>» (app.js)
// Versión: 6.xx - Bump de caché (v1108 -> v1109): la tarjeta mensual dice «Actualización de <Mes> <Año>» (sin número de versión) y lleva un botón OK para cerrarla (app.js)
// Versión: 6.xx - Bump de caché (v1107 -> v1108): actualización silenciosa (la versión nueva se aplica en segundo plano al salir de la app, sin repetir la animación de RI5) y tarjeta mensual «APP ACTUALIZADA» si hubo actualizaciones (app.js)
// Versión: 6.xx - Bump de caché (v1106 -> v1107): se vuelve a la forma de actualizar anterior (recarga automática con la animación de RI5 al entrar; sin tarjeta de actualización) (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1105 -> v1106): nueva versión para ver la tarjeta de actualización con «ACTUALIZANDO» completo tras recargar (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1104 -> v1105): tras recargar, «ACTUALIZANDO» sale completo desde el primer fotograma (antes se quedaba a medias «ACTUALIZA» mientras la app arrancaba) (index.html)
// Versión: 6.xx - Bump de caché (v1103 -> v1104): nueva versión para ver la tarjeta de actualización (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1102 -> v1103): ACTUALIZAR: la tarjeta no se quita mientras la app sigue cargando (evita ver «EN PROCESO»), «ACTUALIZANDO» visible aunque la animación no arranque y la recarga espera a que se pinte (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1101 -> v1102): nueva versión para estrenar la tarjeta de actualización (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1100 -> v1101): flujo simple: tarjeta que cae con ACTUALIZAR -> «ACTUALIZANDO» (ola de colores) mientras recarga -> «ACTUALIZADO» y a los 0,5 s desaparece y sigue la app; sin insignia final (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1099 -> v1100): nueva versión disponible: tarjeta que cae como una insignia con el botón ACTUALIZAR; al pulsar, «ACTUALIZANDO» (ola de colores) mientras recarga; al estar lista pasa a «ACTUALIZADO» y medio segundo después desaparece (sin insignia final) (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1098 -> v1099): nueva versión para probar la actualización automática (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1097 -> v1098): se quita el aviso «NUEVA VERSIÓN DISPONIBLE» con el botón ACTUALIZAR y el splash «ACTUALIZANDO/ACTUALIZADO»; vuelve la recarga automática con la animación de entrada de RI5 (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1096 -> v1097): ACTUALIZAR recarga al instante y el splash hace toda la secuencia (ACTUALIZANDO de colores -> amarillo -> se difumina -> ACTUALIZADO de colores -> amarillo -> Dashboard) con el ritmo del splash de entrada, mientras la app arranca debajo; sin pantallas de espera después (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1095 -> v1096): reinstala el index.html correcto (splash de actualización con «ACTUALIZADO» fijo, sin repetir la animación) (sin cambios de código en sw.js)
// Versión: 6.xx - Bump de caché (v1094 -> v1095): animación de ACTUALIZAR más rápida (~3 s en vez de ~5 s) (app.js)
// Versión: 6.xx - Bump de caché (v1093 -> v1094): ACTUALIZAR: pantalla gris con la animación al instante; «ACTUALIZANDO» se difumina y sale «ACTUALIZADO» de colores -> dorado; se recarga al final y el splash muestra «ACTUALIZADO» dorado hasta el Dashboard (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1092 -> v1093): nueva versión para que todos los usuarios reciban la ventana de actualización (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1091 -> v1092): ACTUALIZAR recarga al instante bajo la pantalla gris y el splash hace ACTUALIZANDO (colores -> dorado) -> ACTUALIZADO mientras la app arranca debajo; al acabar, directo al Dashboard (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1090 -> v1091): ACTUALIZAR: animación «ACTUALIZANDO» en la pantalla gris -> dorado -> «ACTUALIZADO» (fundido) -> recarga; el splash de arranque muestra ya «ACTUALIZADO» (sin «en proceso») y pasa directo al Dashboard (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1089 -> v1090): nueva versión para estrenar el «ACTUALIZADO» del splash tras ACTUALIZAR (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1088 -> v1089): reinstala index.html para recoger el «ACTUALIZADO» del splash (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1087 -> v1088): tras la animación, mientras carga sale «ACTUALIZANDO» en amarillo y al estar lista la app cambia a «ACTUALIZADO» y pasa directo al Dashboard (index.html)
// Versión: 6.xx - Bump de caché (v1086 -> v1087): al pulsar ACTUALIZAR la animación «ACTUALIZANDO» se hace en la pantalla gris ANTES de recargar y el splash de arranque muestra el texto ya en dorado (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1085 -> v1086): el arranque sirve al instante el index.html guardado y lo refresca en segundo plano (antes esperaba a bajarlo entero: pantalla gris larga con poca cobertura tras ACTUALIZAR)
// Versión: 6.xx - Bump de caché (v1084 -> v1085): la ventana de nueva versión solo tiene el botón ACTUALIZAR (se quita MÁS TARDE) (app.js)
// Versión: 6.xx - Bump de caché (v1083 -> v1084): código de descuento del patrocinador legible en tema claro (sponsors.js) y el aviso de actualización reaparece también al volver a la app con pageshow/focus (app.js)
// Versión: 6.xx - Bump de caché (v1082 -> v1083): fuerza una nueva versión para que salga la ventana de actualización (sin cambios de código)
// Versión: 6.xx - Bump de caché (v1081 -> v1082): el aviso de nueva versión es una ventana que cae como las insignias, con ACTUALIZAR y MÁS TARDE; «más tarde» la esconde y reaparece al volver a abrir la app (app.js)
// Versión: 6.xx - Bump de caché (v1080 -> v1081): aviso de nueva versión sin emojis y rediseñado (NUEVA VERSIÓN DISPONIBLE · Pulsa para actualizar); al pulsarlo la app recarga al instante y el splash hace una sola animación «ACTUALIZANDO» entera, tras la cual se ve directamente el Dashboard (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1079 -> v1080): al haber una versión nueva la app ya no recarga sola (se repetía la animación de RI5): termina la animación de entrada, sale un aviso «NUEVA VERSIÓN · PULSA PARA ACTUALIZAR» y, al pulsarlo, la animación «ACTUALIZANDO» completa y recarga sin repetir la intro de RI5 (app.js, index.html)
// Versión: 6.xx - Bump de caché (v1078 -> v1079): privacidad.html: el correo de contacto y de ejercicio de derechos pasa a ri5runninglab@gmail.com (igual que en la app)
// Versión: 6.xx - Bump de caché (v1077 -> v1078): traducción al inglés de Administración › MANTENIMIENTO, del texto de comisiones de Bizum y de la frase de cambios en las condiciones (i18n-en.js)
// Versión: 6.xx - Bump de caché (v1076 -> v1077): prevención de la pérdida de amigos e insignias sin cobertura: friends.js v3.79 (limpieza de amigos huérfanos solo con datos del servidor y solo quita con arrayRemove) y gamification.js v5.43 (el recálculo de insignias solo lee del servidor)
// Versión: 6.xx - Bump de caché (v1075 -> v1076): CARRERA DE ORIENTACIÓN con MILITOPO como nuevo tipo de sesión: archivo nuevo orientacion.js (en la lista de archivos), y cambios en session-invites.js, calendar.js, index.html, wall.js y profile.js. Nada más cambia.
// Versión: 6.xx - Bump de caché (v1074 -> v1075): Perfil › Entrenado por: al pulsar un entrenador se abre su tarjeta de usuario (friends.js v3.78)
// Versión: 6.xx - Bump de caché (v1073 -> v1074): pitidos de guía de cambio de bloque más agradables, estilo campana a 800-1400 Hz (gps-tracker.js)
// Versión: 6.xx - Bump de caché (v1072 -> v1073): ubicación: se vuelve a leer siempre (app.js vuelve a v5.13, sin reutilizar la posición guardada)
// Versión: 6.xx - Bump de caché (v1071 -> v1072): ubicación: al volver a la app solo se evita leer el GPS si el permiso no consta como concedido (app.js v5.14, ajuste)
// Versión: 6.xx - Bump de caché (v1070 -> v1071): ubicación: el aviso de iOS solo sale al abrir, recargar o iniciar sesión, no al volver a la app (app.js v5.14)
// Versión: 6.xx - Bump de caché (v1069 -> v1070): cabecera de la sesión del calendario: casilla de la zona con icono 📊 arriba y «Z2 · min» debajo (calendar.js v2.105)
// Versión: 6.xx - Bump de caché (v1068 -> v1069): ventana de sesión recibida: la zona (Z2) se ve centrada con su icono 📊 encima, igual que el resto de casillas (index.html)
// Versión: 6.xx - Bump de caché (v1067 -> v1068): niveles y aros de color reales para todos los usuarios (nivelesPublicos; friends.js v3.77, gamification.js v5.42)
// Versión: 6.xx - Bump de caché (v1066 -> v1067): banner de tienda: la píldora de descuento y código es más pequeña, centrada y hundida/neutra como la de las zapatillas del perfil (sponsors.js v1.44)
// Versión: 6.xx - Bump de caché (v1065 -> v1066): banner de tienda: descripción de hasta 2 líneas y más aire sobre la píldora y sobre el botón (sponsors.js v1.43)
// Versión: 6.xx - Bump de caché (v1064 -> v1065): banner de tienda: la píldora de descuento y código va a todo el ancho, centrada, entre la cabecera y el botón (sponsors.js v1.42)
// Versión: 6.xx - Bump de caché (v1063 -> v1064): banner de tienda: vuelve a verse la descripción (una línea) junto al nombre y la píldora, botón «USAR MI CÓDIGO» si solo hay código, textos largos de la píldora bien partidos (sponsors.js v1.41)
// Versión: 6.xx - Bump de caché (v1062 -> v1063): FIX panel de administración > Tienda: se quedaba en «CARGANDO» por un error en la tarjeta de la lista (sponsors.js v1.40)
// Versión: 6.xx - Bump de caché (v1061 -> v1062): banner de tienda más compacto (como la tarjeta del perfil de Inicio): «MARCA COLABORADORA», píldora de descuento junto al nombre y botón debajo (sponsors.js v1.39)
// Versión: 6.xx - Bump de caché (v1060 -> v1061): banner de tienda: «PATROCINADO» centrado arriba entre dos líneas finas (sponsors.js v1.38)
// Versión: 6.xx - Bump de caché (v1059 -> v1060): banner de tienda: tarjeta en relieve, código en el color de la tienda y botón «USAR MI DESCUENTO» / «IR A LA TIENDA» (sponsors.js v1.37)
// Versión: 6.xx - Bump de caché (v1058 -> v1059): la «última sesión» de Inicio y su tarjeta de compartir usan el tiempo y el recorrido GPS exactos, igual que el perfil (gps-tracker.js, share-card.js)
// Versión: 6.xx - Bump de caché (v1057 -> v1058): el tiempo, la distancia y el ritmo medio de un entrenamiento salen de los mismos datos (GPS primero) en Inicio, «Mis últimos entrenamientos» y la tarjeta de compartir (profile.js v10.45, share-card.js)
// Versión: 6.xx - Bump de caché (v1056 -> v1057): banner de tienda: se recorta el aire sobrante bajo el botón midiendo la tarjeta real (sponsors.js v1.36)
// Versión: 6.xx - Bump de caché (v1055 -> v1056): banner de tienda: toda la tarjeta hundida como un hueco de la app, con la píldora y el botón por encima (sponsors.js v1.35)
// Versión: 6.xx - Bump de caché (v1054 -> v1055): banner de tienda: la píldora de descuento y código pasa a verse hundida, como la píldora de zapatillas (sponsors.js v1.34)
// Versión: 6.xx - Bump de caché (v1053 -> v1054): banner de tienda: la altura se mide dentro del propio banner para quitar el hueco de más sobre la píldora y bajo el botón (sponsors.js v1.33)
// Versión: 6.xx - Bump de caché (v1052 -> v1053): banner de tienda: el código va dentro de la píldora del descuento (sponsors.js v1.32)
// Versión: 6.xx - Bump de caché (v1051 -> v1052): banner de tienda: vuelve al diseño compacto con píldora de descuento y código, sin ticket ni emojis, y botón VISITAR WEB con relieve (sponsors.js v1.31)
// Versión: 6.xx - Bump de caché (v1050 -> v1051): banner de tienda: cabecera destacada con degradado del color de la tienda, etiqueta Patrocinado en píldora, «Toca para copiar» y botón VISITAR WEB con sombra (sponsors.js v1.30)
// Versión: 6.xx - Bump de caché (v1049 -> v1050): banner de tienda: «TU CÓDIGO» y el código centrados en su recuadro (sponsors.js v1.29)
// Versión: 6.xx - Bump de caché (v1048 -> v1049): banner de tienda: bloque de descuento más compacto y botón «VISITAR WEB» (copia el código internamente) (sponsors.js v1.28)
// Versión: 6.xx - Bump de caché (v1047 -> v1048): banner de tienda patrocinadora rediseñado como cupón: descuento en grande, código copiable y botón con destello (sponsors.js v1.27)
// Versión: 6.xx - Bump de caché (v1046 -> v1047): banner de tienda: el botón grande pasa a «COPIAR CÓDIGO E IR A LA TIENDA», el código sale discreto junto al descuento y la píldora dice «10 % de descuento» (sponsors.js v1.26)
// Versión: 6.xx - Bump de caché (v1045 -> v1046): banner de tienda patrocinadora: etiqueta «Patrocinado», código de descuento copiable y estadísticas con vistas y porcentaje de clics (sponsors.js v1.25, privacidad.html)
// Versión: 6.xx - Bump de caché (v1044 -> v1045): el límite de registro sube de 500 a 1000 usuarios y las cuentas eliminadas tienen botón LIBERAR CÓDIGO en el panel de invitaciones (auth.js v5.22, referidos.js v1.3)
// Versión: 6.xx - Bump de caché (v1043 -> v1044): aviso de premium terminado: botones con relieve y HACERSE PREMIUM abre Instagram (app.js v5.15)
// Versión: 6.xx - Bump de caché (v1042 -> v1043): los avisos ya no se pisan: salen de uno en uno (premium terminado, novedades, sesión enviada, Instagram) (index.html, app.js v5.14, session-invites.js v18.ac)
// Versión: 6.xx - Bump de caché (v1041 -> v1042): el aviso de Instagram muestra su símbolo en vez del emoji de cámara (index.html)
// Versión: 6.xx - Bump de caché (v1040 -> v1041): aviso «Síguenos en Instagram» una sola vez, con botón dorado SEGUIR y AHORA NO (index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1039 -> v1040): nuevo contacto: ri5runninglab@gmail.com e Instagram @ri5_running_lab (index.html, privacidad.html, i18n-en.js, auth.js, app.js, guia.html)
// Versión: 6.xx - Bump de caché (v1038 -> v1039): nombre de usuario ya en uso al verificar el correo: se pide elegir otro en vez de añadir un sufijo (auth.js v5.21)
// Versión: 6.xx - Bump de caché (v1037 -> v1038): Configuración > Entrenador carga ENVIADAS y RECIBIDAS a la vez con la animación CARGANDO y después cambiar entre ellas es instantáneo (session-invites.js v18.ab)
// Versión: 6.xx - Bump de caché (v1036 -> v1037): la explicación de la sesión muestra «Ritmo objetivo» (o «Ritmo medio» si está hecha) y, aparte, «Rango de la zona» sin emoji (calendar.js v2.104, index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1035 -> v1036): la fila Ritmo de la explicación de la sesión muestra el mínimo y máximo de la zona; se quita la fila «Rango de la zona» (calendar.js v2.103, index.html)
// Versión: 6.xx - Bump de caché (v1034 -> v1035): la explicación de la sesión (Inicio y calendario) muestra el rango de ritmo de la zona objetivo (calendar.js v2.102, index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1033 -> v1034): en Perfil > Entrenado por, pulsar la foto o el nombre de un entrenador abre su foto y pasaporte como en Mis amigos (friends.js v3.81)
// Versión: 6.xx - Bump de caché (v1032 -> v1033): SESIÓN EXTRA DE HOY recupera su ancho de siempre y ANTERIOR / SIGUIENTE se alinean con él (index.html, calendar.js v2.101)
// Versión: 6.xx - Bump de caché (v1031 -> v1032): ANTERIOR / SIGUIENTE y SESIÓN EXTRA DE HOY alineados en columna con el mismo ancho que CERRAR PLAN (index.html)
// Versión: 6.xx - Bump de caché (v1030 -> v1031): en modo claro el cuadrado NIVEL de Inicio lleva borde del color del nivel y relieve (index.html)
// Versión: 6.xx - Bump de caché (v1029 -> v1030): las insignias del pasaporte flotante abren un modal con botón CERRAR en vez de un toast (profile.js v10.44)
// Versión: 6.xx - Bump de caché (v1028 -> v1029): los modales ⓘ y Premium se abren por delante del pasaporte flotante y este sigue abierto al cerrarlos (profile.js v10.43)
// Versión: 6.xx - Bump de caché (v1027 -> v1028): solo el cuadrado NIVEL (en relieve) abre el pasaporte flotante; PREMIUM/STANDARD vuelve a abrir los beneficios; el pasaporte se cierra con un botón CERRAR centrado abajo (index.html, profile.js v10.42)
// Versión: 6.xx - Bump de caché (v1026 -> v1027): el bloque NIVEL/PLAN de Inicio es un botón que abre el pasaporte flotante (profile.js v10.41, index.html)
// Versión: 6.xx - Bump de caché (v1025 -> v1026): el aviso de premium caducado pasa a ser una ventana (modal) con CONTINUAR / HACERSE PREMIUM (app.js v5.13)
// Versión: 6.xx - Bump de caché (v1024 -> v1025): aviso de premium caducado una sola vez con HACERSE PREMIUM / CONTINUAR, sin banner dorado permanente (app.js v5.12)
// Versión: 6.xx - Bump de caché (v1023 -> v1024): arranque más robusto: datos de salud con espera a Auth + reintentos y en paralelo, Editar perfil no pisa datos no cargados, precarga de Plan (app.js v5.11, profile.js v10.40)
// Versión: 6.xx - Bump de caché (v1022 -> v1023): la lista de usuarios de Comunidad se carga durante la animación «RI5 | Running LAB» y el splash espera a que esté lista (tope 8 s; sin espera si no hay conexión) (app.js)
// Versión: 6.xx - Bump de caché (v1021 -> v1022): FIX Comunidad › Buscar › Todos no pintaba nada tras la precarga silenciosa (TypeError en esperarFinAnimacion, friends.js v3.80)
// Versión: 6.xx - Bump de caché (v1020 -> v1021): Comunidad › Buscar › Todos sale SIEMPRE ya pintada: copia local de la última lista que se pinta al instante mientras llegan los datos frescos, conexión abierta antes en el arranque y tope del splash 5 s -> 2 s (friends.js, app.js)
// Versión: 6.xx - Bump de caché (v1019 -> v1020): Comunidad › Buscar › Todos: la lista de usuarios se precarga en silencio al iniciar sesión (el splash la espera, tope 5 s) y al tocar la pestaña sale ya pintada, sin animación CARGANDO (app.js, friends.js)
// Versión: 6.xx - Bump de caché (v1018 -> v1019): FIX Comunidad › Buscar › Todos: la primera carga ya no da «Sin cobertura suficiente» (espera a Firebase Auth y al token de sesión, reintenta sola hasta 3 veces con CARGANDO en pantalla y muestra el código de error si aun así falla) (friends.js)
// Versión: 6.xx - Bump de caché (v1017 -> v1018): Seguridad paso 3: peso, altura, fecha de nacimiento, edad y sexo pasan a saludPrivada/{uid} (solo el dueño y el admin); el peso se copia a perfilSocial para que las sesiones enviadas se sigan personalizando; migración automática de una vez por usuario (app.js, auth.js, profile.js, friends.js, index.html, session-invites.js)
// Versión: 6.xx - Bump de caché (v1016 -> v1017): las vistas con ruta recortada ya no muestran bandera de llegada ni punto de salida (mini-mapa del muro, miniaturas y visor de otros); el visor de tus propias sesiones los conserva; las imágenes de mapa cacheadas con bandera se regeneran (wall.js, gps-tracker.js, gps-track-viewer.js)
// Versión: 6.xx - Bump de caché (v1015 -> v1016): Seguridad paso 2: el muro publica la ruta GPS sin los primeros y últimos 300 m (la completa queda solo para su dueño en gps_tracks) y las rutas ya publicadas se recortan una vez por usuario (gps-tracker.js, gps-track-viewer.js, auth.js)
// Versión: 6.xx - Bump de caché (v1014 -> v1015): los errores de acceso no reconocidos muestran su código entre paréntesis para poder diagnosticarlos (auth.js)
// Versión: 6.xx - Bump de caché (v1013 -> v1014): Seguridad paso 1: el token de sesión se renueva al verificar el correo (auth.js) para que las reglas, que ahora exigen email verificado, no den errores de permisos
// Versión: 6.xx - Bump de caché (v1012 -> v1013): Android: las ventanas (modales) usan la altura visible real (variable --ri5-vh, solo definida en Android; iPhone/iPad siguen con vh igual que antes) para que el botón CERRAR/CANCELAR no quede cortado; ventana «Carga del plan activo» sin salto ni espera (datos precargados durante el splash, aviso de sin plan directo) (index.html, app.js, auth.js, consent.js, friends.js, gps-track-viewer.js, profile.js, referidos.js, sponsors.js, wall.js)
// Versión: 6.xx - Bump de caché (v1011 -> v1012): todas las ventanas creadas por JS entran igual que las fijas (Utils.mostrarVentana: fondo 0,12 s + tarjeta opaca con ascenso 0,16 s, sin desenfoque); la ventana de foto de perfil se une a la entrada común (app.js, profile.js, friends.js, wall.js, calendar.js, session-invites.js, gps-track-viewer.js, gps-tracker.js, index.html)
// Versión: 6.xx - Bump de caché (v1010 -> v1011): ventana de ZAPATILLAS (Perfil y Dashboard): se abre al instante con los datos de caché y una entrada suave, sin esperar a Firebase (profile.js)
// Versión: 6.xx - Bump de caché (v1009 -> v1010): modales de métricas (Forma/Fatiga/Frescura/ACWR/TSS/Recuperación): se quita el aviso final y la nota de datos mínimos cuando ya hay datos, para que ENTENDIDO quede a la vista sin scroll (index.html)
// Versión: 6.xx - Bump de caché (v1008 -> v1009): toques de calidad: datos al día en tiempo real tras marcar/desmarcar una sesión (caché de gamificación, Inicio y Perfil), modales explicativos de ACWR, TSS y recuperación, y barra de progreso con estimación en MIS ZAPATILLAS (calendar.js, gamification.js, profile.js, index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1007 -> v1008): Guía: mismo fondo y mismos colores que el resto de la app (fondo con --metal-card, dorado claro, zonas y estados del tema actual) (guia.html)
// Versión: 6.xx - Bump de caché (v1006 -> v1007): TU PLAN: la tarjeta de carga aguda/crónica/ACWR se actualiza en tiempo real al marcar, desmarcar o borrar una sesión (calendar.js)
// Versión: 6.xx - Bump de caché (v1005 -> v1006): inicio: se quita el círculo «i» de Forma (CTL), Fatiga (ATL) y Frescura (TSB); siguen siendo pulsables (index.html)
// Versión: 6.xx - Bump de caché (v1004 -> v1005): inicio: al pulsar Forma (CTL), Fatiga (ATL) o Frescura (TSB) se abre un modal que explica qué es y cómo afecta (index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v1003 -> v1004): EDITAR EN PROFUNDIDAD al marcar como realizada: pantalla de carga animada «GUARDANDO» hasta que la sesión nueva queda pintada, con salvaguarda de 20 s (calendar.js); las celebraciones esperan a que se quite la pantalla de carga (app.js)
// Versión: 6.xx - Bump de caché (v1002 -> v1003): Muro directo, sin «Cargando» ni animaciones: tarjetas o aviso de vacío al instante al entrar (wall.js)
// Versión: 6.xx - Bump de caché (v1001 -> v1002): Muro: «CARGANDO» animado de letras de colores y el contenido/aviso de vacío espera a que la animación termine entera (wall.js)
// Versión: 6.xx - Bump de caché (v1000 -> v1001): FIX Muro en blanco cuando no hay ningún entrenamiento: ahora sale el aviso «Tus amigos no han publicado nada…» / «No hay entrenamientos recientes…» (wall.js)
// Versión: 6.xx - Bump de caché (v999 -> v1000): tienda del aviso de zapatillas elegida por el admin: casilla «Mostrar en el aviso de zapatillas» en el formulario de tienda (sponsors.js, index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v998 -> v999): celebraciones de insignia/nivel/sesión en lugar del confeti (app.js, gamification.js, gps-tracker.js, training.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v997 -> v998): foto de perfil en «Mis últimos entrenamientos» y en el Muro (profile.js, wall.js, storage.js)
// Versión: 6.xx - Bump de caché (v996 -> v997): selector de foto de perfil más fiable en iOS (el input se mantiene en el documento hasta elegir o cancelar)
// Versión: 6.xx - Bump de caché (v995 -> v996): botones CANCELAR/GUARDAR del editor de foto de perfil en rejilla de 2 columnas iguales, sin depender de las clases de botón de la app
// Versión: 6.xx - Bump de caché (v994 -> v995): botones CANCELAR/GUARDAR del editor de la foto de perfil del mismo tamaño y dentro del recuadro
// Versión: 6.xx - Bump de caché (v993 -> v994): foto de perfil con editor de recorte (mover y ampliar dentro de un círculo antes de subirla)
// Versión: 6.xx - Bump de caché (v992 -> v993): visor de mapa GPS sin parpadeo al hacer zoom (animaciones de zoom de Leaflet reactivadas)
// Versión: 6.xx - Bump de caché (v991 -> v992): quitar el rol de entrenador desvincula a todos sus atletas (borra sus invitaciones y sesiones pendientes) y el usuario pasa a cuenta normal
// Versión: 6.xx - Bump de caché (v990 -> v991): barra de nivel fina con degradado que vira al color del nivel siguiente según el avance
// Versión: 6.xx - Bump de caché (v989 -> v990): barra de nivel con carril hueco y pastilla dorada
// Versión: 6.xx - Bump de caché (v988 -> v989): barra de nivel con degradado, bolita metálica, animación y «% completado»
// Versión: 6.xx - Bump de caché (v987 -> v988): barra de nivel sin círculos 4/5, con porcentaje real y acabado hundido con brillo
// Versión: 6.xx - Bump de caché (v986 -> v987): frase corta bajo la barra de nivel y modal ⓘ «Cómo subes de nivel»
// Versión: 6.xx - Bump de caché (v985 -> v986): barra de nivel minimalista (gruesa, se rellena hasta el nivel siguiente, sin etiquetas de km/XP ni texto de desglose)
// Versión: 6.xx - Bump de caché (v984 -> v985): puntito marcador sobre la barra de nivel (se ve dónde estás aunque el avance sea 0 %)
// Versión: 6.xx - Bump de caché (v983 -> v984): etiquetas de la barra de nivel desde el inicio del nivel actual (antes «0 km») hasta el siguiente, con tu posición en medio solo si no coincide con el inicio
// Versión: 6.xx - Bump de caché (v982 -> v983): barra de nivel con etiquetas en km y en XP y desglose «X km reales + Y km por XP»
// Versión: 6.xx - Bump de caché (v981 -> v982): el texto «Te quedan X km o Y XP para el nivel N» se redondea hacia arriba a km enteros (y XP = km × 10), p. ej. «200 km o 2000 XP» en vez de «199.9 km o 1999 XP»
// Versión: 6.xx - Bump de caché (v980 -> v981): FIX nivel: quien suma justo los km/XP que le faltan sube de nivel (antes el ruido de decimales, p. ej. 149.99999999999997, lo dejaba una milésima por debajo)
// Versión: 6.xx - Bump de caché (v979 -> v980): el nivel cuenta también los entrenamientos sin kilómetros (gimnasio, fuerza): 10 XP = 1 km equivalente; barra de nivel y texto «Te quedan X km o Y XP para el nivel N»; guía actualizada
// Versión: 6.xx - Bump de caché (v978 -> v979): Comunidad › Buscar › Todos con poca cobertura: mensaje «Sin cobertura suficiente» con botón REINTENTAR, reintento automático al volver la red y el listener fallido se reabre
// Versión: 6.xx - Bump de caché (v977 -> v978): banner de tiendas del Dashboard con puntitos indicadores y cambio de tienda deslizando el dedo
// Versión: 6.xx - Bump de caché (v976 -> v977): Nombres de usuario sin distinguir tildes/mayúsculas al registrarse + botón admin REVISAR NOMBRES PARECIDOS
// Versión: 6.xx - Bump de caché (v975 -> v976): admin › Control › MANTENIMIENTO: botón LIMPIAR NOMBRES DE USUARIO SIN USO (libera las reservas de nombre de usuarios eliminados o que cambiaron de nombre, mostrando la lista antes de borrar) (index.html, app.js)
// Versión: 6.xx - Bump de caché (v974 -> v975): eliminar usuario (admin) borra también su nombre de usuario, correo (usersPrivate), perfil social, solicitudes de entrenador y su rastro en alumnos/entrenadores ajenos; los referidos se conservan a propósito (app.js)
// Versión: 6.xx - Bump de caché (v973 -> v974): admin: al pulsar USUARIOS CON CÓDIGO sale siempre la animación de CARGANDO y la lista aparece entera cuando termina (antes salía de golpe, sobre todo al reabrirla) (referidos.js)
// Versión: 6.xx - Bump de caché (v972 -> v973): fallo: la «Próxima sesión» de Inicio dejaba iniciar el GPS de una sesión de mañana o de dentro de varios días; ahora, como en el calendario, solo se puede iniciar la de hoy y el botón se bloquea con aviso (index.html)
// Versión: 6.xx - Bump de caché (v971 -> v972): landing: tarjetas y títulos salen cuando caben enteros en la pantalla (no asomando por el borde inferior), con el fundido de siempre (0,42 s) (index.html)
// Versión: 6.xx - Bump de caché (v970 -> v971): landing: sin hueco vacío al hacer scroll: las tarjetas empiezan a aparecer casi nada más asomar (margen -2 %) y con un fundido más largo (0,7 s) para que se vea cómo aparecen mientras suben (index.html)
// Versión: 6.xx - Bump de caché (v969 -> v970): landing: las tarjetas entran un poco más abajo que en v969 (margen del observador de -16 % a -8 %), a medio camino entre el original y el cambio anterior (index.html)
// Versión: 6.xx - Bump de caché (v968 -> v969): landing: las tarjetas y títulos entran cuando ya han subido un buen trecho en la pantalla, no justo al asomar por abajo (index.html)
// Versión: 6.xx - Bump de caché (v967 -> v968): referidos en tiempo real: la tarjeta «Invita y gana» del Perfil (código, invitados, pendiente y cobrado) y las listas del admin (pendientes, usuarios con código, historial, invitados) se actualizan solas al detectar Firebase un cambio (referidos.js)
// Versión: 6.xx - Bump de caché (v966 -> v967): botón RETIRAR DINERO en la tarjeta Invita y gana del Perfil: desactivado hasta 5 € pendientes (avisa del mínimo) y, activo, pide el teléfono de Bizum y envía la petición al Soporte (referidos.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v944 -> v945): landing rehecha con el estilo de la app: tema plateado (variables --metal-card, --gold, --shadow-md), tarjetas redondeadas con relieve, colores de zona de la app, letra DM Sans (sin Bebas Neue) y entrada letra a letra con la misma animación de la pantalla de carga (index.html)
// Versión: 6.xx - Bump de caché (v943 -> v944): fuerza complementaria del corredor rehecha (sesiones A/B por fase), plan de gimnasio: gemelos del principiante y descarga real (calendar.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v942 -> v943): generador de planes: días de calidad sin encadenar ni caer en el día de recuperación, fuerza sin días seguidos entre semanas (calendar.js)
// Versión: 6.xx - Bump de caché (v941 -> v942): tirada larga automática el día antes de un descanso, día post-tirada solo trote y estiramientos, fuerza sin días seguidos (calendar.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v940 -> v941): generador de planes: rodajes con duraciones variadas (reparto escalonado, sin minutos repetidos) y rodaje más corto permitido (calendar.js)
// Versión: 6.xx - Bump de caché (v939 -> v940): generador de planes: fases que suman siempre la duración del plan, taper según distancia y progresivo, y tope de subida semanal del +15 % (calendar.js)
// Versión: 6.xx - Bump de caché (v938 -> v939): banner de tienda de Inicio: el botón IR A LA TIENDA y el descuento quedan anclados abajo (siempre en el mismo sitio) y solo cambia el aire bajo la descripción (sponsors.js)
// Versión: 6.xx - Bump de caché (v937 -> v938): banner de tienda de Inicio: cambio animado entre tiendas (la que sale se desliza y se desvanece, la nueva entra) y todas las tarjetas con la misma altura para que el Dashboard no se mueva (sponsors.js)
// Versión: 6.xx - Bump de caché (v936 -> v937): banner de tienda de Inicio: con más de una tienda activa cambia solo cada 8 s, como los consejos (sponsors.js)
// Versión: 6.xx - Bump de caché (v935 -> v936): tarjeta compartible: el botón COMPARTIR ya no abre la lista de «me gusta» al cerrarla (wall.js, profile.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v930 -> v931): Perfil: más separación entre etiqueta y valor en «Datos del perfil», manteniendo el centro (index.html)
// Versión: 6.xx - Bump de caché (v929 -> v930): Perfil: «Datos del perfil» con etiqueta y valor repartidos a ambos lados del centro exacto (index.html)
// Versión: 6.xx - Bump de caché (v928 -> v929): Perfil: en «Datos del perfil» etiqueta y valor van centrados juntos en vez de en los extremos (index.html)
// Versión: 6.xx - Bump de caché (v927 -> v928): solicitudes de amistad e invitaciones de entrenador: el nombre largo ya no se corta con los botones y RECHAZAR va a la izquierda, ACEPTAR a la derecha (friends.js, index.html)
// Versión: 6.xx - Bump de caché (v926 -> v927): día de hoy del calendario del mismo tamaño que los demás pero más en relieve; Perfil con una sola tarjeta «Datos del perfil» que incluye el botón EDITAR PERFIL (index.html, profile.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v925 -> v926): Perfil con foto, nombre y amigos/cálculos/plan arriba, tarjeta del usuario debajo y datos del perfil después; se deshace el cambio de nombre 2 veces al mes (se mantiene 1 cada 30 días) (profile.js, index.html)
// Versión: 6.xx - Bump de caché (v924 -> v925): Perfil con foto y nombre arriba, tarjeta del usuario debajo y datos del perfil después; el nombre de usuario se puede cambiar 2 veces cada 30 días (profile.js, index.html, guia.html, i18n-en.js; reglas.js hay que desplegarlo en Firebase)
// Versión: 6.xx - Bump de caché (v923 -> v924): tarjetas destacadas (Inicio: hero con borde dorado y más relieve; Plan: día de hoy en relieve; Perfil: tarjeta del usuario arriba, con borde más grueso en el color del nivel, y datos del perfil debajo más compactos) y botones ZAPATILLAS/HISTORIAL ajustados en 360 px (index.html, profile.js)
// Versión: 6.xx - Bump de caché (v922 -> v923): pantallas estrechas (Android 360 px): el botón ACCEDER/REGISTRARSE ya no se sale de la tarjeta del login, «Nueva contraseña» deja de cortarse y el selector de idioma de Configuración pasa a dos líneas en vez de salirse (index.html)
// Versión: 6.xx - Bump de caché (v909 -> v910): los km de las zapatillas ya no se reinician al recalcular: cada zapatilla guarda su kmBase (gamification.js v5.30)
// Versión: 6.xx - Bump de caché (v908 -> v909): «Mis zapatillas» se abre más rápido: una sola lectura a Firebase en vez de dos (gamification.js v5.29, profile.js v10.26)
// Versión: 6.xx - Bump de caché (v907 -> v908): vuelta a la versión anterior a «Editar km» y al ajuste del nombre del Dashboard: gamification.js (v5.28), profile.js (v10.25), index.html e i18n-en.js recuperan el estado del v903
// Versión: 6.xx - Bump de caché (v906 -> v907): vuelta atrás de la gestión de km de zapatillas: gamification.js y profile.js vuelven a las versiones originales (sin «Editar km» ni kmAjuste); se mantiene el resto (index.html con el nombre completo en el Dashboard)
// Versión: 6.xx - Bump de caché (v905 -> v906): Dashboard: el nombre recupera el hueco reservado a la insignia de nivel (como la zapatilla) para que un nombre de hasta 20 caracteres quepa en la primera línea (index.html)
// Versión: 6.xx - Bump de caché (v904 -> v905): Dashboard: el nombre de la tarjeta de perfil ya no se corta con «…»; reduce la letra hasta que cabe y, si no, pasa a otra línea (index.html)
// Versión: 6.xx - Bump de caché (v903 -> v904): zapatillas: se pueden editar los km de cada una («Editar km») y poner los km que ya tenía al añadirla; esos km se guardan aparte (kmAjuste) y ya no se pierden al recalcular desde el historial (gamification.js, profile.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v902 -> v903): red de seguridad de km de zapatillas: si falla el recálculo al desmarcar/borrar una sesión, los km se restan de la zapatilla con la que se hizo (principal u otra) y no siempre de la principal (gamification.js, profile.js, calendar.js)
// Versión: 6.xx - Bump de caché (v901 -> v902): traducción al inglés de la sugerencia de subir peso en fuerza (i18n-en.js; «Último» y «Apunta el peso que uses» ya estaban traducidos)
// Versión: 6.xx - Bump de caché (v900 -> v901): pista de peso en fuerza: «Último» siempre visible y sugerencia de subir solo tras 2 sesiones con el mismo peso, con su condición a la vista, sin sugerencia en la semana de descarga y sin darla por hecha (calendar.js)
// Versión: 6.xx - Bump de caché (v899 -> v900): el detalle de la sesión que se abre desde la última y la próxima sesión del Dashboard también muestra el tiempo/distancia de cada bloque y el esquema de las series (index.html)
// Versión: 6.xx - Bump de caché (v898 -> v899): en las sesiones de series, la parte principal muestra junto al título el esquema de repeticiones (p. ej. «6 × 400 m») con el mismo estilo discreto (calendar.js)
// Versión: 6.xx - Bump de caché (v897 -> v898): el tiempo o distancia de cada bloque del detalle de la sesión pasa a texto discreto, sin píldora, en peso normal y color secundario (index.html)
// Versión: 6.xx - Bump de caché (v896 -> v897): medida de cada bloque en el detalle de la sesión
// Versión: 6.xx - Bump de caché (v895 -> v896): corrección del filtro de velocidad del GPS para ritmos de más de 18 km/h (gps-tracker.js)
// Versión: 6.xx - Bump de caché (v894 -> v895): insignias de 3000/5000/6000 km y corrección de la racha de meses (gamification.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v877 -> v878): papelera roja en Editar perfil (profile.js)
// Versión: 6.xx - Bump de caché (v876 -> v877): guía actualizada y papelera de foto como insignia en Editar perfil
// Versión: 6.xx - Bump de caché (v875 -> v876): tipo de sesión «Test» (generador y sesión extra de hoy) y foto pulsable en Editar perfil
// Versión: 6.xx - Bump de caché (v874 -> v875): panel admin en tiempo real y mapa GPS directo en los últimos entrenamientos del Perfil (app.js, profile.js)
// Versión: 6.xx - Bump de caché (v873 -> v874): índice de usuarios de Comunidad en tiempo real (friends.js)
// Versión: 6.xx - Bump de caché (v872 -> v873): registros nuevos en tiempo real en los filtros y el buscador de Comunidad (friends.js)
// Versión: 6.xx - Bump de caché (v871 -> v872): animación CARGANDO en lugar de «Buscando...» en los filtros de Comunidad (friends.js)
// Versión: 6.xx - Bump de caché (v870 -> v871): filtros Atletas/Entrenadores de Comunidad precargados (friends.js, app.js)
// Versión: 6.xx - Bump de caché (v869 -> v870): precarga de todas las subpestañas al pulsar Comunidad o Configuración (app.js)
// Versión: 6.xx - Bump de caché (v868 -> v869): la lista de usuarios de Comunidad sale completa a la primera (friends.js)
// Versión: 6.xx - Bump de caché (v867 -> v868): foto del Dashboard instantánea al cambiarla; botones de foto invertidos en Editar perfil (profile.js, index.html)
// v865: aviso de verificado: el icono grande ya no queda pegado al título (app.js)
// v864: fix botones de sensación que desaparecían (calendar.js)
// v863: botones de sensación (Muy dura/Justa/Bien/Excelente) legibles en tema claro (calendar.js)
// v862: al añadir un ejercicio de la biblioteca con la app en inglés, su nombre se pone en inglés (session-invites.js)
// v861: generador de sesión simplificado también para atletas normales; entrenadores y admin conservan todos los campos (session-invites.js)
// v860: sesión extra de hoy: generador simplificado (sin objetivo/por qué/qué hacer) (session-invites.js)
// v859: sello de verificado otra vez en proporción al nombre (revierte v858)
// v858: sello de verificado con tamaño fijo (16px) en todas las listas y pestañas
// Versión: 6.xx - Bump de caché (v856 -> v857): la tarjeta de la zapatilla principal en «Mis zapatillas» se tiñe con el color del nivel del usuario (profile.js)
// Versión: 6.xx - Bump de caché (v855 -> v856): ENVIADAS/RECIBIDAS del entrenador y otros botones dorados con letra legible en tema claro (session-invites.js, index.html)
// Versión: 6.xx - Bump de caché (v854 -> v855): el nivel 11 usa el dorado de la app (#c0a060) en toda la app (gamification.js, calendar.js, guia.html)
// Versión: 6.xx - Bump de caché (v853 -> v854): en la guía, el Nivel 11 con el dorado metálico de la app, distinto del nivel 6 (guia.html)
// Versión: 6.xx - Bump de caché (v852 -> v853): la «Sensación» del Muro y del Perfil (Muy dura, Justa, Bien, Excelente) se lee con contraste en tema claro (wall.js, profile.js)
// Versión: 6.xx - Bump de caché (v851 -> v852): en la guía, cada nivel se ve del color de su nivel (guia.html)
// Versión: 6.xx - Bump de caché (v850 -> v851): botones dorados/marrones con letra legible en tema claro (profile.js, sponsors.js, session-invites.js); guía con varias zapatillas y último nivel centrado (guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v849 -> v850): «Mis zapatillas» ya no se abre primero como una caja vacía: la ventana aparece cuando ya tiene el contenido (profile.js)
// Versión: 6.xx - Bump de caché (v848 -> v849): el selector de zapatilla del modal de datos de sesión se ve como botón (fondo y borde dorados); se revierte la píldora de zapatilla del Inicio (index.html, calendar.js)
// Versión: 6.xx - Bump de caché (v847 -> v848): la píldora de la zapatilla del Inicio se nota como botón (fondo y borde dorados más marcados, sombra y flecha) en tema oscuro y claro (index.html)
// Versión: 6.xx - Bump de caché (v846 -> v847): modal de datos de sesión con el tamaño de antes, tarjeta de zona más pequeña, huecos de kilómetros/tiempo algo menores y ajuste automático a la pantalla (calendar.js)
// Versión: 6.xx - Bump de caché (v845 -> v846): modal de datos de sesión con tamaño intermedio, nombre de zapatilla centrado sin flecha y CANCELAR centrado (calendar.js)
// Versión: 6.xx - Bump de caché (v844 -> v845): botones Retirar/Hacer principal pequeños y en su orden, tarjeta propia para la zapatilla y modal de datos de sesión compacto sin scroll (profile.js, calendar.js)
// Versión: 6.xx - Bump de caché (v843 -> v844): selector de zapatilla en el modal de datos de sesión y en el final del GPS (calendar.js, gps-tracker.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v842 -> v843): sesiones de entrenador de días pasados caducan sin avisar al usuario (session-invites.js, reglas.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v841 -> v842): varias zapatillas activas, selector al terminar cada sesión y km por zapatilla (gamification.js, calendar.js, profile.js, sponsors.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v840 -> v841): Editar y Borrar sin subrayado en el chat de soporte (app.js)
// Versión: 6.xx - Bump de caché (v839 -> v840): Editar y Borrar encima de la fecha, más pequeños y sin mayúsculas (app.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v838 -> v839): chat de soporte del admin con hora legible y botones EDITAR / BORRAR por mensaje (app.js, storage.js, i18n-en.js, reglas.js)
// Versión: 6.xx - Bump de caché (v837 -> v838): saludo de bienvenida del entrenador sin fecha de caducidad (auth.js)
// Versión: 6.xx - Bump de caché (v836 -> v837): entrenadores premium por defecto en el panel de admin y vuelta a standard al quitar el rol si su suscripción terminó (app.js, storage.js)
// Versión: 6.xx - Bump de caché (v835 -> v836): doble check azul como el chat en el soporte del admin; búsqueda de usuarios por cualquier parte del nombre y filtros premium/fechas sobre todos los usuarios (app.js)
// Versión: 6.xx - Bump de caché (v834 -> v835): check de leído (✓ enviado, ✓✓ leído) en los mensajes del admin dentro del chat de soporte (app.js, storage.js)
// Versión: 6.xx - Bump de caché (v833 -> v834): barra de búsqueda de usuario en el soporte del administrador (app.js, index.html)
// Versión: 6.xx - Bump de caché (v832 -> v833): el admin ya no se envía a sí mismo los mensajes de soporte masivos y las bolitas de soporte propias se reinician solas (app.js, storage.js)
// Versión: 6.xx - Bump de caché (v831 -> v832): el sello de verificado (entrenador y administrador) tiene el mismo tamaño proporcional al nombre en toda la app, como en la tarjeta de Inicio (app.js, index.html)
// Versión: 6.xx - Bump de caché (v830 -> v831): fix del chat: al pulsar la papelera, la confirmación «VACIAR CHAT» salía detrás de la ventana del chat; ahora queda por encima (index.html)
// Versión: 6.xx - Bump de caché (v829 -> v830): al abrir una sesión o pack recibido ya no sale un cuadrado pequeño con «CALCULANDO» en medio de la pantalla: solo la pantalla de carga y luego la ventana completa (session-invites.js)
// Versión: 6.xx - Bump de caché (v828 -> v829): el sello de verificado queda centrado exactamente con la altura de una mayúscula del nombre (index.html)
// Versión: 6.xx - Bump de caché (v827 -> v828): el sello de verificado (atleta, entrenador y administrador) se centra verticalmente con el nombre (index.html)
// Versión: 6.xx - Bump de caché (v826 -> v827): la sensación (Muy dura, Justa, Bien, Excelente) también se elige en las sesiones extra (manuales de carrera y fuerza) y al finalizar una sesión con GPS (calendar.js, gps-tracker.js)
// Versión: 6.xx - Bump de caché (v825 -> v826): selector «¿Cómo te sentiste?»: texto centrado entre el nombre y los botones, y botones de sensación con colores más claros y borde más visible (calendar.js)
// Versión: 6.xx - Bump de caché (v824 -> v825): el desplegable de la zona de esfuerzo real del modal de datos de la sesión muestra debajo el rango de ritmo (mín–máx min/km) de la zona elegida (calendar.js)
// Versión: 6.xx - Bump de caché (v823 -> v824): selector «¿Cómo te sentiste?» más discreto: botones planos con letra y borde del color de cada sensación, y ventana de sesión de fuerza más amplia y con más aire (calendar.js)
// Versión: 6.xx - Bump de caché (v822 -> v823): selector «¿Cómo te sentiste?» con botones del estilo de la app (borde dorado al elegir) y colores de sensación más suaves (calendar.js, wall.js)
// Versión: 6.xx - Bump de caché (v821 -> v822): la valoración «¿Cómo te sentiste?» (opcional) se elige en la ventana de confirmar la sesión, más pequeña, y sale del detalle de sesión; datos de fuerza ordenados en las tarjetas del Muro y Perfil (calendar.js, wall.js, profile.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v820 -> v821): fix de la línea oscura del mini-mapa en vivo del Perfil: fondo del color del mapa y teselas sin rendija (wall.js)
// Versión: 6.xx - Bump de caché (v819 -> v820): fix de la línea oscura en la imagen del mini-mapa de la sesión en Perfil y Muro; las imágenes cacheadas se regeneran (wall.js)
// Versión: 6.xx - Bump de caché (v818 -> v819): la valoración de la sesión (Muy dura, Justa, Bien, Excelente) pasa a ser la «Sensación» de la tarjeta del Muro y del Perfil y ya no ajusta planes (calendar.js, wall.js, profile.js, index.html, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v817 -> v818): un plan nuevo (running o gimnasio) ya no se suaviza ni endurece por la valoración (muy dura/excelente) de las sesiones del plan anterior (calendar.js, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v816 -> v817): generador de gimnasio: niveles que cambian de verdad (reparto, RIR, ejercicios, volumen y técnicas de intensidad para avanzado) y biblioteca ampliada a 161 ejercicios (kettlebell, TRX, bandas, calistenia, máquinas y variantes) (calendar.js, session-invites.js, guia.html, index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v815 -> v816): modal de novedades renovado: plan de gimnasio, pesos, biblioteca de ejercicios, calendario propio y sesiones de fuerza para entrenadores (index.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v804 -> v805): generador de sesiones de fuerza con biblioteca de ejercicios, series × repeticiones × descanso × RIR y carga por RIR (session-invites.js, calendar.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v803 -> v804): al reenviar/editar una sesión de fuerza cada bloque lleva su tiempo estimado (session-invites.js, calendar.js)
// Versión: 6.xx - Bump de caché (v802 -> v803): landing y guía actualizadas con el plan de gimnasio (index.html, guia.html, i18n-en.js)
// Versión: 6.xx - Bump de caché (v801 -> v802): nueva modalidad GIMNASIO en «+ NUEVO PLAN» (calendar.js, index.html, app.js, i18n-en.js)
// Versión: 6.xx - Bump de caché (v800 -> v801): el modal de «Mensaje para…» (Utils.promptModal) se sube sobre el teclado del móvil (app.js)
// Versión: 6.xx - Bump de caché (v799 -> v800): se acaba el «apagón» de color al abrir Administración → Panel (degradado de la tarjeta principal fijo, index.html)
// Versión: 6.xx - Bump de caché (v784 -> v785): todas las animaciones de «cargando» con la misma paleta pastel y borde suave (app.js, index.html)
// Versión: 6.xx - Bump de caché (v783 -> v784): el relleno final de las pestañas se ajusta a la altura real de la barra inferior (menos hueco)
// Versión: 6.xx - Bump de caché (v782 -> v783): al llegar al final de cualquier pestaña, la barra inferior ya no tapa el último botón (index.html)
// Versión: 6.xx - Bump de caché (v781 -> v782): al cerrar sesión el login queda arriba, centrado y sin franja oscura debajo (index.html, auth.js)
// Versión: 6.xx - Bump de caché (v780 -> v781): el Muro ya no parpadea al dar o quitar «me gusta» (wall.js v4.32)
// Versión: 6.xx - Bump de caché (v773 -> v774): se quita el borde de las letras de ACCEDIENDO/REGISTRANDO; colores de siempre un tono más oscuros
// Versión: 6.xx - Bump de caché (v772 -> v773): el borde de cada letra de ACCEDIENDO/REGISTRANDO es su mismo color, más oscuro
// Versión: 6.xx - Bump de caché (v771 -> v772): letras de ACCEDIENDO/REGISTRANDO con los colores de siempre (algo más oscuros) y borde oscuro por letra
// Versión: 6.xx - Bump de caché (v770 -> v771): animación de letras sobre botones dorados con tonos oscuros (contraste) y ¿OLVIDASTE TU CONTRASEÑA? cabe en móviles pequeños
// Versión: 6.xx - Bump de caché (v769 -> v770): un único listener mantiene las dos pestañas del muro en tiempo real
// Versión: 6.xx - Bump de caché (v768 -> v769): el muro precarga las dos pestañas (Todos / Mis amigos) y el cambio es instantáneo
// Versión: 6.xx - Bump de caché (v767 -> v768): el muro mantiene su altura al cambiar entre Todos y Mis amigos (sin salto)
// Versión: 6.xx - Bump de caché (v766 -> v767): se quita la flecha › junto a «Me gusta» en el historial de sesiones
// Versión: 6.xx - Bump de caché (v765 -> v766): en el historial de sesiones, pulsar «Me gusta» muestra quién dio like
// Versión: 6.xx - Bump de caché (v764 -> v765): se quita la chincheta 📍 de las etiquetas GPS (Muro, Perfil, Dashboard, historial) y de INICIAR SESIÓN CON GPS
// Versión: 6.xx - Bump de caché (v763 -> v764): las filas del historial completo se despliegan con más datos y botón de recorrido GPS
// Versión: 6.xx - Bump de caché (v762 -> v763): botón «VER TODO MI HISTORIAL» en el Perfil con todas las sesiones realizadas
// Versión: 6.xx - Bump de caché (v761 -> v762): textos por defecto de las sesiones se traducen al inglés y ya no dicen «programada por tu entrenador»
// Versión: 6.xx - Bump de caché (v760 -> v761): el modal de foto detecta tu propia foto (sin AGREGAR) y ya no toma el usuario de otra tarjeta
// Versión: 6.xx - Bump de caché (v759 -> v760): barras y líneas de las gráficas dorado en tema oscuro y marrón en claro, calculado al dibujar
// Versión: 6.xx - Bump de caché (v758 -> v759): las barras/líneas de las gráficas se recolorean al cambiar de tema
// Versión: 6.xx - Bump de caché (v757 -> v758): repintado de gráficas ante cualquier cambio de tema
// Versión: 6.xx - Bump de caché (v756 -> v757): las gráficas del Inicio cambian de color al instante al cambiar de tema
// Versión: 6.xx - Bump de caché (v755 -> v756): el modal de foto pasa a tarjeta con CANCELAR y AGREGAR dorado
// Versión: 6.xx - Bump de caché (v754 -> v755): modal con la foto en grande al tocar cualquier avatar de usuario
// Versión: 6.xx - Bump de caché (v753 -> v754): texto marrón legible en las burbujas enviadas del chat
// Versión: 6.xx - Bump de caché (v752 -> v753): botón ELIMINAR SESIÓN del generador con el estilo de CERRAR SESIÓN
// ==================== sw.js - Service Worker RI5 ====================
// Versión: 6.11 - Bump de caché (v738 -> v739): las animaciones de «Cargando…» (listas, modales, botones y pantalla de carga) terminan siempre enteras antes de mostrar el contenido (app.js, wall.js, profile.js, session-invites.js).
// Versión: 6.10 - Bump de caché (v737 -> v738): los «Cargando…» de listas, modales y botones «Cargar más» (Muro, soporte, usuarios, grupos, récords, cálculo de sesión) usan la misma animación de letras que la pantalla de carga (app.js, wall.js, profile.js, session-invites.js, i18n-en.js).
// Versión: 6.09 - Bump de caché (v736 -> v737): las pantallas de carga (GENERANDO, EN PROCESO, ELIMINANDO…) usan el mismo fondo metálico y las mismas letras que la pantalla de entrada (index.html, app.js).
// Versión: 6.08 - Bump de caché (v709 -> v710): en tema claro el texto de los botones dorados (CONFIRMAR, CAMBIAR, SÍ, enviar…) pasa de blanco a marrón oscuro para que se lea (index.html).
// Versión: 6.07 - Bump de caché (v708 -> v709): CANCELAR y CAMBIAR del modal «Cambiar zapatillas» con el mismo tamaño (profile.js).
// Versión: 6.06 - Bump de caché (v707 -> v708): botones SÍ/NO del aviso de confirmación (p. ej. borrar cuenta) y de recuperar contraseña, y CAMBIAR/HISTORIAL de zapatillas del Perfil, como el resto de botones (index.html, profile.js).
// Versión: 6.05 - Bump de caché (v706 -> v707): botones CERRAR/CANCELAR de Récords personales, insignias y zapatillas del Perfil como botón normal, y modal de récords con la placa metálica (profile.js).
// Versión: 6.04 - Bump de caché (v705 -> v706): el botón CERRAR del detalle de sesión (Dashboard: última y próxima sesión, y Calendario) pasa a botón de acción normal, igual que el resto de la app (index.html).
// Versión: 6.03 - Bump de caché (v704 -> v705): el texto de los desplegables (filtros del panel admin, etc.) queda centrado en su caja: se quita el line-height de 52px de <select> y se ajusta el relleno de los filtros (index.html).
// Versión: 6.02 - Bump de caché (v703 -> v704): las filas con casilla («Marcar como realizada», días de entrenamiento) responden al toque en toda la caja, no solo sobre el texto (index.html).
// Versión: 6.01 - Bump de caché (v702 -> v703): los CANCELAR que eran solo texto («Datos de la sesión» y «Sesión extra») pasan a botón normal, y los botones de Editar perfil dejan de flotar: van al final del formulario como en el resto de modales (index.html, calendar.js).
// Versión: 6.00 - Bump de caché (v701 -> v702): editar perfil (fecha centrada, desplegable con relieve, sin cuadrado blanco tras los botones), desplegables iguales en toda la app y círculo de zona más ancho para «Threshold» (index.html, profile.js).
// Versión: 5.99 - Bump de caché (v700 -> v701): el texto de zona del Muro, el Perfil y las pastillas de zona usa los mismos colores que Dashboard y Entreno (variables --zt-1..6) (index.html, wall.js).
// Versión: 5.98 - Bump de caché (v698 -> v700): el texto «RI5 | Running LAB» del splash de entrada se lee mejor: letras en negrita y algo más grandes, dorado más claro, sombra y colores de la escala de niveles más luminosos para contrastar con el fondo (index.html).
// Versión: 5.97 - Bump de caché (v697 -> v698): los textos de zona (Z1-Z6) del muro/perfil usan los colores de zona del tema (azul, verde, amarillo, naranja, rojo, violeta) con contraste legible en claro y oscuro (index.html, wall.js).
// Versión: 5.96 - Bump de caché (v696 -> v697): colores de zona/nivel/estado usados como texto con contraste legible en ambos temas (p. ej. «Z2» y nombres de usuario en el tema claro), dorado y zonas del tema claro más oscuros y del oscuro algo más claros, tarjetas de consejos más doradas (index.html).
// Versión: 5.95 - Bump de caché (v695 -> v696): textos rojos/verdes/naranjas/azules de estado legibles en ambos temas, pestañas y campos hundidos menos oscuros en el tema oscuro, tarjeta de nivel del perfil con relieve y contorno oscuro (index.html, calendar.js, friends.js).
// Versión: 5.94 - Bump de caché (v694 -> v695): iconos de la app (icon-192/512) en grafito metálico con logo dorado en relieve; el modal de novedades solo anuncia el nuevo diseño (RI5_VERSION_NOVEDADES = 'ri5-v698'); manifest con fondo grafito.
// Versión: 5.93 - Bump de caché (v693 -> v694): tarjetas del perfil con contorno oscuro y profundidad como el resto; las tarjetas ya no parpadean/se hunden al tocarlas (index.html).
// Versión: 5.92 - Bump de caché (v692 -> v693): pantallas del GPS y visor de tracks revisados con el diseño metálico; verde de ritmo/tiempo legible en ambos temas (index.html, gps-tracker.js, gps-track-viewer.js).
// Versión: 5.91 - Bump de caché (v691 -> v692): tarjetas de consejos doradas, borde de color en las zonas, textos/dorados/rojos con contraste, gráficas legibles y sin descentrarse al pasar de 7D a 30D, sombras sin halo blanco (index.html, session-invites.js, sponsors.js).
// Versión: 5.90 - Bump de caché (v690 -> v691): tema metálico con más contraste y sin halo blanco -- fondo más profundo, tarjetas/botones/modales con contorno oscuro y sombra marcada, huecos más hundidos (index.html, guia.html).
// Versión: 5.89 - Bump de caché (v689 -> v690): el modal de novedades anuncia el nuevo diseño metálico (index.html, i18n-en.js) y RI5_VERSION_NOVEDADES sube a 'ri5-v690' para que lo vea todo el mundo.
// Versión: 5.88 - Bump de caché (v688 -> v689): repaso completo del tema metálico -- chat, calendario (se conservan los colores de realizado/perdido/doble), cabeceras de modal, botones dorados y estilos creados por JS; el texto sobre dorado usa --on-accent (index.html, app.js, friends.js, auth.js, calendar.js, profile.js, wall.js).
// Versión: 5.87 - Bump de caché (v687 -> v688): el tema metálico llega a la landing, el splash, la guía, las pantallas del GPS y la tarjeta que se comparte desde Entreno (index.html, guia.html, gps-tracker.js, training.js).
// Versión: 5.86 - Bump de caché (v686 -> v687): index.html -- nuevo tema metálico en relieve (acero cepillado): tarjetas y botones elevados, campos hundidos, barra inferior y modales de placa metálica; modo oscuro = grafito claro, modo claro = plata.
// Versión: 5.85 - Bump de caché (v685 -> v686): gps-tracker.js -- el interruptor VOZ GUÍA ya no mueve la pantalla previa (los dos textos ocupan el mismo hueco y el botón tiene ancho fijo); i18n-en.js -- el aviso «Sesión enviada a N usuario(s)» se traducía solo cuando llevaba «para N días» (ahora también con un solo día).
// Versión: 5.84 - Bump de caché (v684 -> v685): app.js vuelve a la versión anterior (ubicación del tiempo como estaba); se mantiene i18n.js con el fix del salto y el idioma inicial según el navegador.
// Versión: 5.83 - Bump de caché (v683 -> v684): i18n.js -- idioma inicial según el navegador/móvil (la landing sale en inglés si no es español) mientras no se haya elegido idioma.
// Versión: 5.82 - Bump de caché (v682 -> v683): i18n.js -- fix del salto al cambiar de idioma: la corrección de scroll ahora incluye <body>, que es quien se desplaza en RI5 (html y body tienen height:100% + overflow-x:hidden), y suma el relleno al padding-bottom existente en vez de pisarlo.
// Versión: 5.81 - Bump de caché (v681 -> v682): i18n.js -- sin saltos en cambios repetidos de idioma (relleno si falta recorrido abajo del todo, corrección sostenida 1,5 s).
// Versión: 5.80 - Bump de caché (v680 -> v681): i18n.js -- la corrección de scroll al cambiar de idioma prueba todos los contenedores desplazables, no solo el primero.
// Versión: 5.79 - Bump de caché (v679 -> v680): i18n.js -- el botón de idioma no se mueve al cambiar de idioma (corrección de scroll sostenida ~0,8 s).
// Versión: 5.78 - Bump de caché (v678 -> v679): en planes personalizados el detalle de la sesión (nombre, objetivo, por qué, sensación y pasos) no se traduce (calendar.js).
// Versión: 5.77 - Bump de caché (v677 -> v678): se integra el nombre «Tu calendario personalizado» (app.js, calendar.js, session-invites.js) con el cambio de idioma.
// Versión: 5.76 - Bump de caché (v676 -> v677): i18n.js sin salto al cambiar de idioma, textos de usuarios (soporte, solicitudes, sesiones generadas) sin traducir, fechas solo si el texto es una fecha; i18n-en.js con el generador de sesiones y las zonas (app.js, friends.js, session-invites.js, calendar.js).
// Versión: 5.75 - Bump de caché (v675 -> v676): i18n.js -- los patrones más específicos ganan (fix de frases largas mal traducidas, p. ej. el mensaje de bienvenida del soporte) y fechas con mes en mayúscula.
// Versión: 5.74 - Bump de caché (v674 -> v675): cambio de idioma inmediato sin recargar (i18n.js), leyenda del gráfico de forma física y tarjeta de zonas compartida traducidas, placeholders de cuadros de texto (i18n.js, index.html, training.js).
// Versión: 5.73 - Bump de caché (v673 -> v674): i18n.js (traduce textos compuestos, mayúsculas/minúsculas y símbolos pegados) + i18n-en.js.
// Versión: 5.72 - Bump de caché (v672 -> v673): i18n.js + index.html -- el selector de idioma de Configuración marca el idioma activo y el texto no se parte.
// Versión: 5.71 - Bump de caché (v671 -> v672): i18n-en.js -- segunda pasada de traducciones al inglés (planes de entrenamiento, tiempo, saludos, lpm→bpm).
// Versión: 5.70 - Bump de caché (v670 -> v671): index.html -- selector de idioma con banderas (sin globo) y también en el login/registro.
// Versión: 5.69 - Bump de caché (v669 -> v670): i18n.js e i18n-en.js nuevos (selector de idioma Español/English en Configuración > Perfil), index.html, guia.html, app.js y calendar.js.
// Versión: 5.68 - Bump de caché (v641 -> v642): friends.js, storage.js y app.js -- modal «Has usado todos tus atletas» al llegar al cupo de un entrenador.
// Versión: 5.67 - Bump de caché (v640 -> v641): friends.js v3.63 y app.js v4.96 -- sello del administrador en búsqueda/explorar y en el panel de administración.
// Versión: 5.66 - Bump de caché (v639 -> v640): friends.js v3.62 -- «Entrenado por» muestra el sello del administrador.
// Versión: 5.65 - Bump de caché (v638 -> v639): app.js v4.95 -- el sello del administrador lleva la «R» de RI5 en vez de la V.
// Versión: 5.64 - Bump de caché (v637 -> v638): app.js v4.94, calendar.js v2.86, storage.js v3.36 -- el administrador lleva sello de verificado y píldora «Administrador» como el entrenador.
// Versión: 5.63 - Bump de caché (v636 -> v637): wall.js v4.29 -- «VER PERFIL» de «Me gusta» con el botón pequeño estándar (28 px, esquinas de 10 px), sin forma de píldora.
// Versión: 5.62 - Bump de caché (v635 -> v636): wall.js v4.28 -- el botón «VER PERFIL» de la lista de «Me gusta» queda centrado verticalmente.
// Versión: 5.61 - Bump de caché (v634 -> v635): wall.js v4.27 -- el texto «VER PERFIL» del botón de la lista de «Me gusta» ya no se sale del recuadro.
// Versión: 5.60 - Bump de caché (v633 -> v634): index.html -- el botón «ver» de la contraseña (login y registro) usa el estilo de los botones pequeños: 28 px, esquinas de 10 px, mayúsculas.
// Versión: 5.59 - Bump de caché (v632 -> v633): index.html -- la píldora «Entrenador» ya no queda separada del nombre (causa: la línea heredaba el tamaño de letra del nombre).
// Versión: 5.58 - Bump de caché (v631 -> v632): index.html -- la píldora «Entrenador» sube junto al nombre en la tarjeta de Inicio.
// Versión: 5.57 - Bump de caché (v630 -> v631): index.html y app.js -- píldora «Entrenador» y sello de verificado en la tarjeta de Inicio.
// Versión: 5.56 - Bump de caché (v629 -> v630): gamification.js v5.26 y guia.html -- las insignias de distancia en una sesión solo valen con el GPS de la app.
// Versión: 5.55 - Bump de caché (v628 -> v629): gamification.js v5.25 y calendar.js v2.85 -- las insignias solo son las que el historial real respalda.
// Versión: 5.54 - Bump de caché (v627 -> v628): app.js, calendar.js, wall.js, profile.js, storage.js -- rol de entrenador en los entrenos del Muro/Perfil/«Me gusta» y fix del GPS del tiempo.
// Versión: 5.53 - Bump de caché (v596 -> v597): index.html -- se recuperan los emoticonos de la barra inferior (🏠 📅 👥 ⚙️), de las subpestañas
//                (Perfil, Entreno, Entrenador, Soporte, Amigos, Muro, Buscar, Solicitudes, Panel de control, Tienda...) y de las caras de valoración
//                (😓 😐 🙂 🔥). La pestaña «Administración» conserva el color del nivel. Sin cambios de lógica en el SW.
// Versión: 5.52 - Bump de caché (v595 -> v596): index.html y resto de JS/guia -- escala única de tipografía (10/12/14/16/20/24 px, pesos 400/500/600),
//                alturas de botón 52/44/36, dorado único (#c0a060), botones sin emoji y en mayúsculas, y confirmaciones nativas sustituidas por
//                Utils.confirm (vaciar chat, descartar pack, eliminar del historial). Sin cambios de lógica en el SW.
// Versión: 5.51 - Bump de caché (v594 -> v595): index.html, app.js, calendar.js, training.js, session-invites.js, friends.js, profile.js, wall.js,
//                sponsors.js, gps-tracker.js, gps-track-viewer.js, guia.html -- escala única de bordes redondeados: 14 px en botones, inputs, filas y
//                chips; 16 px en tarjetas y modales (variables --radius-control / --radius-card). Sin cambios de lógica en el SW.
// Versión: 5.50 - Bump de caché (v593 -> v594): index.html, app.js, auth.js, calendar.js, training.js, session-invites.js, gps-tracker.js, guia.html --
//                fuera los textos estilo terminal («> TEXTO_») y la fuente Courier; toasts unificados (centrados, desde arriba, minúsculas, color del
//                nivel); botón de entrar y controles con el mismo radio; la solicitud de eliminación de cuenta llega al admin por soporteMensajes.
//                Sin cambios de lógica en el SW.
// Versión: 5.49 - Bump de caché (v592 -> v593): index.html, session-invites.js -- fix del parpadeo al abrir el chat (sin doble fundido y sin
//                repintar los mensajes varias veces) y el material adjunto (enlaces/archivos) al crear una sesión solo lo ven entrenadores y
//                administradores. Sin cambios de lógica en el SW.
// Versión: 5.48 - Bump de caché (v591 -> v592): app.js -- el permiso de ubicación del tiempo real
//                de la tarjeta de Inicio se pide SOLO la primera vez (antes se volvía a pedir en cada
//                arranque, cada vuelta a la app y cada 10 minutos, porque obtenerPosicion() llamaba
//                siempre a getCurrentPosition() al expirar la posición guardada). Ahora se guarda la
//                decisión del usuario en localStorage ('ri5_wx_permiso': 'ok' | 'no') y solo se vuelve
//                a pedir si el propio usuario toca el tiempo para "usar mi ubicación real".
//                Sin cambios de lógica en el SW.
// Versión: 5.47 - Bump de caché (v590 -> v591): gps-tracker.js 5.22 -- todos los pitidos (cuenta atrás, pausa, bloque, fin) al mismo volumen.
//                Sin cambios de lógica en el SW.
// Versión: 5.46 - Bump de caché (v589 -> v590): gps-tracker.js 5.21 -- pantalla previa con contraste intermedio y pitidos de bloque/fin a menos volumen.
//                Sin cambios de lógica en el SW.
// Versión: 5.45 - Bump de caché (v588 -> v589): gps-tracker.js 5.20, guia.html -- sin pitidos extra al empezar, 2 pitidos por cambio de
//                bloque y pitido final de 0,5 s. Sin cambios de lógica en el SW.
// Versión: 5.44 - Bump de caché (v587 -> v588): gps-tracker.js 5.19, guia.html -- pantalla previa más legible; 5 pitidos agudos para cambiar
//                de bloque y un pitido largo al terminar. Sin cambios de lógica en el SW.
// Versión: 5.43 - Bump de caché (v586 -> v587): gps-tracker.js 5.18, guia.html -- «VOZ GUÍA» (no compatible con música) o pitidos fuertes
//                y vibración que se notan con música. Sin cambios de lógica en el SW.
// Versión: 5.42 - Bump de caché (v585 -> v586): gps-tracker.js 5.17 -- el mapa del GPS ya no salta al cambiar de bloque (barra del bloque
//                de alto fijo + ResizeObserver). Sin cambios de lógica en el SW.
// Versión: 5.41 - Bump de caché (v584 -> v585): gps-tracker.js 5.16, guia.html -- la voz de cambio de bloque ya no deja la música
//                pausada (el audio se suelta tras cada pitido/aviso) e interruptor VOZ SÍ/NO. Sin cambios de lógica en el SW.
// Versión: 5.40 - Bump de caché (v583 -> v584): gps-tracker.js 5.15, gamification.js 5.24, guia.html -- música + GPS en sintonía:
//                la pausa descuenta el tiempo del bloque, al volver de otra app se pone al día y marca un corte (sin récords
//                imposibles), y no se reanuda el audio al volver (la música no se pausa). Sin cambios de lógica en el SW.
// Versión: 5.39 - Bump de caché (v582 -> v583): gps-tracker.js v5.12 -- audio compartido con otras apps
//                (navigator.audioSession.type = 'ambient' antes de cada _speak/_beep y al abrir el
//                AudioContext), para que Spotify y demás música del móvil no se pause al iniciar la
//                sesión GPS ni al hablar la app. Sin cambios de lógica en el SW.
// Versión: 5.38 - Bump de caché (v581 -> v582): gps-tracker.js vuelve a la versión con el audio anti-bloqueo siempre activo y la voz
//                directa (_speak), la que sí habla al inicio y en cada cambio de bloque. Sin cambios de lógica en el SW.
// Versión: 5.37 - Bump de caché (v580 -> v581): gps-tracker.js 5.12 -- revisión del audio anti-bloqueo (AudioContext 'interrupted',
//                renovación al volver a la app, vigilante del GPS). Sin cambios de lógica en el SW.
// Versión: 5.36 - Bump de caché (v579 -> v580): calendar.js -- en el detalle de la sesión, el bloque Ritmo / Sensación / Zona
//                ya no queda pegado a las tarjetas de material adjunto (margen de 20 px bajo los adjuntos).
//                Sin cambios de lógica en el SW.
// Versión: 5.35 - Bump de caché (v578 -> v579): calendar.js, index.html -- fix del parpadeo al abrir la sesión de hoy desde el calendario
//                (botón GPS inerte durante el fundido de entrada, sin transition ni destello :active táctil, sin doble fundido en el modal).
//                Sin cambios de lógica en el SW: la recarga por nueva versión sigue aplazándose mientras GPSTracker.isRunning (app.js).
// Versión: 5.35 - Bump de caché (v671 -> v672): FIX orden de variables en la tarjeta de plan (app.js).
// Versión: 5.34 - Bump de caché (v566 -> v567): miniatura del mapa del Muro vuelve a zoom 16 (wall.js 4.25).
// Versión: 5.34 - Bump de caché (v670 -> v671): «Tu calendario personalizado» como nombre del plan personalizado.
// Versión: 5.33 - Bump de caché (v565 -> v566): nieve visible en modo claro (app.js 4.89).
// Versión: 5.33 - Bump de caché (v669 -> v670): tarjeta de plan personalizado en Últimos planes (app.js, index.html).
// Versión: 5.32 - Bump de caché (v564 -> v565): fondo del tiempo aún más discreto y sin la línea recta bajo las nubes (app.js 4.88).
// Versión: 5.32 - Bump de caché (v668 -> v669): emoji de Caminar en visor GPS y Próxima sesión.
// Versión: 5.31 - Bump de caché (v563 -> v564): fondo del tiempo más discreto en la tarjeta de inicio (app.js 4.87).
// Versión: 5.31 - Bump de caché (v667 -> v668): emoji de Caminar en muro, perfil e Inicio.
// Versión: 5.30 - Bump de caché (v562 -> v563): salto de línea limpio en «Lugar · 26° · Nublado» y nube del icono con más cuerpo (app.js 4.86).
// Versión: 5.30 - Bump de caché (v666 -> v667): icono y nombre de Caminar en modales (calendar.js).
// Versión: 5.29 - Bump de caché (v561 -> v562): ubicación y tiempo se actualizan solos con el GPS al abrir la app (app.js 4.85).
// Versión: 5.29 - Bump de caché (v665 -> v666): Caminar a 5,5 km/h (session-invites.js, calendar.js).
// Versión: 5.28 - Bump de caché (v560 -> v561): miniatura del mapa del Muro vuelve a zoom 15 (wall.js 4.24).
// Versión: 5.28 - Bump de caché (v664 -> v665): XP reducida para Caminar, km completos (gamification.js).
// Versión: 5.27 - Bump de caché (v559 -> v560): miniatura del mapa del Muro a zoom 14 (wall.js 4.23).
// Versión: 5.27 - Bump de caché (v663 -> v664): Caminar con «+ Fuerza» opcional (session-invites.js, calendar.js).
// Versión: 5.26 - Bump de caché (v558 -> v559): miniatura del mapa del Muro a zoom 15 (wall.js 4.22).
// Versión: 5.26 - Bump de caché (v662 -> v663): sesión de caminar (session-invites.js, calendar.js).
// Versión: 5.25 - Bump de caché (v557 -> v558): ciudad y tiempo en una sola línea, con el lugar real del tiempo.
// Versión: 5.25 - Bump de caché (v661 -> v662): buscador en Mis amigos (index.html, friends.js).
// Versión: 5.24 - Bump de caché (v556 -> v557): insignia de nivel en modo claro sin borde, con cuadrado blanquecino translúcido.
// Versión: 5.24 - Bump de caché (v660 -> v661): carrera extra en min o km, con el tiempo calculado por atleta (session-invites.js).
// Versión: 5.23 - Bump de caché (v555 -> v556): icono del tiempo en colores reales y sin 📍 junto a la ciudad.
// Versión: 5.23 - Bump de caché (v659 -> v660): textos de zonas actualizados también en cálculos guardados (training.js).
// Versión: 5.22 - Bump de caché (v554 -> v555): mejor visibilidad en modo claro en todos los climas (nubes de noche, niebla, estrellas).
// Versión: 5.22 - Bump de caché (v658 -> v659): textos de zonas y enfriamiento corregidos (training.js, calendar.js).
// Versión: 5.21 - Bump de caché (v553 -> v554): nubes del fondo más visibles en modo claro.
// Versión: 5.21 - Bump de caché (v657 -> v658): Compartir RI5 con altura estándar y búsqueda centrada verticalmente (index.html).
// Versión: 5.20 - Bump de caché (v552 -> v553): el número de nivel y el icono del tiempo recuperan el color del nivel en modo claro.
// Versión: 5.20 - Bump de caché (v656 -> v657): espaciado vertical simétrico en «Compartir RI5» y en la barra de búsqueda (index.html).
// Versión: 5.19 - Bump de caché (v551 -> v552): número de nivel limpio, sin brillo difuso ni filete exterior (halo fino como el icono del tiempo).
// Versión: 5.19 - Bump de caché (v655 -> v656): pestañas de carpeta en Buscar/Solicitudes y Compartir RI5 centrado verticalmente (index.html).
// Versión: 5.18 - Bump de caché (v550 -> v551): el icono del saludo ya no dibuja un recuadro blanco en modo claro (halo dentro del SVG, sin filtros).
// Versión: 5.18 - Bump de caché (v654 -> v655): chips con esquinas de 14 px, Compartir RI5 verde más pequeño y logo RI5 original (index.html).
// Versión: 5.17 - Bump de caché (v549 -> v550): en la tarjeta de inicio, ciudad y tiempo suben justo debajo del saludo y el nombre baja un poco.
// Versión: 5.17 - Bump de caché (v653 -> v654): chips en Buscar/Solicitudes, botón Compartir RI5 discreto y logo RI5 con más contraste (index.html).
// Versión: 5.16 - Bump de caché (v548 -> v549): quitados el sol y la luna del fondo de la tarjeta de inicio.
// Versión: 5.16 - Bump de caché (v652 -> v653): buscar usuarios con la barra de búsqueda debajo de Todos/Atletas/Entrenadores y sin el título «USUARIOS» (index.html).
// Versión: 5.15 - Bump de caché (v547 -> v548): el icono animado del saludo toma el color del nivel (más profundo en modo claro) con halo de contraste, y la luna menguante / nube ya no pierden su posición al animarse.
// Versión: 5.14 - Bump de caché (v546 -> v547): el saludo del Dashboard usa iconos SVG animados según el tiempo (gotas que caen, sol que gira, nubes que flotan, copos, rayo, niebla en rayas, luna con fase).
// Versión: 5.13 - Bump de caché (v545 -> v546): el icono del saludo del Dashboard sigue al tiempo real (sol, luna con su fase, nubes, lluvia, nieve, tormenta, niebla).
// Versión: 5.12 - Bump de caché (v544 -> v545): la insignia de nivel del Dashboard separa mejor el color del nivel del fondo (número más profundo con halo claro y borde firme con filete en modo claro; halo oscuro y borde más firme en oscuro), sin tocar el cuadrado transparente.
// Versión: 5.11 - Bump de caché (v543 -> v544): sponsors.js v1.18 -- el banner de tienda del Dashboard pierde el brillo diagonal y el halo; ahora solo su borde, del color de la tienda, se aviva y se apaga despacio.
// Versión: 5.10 - Bump de caché (v542 -> v543): tarjeta de inicio en modo claro con cielo más vivo (tintado azul, velo lateral ligero) y insignia de nivel y zapatilla transparentes como en el oscuro.
// Versión: 5.09 - Bump de caché (v541 -> v542): WeatherFX coloca sol/luna midiendo el DOM real (insignia de nivel y zapatilla) y el modal de detalle de usuario del panel admin se abre sin fundido sobre la lista (se veía el modal de detrás).
// Versión: 5.08 - Bump de caché (v540 -> v541): WeatherFX «nublado» más reconocible (nubes de borde definido, sombra inferior y techo gris), sin tapar la zapatilla.
// Versión: 5.07 - Bump de caché (v539 -> v540): WeatherFX más diferenciable en ambos temas (lluvia en 3 intensidades, viento y niebla más visibles, nieve legible en claro, sol/luna en el hueco libre).
// Versión: 5.06 - Bump de caché (v538 -> v539): el modal de novedades suma el tiempo de la tarjeta de Inicio y vuelve a mostrarse a todos (RI5_VERSION_NOVEDADES = 'ri5-v539').
// Versión: 5.05 - Bump de caché (v537 -> v538): WeatherFX usa precipitación y nubosidad reales para corregir el weather_code; textos, insignia de nivel y zapatilla de la tarjeta de inicio con más contraste en modo claro.
// Versión: 5.04 - Bump de caché (v536 -> v537): WeatherFX rediseñado, minimalista y con viento; la insignia de nivel del Dashboard pasa a cristal translúcido (sin cuadrado blanco en modo claro).
// Versión: 5.03 - Bump de caché (v535 -> v536): WeatherFX -- al usar la posición real muestra «24° en Alicante» si el lugar no coincide con la ciudad del perfil
//                (geocodificación inversa Nominatim, cacheada por coordenadas); bloque del tiempo en su propia línea.
// Versión: 5.02 - Bump de caché (v534 -> v535): WeatherFX usa la posición real (permiso pedido una sola vez, ~1 km, precisión baja) con la ciudad del perfil de respaldo.
// Versión: 5.01 - Bump de caché (v533 -> v534): WeatherFX -- fondo animado (sol, noche, nubes, niebla, lluvia, nieve, tormenta) en #dashboardHero
//                con el tiempo real de la ciudad del perfil (Open-Meteo). Cualquier otro host sigue pasando por el fetch genérico sin cachearse.
// Versión: 5.00 - Bump de caché (v532 -> v533): app.js -- el modal de lista de usuarios del admin aparece directo al quitarse la pantalla de carga
//                (antes entraba con fundido y dejaba ver la pantalla de detrás); además se ignora el doble toque mientras carga.
// Versión: 4.99 - Bump de caché (v531 -> v532): cierre directo de todos los modales (sin fundido de salida); el fundido de entrada se mantiene.
// Versión: 4.98 - Bump de caché (v530 -> v531): cierre unificado de todos los modales: fundido a transparente de caja y fondo a la vez, 0.15 s.
// Versión: 4.97 - Bump de caché (v529 -> v530): cierre de modales -- la caja se desvanece en 0.1 s (poco texto de detrás visible) y el fondo
//                en 0.2 s sin retraso (sin tramo de pantalla negra).
// Versión: 4.96 - Bump de caché (v528 -> v529): cierre de modales sincronizado (0.2 s caja y fondo); el fondo oscuro se desvanece por
//                background-color + backdrop-filter en vez de opacity, para no ver de golpe lo de detrás ni un negro intermedio.
// Versión: 4.95 - Bump de caché (v527 -> v528): cierre de modales en dos tiempos (caja 0.12 s, fondo 0.2 s con 0.1 s de retraso).
// Versión: 4.94 - Bump de caché (v526 -> v527): fundido unificado (0.28 s al abrir, 0.2 s al cerrar) en modales estáticos (CSS),
//                modales creados por JS (app.js) y subpestañas; quitado el zoom de insignias/récords y el desplazamiento de riFadeInUp.
// Versión: 4.93 - Bump de caché (v525 -> v526): index.html/app.js -- eliminado transform:none en :active y la clase .ri5-no-press,
//                que anulaban translate(-50%,-50%) y dejaban el modal descentrado (abajo a la derecha).
// Versión: 4.92 - Bump de caché (v524 -> v525): index.html -- eliminado el scale() de las reglas :active (tarjetas, botones, zonas, navegación).
// Versión: 4.91 - Bump de caché (v523 -> v524): la caja de los modales ya no hace scale(0.96) al pulsar (regla :active por
//                atributo style* de index.html casaba con el modal); fix global en index.html + app.js.
// Versión: 4.90 - Bump de caché (v522 -> v523): app.js -- guardián de touchmove que impide que el scroll de la página de detrás
//                se mueva mientras hay un modal abierto (cambiar zapatilla, perfil de amigo, etc.).
// Versión: 4.89 - Bump de caché (v521 -> v522): modales con max-height 90dvh + overflow-y:auto (index.html, profile.js, app.js,
//                training.js, friends.js, calendar.js) para que los botones nunca queden fuera de pantalla.
// Versión: 4.88 - Bump de caché (v520 -> v521): session-invites.js -- el modal de invitación de sesión (normal, fuerza, descanso y
//                «sin zonas») tiene cuerpo con scroll y pie fijo con ACEPTAR/RECHAZAR, así una sesión larga ya no los tapa.
// Versión: 4.87 - Bump de caché (v517 -> v518): index.html -- Solicitudes (Recibidas/Enviadas/Entrenador) con el mismo estilo que el resto de
//                pestañas de la app: texto sin caja, el activo en color principal con raya dorada debajo.
// Versión: 4.86 - Bump de caché (v516 -> v517): index.html, wall.js -- al tocar la notificación de «me gusta» (icono Comunidad o pestaña Muro),
//                tras llegar a la publicación (Muro o Perfil) se abre directamente la lista de quién le dio me gusta, y el aviso se apaga.
// Versión: 4.85 - Bump de caché (v515 -> v516): index.html -- en Comunidad > Solicitudes, el botón activo (Recibidas / Enviadas /
//                Entrenador) se pinta en dorado con borde y tinte; y al volver a entrar se marca «Recibidas», que es la lista que se muestra.
// Versión: 4.84 - Bump de caché (v514 -> v515): calendar.js, gamification.js, profile.js -- desmarcar/eliminar una sesión lo deja TODO
//                como antes: la sesión editada en profundidad vuelve a lo planificado, se revierte el XP exacto, el mejor ritmo
//                y la insignia/flag «GPS activado», y se limpia la caché de gamificación.
// Versión: 4.83 - Bump de caché (v513 -> v514): index.html, guia.html -- el modal de novedades suma «Tu ruta, pintada por zonas»
//                (RI5_VERSION_NOVEDADES -> 'ri5-v514', en línea con la caché) y la guía lo recoge en «Grabar con GPS».
// Versión: 4.82 - Bump de caché (v512 -> v513): calendar.js, gps-tracker.js, profile.js -- desmarcar una sesión (del plan o extra) lo
//                deja TODO como antes: se borra la clave de sesionesRealizadas (antes 'false', y el contador del plan la
//                contaba), la calificación, los datos de ruta del plan y la ruta GPS guardada (gpsTrackDocId); tanto al
//                desmarcar desde el calendario como al eliminar desde el perfil.
// Versión: 4.81 - Bump de caché (v511 -> v512): calendar.js, profile.js -- (1) el calendario del plan ya no crece ni encoge al
//                cambiar de mes (altura fija de 6 filas). (2) Eliminar un entreno desde el perfil lo deja todo como antes:
//                si era una sesión extra el día deja de pintarse como doble; si era del plan se quitan también su
//                calificación y su ruta GPS; se recalculan forma física y zonas usadas y se revierten los minutos Z4/Z5.
// Versión: 4.80 - Bump de caché (v510 -> v511): guia.html -- en el índice de la guía, "RI5 Premium" pasa al final
//                (último tema, solo en su fila y centrado).
// Versión: 4.79 - Bump de caché (v509 -> v510): calendar.js, app.js, index.html, guia.html -- al guardar una sesión extra, el día del
//                calendario se pinta del color del nivel del atleta (diasDobles en el plan); modal de novedades nuevo
//                (RI5_VERSION_NOVEDADES -> 'ri5-v510') y guía actualizada (sesión extra, días dobles, editar bloques).
// Versión: 4.78 - Bump de caché (v508 -> v509): calendar.js, gps-tracker.js, session-invites.js -- botón «➕ SESIÓN EXTRA DE HOY»
//                bajo el calendario: permite registrar un segundo entreno el mismo día (con GPS o a mano) sin tocar la
//                sesión del plan; se guarda como un entreno más (muro, historial, carga y gamificación) con fecha de hoy.
// Versión: 4.77 - Bump de caché (v507 -> v508): session-invites.js -- añadir, quitar o mover un bloque del generador de sesiones
//                ya no repinta el modal: la fila se inserta/quita/recoloca directamente en pantalla (nada de lo escrito se
//                pierde y el scroll no se mueve). Solo cambiar el tipo de sesión repinta, con los datos por defecto.
// Versión: 4.76 - Bump de caché (v506 -> v507): session-invites.js -- al añadir, quitar o mover un bloque (o cambiar el tipo)
//                el generador de sesiones ya no pierde lo escrito en el Paso 1 ni vuelve arriba del todo: guarda el
//                formulario completo y conserva la posición del scroll.
// Versión: 4.75 - Bump de caché (v505 -> v506): gps-tracker.js -- el aviso de la parte principal de una sesión de series dice
//                cuántas series, de cuántos metros o minutos, en qué zona y con qué descanso (ej. «6 series de 400 metros en
//                zona 5 con descanso de 1 minuto en zona 2»).
// Versión: 4.74 - Bump de caché (v504 -> v505): session-invites.js -- los bloques del generador de sesiones se pueden REORDENAR
//                arrastrando (asa de puntos en cada bloque, sin emojis); por ejemplo, en una sesión de series se puede
//                añadir una carrera y ponerla la primera. gps-tracker.js vuelve a su versión v5.8 (sin pasos «Series» extra).
// Versión: 4.73 - Bump de caché (v503 -> v504): gps-tracker.js -- los esfuerzos cortos (3 series de 100-200 m en 10 km) ya no se
//                diluyen: 500 puntos, cada tramo se pinta del color puro de su zona (sin pasar por zonas intermedias), un filtro
//                solo quita saltos de un único tramo, y la leyenda lista exactamente las zonas dibujadas (sin umbral de %).
// Versión: 4.72 - Bump de caché (v502 -> v503): gps-tracker.js, gps-track-viewer.js -- la leyenda lista solo las zonas que
//                realmente se ven en el track dibujado (exactamente los colores dibujados), no las que quedan diluidas por el suavizado.
// Versión: 4.71 - Bump de caché (v501 -> v502): gps-tracker.js -- el track guardado pasa de 80 a 300 puntos y la zona de cada
//                tramo se calcula con el ritmo de una ventana de 24 s (no entre puntos vecinos): más detalle y menos ruido.
// Versión: 4.70 - Bump de caché (v500 -> v501): session-invites.js, gps-tracker.js -- el desplegable ofrece 3 palabras equivalentes:
//                Calentamiento / Preparación / Activación y Enfriamiento / Vuelta a la calma / Estiramientos. Los cálculos
//                reconocen el bloque con _esCalent/_esEnfria (varias palabras), ya no con una palabra clave exacta.
// Versión: 4.69 - Bump de caché (v499 -> v500): session-invites.js -- el título de los pasos de calentamiento y de
//                enfriamiento/estiramientos pasa a ser un desplegable con opciones coherentes (todas conservan la palabra clave
//                que usan los cálculos y el GPS), para que el entrenador no escriba títulos que la app no reconozca.
// Versión: 4.68 - Bump de caché (v498 -> v499): gps-tracker.js -- cada paso se clasifica por tipo (calentamiento, enfriamiento,
//                principal, otro). Un título libre del entrenador («Estiramientos»...) ya no cuenta como parte principal.
// Versión: 4.67 - Bump de caché (v497 -> v498): gps-tracker.js -- el aviso de voz «series en zona X con descanso en zona 2» solo
//                se da en la parte principal; calentamiento/enfriamiento se detectan también con otros títulos.
// Versión: 4.66 - Bump de caché (v496 -> v497): index.html, profile.js, friends.js -- el nombre de la zapatilla ya no se sale
//                del recuadro (Dashboard, pasaporte del Perfil y ficha de amigos): pasa a 2 líneas sin recortar el nombre.
// Versión: 4.65 - Bump de caché (v495 -> v496): session-invites.js -- el calendario del Paso 2 siempre ocupa 6 filas, así
//                el modal ya no cambia de tamaño al pasar de un mes a otro.
// Versión: 4.64 - Bump de caché (v494 -> v495): sponsors.js -- etiqueta "Tienda colaboradora" y texto de la píldora de
//                descuento con color de texto del tema (buen contraste en fondo oscuro y claro) cuando la tienda tiene color.
// Versión: 4.63 - Bump de caché (v493 -> v494): training.js (el color de nivel queda solo en la fecha y el @usuario; RI5 y el
//                resto vuelven al dorado), sponsors.js + index.html (color de cada tienda elegido por el admin).
// Versión: 4.62 - Bump de caché (v492 -> v493): training.js -- la tarjeta que se comparte desde Entreno lleva el color
//                de nivel del usuario (título, cifras, resplandor, marco, líneas, cartel) y la fecha.
// Versión: 4.61 - Bump de caché (v491 -> v492): sponsors.js -- banner de tienda del Dashboard teñido con el color de
//                nivel del usuario, con brillo animado y halo suave.
// Versión: 4.60 - Bump de caché (v490 -> v491): wall.js -- FIX línea negra horizontal en la miniatura cacheada del
//                mapa: rendija sin pintar entre filas de teselas (JPEG convierte lo transparente en negro). Ahora se
//                pinta un fondo y las teselas se solapan; mapSnapshotV 5 regenera las miniaturas.
// Versión: 4.59 - Bump de caché (v489 -> v490): gps-tracker.js, gps-track-viewer.js, wall.js, profile.js --
//                (1) el track por zonas cambia de color de forma progresiva (degradado) en vez de cortes directos;
//                (2) miniatura del Perfil = mismo mini-mapa del Muro (zoom 16 centrado en la llegada) en vez del
//                dibujo esquemático gris; (3) imagen cacheada del mini-mapa al doble de resolución (mapSnapshotV 4).
// Versión: 4.58 - Bump de caché (v488 -> v489): wall.js, profile.js, gps-track-viewer.js -- (1) miniatura del muro/perfil
//                sin track: mapa a zoom 16 centrado en la llegada con la bandera; las imágenes cacheadas antiguas
//                (mapSnapshot sin mapSnapshotV 3) se regeneran; (2) visor: si el track entero obliga a un zoom
//                menor de 15, se usa zoom 15 centrado en la llegada en vez de un mapa borroso.
// Versión: 4.57 - Bump de caché (v487 -> v488): gps-tracker.js, gps-track-viewer.js, wall.js, profile.js --
//                el track de las sesiones con GPS se pinta por tramos, cada uno del color de la zona a la que
//                se corrió (zona por tramo calculada al guardar con las zonas del usuario; campo trackZonas en
//                globalFeed). Visor con leyenda de zonas; sesiones antiguas siguen en dorado.
// Versión: 4.56 - Bump de caché (v486 -> v487): session-invites.js, auth.js -- al cerrar sesión se vacían las
//                listas de atletas y grupos en memoria; antes sobrevivían al logout y se repetía el mismo resultado.
// Versión: 4.55 - Bump de caché (v485 -> v486): session-invites.js -- la carga de la lista de usuarios
//                muestra CARGANDO con letras de colores de nivel en lugar del esqueleto de filas grises.
// Versión: 4.54 - Bump de caché (v484 -> v485): session-invites.js -- precarga de atletas y grupos nada más
//                pulsar crear sesión / pack de sesiones; quitados los textos "Cargando..." de los botones.
// Versión: 4.53 - Bump de caché (v483 -> v484): session-invites.js -- quitado el botón REINTENTAR y el mensaje de
//                error del paso 3: si la carga falla se ve el esqueleto y se reintenta sola hasta cargar.
// Versión: 4.52 - Bump de caché (v482 -> v483): session-invites.js -- la lista de destinatarios del paso 3
//                tiene respaldos en cada paso (ids: servidor -> estado en vivo -> copia local; datos: 3 intentos
//                -> caché Firestore -> copia local) y el aviso "Todavía no tienes ningún atleta" solo sale con 0
//                atletas aceptados confirmados.
// Versión: 4.51 - Bump de caché (v481 -> v482): session-invites.js -- FIX "Todavía no tienes ningún
//                atleta" en el paso 3 de Generar sesión aunque el entrenador sí tuviera atletas
//                aceptados: un fallo de carga quedaba guardado como lista vacía hasta recargar.
//                Ahora se lee documento a documento, no se cachea el fallo y hay botón REINTENTAR.
// Versión: 4.50 - Bump de caché (v478 -> v479): gamification.js, gps-tracker.js, calendar.js, guia.html --
//                auditoría de insignias: 50 insignias, todas conseguibles (ritmo, velocidad y hora del
//                día solo con GPS real; sin insignias de desnivel), 11 niveles nuevos (50/150/300/500/
//                1000/1500/2000/3000/5000/6000 km) y guía actualizada.
// Versión: 4.49 - Bump de caché (v477 -> v478): app.js, friends.js, session-invites.js --
//                (1) el sello de entrenador verificado también sale en la tarjeta
//                "Entrenado por" del perfil (nuevo Utils.selloVerificado); (2) al editar
//                una sesión, el botón "GUARDAR Y CONTINUAR" se cortaba en "GUARDAR Y":
//                ahora pone "CONTINUAR" (el guardado real se confirma en el modal siguiente).
// Versión: 4.48 - Bump de caché (v476 -> v477): training.js -- ZONE_COLORS (calcular zonas,
//                dashboard y zonas de los últimos 30 días) pasa a tonos suavizados: mismos
//                colores (azul, verde, amarillo, naranja, rojo, morado) menos intensos.
//                Las barras de predicción de carrera usan ahora esa misma paleta.
// Versión: 4.47 - Bump de caché (v475 -> v476): index.html -- el modal "Zonas · últimos
//                30 días" (puntos de color de cada zona) usa ZONE_COLORS, igual que el
//                resto del dashboard.
// Versión: 4.46 - Bump de caché (v474 -> v475): index.html, guia.html --
//                el dashboard (tarjeta de zonas y gráfico de zonas usadas) usa ahora
//                ZONE_COLORS, los mismos colores que las zonas calculadas, en vez de
//                los grises de Z5/Z6; guía con el tema "Entrenador verificado" y el
//                último botón del índice centrado.
// Versión: 4.45 - Bump de caché (v473 -> v474): app.js, index.html, friends.js, profile.js --
//                insignia de entrenador verificado (la concede el admin con título;
//                sello junto a "Entrenador", al pulsarlo muestra el título) y buscador
//                inteligente de usuarios (filtra por cualquier parte del nombre).
// Versión: 4.44 - Bump de caché (v446 -> v447): session-invites.js, calendar.js --
//                FIX parpadeo/salto al pulsar "📤 REENVIAR A MIS ALUMNOS": mismo
//                motivo ya conocido de otros fixes (v3.72/v3.73 más abajo en este
//                changelog) -- el botón cerraba el modal de detalle de la sesión
//                (con su propio fundido de salida) en el mismo instante en que se
//                abría el generador (con su propio fundido de entrada), dos
//                animaciones independientes solapándose. Ahora calendar.js ya no
//                cierra el detalle antes de llamar a reenviarSesionDelPlan();
//                session-invites.js marca un flag de un solo uso (_abrirSinFade)
//                que hace que _renderPaso1() pinte el generador opaco desde el
//                primer instante (sin los 0.2s de fundido de _crearOverlayModal) y,
//                con el overlay nuevo ya tapándolo del todo, cierra entonces sí el
//                detalle de la sesión -- sin ningún frame en el que se vea el
//                cambio.
// Versión: 4.43 - Bump de caché (v445 -> v446): session-invites.js, calendar.js --
//                petición del usuario: un entrenador que recibe una sesión de su
//                propio entrenador (plan 'personalizado') puede ahora reenviarla tal
//                cual a sus propios alumnos. Nuevo botón "📤 REENVIAR A MIS ALUMNOS"
//                en el detalle de sesión del calendario (calendar.js,
//                abrirDetalleSesion; visible solo si AppState.isTrainer y el plan
//                actual es 'personalizado'), que llama a la nueva
//                SessionInvites.reenviarSesionDelPlan(sesion): reutiliza
//                _prepararEditableDesdeSesion (la misma conversión que ya usa
//                editarSesionDelPlan) y entra al compositor por el flujo normal --
//                elegir día(s) nuevos y destinatarios de cero, de la propia lista de
//                alumnosAceptados (nunca los del entrenador superior) -- en vez de
//                quedarse fijado al día en que la recibió.
// Versión: 4.42 - Bump de caché (v444 -> v445): guia.html -- "Marcar sesiones" explica el
//                modal único CONFIRMAR / EDITAR EN PROFUNDIDAD y cómo cuentan los km de
//                las carreras extra.
// Versión: 4.41 - Bump de caché (v443 -> v444): calendar.js v2.70, session-invites.js v15.3 --
//                modal único CONFIRMAR / EDITAR EN PROFUNDIDAD; el reparto de km ya no
//                deja recuperación/extra a 0 y la distancia sugerida cuenta la recuperación.
// Versión: 4.40 - Bump de caché (v442 -> v443): calendar.js, session-invites.js --
//                al marcar una sesión como realizada sale EDITAR SESIÓN / CONFIRMAR;
//                los km de la carrera extra ya no salen a 0 (reparto por ritmo de zona).
// Versión: 4.39 - Bump de caché (v438 -> v439): auth.js, calendar.js,
//                profile.js, index.html -- petición del usuario, en tres
//                partes. (1) Se quita el ✨ del modal de premium y, de paso,
//                el resto de emojis decorativos de ese modal (🔒, 📋 y los
//                iconos de cada fila): tono más serio. (2) Auth.
//                showPremiumBenefits(origen) deja de ser un texto genérico
//                y explica según desde dónde se abre: 'perfil' -- Standard:
//                "tu suscripción actual es Standard", lo que incluye y "si
//                actualizas a Premium ganarás..."; Premium: "eres Premium y
//                con ello tienes...", con nota si es por ser entrenador y
//                sin contacto de Instagram --; 'calendario' (pulsar una
//                sesión), 'proxima-sesion' (tarjeta del Dashboard),
//                'nuevo-plan' (+ NUEVO PLAN y generar plan) y 'borrar-plan'
//                tienen cada uno su texto y destacan primero la función
//                que se acaba de intentar usar. Un usuario que ya es
//                premium ve siempre la versión "eres Premium", vengas de
//                donde vengas. La píldora del perfil lee ahora
//                AppState.isPremium (no userData.premium) para no
//                contradecirse con el modal que abre. (3) Modal de
//                novedades actualizado de septiembre a octubre (contenido
//                sacado de los cambios reales desde v413) y su
//                identificador RI5_VERSION_NOVEDADES sube a 'ri5-v439' para
//                que vuelva a mostrarse a quien ya vio el de septiembre.
//                Además, la precarga del SW (install) pide ahora cada archivo con
//                cache:'reload' en vez de cache.addAll(), para que la caché nueva
//                nunca se llene con copias viejas de la caché HTTP del hosting.
// Versión: 4.38 - Bump de caché (v437 -> v438): auth.js, profile.js --
//                petición del usuario: el modal de Auth.showPremiumBenefits
//                decía siempre "🔒 Esta es una función premium. Hazte
//                premium..." arriba del todo, aunque se abriera desde la
//                píldora STANDARD/PREMIUM del perfil -- y ahí no tiene
//                sentido, porque consultar tu plan no es chocar con
//                ninguna función bloqueada. Ahora la función acepta un
//                origen ('muro', por defecto, o 'perfil') y solo dice
//                "esto es una función premium" cuando se abre de verdad
//                desde un muro (día de calendario, "+ NUEVO PLAN",
//                tarjeta "Próxima sesión"); desde el perfil dice "📋 Esta
//                es la diferencia entre los dos planes de RI5" (o, si ya
//                eres premium, "✨ Este es tu plan: Premium. Esto es lo
//                que incluye:"). La comparativa Standard/Premium de
//                debajo y el CTA de contacto (oculto si ya eres premium)
//                se mantienen igual, solo cambia el aviso de arriba.
// Versión: 4.37 - Bump de caché (v436 -> v437): calendar.js, auth.js,
//                index.html, profile.js -- dos peticiones seguidas del
//                usuario sobre la pantalla "NECESITAS PREMIUM" del
//                calendario (con su ⭐ dentro de un círculo rojo en la
//                captura) que quedaron sin su propio bump de caché hasta
//                ahora: (1) mostrarCalendario() y
//                mostrarUltimoPlanGuardado() ya NO sustituyen la rejilla
//                entera por una pantalla de "sin acceso" cuando
//                _puedeVerPlanActual() da negativo -- eso se ha
//                eliminado (_renderizarCalendarioSinAcceso ya no
//                existe), junto con el ⭐ que llevaba dentro. El
//                calendario y las sesiones se ven siempre, como antes de
//                esa protección; el control de acceso queda solo en
//                abrirDetalleSesion() (comprobado en el momento del
//                clic, con el AppState.isPremium más reciente -- así que
//                si el usuario se hace premium o le hacen entrenador con
//                la app abierta, no hace falta recargar nada, el
//                calendario ya se pintaba entero). (2) El modal premium
//                (Auth.showPremiumBenefits) ya no es un texto fijo de
//                venta: genera su título y su contenido según
//                AppState.isPremium, con una comparativa real de qué
//                incluye STANDARD y qué añade PREMIUM (calculadora de
//                zonas 3/mes vs ilimitada, generar planes propios,
//                historial de planes, soporte prioritario...) y sin el
//                aviso "hazte premium" ni el contacto de Instagram
//                cuando el usuario ya es premium o entrenador -- no
//                tenía sentido venderle premium a quien ya lo tiene. La
//                píldora "STANDARD/PREMIUM" del perfil (profile.js) abre
//                ahora este modal en los dos estados, no solo en
//                STANDARD. De paso, se quita el ⭐ de los dos avisos de
//                respaldo que se mostraban si Auth.showPremiumBenefits
//                no estuviera disponible.
// Versión: 4.36 - Bump de caché (v435 -> v436): app.js, profile.js,
//                index.html -- petición del usuario: (1) un entrenador
//                es premium por defecto, sin necesitar el campo
//                `premium` a true en Firestore. AppState.isPremium
//                ahora es (userData.premium || isTrainer), tanto al
//                iniciar sesión (setCurrentUser) como en tiempo real (si
//                el admin asciende a alguien mientras tiene la sesión
//                abierta). puedeVerDetalleSesion() y
//                verificarExpiracionPremium() tienen su propio bypass
//                por isTrainer, porque exigían además premiumExpiryDate
//                (fecha de caducidad), que un entrenador nunca tiene --
//                sin ese bypass seguía sin poder ver su propio
//                calendario/plan pese a isPremium=true. La píldora
//                "PREMIUM/STANDARD" del perfil (profile.js) refleja lo
//                mismo. (2) La tarjeta "Próxima sesión" del Dashboard,
//                que desde el v4.35 se quedaba muda (sin onclick) para
//                un usuario estándar bloqueado, ahora abre el modal
//                premium al pulsarla cuando el motivo del bloqueo es
//                premium (si es "sin entrenador activo" sigue sin abrir
//                nada, igual que en el resto de la app). (3) El propio
//                modal premium (compartido por todos los puntos de
//                entrada: un día del calendario, "+ NUEVO PLAN", la
//                píldora del perfil y ahora también esta tarjeta) no
//                decía en ningún sitio que haciéndose premium la
//                función bloqueada pasaría a funcionar -- se añade el
//                aviso "🔒 Esta es una función premium. Hazte premium y
//                podrás usarla al instante." antes de la lista de
//                beneficios.
// Versión: 4.35 - Bump de caché (v429 -> v430): index.html, calendar.js --
//                petición del usuario, dos fugas que se saltaban por
//                completo el control de acceso de la pestaña Plan: (1) la
//                tarjeta "Próxima sesión" del Dashboard leía el plan
//                directamente de Firestore y pintaba nombre/fecha/
//                duración sin pasar por ningún control -- un usuario
//                estándar sin entrenador (o con premium caducado) seguía
//                viendo ahí el detalle de un plan al que ya no debía
//                tener acceso, y al tocar la tarjeta se abría el modal
//                completo (abrirModalDetalleSesion) saltándose el
//                bloqueo de la pestaña Plan por completo. Ahora reutiliza
//                PlanGenerator._puedeVerPlanActual y muestra "🔒
//                Necesitas un entrenador activo" o "🔒 Función premium"
//                según el motivo, sin tarjeta clicable. La ficha de
//                progreso del plan tampoco se pinta ya en ese caso. (2)
//                El aviso al pulsar una sesión (abrirDetalleSesion) abría
//                siempre el modal genérico de premium, incluso cuando el
//                motivo era "sin entrenador" -- inconsistente con la
//                pantalla del calendario, que ya no empuja premium en ese
//                caso. Ahora usa el mismo criterio en los dos sitios.
// Versión: 4.34 - Bump de caché (v428 -> v429): calendar.js -- petición
//                del usuario: la pantalla "sin acceso" (v4.33) ofrecía el
//                botón de premium también en el caso "sin entrenador
//                activo", donde no es el camino natural para recuperar
//                el acceso (lo natural, y gratis, es conseguir otro
//                entrenador) -- sonaba a venderle premium donde no
//                tocaba. Ahora ese botón solo aparece cuando el motivo
//                real es premium; para "sin entrenador" solo queda el
//                texto explicando cómo se recupera el acceso.
// Versión: 4.33 - Bump de caché (v427 -> v428): calendar.js -- petición
//                del usuario, control de acceso a la pestaña Plan: un
//                atleta gratuito con un plan 'personalizado' (asignado
//                por un entrenador) seguía viéndolo y pudiendo añadirse
//                sesiones con el botón "+" aunque hubiera dejado de tener
//                entrenador -- la única comprobación que existía
//                (abrirDetalleSesion) miraba solo si el plan estaba
//                marcado 'personalizado', nunca si el entrenador seguía
//                activo, y la rejilla del calendario en sí
//                (mostrarCalendario/mostrarUltimoPlanGuardado) no tenía
//                ninguna comprobación. Se añade _puedeVerPlanActual()
//                central: premium vigente -> siempre; personalizado sin
//                premium -> solo con al menos un entrenador activo ahora
//                mismo (entrenadoresAceptados, da igual cuál, puede
//                haber cambiado de entrenador); autogenerado sin premium
//                -> nunca (de paso, arregla el mismo fallo para quien
//                generó su plan siendo premium y luego le caducó). Se
//                aplica en mostrarCalendario() (con red de seguridad para
//                cualquier llamador futuro), mostrarUltimoPlanGuardado()
//                y abrirDetalleSesion(), con una pantalla de "sin acceso"
//                dentro del propio calendario en vez de dejarlo vacío sin
//                explicación.
// Versión: 4.32 - Bump de caché (v426 -> v427): calendar.js -- petición
//                del usuario: confianzaContinuidad (v4.31) medía "¿ha
//                entrenado en general?", mezclando en el mismo TSS un
//                rodaje corto y una tirada larga -- alguien con solo
//                rodajes suaves de 30' podía salir con confianza alta sin
//                haber corrido nunca más de 10 km recientemente. Se añade
//                _evaluarTiradaLargaReciente(): busca en los últimos 90
//                días (una tirada larga es semanal, 28 días se quedaban
//                cortos) la última sesión real con trainingType==='largo',
//                y da una confianza según cuánto duró frente al techo de
//                la semana 1 de este plan y cuánto hace de eso (decae de
//                1.0 a los 14 días hasta 0 a los 60). Se combina con la
//                confianza general por el MÍNIMO de las dos -- ninguna
//                tapa a la otra.
// Versión: 4.31 - Bump de caché (v425 -> v426): calendar.js -- petición
//                del usuario: la rampa de las 3 primeras semanas (v4.30)
//                se aplicaba igual a todo el mundo en la semana 1, fuera
//                su primer plan o el cuarto seguido. Se añade
//                "confianzaContinuidad" (0-1), calculada con datos que la
//                app ya obtiene para el ajuste por ACWR (carga aguda:
//                crónica de los últimos 28 días, reutilizando la misma
//                lectura, sin consultas nuevas): cuantos más días con
//                entreno real registrado recientemente (satura en 20 de
//                28), menos se suaviza la primera tirada, hasta
//                desaparecer del todo si ya tiene base sólida -- y si el
//                ACWR muestra que la carga reciente se ha desplomado
//                frente a la crónica (< 0.8, señal de parón aunque
//                hubiera base antes), esa confianza se recorta al 40%:
//                la rampa sigue protegiendo casi entera. No mira si
//                existe un plan anterior en la base de datos, sino la
//                forma física real y reciente del atleta.
// Versión: 4.30 - Bump de caché (v424 -> v425): calendar.js -- petición
//                del usuario, ajuste a la rampa del bump anterior (v4.29):
//                aquella versión ponía un TOPE FIJO en minutos (75'/95'/
//                115') para las 3 primeras semanas del plan. El usuario
//                señaló, con razón, que un tope fijo aplana la variación
//                real: si el cálculo natural de varias semanas o de
//                planes distintos (principiante vs avanzado, poco vs
//                mucho volumen) ya superaba ese número, todas acababan
//                exactamente en el mismo tope. Se sustituye por un FACTOR
//                proporcional sobre lo ya calculado (55%/70%/85% de lo
//                natural para semana 1/2/3), y se deja un techo de
//                seguridad más generoso (100'/120'/140') aparte, solo
//                como red para casos extremos, no como objetivo.
// Versión: 4.29 - Bump de caché (v423 -> v424): calendar.js -- petición
//                del usuario: el techo de la tirada larga (getMaximosPorTipo)
//                solo dependía de la FASE del plan (BASE/CONSTRUCCIÓN/...),
//                no de la semana GLOBAL -- la semana 1 de BASE tenía el
//                mismo techo que la última semana de BASE. Para maratón +
//                avanzado eso permitía una primera tirada larga de
//                ~150-165' (30+ km) a los pocos días de empezar el plan.
//                Se añade una rampa real por semana global (independiente
//                del nivel/fase): semana 1 → máx 75', semana 2 → máx 95',
//                semana 3 → máx 115'; desde la semana 4 ya manda solo el
//                techo normal de la fase. Se aplica en los dos sitios
//                donde se podía superar: al calcular minutosPorTipo.largo
//                y otra vez al final, porque _calcularDuracionLargoFinal()
//                podía alargarla para que siguiera siendo la sesión más
//                larga de la semana.
// Versión: 4.28 - Bump de caché (v422 -> v423): index.html, profile.js --
//                petición del usuario: marcha atrás del lápiz añadido en
//                el bump anterior -- se quita de los dos sitios (botón
//                "Cambiar" de Perfil y badge de zapatilla del Dashboard).
//                El click para cambiar de zapatilla sigue funcionando
//                igual en ambos, solo cambia el icono visible.
// Versión: 4.27 - Bump de caché (v421 -> v422): profile.js -- petición
//                del usuario: el botón "👟 Cambiar" del modal de
//                zapatilla en Perfil no tenía el lápiz que sí se añadió
//                al tocable del Dashboard. Ahora dice "👟 Cambiar ✏️",
//                igual en los dos sitios.
// Versión: 4.26 - Bump de caché (v420 -> v421): index.html -- petición
//                del usuario: en el Dashboard, la foto de perfil y la
//                zapatilla actual ahora son tocables y abren su cambio
//                directamente desde ahí (antes solo se podía desde
//                Perfil). La foto abre el mismo selector de imagen que
//                el botón "Cambiar foto" de Perfil
//                (Profile.seleccionarFoto), con un distintivo de cámara
//                en la esquina para que se note que es tocable -- se
//                añade también dentro del bloque que repinta el avatar
//                con la <img> real (avatarEl.innerHTML), que si no lo
//                borraría en cuanto cargase la foto. La zapatilla abre
//                el mismo modal "CAMBIAR ZAPATILLA" de Perfil
//                (Profile._mostrarModalCambiarZapatilla), con un lápiz
//                pequeño junto al nombre.
// Versión: 4.25 - Bump de caché (v419 -> v420): session-invites.js --
//                petición del usuario, Paso 3 (elegir destinatarios) al
//                enviar sesiones/packs: dos fixes en la selección por
//                grupos + individual. (1) _toggleUsuario() (marcar/
//                desmarcar a mano) nunca volvía a pintar las tarjetas de
//                grupos -- si ese usuario pertenecía a un grupo, la
//                tarjeta se quedaba con el color de la última vez que se
//                tocó un grupo directamente, sin reflejar los cambios
//                hechos a mano. Esto es lo que se sentía como "pulso el
//                grupo varias veces y no desmarca": el grupo parecía
//                seguir marcado (dorado a la vista) pero por dentro ya
//                no estaba "100% marcado" de verdad, así que un click
//                volvía a seleccionar en vez de deseleccionar. Ahora
//                _toggleUsuario() también llama a _renderizarGrupos().
//                (2) Si dos grupos comparten algún miembro y ambos
//                acaban marcados por completo, desmarcar UNO de los dos
//                quitaba también a los miembros compartidos, rompiendo
//                el otro grupo sin haberlo tocado. Ahora, al desmarcar
//                un grupo, un miembro compartido solo se quita si NINGÚN
//                otro grupo actualmente completo lo necesita.
// Versión: 4.24 - Bump de caché (v418 -> v419): app.js -- petición del
//                usuario, panel admin: el botón de cada entrenador solo
//                mostraba el límite de atletas (maxAlumnos), nunca
//                cuántos tenía YA aceptados de ese límite. Ahora muestra
//                "actuales/límite" (p.ej. "🎯 ENTRENADOR (3/5)"), tanto
//                en el listado como al guardar cambios desde el modal de
//                gestión de entrenador.
// Versión: 4.23 - Bump de caché (v417 -> v418): index.html, app.js,
//                profile.js, wall.js -- notificación de "me gusta" en
//                Comunidad, ronda de fixes: (1) index.html ya trae
//                irANotificacionDeLike() (decide Muro si la tarjeta sigue
//                en sus 24h, o Perfil si no), pero dependía de que
//                AppState.entriesConLikesNuevos[0] fuera un objeto
//                {id, ts} -- app.js seguía guardando solo el id (string),
//                así que entrada.id daba undefined y la función no
//                navegaba nunca. Ahora app.js guarda el objeto completo.
//                (2) El puntito rojo de "me gusta sin leer"
//                (.like-new-dot) solo se pintaba en las tarjetas del
//                Muro -- profile.js, en "Mis últimos entrenamientos",
//                nunca lo calculaba ni lo mostraba. Se añade el mismo
//                cálculo y marcado (creación + actualización en vivo).
//                (3) wall.js pasa de querySelector a querySelectorAll al
//                quitar ese punto al marcar como leído -- si la misma
//                entrada está montada a la vez en Muro y Perfil, antes
//                solo se limpiaba la primera que encontraba.
// Versión: 4.22 - Bump de caché (v416 -> v417): app.js, session-invites.js --
//                petición del usuario: dos actualizaciones de rol/vínculo
//                que se quedaban a medias sin recargar la app.
//                (1) Cuando un atleta acepta la invitación de un
//                entrenador, "Mis alumnos" ya se refrescaba solo en
//                tiempo real, pero la lista de destinatarios de "Generar
//                sesión" (SessionInvites._usuariosTodos) se quedaba
//                cacheada desde la primera vez que se abría -- el nuevo
//                alumno no aparecía ahí hasta recargar. Nuevo método
//                SessionInvites.invalidarCacheUsuarios(), enganchado al
//                mismo listener de alumnosAceptados que ya refresca "Mis
//                alumnos" (app.js::iniciarListeners).
//                (2) Cuando un admin hace entrenador a alguien con la
//                sesión ya abierta, la píldora "Entrenador" del perfil
//                cambiaba, pero la pestaña "🎯 Entrenador" (calculada una
//                sola vez al hacer login) se quedaba oculta hasta
//                recargar o volver a entrar. Esa lógica se extrae a
//                AppState.actualizarVisibilidadPestanaEntrenador() y se
//                vuelve a evaluar en caliente en cuanto isAdmin/isTrainer
//                cambian de verdad en el propio documento -- repintando
//                también el perfil si esa subpestaña está abierta en ese
//                momento, para que píldora y pestaña cambien a la vez.
// Versión: 4.21 - Bump de caché (v415 -> v416): index.html, friends.js,
//                storage.js -- petición del usuario: se quita el botón
//                "Entrenadores" (filtro dedicado) de Amigos → Buscar, tras
//                borrarse el índice compuesto de Firestore que lo
//                sustentaba (isTrainer + username). Ya no hace falta: la
//                píldora "Entrenador" junto al nombre (ver v4.17) permite
//                identificarlos directamente en la lista normal al
//                buscar por nombre. Se retira también el código que solo
//                existía para ese modo -- Storage.getAllTrainers (ya sin
//                ningún llamante, y apuntaba al índice borrado),
//                Friends.toggleFiltroEntrenadores, la rama 'entrenadores'
//                en _cargarPaginaUsuarios/_aplicarModoBusqueda/
//                _renderExplorarUsuarios, y el CSS .filtro-entrenadores-
//                btn -- para no dejar código muerto apuntando a un
//                índice que ya no existe.
// Versión: 4.20 - Bump de caché (v414 -> v415): friends.js -- FIX real
//                del bug reportado ("no aparecen los entrenadores" tras
//                crear el índice): no era el índice, era que
//                _renderExplorarUsuarios oculta a los amigos a propósito
//                (para el modo "explorar" normal, donde el objetivo es
//                encontrar gente nueva). En modo "entrenadores" ese
//                filtro descartaba de la lista a cualquier entrenador
//                con el que ya se fuera amigo -- el caso más probable en
//                una unidad pequeña. Ahora en modo "entrenadores" no se
//                ocultan los amigos, y si ya lo eres se ofrece
//                "💬 CONTACTAR" en vez de "➕ Agregar".
// Versión: 4.19 - Bump de caché (v413 -> v414): index.html, friends.js --
//                petición del usuario: el filtro "solo entrenadores" de
//                Amigos → Buscar deja de ser un checkbox+label; ahora es
//                un botón entero ("Entrenadores") que se pulsa como tal y
//                queda encendido en dorado (clase .filtro-entrenadores-
//                btn.active) mientras el filtro está activo.
// Versión: 4.18 - Bump de caché (v412 -> v413): index.html -- petición
//                del usuario: contenido del modal "Novedades de esta
//                versión" renovado por completo (llevaba desde ri5-v326
//                sin tocarse, anunciando cosas ya antiguas). Ahora
//                anuncia: permiso del atleta para tener entrenador,
//                envío a grupos de atletas, buscador de entrenadores en
//                la app + botón de contacto, récords reales por
//                distancia, tienda colaboradora, y el bloqueo de marcar
//                sesiones de otro día. RI5_VERSION_NOVEDADES actualizado
//                a 'ri5-v413' para que vuelva a salir aunque ya se
//                hubiera visto la versión anterior del modal.
// Versión: 4.17 - Bump de caché (v411 -> v412): storage.js, friends.js,
//                index.html, profile.js -- petición del usuario: ahora
//                se puede buscar entrenadores dentro de la app. Nueva
//                píldora "Entrenador" (clase .badge-entrenador) junto al
//                nombre de usuario en: perfil propio y de otros (modal de
//                amigo), Buscar/Explorar usuarios, Mis Amigos, y
//                Solicitudes de amistad. En Amigos → Buscar hay un nuevo
//                checkbox "Ver solo entrenadores" que pagina con la
//                nueva Storage.getAllTrainers (where isTrainer==true +
//                orderBy username -- puede pedir crear un índice
//                compuesto en Firestore la primera vez, con mensaje claro
//                en pantalla si pasa). Además, al abrir el perfil de un
//                entrenador con el que ya eres amigo, aparece un botón
//                "💬 CONTACTAR" (reutiliza el chat ya existente entre
//                amigos) para poder pedirle que te entrene. No se tocó
//                el Muro (wall.js): los posts guardan una foto fija del
//                autor en el momento de publicarse y no incluyen
//                isTrainer, así que mostrarlo ahí requeriría el mismo
//                mecanismo de nivel en vivo que ya usa el Muro para el
//                nivel (_obtenerNivelesConCache) -- pendiente si se
//                quiere en el futuro.
// Versión: 4.16 - Bump de caché (v410 -> v411): guia.html -- se reescribe
//                la frase de la tarjeta "🔢 Límite de atletas" (v4.15)
//                para dejar claro que el límite corresponde a paquetes de
//                pago concretos: desde 10€, para 5, 10, 20 o 50 atletas.
// Versión: 4.15 - Bump de caché (v409 -> v410): guia.html -- se añade a
//                "Modo entrenador" la tarjeta "🔢 Límite de atletas",
//                explicando el límite máximo que un admin puede poner a
//                un entrenador (ver changelog v4.13): el recuento "X / Y
//                atletas", que el botón "Invitar" desaparece al llegar al
//                límite y el aviso "🔒 Límite alcanzado" que lo sustituye.
// Versión: 4.14 - Bump de caché (v408 -> v409): app.js, profile.js,
//                guia.html -- petición del usuario: renombrado de cara al
//                usuario el plan "GRATIS" a "STANDARD" (badge del panel
//                admin en app.js, "Plan" del perfil en profile.js, y las
//                2 menciones de la guía en guia.html). Solo texto/UI: el
//                campo interno sigue siendo el booleano `premium` de
//                siempre, no cambia ninguna lógica ni nombre de campo.
// Versión: 4.13 - Bump de caché (v407 -> v408): app.js, friends.js,
//                storage.js, index.html -- petición del usuario: límite
//                de atletas por entrenador. El admin, al hacer entrenador
//                a alguien (o editar uno que ya lo es) desde un nuevo
//                modal "ENTRENADOR" (mismo patrón que el de PREMIUM),
//                puede fijar cuántos atletas puede tener aceptados como
//                máximo (campo maxAlumnos en su doc de usuario; vacío =
//                sin límite). Al llegar a ese número de atletas YA
//                ACEPTADOS: en el panel "Mis alumnos" del entrenador se
//                ve el recuento "X / Y atletas" (en rojo si está al
//                límite) y el botón "INVITAR" de los amigos restantes se
//                sustituye por un aviso "🔒 Límite alcanzado" -- ya no se
//                puede enviar ninguna invitación más. Comprobación
//                también en friends.js (invitarAlumno, por si la caché
//                del panel estuviera desactualizada) y en
//                storage.js/sendTrainerRequest (por si se llega hasta ahí
//                por otra vía), igual que el resto de límites de la app.
// Versión: 4.12 - Bump de caché (v406 -> v407): calendar.js -- FIX pedido
//                por el usuario sobre el aviso de sesión bloqueada por
//                fecha (v4.11): el cuadrado del checkbox "Marcar como
//                realizada" ya no se muestra (disabled) cuando la sesión
//                es de un día pasado o futuro -- se oculta por completo
//                (checkbox.style.display = 'none'), quedando solo visible
//                el texto de aviso. Ese texto ("🔒 Sesión futura: todavía
//                no se puede marcar" / "🔒 Sesión pasada: ya no se puede
//                marcar") se pinta ahora en rojo (#e74c3c) para que se
//                entienda a simple vista por qué está bloqueada. Cuando la
//                sesión sí se puede marcar (es hoy, o ya estaba marcada y
//                se permite desmarcar), el checkbox vuelve a mostrarse y
//                el texto recupera su color normal.
// Versión: 4.11 - Bump de caché (v405 -> v406): calendar.js v2.74 --
//                nueva redacción (sin emoji de reloj, más directa) para
//                el aviso de sesión bloqueada por fecha, y el botón
//                "INICIAR SESIÓN CON GPS" pasa a desactivarse con el
//                mismo criterio que la casilla "Marcar como realizada"
//                (día distinto de hoy). Ver calendar.js v2.74.
// Versión: 4.10 - Bump de caché (v404 -> v405): calendar.js -- se amplía
//                el FIX de v4.09: ya no basta con que la sesión no sea de
//                un día PASADO, tampoco puede ser de un día FUTURO. Solo
//                se puede marcar como realizada la sesión programada para
//                HOY. Mismo criterio en los dos sitios ya tocados en v4.09
//                (_marcarSesionRealizadaInterno y el checkbox del modal de
//                abrirDetalleSesion), con su mensaje/etiqueta adaptados
//                según sea un día anterior o uno futuro. Desmarcar sigue
//                permitido siempre, sea del día que sea.
// Versión: 4.09 - Bump de caché (v403 -> v404): calendar.js -- FIX pedido
//                por el usuario: ya no se puede marcar como realizada una
//                sesión de un día YA PASADO (se estaba viendo gente que
//                entraba el viernes y marcaba de golpe las sesiones del
//                miércoles, jueves y viernes). Bloqueado en dos sitios:
//                (1) _marcarSesionRealizadaInterno() rechaza el marcado en
//                el propio backend/Firestore si la fecha de la sesión es
//                anterior a hoy (desmarcar una sesión pasada SÍ sigue
//                permitido, para poder corregir un marcado por error).
//                (2) abrirDetalleSesion() deshabilita el checkbox "Marcar
//                como realizada" en el modal cuando el día ya pasó y aún
//                no estaba marcada, con una etiqueta explicativa, para que
//                no haga falta llegar a intentarlo para enterarse.
// Versión: 4.08 - Bump de caché (-> v401): segunda ronda de revisión de
//                lecturas duplicadas a Firestore, cinco archivos.
//                (1) profile.js v10.13: cargarPerfil() ya no relee
//                gamification vía Gamification.getCurrentShoe() (reutiliza
//                gamificationData.currentShoe, ya leído antes) ni repite
//                el chequeo de amigos huérfanos con su propio bucle
//                (delega en Friends._limpiarAmigosHuérfanos). (2) friends.js
//                v3.60: _limpiarAmigosHuérfanos() deduplica la promesa en
//                vuelo por uid, para cuando profile.js y este módulo la
//                piden casi a la vez. (3) app.js v4.66: precargarDatos()
//                ya no lanza una segunda carga completa de perfil en
//                paralelo con la que auth.js ya hace justo después en
//                todo login/restauración de sesión; y el listener de
//                'conversations' fusiona el comportamiento que index.html
//                duplicaba, evitando disparar Chat.updateUnreadBadge()
//                (consulta N+1) dos veces por cada mensaje. (4) index.html:
//                eliminado ese listener duplicado de 'conversations' (ver
//                app.js v4.66) y el dashboard ya no relee gamification vía
//                Gamification.getCurrentShoe() (reutiliza gam.currentShoe,
//                ya leído antes). (5) sponsors.js v1.14:
//                comprobarUmbralZapatilla() ya no relee el documento de
//                gamification dos veces (una vía getCurrentShoe, otra con
//                un ref.get() suelto). Ningún cambio de comportamiento
//                visible; solo menos lecturas por login, por sesión
//                marcada y por mensaje de chat. Ver profile.js v10.13,
//                friends.js v3.60, app.js v4.66, sponsors.js v1.14 e
//                index.html.
// Versión: 4.07 - Bump de caché (-> v400): ronda de revisión de lecturas
//                duplicadas a Firestore, tres archivos. (1) friends.js
//                v3.59: cargarListaAmigos()/cargarPanelAlumnos() dejan
//                de leer cada amigo dos veces (una en
//                _limpiarAmigosHuérfanos, descartada, y otra después) --
//                ahora se reutiliza el documento que ya se había traído.
//                (2) storage.js v3.32: getAdminUid() se cachea en
//                memoria -- antes se repetía en cada mensaje de soporte
//                y una vez por destinatario dentro de un mismo broadcast.
//                (3) calendar.js v2.73: calcularCargaEntrenamiento
//                (ventana 120) y calcularFormaFisica (ventana 200) ya
//                no leen por separado el mismo histórico de globalFeed
//                (se disparan siempre juntas al guardar/deshacer una
//                sesión) -- ahora comparten una única lectura cacheada
//                (PlanGenerator._obtenerHistorialGlobalFeed), invalidada
//                justo cuando el historial cambia de verdad. Ver
//                friends.js v3.59, storage.js v3.32, calendar.js v2.73.
// Versión: 4.06 - Bump de caché (-> v396): sponsors.js v1.9 -- panel de
//                admin de tiendas: mismo patrón de precarga+caché que ya
//                usan otras listas de la app (historial de sesiones
//                enviadas, explorar usuarios). Antes, abrir Administración
//                > Tienda volvía a pedir la lista entera a Firestore cada
//                vez, con un "Cargando..." de por medio. Ahora se
//                precarga sola en segundo plano en cuanto la app está
//                lista (evento 'ri5:appready') y, si eso ya pasó, la
//                pestaña aparece directa sin carga -- solo se vuelve a
//                pedir a Firestore de verdad cuando hay un cambio real
//                (crear/editar/eliminar una tienda). Ver sponsors.js v1.9.
// Versión: 4.05 - Bump de caché (-> v395): sponsors.js v1.8 -- botones
//                EDITAR/ELIMINAR más pequeños, más contraste en el
//                borde/fondo de la tarjeta activa (mejor visibilidad en
//                modo oscuro) y quitada la insignia ✓ de la esquina de
//                la foto (redundante, la tarjeta entera ya marca el
//                estado). Ver sponsors.js v1.8.
// Versión: 4.04 - Bump de caché (-> v394): sponsors.js v1.7 -- editar y
//                eliminar pasan a flex:1 (mismo ancho exacto cada uno,
//                antes dependía de la longitud del texto) y el contador
//                de clics pierde el emoji 👆. En index.html: sección
//                renombrada de "TIENDAS PATROCINADORAS" a "TIENDAS
//                COLABORADORAS"; en el modal de alta/edición se quita el
//                botón de texto "Elegir foto de la tienda" (la imagen ya
//                era clicable, ahora es la única forma de cambiarla) y
//                se reducen ligeramente los márgenes para que quepa sin
//                scroll. Ver sponsors.js v1.7 e index.html.
// Versión: 4.03 - Bump de caché (-> v393): sponsors.js v1.6 -- revertido
//                el rediseño v1.5 del panel de admin (chips + píldora de
//                estado separada) a la base anterior v1.4, con los
//                cambios pedidos sobre esa base: foto más grande (64px),
//                insignia ✓ más pequeña, nombre completo sin truncar,
//                clics debajo de la foto, editar/eliminar como botones
//                de borde simple sin emoji, toggle activar/desactivar
//                instantáneo (sin recarga ni "Cargando..."), y color de
//                nivel de gamificación del propio admin para la tarjeta
//                activa en vez de verde fijo. Ver sponsors.js v1.6.
// Versión: 4.02 - Bump de caché (-> v392): sponsors.js v1.5 -- rediseño
//                visual de la tarjeta de tienda en el panel de admin, a
//                petición del usuario sobre una captura con anotaciones:
//                más sombra/radio, píldora de estado (punto + texto) de
//                vuelta en la esquina superior derecha de la cabecera,
//                insignia de clics con icono en circulito, y botones de
//                acción como chips rellenos (EDITAR dorado sin emoji,
//                eliminar en círculo rosado con 🗑️). Ver sponsors.js v1.5.
// Versión: 4.01 - Bump de caché (-> v391): sponsors.js v1.4 -- en el
//                panel de admin de patrocinadores, los clics pasan a
//                mostrarse como una pequeña insignia redondeada en vez
//                de texto suelto, y el botón "editar" pierde el emoji
//                de lápiz (pasa a texto "EDITAR"). Ver sponsors.js v1.4.
// Versión: 4.00 - Bump de caché (-> v390): sponsors.js v1.3 -- en el
//                panel de admin de patrocinadores se quita el botón
//                "ACTIVA/INACTIVA" (el nombre de la tienda pasa a ocupar
//                todo ese hueco) y la propia foto del colaborador se
//                convierte en el interruptor: un toque sobre ella activa
//                o desactiva la tienda, con un aro + insignia ✓ verde
//                alrededor de la foto y un tinte verde en toda la
//                tarjeta mientras está activa. Ver sponsors.js v1.3.
// Versión: 3.99 - Bump de caché (-> v389): sponsors.js v1.2 -- (1) el
//                botón "✅ ACTIVA / ⛔ INACTIVA" del panel de admin de
//                patrocinadores se sustituye por un punto de color +
//                texto corto ("ACTIVA"/"INACTIVA", sin emoji), con menos
//                padding y font-size, porque con max-width:45% y el
//                emoji podía quedarse con más ancho que el propio nombre
//                de la tienda (flex:1) y cortarlo con "...". (2) la
//                tarjeta del banner del Dashboard lleva ahora un tinte
//                dorado sutil (fondo en gradiente + borde en
//                rgba(192,160,96,...)) para distinguirse del resto de
//                tarjetas de estadísticas del Dashboard, y su
//                descripción pasa de 1 a 2 líneas visibles. Ver
//                sponsors.js v1.2.
// Versión: 3.98 - Bump de caché (-> v388): sponsors.js -- FIX de
//                desbordamiento visual del botón "IR A LA TIENDA" en la
//                tarjeta de tienda patrocinadora del Dashboard. El botón
//                se salía de su contenedor en pantallas estrechas porque
//                tenía flex-shrink:0 y white-space:nowrap, forzando un
//                ancho mínimo excesivo. Ahora se permite que se encoja
//                (flex:0 1 auto; min-width:0) y que su texto se parta en
//                varias líneas (text-align:center; word-break:break-word),
//                además de reducir ligeramente su padding y font-size
//                para que quede más compacto. También se ha ajustado la
//                píldora de descuento y el contenedor flex para que el
//                botón pase a la línea siguiente si no cabe junto al
//                descuento. Ver sponsors.js v1.1.
// Versión: 3.97 - Bump de caché (-> v387): index.html/sponsors.js -- FIX
//                de desbordamiento visual: el botón "IR A LA TIENDA" del
//                banner de tienda en el Dashboard y el toggle "✅ ACTIVA"
//                del panel de administración de tiendas patrocinadoras se
//                salían de su tarjeta en iOS Safari. Causa: ese texto se
//                inyecta por innerHTML (Sponsors._tarjetaHTML /
//                Sponsors.cargarAdminLista) y el proyecto no tenía
//                `-webkit-text-size-adjust:100%` global -- Safari infla
//                automáticamente el tamaño de letra de textos cortos en
//                mayúsculas/negrita que considera "poco legibles",
//                especialmente cuando se insertan dinámicamente, sin
//                respetar el font-size indicado. Fix: regla añadida en
//                html,body de index.html + refuerzo puntual (max-width,
//                box-sizing:border-box, -webkit-text-size-adjust:100%) en
//                los dos botones de sponsors.js. De paso, se añade
//                sponsors.js a PRECACHE_URLS: faltaba en la lista de
//                caché offline desde que se creó el módulo.
// Versión: 3.96 - Bump de caché (-> v381): gamification.js v5.18 -- FIX
//                DE RAÍZ definitivo del tema de la insignia de zona: los
//                7 contadores acumulados (zona 4/5, distancia, sesiones,
//                tipos) ahora se recalculan desde la verdad del
//                historial TAMBIÉN al marcar una sesión (v5.17 solo lo
//                hacía al desmarcar) -- ya no dependen de ningún valor
//                guardado que se pudiera haber desviado. Ver cabecera de
//                gamification.js.
// Versión: 3.95 - Bump de caché (-> v380): gamification.js v5.17 -- FIX
//                de fondo: totalZone4Minutes/totalZone5Minutes (y
//                totalDistance/totalSessions/contadores por tipo) ahora
//                se recalculan desde la verdad del historial completo al
//                desmarcar cualquier sesión, en vez de solo sumar/restar
//                sesión a sesión -- corrige desviaciones acumuladas que
//                antes no tenían forma de autocorregirse. Ver cabecera de
//                gamification.js.
// Versión: 3.94 - Bump de caché (-> v379): index.html -- FIX de fondo
//                reportado por el usuario ("me sale la insignia 60 min en
//                Z4 con el dashboard mostrando solo 40"): el widget
//                "Zonas · últimos 30 días" no contaba los bloques
//                `desglose.extras` (las "🏃 carrera extra" de sesiones de
//                series/tempo, cada una con su propia zona), mientras que
//                calendar.js::_sumarMinutosPorZona (lo que alimenta el
//                acumulado de por vida de las insignias ZONE_4_60/
//                ZONE_5_30) SÍ los contaba desde siempre -- de ahí el
//                desajuste entre lo que se veía en el dashboard y lo que
//                de verdad llevaba acumulado. Ver detalle completo en
//                index.html, dentro de cargarZonasUsadasDashboard().
// Versión: 3.93 - Bump de caché (-> v378): gamification.js v5.16 -- se
//                aclara el texto de las insignias ZONE_4_60/ZONE_5_30
//                (son acumuladas de por vida entre TODAS las sesiones, no
//                de una sola sesión -- ver cabecera de gamification.js).
// Versión: 3.92 - Bump de caché (-> v377): a petición del usuario, ya no
//                se ven los números de portal/vivienda en ningún mapa
//                (mini-mapas del Muro, visor de sesión) -- se limita el
//                zoom automático del encuadre a 16 (ese callejero de
//                OpenStreetMap solo pinta números a partir de cierto
//                zoom). Los nombres de las calles se siguen viendo
//                normal. Ver wall.js v4.17 y gps-track-viewer.js v2.10.
// Versión: 3.91 - Bump de caché (-> v376): wall.js v4.16 -- (1) mini-mapa
//                de las tarjetas pasa de CartoDB (exigía API key, se veía
//                tapado por la marca de agua "API KEY REQUIRED") al mismo
//                OpenStreetMap que ya usan la pantalla de resumen y el
//                visor de sesión; (2) FIX parpadeo al entrar en el Muro
//                (init() ya no tira el listener activo sin condición). Ver
//                cabecera de wall.js para el detalle completo.
// Versión: 3.90 - Bump de caché (-> v375): MARCHA ATRÁS a petición
//                expresa del usuario. Se descarta por completo el intento
//                de que el mapa GPS aparezca solo, sin recargar, en el
//                Muro y en Perfil (v4.17/v4.18 de wall.js, v10.14 de
//                profile.js): cada arreglo de ese intento traía un fallo
//                nuevo (mapa que no aparecía, luego medio mapa pintado,
//                parpadeo...) y el usuario ha pedido volver al
//                comportamiento de antes, que funcionaba bien. wall.js
//                vuelve a v4.15 y profile.js a la versión sin listener en
//                tiempo real para "Mis últimos entrenamientos" (usa un
//                .get() normal cada vez que se abre la pestaña Perfil).
//                Con esto, el mapa de una carrera recién terminada vuelve
//                a necesitar salir y volver a entrar en el Muro/Perfil (o
//                recargar) para verse -- es la limitación que ya existía
//                antes de tocar nada de esto, asumida a propósito.
// Versión: 3.89 - Bump de caché (-> v374): wall.js v4.18 -- FIX "medio
//                mapa sin pintar / parpadeo" que introdujo el propio fix
//                anterior (v4.17): forzar un render() completo en cuanto
//                aparecía el GPS de una sesión destruye y reinicializa
//                TODOS los mini-mapas Leaflet visibles a la vez, y varios
//                mapas midiendo su contenedor a la vez en pleno reflow es
//                lo que causaba que alguno se quedara a medio pintar
//                (se arreglaba solo al girar el móvil porque eso fuerza
//                un resize real). Ahora solo se sustituye el <div> de la
//                tarjeta concreta que acaba de recibir su mapa -- el
//                resto de la lista, y sus mapas ya inicializados, no se
//                tocan. Ver wall.js:_actualizarEntradaConMapaNuevo.
// Versión: 3.88 - Bump de caché (-> v373): wall.js v4.17 y profile.js
//                v10.14 -- FIX "el mapa GPS de una carrera no aparece en
//                el Muro ni en Perfil hasta recargar la página a mano".
//                Al terminar una sesión con GPS, la tarjeta se publica
//                primero SIN datos de GPS y gps-tracker.js le añade
//                hasGPS/trackPoints un instante después con un segundo
//                update() sobre el mismo documento -- los filtros anti-
//                parpadeo de wall.js (v4.16) y profile.js (v10.13) solo
//                comparaban id/likes, así que ese segundo cambio se
//                consideraba "nada que repintar" y el mapa se quedaba sin
//                mostrarse para siempre en esa visita. Ver
//                wall.js:_sonIgualesEntradas y
//                profile.js:_reconciliarMisEntrenamientos.
// Versión: 3.87 - Bump de caché (v369 -> v370): friends.js -- FIX
//                "Explorar usuarios se queda en CARGANDO para siempre":
//                si el canal en tiempo real de Firestore está bloqueado
//                por la red, el listener de la página 1 de "Explorar" no
//                llamaba nunca ni a éxito ni a error, dejando la
//                animación de carga pegada sin fin y sin ningún aviso.
//                Ahora, a los 9s sin respuesta del listener, se hace un
//                .get() de una sola vez como red de seguridad (no
//                depende del canal de streaming). Ver friends.js v3.56,
//                _esperarPrimeraExplorar().
// Versión: 3.86 - Bump de caché (v368 -> v369): storage.js, friends.js,
//                app.js -- (1) FIX de verdad del "no se pudo enviar la
//                invitación" al reinvitar a un alumno tras quitarlo/
//                rechazar/cancelar: sendTrainerRequest y sendFriendRequest
//                ya no reescriben el documento entero con set() (Firestore
//                lo trataba como "update" y la regla solo deja tocar
//                'status' ahí), ahora solo actualizan 'status' cuando el
//                documento ya existe. (2) Panel "Mis alumnos": ya no se ve
//                el texto fijo "Cargando..." ni el parpadeo de aparecer
//                todo de golpe -- ahora usa la misma animación de letras
//                de colores que "Explorar usuarios", con caché en memoria
//                (se repinta al instante si no ha cambiado nada real desde
//                la última vez). Sin este bump, los que ya tuvieran la app
//                instalada seguirían viendo el sw.js viejo serviendo estos
//                3 archivos desde caché y el fallo parecería no arreglado.
// Versión: 3.85 - Bump de caché (v366 -> v367): wall.js, app.js -- el
//                Muro deja de recargarse entero cada vez que se entra en
//                su pestaña. Ahora el listener onSnapshot se abre UNA
//                sola vez por sesión (idempotente, ya no se destruye y
//                reabre en cada visita) y el HTML se pinta en segundo
//                plano nada más iniciar sesión (Wall.precargarMuro(),
//                llamado desde AppState.precargarDatos en app.js) -- así,
//                al abrir la pestaña Muro, la lista ya está puesta desde
//                antes, sin ningún parpadeo ni espera. Además, cada
//                snapshot compara las entradas nuevas con las que ya
//                estaban en pantalla (por id, likeCount y likes.length) y
//                solo repinta el DOM si algo cambió de verdad: una simple
//                reconexión del listener (móvil bloqueado/desbloqueado,
//                cambio de cobertura...) ya no reconstruye el HTML con
//                las mismas tarjetas. El listener se sigue cerrando solo
//                en logout (AppState.detenerListeners en app.js).
//                IMPORTANTE: en app.js hay que (1) quitar la llamada a
//                Wall.detenerListener() de switchTab('muro'), y (2) añadir
//                Wall.precargarMuro() a AppState.precargarDatos(). Si no,
//                este bump por sí solo no arregla el parpadeo.
// Versión: 3.84 - Bump de caché (v365 -> v366): session-invites.js -- el
//                usuario precisó que NO quiere ninguna animación en
//                cascada en "ÚLTIMAS SESIONES CREADAS", NI SIQUIERA la
//                primera vez que se ve en la sesión -- quiere que, al
//                recargar la app o iniciar sesión, la lista quede
//                generada del todo, y que al entrar en la pestaña ya esté
//                puesta sin más. Dos cambios: (1) se quita del todo el
//                `animation:riFadeInUp` con `animation-delay` por fila de
//                las tarjetas del historial (antes solo se evitaba
//                REPETIR la cascada en visitas siguientes, v365, pero la
//                primera seguía animándose). (2) el pintado real del HTML
//                se extrae a `_pintarHistorialDesdeCache()`, y
//                `precargarHistorial()` (llamado al iniciar sesión) ya no
//                se limita a dejar el DATO listo en `_historialCache` --
//                también pinta el contenedor (#adminSesionesEnviadasList
//                es un div fijo del HTML, solo oculto por CSS mientras
//                esa subpestaña no está activa, así que se puede rellenar
//                aunque no se vea todavía). Así, para cuando el usuario
//                abre de verdad la pestaña, mostrarHistorial() no tiene
//                nada que pintar (_historialRenderizado ya está a
//                `true`) -- ni dato que pedir, ni DOM que tocar, ni
//                ninguna animación que reproducir.
// Versión: 3.83 - Bump de caché (v364 -> v365): session-invites.js -- el
//                usuario reportó que, aun con la precarga de v364, el
//                historial de "ÚLTIMAS SESIONES CREADAS" seguía
//                apareciendo en cascada de arriba a abajo cada vez que se
//                entraba en la pestaña. Causa real: la precarga (v364) sí
//                evitaba la consulta repetida a Firestore, pero
//                mostrarHistorial() se seguía llamando (y REPINTANDO
//                entero el DOM, con la animación riFadeInUp con
//                animation-delay por fila) cada vez que se abría la
//                subpestaña "perfil-entrenador" -- el dato ya estaba en
//                caché, pero la cascada visual se repetía igual en cada
//                visita. Fix: nuevo flag `_historialRenderizado`; si el
//                historial ya se pintó una vez y nada lo ha invalidado de
//                verdad desde entonces, mostrarHistorial() no vuelve a
//                tocar el DOM al reabrir la pestaña. El flag se resetea
//                explícitamente solo en los tres sitios que sí cambian el
//                contenido real: enviar una sesión nueva, "cargar más" y
//                eliminar una entrada del historial -- ahí sí se vuelve a
//                pintar (con su cascada, ahora sí justificada porque el
//                contenido ha cambiado de verdad).
// Versión: 3.82 - Bump de caché (v363 -> v364): session-invites.js/app.js
//                -- corrección de rumbo: el pedido original de precarga +
//                caché "como Explorar usuarios" era para el historial de
//                "ÚLTIMAS SESIONES CREADAS" del entrenador/admin (pestaña
//                Crear sesión/Sesiones enviadas), no para "Mis últimos
//                entrenamientos" de profile.js (v3.81, se deja tal cual,
//                sigue siendo una mejora válida por su cuenta). Ese
//                historial ya tenía caché en memoria (_historialCache,
//                v354-355) pero se rellenaba de forma perezosa, la
//                primera vez que se abría la pestaña -- con su esqueleto
//                de tarjetas pulsando si ya había tenido historial antes.
//                Ahora `SessionInvites.precargarHistorial()` se llama en
//                segundo plano nada más iniciar sesión (app.js >
//                precargarDatos, solo para admin/entrenador), así que
//                para cuando de verdad se abre la pestaña las 10 tarjetas
//                ya están listas -- sin esqueleto, sin espera. Se sigue
//                recargando solo cuando de verdad se crea una sesión
//                nueva (_enviarSesiones invalida _historialCache, como ya
//                hacía). Refactor interno: la petición a Firestore se
//                extrae a _cargarHistorialSiHaceFalta() (con deduplicación
//                de la promesa en curso), reutilizada tanto por la
//                precarga como por mostrarHistorial().
// Versión: 3.81 - Bump de caché (v362 -> v363): profile.js/app.js -- "MIS
//                ÚLTIMOS ENTRENAMIENTOS" (pestaña Perfil) dejaba de
//                pedirse con un .get() suelto a Firestore CADA vez que se
//                entraba en la pestaña -- de ahí las tarjetas vacías
//                pintándose y rellenándose un instante después, en cada
//                visita, como ya pasaba con el historial de sesiones
//                creadas del entrenador (v354) antes de arreglarse.
//                Fix, mismo patrón ya usado en "Explorar usuarios"
//                (friends.js v3.53, listener onSnapshot abierto una sola
//                vez por sesión): profile.js ahora abre
//                _iniciarListenerMisEntrenamientos() la primera vez que
//                hace falta (idempotente) y sirve las siguientes visitas
//                al instante desde ese caché en memoria, sin tocar
//                Firestore ni ver ningún parpadeo; en cuanto se completa
//                o borra una sesión de verdad, el propio listener manda
//                el dato nuevo y repinta solo. app.js cierra ese listener
//                en detenerListeners() (logout), igual que ya hacía con
//                el de "Explorar".
// Versión: 3.80 - Bump de caché (v355 -> v356): gps-tracker.js -- FIX
//                RÉCORDS IMPOSIBLES: los récords por tramo (1km/5km/...) 
//                y la velocidad máxima se calculaban sobre el track ya
//                simplificado (Douglas-Peucker) en vez de sobre el track
//                GPS sin decimar, así que huecos de tiempo entre puntos
//                de un tramo recto corrido sin parar se capaban a 8s como
//                si fueran una parada real -- dando récords absurdamente
//                rápidos (ej. un 1km "en 2:40"). Ver gps-tracker.js v5.5.
//                NOTA: el número de "vNNN" de este changelog (v337->v338
//                en la entrada anterior) llevaba tiempo desincronizado
//                del valor real de CACHE_NAME en el código (que ya estaba
//                en v355) -- este bump usa el valor real, no el que
//                seguía el historial de comentarios.
// Versión: 3.79 - Bump de caché (v337 -> v338): guia.html -- en un móvil
//                real, la portada solo ocupaba la mitad de la pantalla
//                (el resto quedaba en blanco). Causa: la unidad 100dvh no
//                se calculaba bien en ese navegador/WebView. Se sustituye
//                por una variable CSS (--guia-100vh) rellenada con
//                window.innerHeight por JS, mucho más fiable, con 100dvh
//                solo como último recurso si JS no llegara a ejecutarse.
// Versión: 3.78 - Bump de caché (v336 -> v337): guia.html -- la portada
//                (índice de 14 temas) ahora ocupa 100dvh sin scroll: todo
//                se reparte con flexbox + tamaños en dvh para caber de un
//                vistazo en cualquier móvil. Las páginas de detalle
//                siguen con scroll normal, sin cambios. Incluye fix: la
//                cuadrícula estaba definida a 7 filas en vez de 8 (RI5
//                Premium y Comunidad ocupan cada una toda su fila en
//                solitario), lo que dejaba el botón "Comunidad" más
//                pequeño que el resto. También se quitó el subtítulo
//                "GUÍA DE LA APP" bajo el logo y se le dio más aire al
//                hueco entre "Comunidad" y "CERRAR".
// Versión: 3.77 - Bump de caché (v335 -> v336): app.js, index.html --
//                (1) hacer/quitar entrenador a un usuario ya no recarga
//                toda la lista de administración, solo la etiqueta de su
//                fila; (2) el entrenador tiene ahora su propia subpestaña
//                "🎯 Entrenador" (independiente de Soporte/Administración)
//                en vez de compartir la pestaña de Soporte con una etiqueta
//                distinta.
// Versión: 3.76 - Bump de caché (v334 -> v335): session-invites.js --
//                un entrenador (no admin) ahora solo puede enviar
//                sesiones a sus propios amigos. Cambios:
//                - reglas.js (Firestore, hay que subirlas a mano en la
//                  consola de Firebase): nueva función isTrainer(); la
//                  regla de creación de sessionInvites exige, para un
//                  entrenador, que el destinatario sea su amigo
//                  (isFriendOf) -- no es solo un filtro de la app, si
//                  alguien manipulara el cliente Firestore lo rechazaría
//                  igual. Entrenador también puede actualizar/borrar solo
//                  las invitaciones que él mismo envió.
//                - session-invites.js: _precargarUsuarios() ya no lee
//                  toda la colección 'users' para un entrenador (esa
//                  consulta habría fallado directamente contra las reglas
//                  nuevas) -- en su lugar parte de su propia lista de
//                  amigos (friendIds) y pide esos usuarios por lotes. La
//                  "Gestión de grupos" (listas guardadas tipo "Gimnasio")
//                  sigue siendo solo de admin -- se oculta para el
//                  entrenador, que elige siempre uno a uno entre sus
//                  amigos.
// Versión: 3.75 - Bump de caché (v333 -> v334): index.html, app.js,
//                auth.js -- NUEVO rol "entrenador" (AppState.isTrainer,
//                campo isTrainer en el doc del usuario). El admin lo
//                asigna/quita desde el Panel de control con un botón
//                nuevo por usuario ("HACER ENTRENADOR" / "🎯 ENTRENADOR"),
//                sin necesidad de tocar Firestore a mano. El panel de
//                "Generar sesión" (crear y enviar sesiones) se saca del
//                bloque exclusivo de admin a su propia sección
//                independiente, visible para el admin o para cualquier
//                entrenador -- sin darle el resto de herramientas de
//                administración (gestión de usuarios, bandeja de
//                soporte). Un entrenador sigue viendo también su propia
//                tarjeta de soporte normal (no es admin).
//
//                ⚠️ IMPORTANTE, no incluido en este cambio: las REGLAS DE
//                SEGURIDAD de Firestore. Si esas reglas exigen isAdmin ==
//                true para crear documentos en sessionInvites o para
//                actualizar el plan/ultimoPlanId de otro usuario, un
//                entrenador vería el botón pero la escritura fallaría en
//                Firestore. Hay que revisar y ampliar esas reglas (isAdmin
//                == true OR isTrainer == true) desde la consola de
//                Firebase -- ese archivo no está entre los que edito aquí.
// Versión: 3.74 - Bump de caché (v332 -> v333): app.js -- FIX: el aviso
//                de "me gusta" en la campanita de Comunidad se quedaba
//                pegado para siempre si la sesión que lo recibió dejaba
//                de ser alcanzable -- el Muro solo enseña las últimas
//                24h, el Perfil solo las últimas 5, y el marcador de
//                "leído" solo se actualiza al abrir la lista de "quién le
//                dio like" de esa sesión concreta -- sin ningún sitio
//                desde el que abrirla, no había forma de quitar el
//                aviso. Ahora, en cuanto una sesión con like sin leer
//                deja de ser alcanzable en los DOS sitios a la vez, deja
//                de contar en la campanita -- se autolimpia sola, sin
//                necesidad de haberla visto (a costa de que, si pasa
//                eso, no llegarás a enterarte de ese like en concreto).
// Versión: 3.73 - Bump de caché (v328 -> v329): session-invites.js -- el
//                fix anterior del parpadeo (quitar el cerrarModalSesion()
//                antes de abrir el generador) no era suficiente: el
//                propio overlay del generador nace en opacity:0 y se
//                funde a 1 en 0.2s -- durante ese fundido se transparenta
//                el fondo negro y se sigue viendo un flash del modal de
//                detrás. _crearOverlayModal() admite ahora un segundo
//                parámetro sinFade: cuando se abre el generador en modo
//                auto-asignación (encima de otro modal ya visible, como
//                el de descanso) se salta el fundido -- aparece opaco
//                desde el primer instante, sin flash. Además, al guardar
//                ya no se abre de golpe el detalle de la sesión recién
//                creada (era otro salto de por medio): se cierra el
//                generador y se queda tal cual en el calendario, ya
//                actualizado con la sesión nueva.
// Versión: 3.72 - Bump de caché (v327 -> v328): calendar.js -- dos fixes
//                del "+"/entrenos no programados: (1) en un día
//                totalmente vacío, antes solo el botoncito "+" abría el
//                generador -- ahora la celda ENTERA es pulsable (el "+"
//                se queda solo como pista visual). (2) el botón "➕ CREAR
//                SESIÓN" del modal de descanso cerraba ese modal antes de
//                abrir el generador, y como son dos overlays
//                independientes con sus propias animaciones de
//                fundido, se veía un parpadeo feo entre uno y otro. Ya no
//                se cierra el modal de descanso primero: el generador
//                tiene un z-index más alto (60000 vs 10000) y se apila
//                encima sin más: al terminar, el detalle de la sesión
//                recién creada reutiliza el mismo modal que ya estaba
//                abierto (misma transición limpia que ya arreglamos para
//                que no reencolara/duplicara sesiones).
// Versión: 3.71 - Bump de caché (v326 -> v327): index.html, calendar.js
//                -- (1) landing page (#landingContainer) actualizada: se
//                añaden 4 tarjetas nuevas a "Más que una calculadora"
//                (GPS en tiempo real, récords y progreso, entrenador
//                personal, carga y recuperación) y se amplía la
//                descripción de "Comunidad activa" para mencionar el
//                chat y la duración de 24h del muro -- el resto de la
//                landing (hero, 6 zonas, sección para marcas) se deja
//                igual. (2) FIX: el botón "➕ CREAR SESIÓN" del modal de
//                descanso podía no aparecer aunque el día fuera
//                elegible -- dependía de this._fechaInicioPlan, una
//                propiedad que solo se rellena dentro de
//                mostrarCalendario()/renderizarMes(); si el detalle se
//                abría sin haber pasado por ahí en esa misma carga, se
//                perdía sin motivo real. _diaElegibleParaNoProgramado()
//                y el cálculo de la fecha del día en abrirDetalleSesion()
//                ahora derivan la fecha de inicio directo de la fuente
//                real (AppState.planGeneradoActual.fechaInicio), sin
//                depender de ese estado intermedio.
// Versión: 3.70 - Bump de caché (v325 -> v326): index.html, guia.html --
//                modal "NOVEDADES DE ESTA VERSIÓN" actualizado con el
//                título "ACTUALIZACIÓN DE SEPTIEMBRE" (para poder ir
//                cambiando solo la palabra del mes cada vez que se
//                anuncien novedades) y 4 puntos: registrar entrenos no
//                programados, corregir la zona real de una sesión, el
//                muro dura 24h exactas, y una nota genérica de
//                "optimización de procesos" para los arreglos internos
//                sin entrar en detalle. RI5_VERSION_NOVEDADES actualizado
//                a 'ri5-v326' para que vuelva a mostrarse a todo el
//                mundo. guia.html ampliada con los mismos temas: dos
//                tarjetas nuevas en "Marcar sesiones" (corregir zona +
//                entrenos no programados) y una nota en "Comunidad" sobre
//                la duración de 24h del muro.
// Versión: 3.69 - Bump de caché (v324 -> v325): calendar.js -- dos fixes
//                del "+" superpuesto en días de descanso: (1) tocar el
//                "+" pequeño abría el compositor directamente, saltándose
//                el modal de descanso -- ahora ese "+" no tiene su propio
//                clic cuando está sobre un día con sesión (descanso): el
//                toque se propaga al de la celda, que siempre abre el
//                modal de descanso primero (con "CREAR SESIÓN" dentro, si
//                toca). El "+" de un día TOTALMENTE vacío sigue abriendo
//                el compositor directamente, ahí no hay nada que mostrar
//                antes. (2) el botón "➕ CREAR SESIÓN" del modal de
//                descanso no se centraba, mismo motivo que el botón
//                "ELIMINAR SESIÓN" de hace unas versiones: .action-button
//                es display:block y con width:auto un bloque se estira a
//                ocupar todo el ancho -- el contenedor pasa a ser flex
//                con justify-content:center en vez de text-align:center.
// Versión: 3.68 - Bump de caché (v323 -> v324): calendar.js -- al abrir
//                el detalle de un día de "descanso" (con la explicación y
//                el objetivo del descanso), si ese día es elegible para
//                registrar un entreno no programado (mismas reglas que el
//                "+" del calendario, según tipo de plan), aparece debajo
//                de la explicación un botón normal de la app ("➕ CREAR
//                SESIÓN") que abre el mismo compositor de siempre. De
//                paso: la regla de elegibilidad del "+" se factoriza en
//                _diaElegibleParaNoProgramado() para no tener la misma
//                lógica duplicada en dos sitios, e insertarSesionManualEnPlan
//                ahora sustituye un "descanso" existente en vez de
//                bloquear la creación (solo se sigue sin poder pisar una
//                sesión REAL ya asignada).
// Versión: 3.67 - Bump de caché (v322 -> v323): calendar.js -- dos
//                cambios acordados tras revisar lo del generador (se
//                descarta tocarlo, demasiado riesgo para lo que aporta):
//                (1) el "+" ahora también se superpone en los días de
//                "descanso" (no solo en huecos totalmente vacíos) de
//                CUALQUIER tipo de plan, no solo el personalizado -- las
//                reglas de qué días son elegibles (por tipo de plan) no
//                cambian, factorizadas en el helper
//                _botonNoProgramadoHTML() para que el botón se vea igual
//                en los dos casos. Cuando hay "+", se quita el "—" de la
//                "D" (no aportaba nada) para que la celda quede
//                organizada: "D" centrada arriba, "+" en su esquina. (2)
//                el rango del "+" en el plan personalizado (hoy -> 31 de
//                diciembre del año en que se creó) se amplía solo al año
//                de la sesión más lejana que el entrenador ya haya
//                mandado, si esa sesión cae después de ese 31 de
//                diciembre.
// Versión: 3.66 - Bump de caché (v321 -> v322): calendar.js, app.js,
//                session-invites.js -- el "+" no salía porque, aunque un
//                día no tuviera sesión "de verdad", el plan lo rellenaba
//                con un "descanso" por defecto (D) -- y el "+" solo se
//                ponía en días TOTALMENTE vacíos, que casi nunca existen.
//                Ahora el comportamiento se distingue por tipo de plan:
//                - Plan GENERADO (cerrado, con fechas fijas): igual que
//                  antes, sin cambios.
//                - Plan PERSONALIZADO (el que se crea vacío para todo el
//                  año en curso e ir recibiendo sesiones sueltas del
//                  entrenador): TODOS los días desde HOY hasta el 31 de
//                  diciembre de ese año que no tengan una sesión de
//                  verdad asignada por el entrenador muestran el "+" --
//                  esto incluye tanto los días vacíos como los que están
//                  en "descanso" por defecto (el "+" se superpone al
//                  "D"). En cuanto el entrenador asigna una sesión a ese
//                  día, la sesión sustituye al "+". Para poder distinguir
//                  el tipo de plan se añade AppState.planActualTipo,
//                  guardado en los cuatro sitios donde se carga un plan
//                  como activo (nuevo plan generado, último guardado,
//                  historial de planes, restaurado de localStorage, y al
//                  aceptar una sesión enviada).
// Versión: 3.65 - Bump de caché (v320 -> v321): calendar.js -- FIX: el
//                "+" para registrar un entreno no programado no salía en
//                el plan personalizado. Causa real: _fechaFinPlan no es
//                "hasta cuándo dura el plan", sino "hasta la fecha de la
//                ÚLTIMA sesión que ya existe" en el array -- en el plan
//                generado no se nota porque todos los días tienen sesión
//                (aunque sea "descanso"), pero en el personalizado, que
//                solo tiene las sesiones sueltas que manda el admin, esa
//                fecha se quedaba corta y cualquier día de hoy en
//                adelante quedaba fuera de rango. El "+" ya no depende de
//                ese límite -- solo de que el día sea desde que empezó el
//                plan hasta hoy.
// Versión: 3.64 - Bump de caché (v319 -> v320): calendar.js,
//                session-invites.js -- NUEVO: registrar un entreno no
//                programado. Los días del calendario que siguen sin
//                sesión asignada (dentro del rango del plan, hoy o en el
//                pasado) muestran un "+" pequeño. Al tocarlo se abre el
//                MISMO compositor de "Nueva sesión" que ya usa el admin
//                para enviar sesiones (tipo + estructura), pero en modo
//                "para mí mismo": sin paso de fecha (ya es el día
//                pulsado) ni de destinatarios. Al confirmar, se calcula
//                la personalización con los propios datos del usuario
//                (igual que al aceptar un envío del admin) y la sesión se
//                inserta directamente en el plan que ya tiene abierto
//                (sin crear ningún plan paralelo ni cambiar el activo),
//                y se abre su detalle -- desde ahí, marcarla como
//                realizada con los datos reales es el mismo camino que ya
//                usa cualquier otra sesión del calendario.
// Versión: 3.63 - Bump de caché (v318 -> v319): calendar.js, profile.js,
//                session-invites.js -- barrido completo del mismo patrón
//                de toasts contradictorios arreglado en friends.js (v3.62),
//                encontrados 4 casos más:
//                - calendar.js: eliminar un plan guardado -- un fallo
//                  refrescando el historial de planes después de borrar
//                  mostraba "Error al eliminar el plan" aunque SÍ se
//                  hubiera borrado.
//                - profile.js: actualizar foto de perfil -- un fallo
//                  refrescando perfil/amigos/badge después de subir la
//                  foto mostraba "Error al procesar la imagen" aunque la
//                  foto SÍ se hubiera subido y guardado.
//                - profile.js: guardar datos del perfil -- mismo caso con
//                  "Error al guardar perfil" tras un fallo solo en el
//                  refresco posterior.
//                - session-invites.js: aceptar una sesión enviada -- este
//                  no era solo un toast engañoso: si fallaba algo pintando
//                  el calendario o el dashboard DESPUÉS de guardar la
//                  sesión en el plan (ya comprometido en Firestore), el
//                  catch no solo mostraba error sino que además reencolaba
//                  la sesión con unshift -- la siguiente vuelta la volvía
//                  a procesar y la DUPLICABA en el plan. Ahora, en los
//                  cuatro casos, la acción que de verdad importa (guardar/
//                  subir/borrar) y su refresco de UI posterior van en
//                  tries separados, igual que en friends.js.
// Versión: 3.62 - Bump de caché (v317 -> v318): friends.js -- FIX toasts
//                contradictorios (verde de éxito seguido de rojo de error
//                de golpe), reportado al aceptar solicitudes de amistad
//                pero presente en 5 sitios con el mismo patrón:
//                enviarSolicitud, aceptarSolicitud, rechazarSolicitud,
//                cancelarSolicitud y eliminarAmigo. Causa real: en las
//                cinco, el toast de éxito se lanzaba a mitad del try, y
//                justo después seguían varias llamadas de refresco
//                (recargar listas de amigos/solicitudes, actualizar
//                contadores, crear la conversación de chat al aceptar)
//                dentro del MISMO try/catch que la acción principal -- si
//                cualquiera de esos refrescos fallaba (un hipo de red),
//                saltaba el catch y se veía "Error al ..." encima del
//                éxito, aunque la acción en sí (aceptar/enviar/rechazar/
//                cancelar/eliminar) SÍ se hubiera hecho bien de verdad.
//                Ahora la acción principal y su refresco posterior van en
//                tries separados: solo un fallo real de la acción
//                muestra el rojo; si falla solo el refresco, se queda en
//                consola y las listas se autocorrigen en el siguiente
//                refresco, sin toast contradictorio.
// Versión: 3.61 - Bump de caché (v316 -> v317): session-invites.js -- FIX:
//                un lote eliminado del historial de "sesiones enviadas"
//                volvía a aparecer al pulsar "CARGAR MÁS". Los documentos
//                SÍ se borraban de verdad en Firestore, pero el lote solo
//                se quitaba del array que se ve en pantalla -- seguía
//                dentro del Map interno que guarda todo lo ya leído para
//                alimentar "cargar más", así que reaparecía desde ahí sin
//                volver a leer Firestore. Ahora se quita de los dos
//                sitios a la vez al eliminar.
// Versión: 3.60 - Bump de caché (v315 -> v316): session-invites.js -- dos
//                fixes en el botón "🗑️ ELIMINAR SESIÓN" del detalle del
//                historial: (1) no se centraba porque .action-button es
//                display:block y con width:auto un bloque se estira a
//                ocupar todo el ancho -- el text-align:center del
//                contenedor no tiene efecto sobre eso. Ahora el
//                contenedor es un flex con justify-content:center (mismo
//                patrón que ya usan CERRAR/REUTILIZAR), así el botón sí
//                se encoge a su contenido y queda centrado de verdad.
//                (2) el rojo #e74c3c apenas se leía en modo claro (fondo
//                casi blanco) -- en claro se usa un rojo más oscuro
//                (#B8362A), mismo criterio que ya sigue _colorTipo() para
//                el resto de acentos de esta pantalla.
// Versión: 3.59 - Bump de caché (v314 -> v315): session-invites.js -- el
//                borde/color del botón "🗑️ ELIMINAR SESIÓN" (detalle del
//                historial) pasa de var(--zone-5) (gris, no se veía como
//                un aviso de "borrar") al rojo real #e74c3c que ya usa
//                este mismo archivo para el botón de quitar un paso.
// Versión: 3.58 - Bump de caché (v313 -> v314): session-invites.js -- en
//                el detalle de una sesión del historial, el enlace de
//                texto subrayado "🗑️ Eliminar esta sesión del historial"
//                pasa a ser un botón normal (class="action-button", igual
//                que el resto de la app), con el mismo estilo/color de
//                "eliminar" que ya usa el botón de grupos favoritos, y el
//                texto se acorta a "🗑️ ELIMINAR SESIÓN".
// Versión: 3.57 - Bump de caché (v312 -> v313): session-invites.js --
//                el botón "CARGAR 10 MÁS ANTIGUAS" del historial de
//                sesiones enviadas pasa a decir simplemente "CARGAR MÁS".
// Versión: 3.56 - Bump de caché (v311 -> v312): session-invites.js -- FIX:
//                el historial de "ÚLTIMAS SESIONES CREADAS" solo mostraba
//                2-3 lotes en vez de 10. Causa real (mismo patrón que el
//                bug ya arreglado en Soporte): se leía un único bloque
//                fijo de 60 documentos EN BRUTO de sessionInvites (uno
//                por destinatario) y se agrupaban por batchId -- pero un
//                envío a 20-30 personas de golpe consume 20-30 de esos 60
//                documentos, así que con 2-3 envíos así el límite ya
//                estaba agotado y los lotes más antiguos ni se leían de
//                Firestore. Ahora se piden bloques de 60 documentos uno
//                tras otro hasta reunir 10 LOTES distintos (o agotar la
//                colección), con "CARGAR 10 MÁS ANTIGUAS" para seguir
//                viendo el resto.
// Versión: 3.55 - Bump de caché (v310 -> v311): calendar.js, gps-tracker.js
//                -- se quita la opción "AUTO (Z3 · TEMPO)" del select de
//                zona en los dos modales de fin de sesión (el de marcado
//                manual y el de fin de GPS). Ahora, mientras el usuario
//                no toque el desplegable, es la propia opción calculada
//                (ej. "Z3 · TEMPO") la que aparece marcada de verdad en
//                el select nativo del sistema (con el check del picker de
//                iOS/Android) y con su color en el borde de la caja --
//                nada de un texto "AUTO (...)" aparte que haya que leer.
//                Si el usuario elige otra zona distinta, esa pasa a ser
//                la corrección manual que se guarda; si no toca nada, se
//                guarda la que ya salía marcada.
// Versión: 3.54 - Bump de caché (v309 -> v310): calendar.js -- FIX GRAVE:
//                al marcar una sesión como hecha, la zona "resultante"
//                (tanto la que se guardaba de verdad como la que se
//                mostraba en AUTO en el selector) podía salir disparatada
//                -- ej. Z1 (recuperación) para un tempo corrido a 5:36/km,
//                claramente Z3. Causa real: _desglosarSesion comparaba
//                SIEMPRE el ritmo real contra las zonas ACTUALES del
//                usuario (AppState.lastZones/lastRitmoBase) -- si el
//                usuario recalcula sus zonas (con una marca mejor o peor)
//                después de que el plan ya estuviera generado, TODAS las
//                sesiones ya generadas del plan quedan "descuadradas": una
//                sesión pensada para Z3 con las zonas de cuando se generó
//                el plan podía compararse contra unas zonas nuevas y más
//                rápidas, y salir Z1 sin que hubiera pasado nada raro en
//                la sesión en sí. Ahora, si lo corrido de verdad (km y
//                minutos) coincide con lo planificado dentro de un margen
//                razonable (±8%), la zona resultante es directamente la
//                zona PROGRAMADA de la sesión (fija, ajena a que luego se
//                recalculen las zonas) -- solo si de verdad se corre
//                distinto a lo planificado se sigue estimando por ritmo
//                como hasta ahora, y ahí sigue disponible la corrección
//                manual del selector para cuando ni el ritmo refleja bien
//                el esfuerzo real (cuestas, pulso alto). Afecta tanto al
//                modal de "DATOS DE LA SESIÓN" (marcado manual) como al
//                de fin de sesión GPS, que comparten la misma función.
// Versión: 3.53 - Bump de caché (v308 -> v309): calendar.js, gps-tracker.js
//                -- la v3.52 abría un cuadradito emergente hecho a mano
//                (mismo estilo que el popup de "tipo de sesión") para
//                corregir la zona real, pero lo que en realidad se pedía
//                era más simple: usar el propio <select> nativo del
//                sistema, igual que "ZONA DE ENTRENAMIENTO" en el
//                composer de "Nueva sesión" (session-invites.js, sgZona).
//                Se elimina todo el JS de popup propio: ahora es un
//                <select> normal con las 6 zonas + AUTO (que muestra en
//                vivo qué zona saldría calculada por ritmo/km/tiempo), y
//                es el sistema operativo el que dibuja el desplegable.
// Versión: 3.52 - Bump de caché (v307 -> v308): calendar.js, gps-tracker.js
//                -- la v3.51 sustituyó los 7 botones siempre visibles por
//                un botón + panel desplegable, pero el panel se abría
//                DENTRO de la propia tarjeta de zona: seguía ocupando el
//                mismo espacio en pantalla, solo que metido dentro en vez
//                de debajo. Ahora, al tocar la zona, se abre el mismo
//                cuadradito emergente y centrado que ya se usaba aquí
//                mismo para elegir el tipo de sesión (abrirSelectorTipo)
//                -- una ventanita flotando encima de todo, que no empuja
//                el resto de la tarjeta ni de la pantalla.
// Versión: 3.51 - Bump de caché (v306 -> v307): calendar.js, gps-tracker.js
//                -- en el modal "Datos de la sesión" (marcar sesión hecha
//                a mano) y en el de fin de sesión con GPS, la fila fija de
//                7 botones siempre visibles (AUTO + Z1..Z6) para corregir
//                la zona real de esfuerzo se sustituye por un solo botón:
//                muestra la zona automática (la misma que se calculaba
//                antes por ritmo/km/tiempo, ahora también en vivo en el
//                modal de GPS) y, al tocarlo, despliega el selector para
//                elegir la zona real; al elegir una, el selector se
//                recoge solo. Sin cambios en el cálculo de zona ni en el
//                guardado -- solo en cómo se elige.
// Versión: 3.50 - Bump de caché (v304 -> v305): app.js -- FIX del panel
//                de Soporte del admin: un broadcast a 30 usuarios a la vez
//                mostraba las 30 conversaciones de golpe en vez de solo
//                las 10 más recientes (la lista final nunca se recortaba
//                al objetivo, solo se usaba para decidir si pedir más a
//                Firestore). wall.js -- las publicaciones del muro pasan
//                de durar "hoy y ayer" (día natural) a 24h exactas desde
//                que se publicaron, con purga local periódica; además fix
//                de un listener de 'visibilitychange' que se duplicaba
//                cada vez que se entraba en la pestaña Muro.
// Versión: 3.49 - Bump de caché (v303 -> v304): gps-tracker.js -- FIX
//                GRAVE de fidelidad del GPS: una carrera real de 10,5 km
//                se guardaba con ~7 km. Causa: _smoothAndSimplify (además
//                de una media móvil) FUNDÍA puntos consecutivos en uno
//                solo cuando el cambio de dirección entre ellos era
//                pequeño (<10°), para "enderezar" el zigzag de ruido GPS.
//                En cualquier tramo con curvas reales SUAVES (una calle
//                que serpentea, un camino de parque -- la inmensa mayoría
//                de recorridos reales, no solo líneas rectas) esto iba
//                sustituyendo puntos en vez de añadirlos mientras la
//                desviación acumulada se mantuviera por debajo del
//                umbral -- y esa referencia se quedaba cada vez más atrás
//                según se fundían puntos, así que una curva sostenida
//                podía recortarse (cuerda en vez de arco) durante un buen
//                tramo. Sumado a lo largo de una sesión entera, esto
//                podía recortar el kilometraje real de forma muy notable.
//                A petición expresa del usuario ("si hago diez
//                kilómetros, diez kilómetros"), se elimina por completo
//                _smoothAndSimplify: el punto que ya limpia _filterGPS
//                (precisión ≤15m, sin saltos físicamente imposibles, sin
//                duplicados a <1,5m) se usa tal cual, sin ningún redondeo
//                ni fusión adicional. El track puede verse algo más "en
//                zigzag" en el mapa que antes -- es el precio de que el
//                kilometraje sea el real, que es justo lo que se pidió.
//                De paso se corrige el console.log final de este archivo,
//                que llevaba varias versiones sin actualizarse (indicaba
//                v292 aunque CACHE_NAME ya iba por delante).
// Versión: 3.48 - Bump de caché (v291 -> v292): guia.html -- el fix de la
//                v3.47 (min-height:60px calculado a ojo) se quedaba corto:
//                un botón de dos líneas de verdad crece por encima de un
//                min-height si su texto lo pide, así que "RI5 Premium"
//                (una sola línea) seguía viéndose más bajo que esos.
//                Ahora es height FIJO (68px, sitio de sobra para dos
//                líneas a 12px) para TODOS los botones del índice -- ya
//                no depende de estimar cuánto ocupa cada texto, todos
//                miden exactamente lo mismo siempre.
// Versión: 3.47 - Bump de caché (v290 -> v291): guia.html -- FIX: el
//                botón "RI5 Premium" del índice de temas se veía más
//                pequeño (más bajo) que el resto. Causa: al ser el
//                último de un número impar de botones, queda solo en su
//                propia fila del grid -- los botones EMPAREJADOS ya se
//                igualan de alto entre sí solos (comportamiento por
//                defecto de CSS Grid dentro de una misma fila), pero al
//                no tener con quién igualarse, se quedaba con su altura
//                mínima natural (su texto es corto y cabe en una sola
//                línea, a diferencia de varios de los demás). Se añade
//                una altura mínima compartida por todos los botones del
//                índice para que esto no vuelva a pasar, y de paso, a
//                petición del usuario, un toque de color dorado (el
//                color de marca de la app, --gold) para distinguir este
//                tema como especial.
// Versión: 3.46 - Bump de caché (v289 -> v290): training.js, guia.html --
//                a petición del usuario, el enlace de texto subrayado
//                "Editar esta zona a mano" (añadido en la v3.45) se
//                sustituye por un botón pequeño y centrado ("EDITAR
//                ZONA") en el mismo sitio, al final del detalle
//                expandido de cada tarjeta de zona -- misma acción de
//                siempre (Training.abrirEdicionZona), solo cambia cómo
//                se ve: ya no es texto subrayado pegado a la izquierda,
//                ahora es un botón con borde, centrado. La guía se
//                actualiza para reflejarlo.
// Versión: 3.45 - Bump de caché (v288 -> v289): training.js, guia.html --
//                a petición del usuario, el botón EDITAR de cada tarjeta
//                de zona (flotante, con borde, siempre visible incluso
//                colapsada) tenía demasiado protagonismo para una acción
//                poco frecuente -- competía visualmente con el propio
//                título de la zona. Se sustituye por un enlace de texto
//                discreto ("Editar esta zona a mano") al final del
//                detalle EXPANDIDO de la tarjeta: solo aparece cuando el
//                usuario ya la ha tocado para ver más, que es cuando
//                tiene sentido ofrecérselo. La guía se actualiza para
//                reflejarlo.
// Versión: 3.44 - Bump de caché (v287 -> v288): index.html -- se
//                actualiza el contenido del modal "Novedades de esta
//                versión" (llevaba desde ri5-v133 sin tocarse, con
//                novedades ya viejas: colores por nivel, gestión de
//                carga, planes con TSS...). Ahora anuncia lo más
//                relevante de verdad para un usuario que abre la app hoy:
//                recibir sesiones de un admin/entrenador, la edición
//                manual de zonas, la mayor precisión de los récords por
//                tramo GPS, el visor de recorridos y la guía actualizada.
//                RI5_VERSION_NOVEDADES sube a 'ri5-v288' en línea con el
//                CACHE_NAME de este mismo bump, para que el modal vuelva
//                a aparecer aunque el usuario ya hubiera visto (y
//                cerrado) la versión antigua.
// Versión: 3.43 - Bump de caché (v286 -> v287): guia.html, training.js,
//                storage.js -- dos cambios:
//                1) guia.html: el botón "RI5 Premium" del índice (13º
//                   botón, número impar en una rejilla de 2 columnas)
//                   quedaba solo en su fila, pegado a la columna
//                   izquierda ("de pico"). Se añade la clase .item-solo
//                   (ocupa la fila entera pero limita su ancho al de un
//                   botón normal y lo centra con margin:auto) y se aplica
//                   a ese botón.
//                2) Se implementa de verdad la edición manual de zonas
//                   que la guía ya describía (la nota se añadió antes de
//                   que existiera la función -- ahora existe). Cada
//                   tarjeta de zona en "Calcular tus zonas" tiene un
//                   botón EDITAR (texto, sin emoticono de lápiz) que abre
//                   un formulario para ajustar a mano su FC (mínima/
//                   máxima) y su ritmo. Al guardar, esos valores se
//                   convierten al % de FC (sobre el umbral) y factor de
//                   ritmo (sobre el ritmo base) equivalentes y se
//                   sobrescriben en la propia zona -- así ningún otro
//                   sitio de la app (planes, sesiones GPS, invitaciones
//                   de admin) necesita cambiar nada, todos siguen leyendo
//                   la zona exactamente igual que antes. La zona editada
//                   se marca como "PERSONALIZADA" (8º elemento de la
//                   tupla, ahora también guardado/reconstruido en
//                   storage.js al leer/escribir en Firestore). Volver a
//                   pulsar CALCULAR regenera las zonas desde cero y borra
//                   cualquier ajuste manual, tal y como ya avisaba la
//                   guía.
// Versión: 3.42 - Bump de caché (v285 -> v286): guia.html -- se añade la
//                página que faltaba, "Sesiones enviadas" (invitaciones de
//                un admin/entrenador, cómo aceptarlas/rechazarlas, y que
//                hacen falta las zonas calculadas o se rechazan solas);
//                se añade una nota en "Calcular tus zonas" sobre el nuevo
//                botón ✏️ de edición manual de zona; y se corrige la
//                explicación de "Récords personales", que describía un
//                mecanismo antiguo (sesión entera dentro de un 15% de la
//                distancia estándar) que ya no es como funciona de verdad
//                desde el fix de récords por tramo GPS -- ahora explica
//                que busca el tramo continuo más rápido de esa distancia
//                DENTRO de cualquier sesión GPS, y que las paradas no
//                cuentan. guia.html no estaba en PRECACHE_URLS pero sí se
//                cachea igualmente al visitarla (fetch handler genérico),
//                así que sin este bump de versión los que ya la hubieran
//                abierto seguirían viendo la versión vieja.
// Versión: 3.41 - Bump de caché (v284 -> v285): app.js -- "Eliminar
//                usuario" (panel admin) ahora borra TODO su rastro en
//                Firestore: además de lo que ya borraba (subcolecciones
//                propias, gamificación, publicaciones), ahora también
//                purga mensajes de soporte (subcolección + colección
//                global del admin), solicitudes de amistad,
//                conversaciones, invitaciones de sesión, grupos creados
//                y membresía en grupos ajenos, sus "me gusta" en
//                publicaciones de otros usuarios, su presencia en la
//                lista de amigos de quien le tuviera añadido, y su foto
//                de perfil en Storage. La cuenta de Firebase
//                Authentication sigue sin poder borrarse desde el
//                cliente -- hay que borrarla a mano en la consola de
//                Firebase (Authentication > usuario > eliminar) o montar
//                una Cloud Function para automatizarlo.
// Versión: 3.40 - Bump de caché (v283 -> v284): app.js -- ahorro de
//                lecturas de Firestore. Los listeners en tiempo real de
//                "mensajes de soporte propios" y "me gusta propios"
//                (globalFeed) escuchaban TODO el historial del usuario
//                sin límite; cada reconexión (móvil bloqueado/desblo-
//                queado corriendo con GPS, cortes de cobertura) volvía a
//                facturar una lectura por cada documento de ese
//                histórico completo aunque no hubiera cambiado nada --
//                con pocos usuarios activos pero historial acumulado,
//                esto podía comerse gran parte de la cuota diaria
//                gratis sin tráfico real. Ahora ambos listeners se
//                acotan con orderBy+limit (últimos 50 mensajes / últimas
//                30 publicaciones); el chat de soporte completo y las
//                publicaciones antiguas se siguen viendo enteros al
//                abrir esas pantallas (usan una lectura puntual, no
//                estos listeners) -- solo se acota el aviso en vivo de
//                fondo. IMPORTANTE: la consulta de "me gusta propios"
//                combina un where con un orderBy en otro campo, así que
//                Firestore puede pedir crear un índice compuesto la
//                primera vez (aparece como error en la consola del
//                navegador con un enlace para crearlo en un clic, gratis
//                y en ~1 minuto).
// Versión: 3.39 - Bump de caché (v282 -> v283): gps-track-viewer.js -- FIX
//                del "latido" incómodo al abrir el modal del track GPS
//                desde el Muro o el Perfil. Causa: al crear el mapa, tras
//                el primer encuadre (fitBounds) había una segunda llamada
//                fija a los 300ms "por si acaso" el layout no estuviera
//                asentado -- pero esa llamada se disparaba SIEMPRE, en
//                cada apertura, aunque el contenedor no hubiera cambiado
//                de tamaño ni un píxel desde el primer encuadre; ese
//                segundo fitBounds sobre el mismo mapa (aunque con
//                animate:false) se notaba como un pequeño salto/latido
//                justo después de abrirse. Se sustituye por un
//                ResizeObserver que solo reencuadra si el contenedor
//                cambia de tamaño de verdad (layout tardío, rotación,
//                resize de ventana) -- en la apertura normal ya no hay
//                doble salto, y el mapa sigue totalmente interactivo
//                (se puede mover y hacer zoom con normalidad).
// Versión: 3.38 - Bump de caché (v281 -> v282): gamification.js -- FIX de
//                un caso límite real del fix de récords de la v3.36: capar
//                a 8s el tiempo de CUALQUIER hueco entre dos puntos GPS
//                (_MAX_GAP_MS) arreglaba las paradas/pausas, pero si
//                durante ese mismo hueco se cubría una distancia real
//                considerable -- ej. un corte de señal GPS de 40s dentro
//                de un túnel o entre edificios altos, sin dejar de correr
//                -- capar el tiempo dejando la distancia completa producía
//                un ritmo implícito imposible que "ganaría" con toda
//                seguridad la búsqueda del tramo más rápido: un récord
//                falso, esta vez demasiado RÁPIDO en vez de demasiado
//                lento (el problema contrario al de la v3.36). Ahora
//                _mejorTramo() distingue "parada de verdad" (poca o
//                ninguna distancia real en el hueco -- se sigue capando el
//                tiempo, como ya hacía) de "hueco no fiable" (mucho tiempo
//                Y mucha distancia real a la vez -- no hay forma de saber
//                el ritmo real ahí dentro, así que cualquier tramo
//                candidato que lo cruce se descarta directamente en vez de
//                adivinar). Con esto, cualquier récord (1/5/10/21.1/42.2
//                km) que se registre puede confiarse: o sale de un tramo
//                GPS completo y fiable de principio a fin, o no se
//                registra ningún récord para esa sesión.
// Versión: 3.37 - Bump de caché (v280 -> v281): index.html, app.js -- FIX
//                modales de admin (Detalle de usuario, y las 4 tarjetas
//                de listas: Total/Premium/Nuevos/Sesiones hoy): el botón
//                CERRAR se desplazaba con el scroll de la lista en vez de
//                quedarse fijo abajo -- había que bajar del todo para
//                llegar a él. Causa: .admin-modal-content (la caja que
//                envuelve cabecera+contenido+pie) tenía el overflow-y:auto
//                puesto a ELLA, así que los tres bloques hacían scroll
//                juntos como uno solo. Ahora .admin-modal-content es un
//                contenedor flex en columna que ya no hace scroll (over-
//                flow:hidden); cabecera y pie quedan fijos (flex-shrink:0)
//                y solo el div de contenido interior (#adminModalContent /
//                #adminListModalContent) crece y hace scroll -- el botón
//                CERRAR queda siempre visible sin importar cuántos
//                usuarios haya en la lista. De paso, en app.js, el reseteo
//                de scroll al abrir/cerrar el modal de detalle de usuario
//                apuntaba a la caja exterior (que ya no se mueve); ahora
//                apunta al div interior correcto, así que cada vez que se
//                abre con otro usuario aparece desde arriba, no por donde
//                se dejó la vez anterior. También había una regla CSS
//                duplicada específica de #adminListModal que volvía a
//                poner overflow-y:auto en toda la caja, deshaciendo el fix
//                solo para esa tarjeta -- se elimina.
// Versión: 3.36 - Bump de caché (v279 -> v280): gamification.js,
//                session-invites.js -- dos fixes:
//                1) gamification.js: FIX récord por km más lento que la
//                   propia media de la sesión (ej. sesión a 6:20/km de
//                   media, "nuevo récord" mostrado a 7:xx/km -- matemáti-
//                   camente imposible si de verdad es el tramo más
//                   rápido). Causa: _mejorTramo() calculaba la duración de
//                   cada tramo candidato como la diferencia bruta de
//                   marca de tiempo (reloj real) entre sus dos puntos GPS,
//                   sin descontar ninguna parada -- ni las del botón
//                   PAUSA (que sí se descuentan para la media de la
//                   sesión, ver _getElapsed() en gps-tracker.js), ni las
//                   paradas "silenciosas" sin pulsar pausa (semáforo,
//                   corte de señal bajo techo/entre edificios), que
//                   tampoco añaden puntos al track pero sí dejan pasar
//                   tiempo real. Si el tramo más rápido cruzaba uno de
//                   estos huecos, salía con una duración inflada. Ahora
//                   se usa un "tiempo activo" que tapa cualquier hueco
//                   entre dos puntos GPS consecutivos a un máximo de 8s
//                   antes de sumarlo (ver _MAX_GAP_MS), igual de estricto
//                   con una sesión corrida sin parar (los huecos normales
//                   entre puntos GPS son de pocos segundos) pero ya no
//                   penaliza un tramo por cruzar una parada larga.
//                2) session-invites.js: FIX bucle infinito en la pantalla
//                   "⏳ Calculando tu ritmo, tiempo y calorías..." al
//                   recibir una sesión enviada por un admin. Causa: un
//                   ReferenceError real (variables `modoParte`/
//                   `parteInput` usadas fuera del bloque donde se
//                   declaraban, para sesiones tipo 'series') que se
//                   disparaba en cuanto la comprobación de "sin zonas
//                   calculadas" no cortaba antes -- y esa comprobación
//                   nunca se disparaba de verdad porque miraba un campo
//                   que nunca llegaba a valer null. Al no capturarse el
//                   error, la ejecución se cortaba justo tras pintar el
//                   modal de "Calculando...", que quedaba así congelado
//                   para siempre. Ahora la comprobación de "sin zonas" se
//                   hace de forma fiable ANTES de intentar personalizar
//                   nada (mirando directamente si el destinatario tiene
//                   cálculo de zonas guardado): si no lo tiene, se avisa
//                   y la sesión se rechaza automáticamente en el momento
//                   (ya no se ofrece "ir a calcular zonas y volver más
//                   tarde" -- a petición del usuario, el admin tendrá que
//                   reenviarla cuando el destinatario tenga sus zonas).
// Versión: 3.35 - Bump de caché (v278 -> v279): gps-tracker.js -- a
//                petición del usuario, se ELIMINA POR COMPLETO el ajuste
//                a calles (OSRM _mapMatchTrack/_matchEsFiable): el track
//                del mapa debe ser exactamente el grabado por el GPS,
//                sin que ningún servicio externo lo reinterprete (podía
//                "pegar" la ruta a un camino no pisado si se corría por
//                campo). El único procesado que queda es Douglas-Peucker,
//                con el margen bajado de 4m a 2m (el error máximo pedido)
//                -- solo reduce el número de puntos guardados, nunca
//                desvía el trazado más de esos 2m. Los saltos GPS
//                imposibles (ej. "20m en 1s") ya se descartaban en
//                directo desde antes (_filterGPS, tope 18 km/h).
// =====================================================================

const CACHE_NAME = 'ri5-v1156'; // revisión: nueva versión para probar la actualización automática (sin cambios de código) · anterior: se quita el aviso de actualizar y vuelve la recarga automática con la animación de RI5 (app.js, index.html) · anterior: carrera de orientación (MILITOPO) · Perfil › Entrenado por: pulsar un entrenador abre su tarjeta de usuario (friends.js v3.78) · anterior: banner de tienda con diseño de cupón (sponsors.js v1.27); anterior v1047: botón COPIAR CÓDIGO E IR A LA TIENDA y código discreto (sponsors.js v1.26); anterior v1046: banner de tienda: etiqueta Patrocinado, código copiable y vistas en estadísticas (sponsors.js v1.25, privacidad.html); anterior: límite de registro a 1000 y botón LIBERAR CÓDIGO (auth.js v5.22, referidos.js v1.3); anterior: aviso de premium terminado: botones con relieve y HACERSE PREMIUM abre Instagram (app.js v5.15); anterior: los avisos ya no se pisan: salen de uno en uno (premium terminado, novedades, sesión enviada, Instagram) (index.html, app.js v5.14, session-invites.js v18.ac); anterior: el aviso de Instagram muestra su símbolo en vez del emoji de cámara (index.html); anterior: aviso «Síguenos en Instagram» una sola vez, con botón dorado SEGUIR y AHORA NO (index.html, i18n-en.js); anterior: nuevo contacto: ri5runninglab@gmail.com e Instagram @ri5_running_lab (index.html, privacidad.html, i18n-en.js, auth.js, app.js, guia.html); anterior: nombre en uso: elegir otro, sin sufijo (auth.js v5.21); anterior: Entrenador: enviadas y recibidas cargadas a la vez con animación (session-invites.js v18.ab); anterior: filas Ritmo objetivo/medio y Rango de la zona (calendar.js v2.104, index.html, i18n-en.js); anterior: fila Ritmo con el rango min-máx de la zona, sin fila aparte (calendar.js v2.103, index.html); anterior: rango de ritmo de la zona en la explicación de la sesión (calendar.js v2.102, index.html, i18n-en.js); anterior: Entrenado por abre el modal del entrenador (friends.js v3.81); anterior: calendario del plan: botones alineados con sesión extra (index.html, calendar.js v2.101); anterior: botones del calendario del plan alineados (index.html); anterior: borde del cuadrado NIVEL en modo claro (index.html); anterior: modal de insignia en el pasaporte (profile.js v10.44); anterior: modales por delante del pasaporte (profile.js v10.43); anterior: cuadrado NIVEL en relieve abre el pasaporte, botón CERRAR (index.html, profile.js v10.42); anterior: pasaporte flotante desde Inicio (profile.js v10.41, index.html); anterior: aviso de premium caducado como ventana (app.js v5.13); anterior: aviso de premium caducado una sola vez (app.js v5.12); anterior: arranque robusto: salud con reintentos y Editar perfil protegido (app.js v5.11, profile.js v10.40); anterior: el splash espera a la lista de usuarios de Comunidad (app.js v5.10); anterior: FIX lista de Comunidad que no se pintaba (friends.js v3.80); anterior: lista de Comunidad › Todos siempre ya pintada (copia local + conexión temprana) (friends.js, app.js); anterior: precarga silenciosa de la lista de usuarios de Comunidad al iniciar sesión (app.js, friends.js); anterior: FIX carga inicial de Comunidad › Buscar › Todos (friends.js); anterior: renovación del token tras verificar el correo (auth.js); anterior: ventanas con altura real en Android (--ri5-vh) + carga del plan sin salto (index.html, auth.js y otros); anterior: todas las ventanas creadas por JS entran igual que las fijas (Utils.mostrarVentana: fondo 0,12 s + tarjeta opaca con ascenso 0,16 s, sin desenfoque); la ventana de foto de perfil se une a la entrada común (app.js, profile.js, friends.js, wall.js, calendar.js, session-invites.js, gps-track-viewer.js, gps-tracker.js, index.html) · anterior: // revisión: ventana de ZAPATILLAS (Perfil y Dashboard): se abre al instante con los datos de caché y una entrada suave, sin esperar a Firebase (profile.js) · anterior: // revisión: modales de métricas (Forma/Fatiga/Frescura/ACWR/TSS/Recuperación): se quita el aviso final y la nota de datos mínimos cuando ya hay datos, para que ENTENDIDO quede a la vista sin scroll (index.html) · anterior: // revisión: toques de calidad: datos al día en tiempo real tras marcar/desmarcar una sesión (caché de gamificación, Inicio y Perfil), modales explicativos de ACWR, TSS y recuperación, y barra de progreso con estimación en MIS ZAPATILLAS (calendar.js, gamification.js, profile.js, index.html, i18n-en.js) · anterior: // revisión: Guía: mismo fondo y mismos colores que el resto de la app (fondo con --metal-card, dorado claro, zonas y estados del tema actual) (guia.html) · anterior: // revisión: TU PLAN: la tarjeta de carga aguda/crónica/ACWR se actualiza en tiempo real al marcar, desmarcar o borrar una sesión (calendar.js) · anterior: // revisión: inicio: se quita el círculo «i» de Forma (CTL), Fatiga (ATL) y Frescura (TSB); siguen siendo pulsables (index.html) · anterior: // revisión: inicio: al pulsar Forma (CTL), Fatiga (ATL) o Frescura (TSB) se abre un modal que explica qué es y cómo afecta (index.html, i18n-en.js) · anterior: // revisión: EDITAR EN PROFUNDIDAD al marcar como realizada: pantalla de carga animada «GUARDANDO» hasta que la sesión nueva queda pintada, con salvaguarda de 20 s (calendar.js); las celebraciones esperan a que se quite la pantalla de carga (app.js) · anterior: // revisión: Muro directo, sin «Cargando» ni animaciones: tarjetas o aviso de vacío al instante al entrar (wall.js) · anterior: // revisión: Muro: «CARGANDO» animado de letras de colores y el contenido/aviso de vacío espera a que la animación termine entera (wall.js) · anterior: // revisión: FIX Muro en blanco cuando no hay ningún entrenamiento: ahora sale el aviso «Tus amigos no han publicado nada…» / «No hay entrenamientos recientes…» (wall.js) · anterior: // revisión: tienda del aviso de zapatillas elegida por el admin: casilla «Mostrar en el aviso de zapatillas» en el formulario de tienda (sponsors.js, index.html, i18n-en.js) · anterior: // revisión: selector de foto de perfil más fiable en iOS (profile.js) · anterior: // revisión: botones CANCELAR/GUARDAR del editor de foto de perfil en rejilla de 2 columnas iguales (profile.js) · anterior: // revisión: botones CANCELAR/GUARDAR del editor de la foto de perfil del mismo tamaño y dentro del recuadro (profile.js) · anterior: // revisión: foto de perfil con editor de recorte: mover y ampliar dentro de un círculo antes de subirla (profile.js, i18n-en.js) · anterior: // revisión: visor de mapa GPS sin parpadeo al hacer zoom (gps-track-viewer.js) · anterior: // revisión: quitar el rol de entrenador desvincula a todos sus atletas (borra sus invitaciones y sesiones pendientes) y el usuario pasa a cuenta normal (app.js) · anterior: // revisión: barra de nivel fina con degradado que vira al color del nivel siguiente según el avance (gamification.js) · anterior: // revisión: barra de nivel con carril hueco y pastilla dorada (gamification.js) · anterior: // revisión: barra de nivel con degradado, bolita, animación y «% completado» (gamification.js, i18n-en.js) · anterior: // revisión: barra de nivel sin círculos, con el porcentaje real y acabado de la app (gamification.js) · anterior: // revisión: barra de nivel con frase corta «N km para el nivel X» y círculo ⓘ que abre un modal explicativo (gamification.js, index.html, i18n-en.js) · anterior: // revisión: barra de nivel minimalista: barra gruesa que se rellena hasta el nivel siguiente, sin km/XP ni texto de desglose · anterior: // revisión: puntito marcador sobre la barra de nivel · anterior: // revisión: etiquetas de la barra de nivel: inicio del nivel actual · tú · siguiente nivel · anterior: // revisión: barra de nivel con km y XP + desglose km reales / km por XP · anterior: // revisión: texto «Te quedan X km o Y XP» redondeado hacia arriba a km enteros · anterior: // revisión: nivel: se redondea el ruido de decimales al comparar con el umbral (justo los km que faltan ya suben de nivel) · anterior: // revisión: nivel por km reales + km equivalentes (10 XP de sesiones sin km = 1 km) y texto «Te quedan X km o Y XP» · anterior: // revisión: Comunidad › Buscar sin cobertura: mensaje claro + REINTENTAR y reintento automático · anterior: // revisión: banner de tiendas del Dashboard con puntitos y deslizar izquierda/derecha · anterior: // revisión: nombres de usuario sin distinguir tildes/mayúsculas + botón admin REVISAR NOMBRES PARECIDOS · anterior: // revisión: admin › Control › MANTENIMIENTO: botón LIMPIAR NOMBRES DE USUARIO SIN USO (libera las reservas de nombre de usuarios eliminados o que cambiaron de nombre, mostrando la lista antes de borrar) (index.html, app.js) · anterior: // revisión: eliminar usuario (admin) borra también su nombre de usuario, correo (usersPrivate), perfil social, solicitudes de entrenador y su rastro en alumnos/entrenadores ajenos; los referidos se conservan a propósito (app.js) · anterior: // revisión: admin: al pulsar USUARIOS CON CÓDIGO sale siempre la animación de CARGANDO y la lista aparece entera cuando termina (antes salía de golpe, sobre todo al reabrirla) (referidos.js) · anterior: // revisión: fallo: la «Próxima sesión» de Inicio dejaba iniciar el GPS de una sesión de mañana o de dentro de varios días; ahora, como en el calendario, solo se puede iniciar la de hoy y el botón se bloquea con aviso (index.html) · anterior: // revisión: landing: tarjetas y títulos salen cuando caben enteros en la pantalla (no asomando por el borde inferior), con el fundido de siempre (0,42 s) (index.html) · anterior: // revisión: landing: sin hueco vacío al hacer scroll: las tarjetas empiezan a aparecer casi nada más asomar (margen -2 %) y con un fundido más largo (0,7 s) para que se vea cómo aparecen mientras suben (index.html) · anterior: // revisión: landing: las tarjetas entran un poco más abajo que en v969 (margen del observador de -16 % a -8 %), a medio camino entre el original y el cambio anterior (index.html) · anterior: // revisión: landing: las tarjetas y títulos entran cuando ya han subido un buen trecho en la pantalla, no justo al asomar por abajo (index.html) · anterior: // revisión: referidos en tiempo real: la tarjeta «Invita y gana» del Perfil (código, invitados, pendiente y cobrado) y las listas del admin (pendientes, usuarios con código, historial, invitados) se actualizan solas al detectar Firebase un cambio (referidos.js) · anterior: // revisión: botón RETIRAR DINERO en la tarjeta Invita y gana del Perfil: desactivado hasta 5 € pendientes (avisa del mínimo) y, activo, pide el teléfono de Bizum y envía la petición al Soporte (referidos.js, guia.html, i18n-en.js) · anterior: // revisión: USUARIOS CON CÓDIGO: al pulsar un usuario se abre una ventana con sus invitados (nombre, fecha de alta, estado premium, pagos x/6, pendiente y cobrado) (referidos.js) · anterior: // revisión: novedades y guía: «Velo en tu perfil» pasa a «Consúltalo en tu perfil» (index.html, guia.html) · anterior: // revisión: tarjeta compartible: «RITMO» pasa a «RITMO MEDIO» y bajo la ZONA el ritmo lleva el rótulo «PARTE PRINCIPAL» (share-card.js) · anterior: // revisión: tarjeta compartible v1.1: imagen al doble de resolución y más contraste, pie «HECHO CON RI5» centrado sin dirección, y ritmo de la zona (parte principal) bajo la ZONA; el texto al compartir lleva el enlace con el código de quien comparte (share-card.js) · anterior: // revisión: el mensaje de «Compartir RI5» ya no dice «¡Todo gratis!»; la tarjeta «Invita y gana» del perfil muestra «Pide tu código» con botón PEDIR MI CÓDIGO (abre Soporte) a quien no tiene código; novedades y guía corrigen «Mis mensajes» por Configuración › Soporte (index.html, referidos.js, guia.html) · anterior: // revisión: «Compartir RI5» envía el enlace con ?ref=CÓDIGO y el código en el mensaje cuando el usuario tiene código; quien abre ese enlace lo ve escrito en «Código de invitación» al registrarse; guía actualizada (referidos.js, auth.js, index.html, guia.html) · anterior: // revisión: Invitar: el fondo de la ventana del historial entra con el mismo fundido que el resto de modales de la app (ri5AmigoFondo 0.12 s) (referidos.js) · anterior: // revisión: Invitar: el CARGANDO termina su animación entera antes de enseñar los datos; la ventana del historial tiene tamaño fijo (sin saltos al abrir, cargar o borrar), con entrada suave, y la confirmación de borrado sale encima sin cerrarla (referidos.js) · anterior: // revisión: Invitar: se quita la pantalla de carga a pantalla completa (la de generar plan) en el historial de pagos, el pago, el borrado y el código del perfil; todo usa el «CARGANDO» de la app dentro de su propia lista (referidos.js) · anterior: // revisión: Invitar: el «CARGANDO» de las listas usa el marcador animado de la app y cada pago del historial lleva su papelera para borrarlo, con confirmación (referidos.js) · anterior: // revisión: Invitar: el botón USUARIOS CON CÓDIGO pierde las flechas ▾/▴ (la de plegar se partía en dos líneas y se salía del botón); se abre y se cierra pulsando en cualquier parte del botón (referidos.js, index.html) · anterior: // revisión: Invitar: el administrador ya no ve la tarjeta «Invita y gana» del perfil y tiene el botón VER USUARIOS CON CÓDIGO (código, invitados, pendiente y cobrado de cada uno); el resto de usuarios solo ve «¿Te invitó alguien?» durante el primer mes de la cuenta (referidos.js, index.html) · anterior: // revisión: Invitaciones: HISTORIAL DE PAGOS pasa a ser un botón que abre un modal con todos los pagos, su dueño y el total pagado; tarjeta «Invita y gana» del perfil más pequeña y con borde dorado; el campo «¿Te invitó alguien?» se ve siempre al admin; novedades reordenadas (pedir código, verlo, introducirlo) y página «Invita y gana» en la guía (referidos.js, index.html, guia.html) · anterior: // revisión: modal de novedades con «Invita y gana» (invitar, pedir el código al administrador desde Mis mensajes y usar el código de quien te invitó); RI5_VERSION_NOVEDADES pasa a ri5-v953 para que lo vean todos una vez (index.html) · anterior: // revisión: Invitaciones: historial de pagos (quién cobró, cuándo, cuánto y por qué invitados) bajo las comisiones pendientes; cada pago guarda un único instante (referidos.js) · anterior: // revisión: Invitaciones: nombre a la izquierda y botón PAGADO dorado pegado al borde derecho de la tarjeta (rejilla de dos columnas, sin depender de márgenes automáticos) (referidos.js) · anterior: // revisión: Invitaciones: el botón PAGADO pasa a ocupar el ancho de la tarjeta, debajo del nombre, como el resto de botones dorados de la app (referidos.js) · anterior: // revisión: Invitaciones: tarjeta con relieve de la app (stat-card) y botón PAGADO dorado (button-main) en el panel admin; misma tarjeta en «Invita y gana» (referidos.js) · anterior: // revisión: pestañas del panel admin: «Panel de control» pasa a «Panel» para que no se parta en dos líneas y se corte el borde de la pestaña (index.html) · anterior: // revisión: referidos (2ª parte): comisiones de 2,50 € por mes (máx. 6) al registrar un pago en Gestionar premium, pestaña Invitaciones en el panel admin, tarjeta «Invita y gana» y campo «¿Te invitó alguien?» en Configuración › Perfil, y aviso en el mensaje de bienvenida (referidos.js nuevo, app.js, index.html, auth.js, reglas.js) · anterior: // revisión: referidos (1ª parte): campo «Código de invitación» al registrarse, código asignable por el admin en Gestionar premium y reglas nuevas codigosReferido/referidos (auth.js, app.js, index.html, reglas.js; reglas.js hay que desplegarlo en Firebase) · anterior: // revisión: landing con el tema plateado de la app, tarjetas redondeadas con relieve, DM Sans y entrada letra a letra como la pantalla de carga (index.html) · anterior: // revisión: fuerza complementaria del corredor rehecha (sesiones A/B por fase), plan de gimnasio: gemelos del principiante y descarga real (calendar.js, guia.html, i18n-en.js) · anterior: // revisión: generador de planes: días de calidad sin encadenar ni caer en el día de recuperación, fuerza sin días seguidos entre semanas (calendar.js) · anterior: // revisión: tirada larga automática el día antes de un descanso, día post-tirada solo trote y estiramientos, fuerza sin días seguidos (calendar.js, guia.html, i18n-en.js) · anterior: // revisión: generador de planes: rodajes con duraciones variadas (reparto escalonado, sin minutos repetidos) y rodaje más corto permitido (calendar.js) · anterior: // revisión: generador de planes: fases que suman siempre la duración del plan, taper según distancia y progresivo, y tope de subida semanal del +15 % (calendar.js) · anterior: // revisión: banner de tienda de Inicio: el botón IR A LA TIENDA y el descuento quedan anclados abajo (siempre en el mismo sitio) y solo cambia el aire bajo la descripción (sponsors.js) · anterior: // revisión: banner de tienda de Inicio: cambio animado entre tiendas (la que sale se desliza y se desvanece, la nueva entra) y todas las tarjetas con la misma altura para que el Dashboard no se mueva (sponsors.js) · anterior: // revisión: banner de tienda de Inicio: con más de una tienda activa cambia solo cada 8 s, como los consejos (sponsors.js) · anterior: // revisión: tarjeta compartible: el botón COMPARTIR ya no abre la lista de «me gusta» al cerrarla (wall.js, profile.js, guia.html, i18n-en.js) · anterior: // revisión: tarjeta compartida «Mis zonas de entrenamiento» (training.js): mejor contraste de letras y tarjetas, tanto en tema oscuro como claro · anterior: // revisión: tarjeta compartible del entrenamiento (share-card.js nuevo): botón COMPARTIR en el detalle del último entrenamiento, en las tarjetas propias del Muro y en «Mis últimos entrenamientos» del Perfil (index.html, wall.js, profile.js) · anterior: // revisión: modal de adjuntos: la fila que se abre se elige por el punto de la pantalla donde se pulsa, para que pulsar un enlace nunca abra otro (session-invites.js) · anterior: // revisión: material adjunto: cada enlace del modal abre su propia dirección, se muestra la dirección bajo el título (también en el generador) y no se permite repetir una dirección en la misma sesión (session-invites.js) · anterior: // revisión: Perfil: más separación entre etiqueta y valor en «Datos del perfil», manteniendo el centro (index.html) · anterior: // revisión: Perfil: «Datos del perfil» con etiqueta y valor repartidos a ambos lados del centro exacto (index.html) · anterior: // revisión: Perfil: en «Datos del perfil» etiqueta y valor van centrados juntos en vez de en los extremos (index.html) · anterior: // revisión: solicitudes de amistad e invitaciones de entrenador: el nombre largo ya no se corta con los botones y RECHAZAR va a la izquierda, ACEPTAR a la derecha (friends.js, index.html) · anterior: // revisión: día de hoy del calendario del mismo tamaño que los demás pero más en relieve; Perfil con una sola tarjeta «Datos del perfil» que incluye el botón EDITAR PERFIL (index.html, profile.js, i18n-en.js) · anterior: // revisión: Perfil con foto, nombre y amigos/cálculos/plan arriba, tarjeta del usuario debajo y datos del perfil después; se deshace el cambio de nombre 2 veces al mes (se mantiene 1 cada 30 días) (profile.js, index.html) · anterior: // revisión: Perfil con foto y nombre arriba, tarjeta del usuario debajo y datos del perfil después; el nombre de usuario se puede cambiar 2 veces cada 30 días (profile.js, index.html, guia.html, i18n-en.js; reglas.js hay que desplegarlo en Firebase) · anterior: // revisión: tarjetas destacadas (Inicio: hero con borde dorado y más relieve; Plan: día de hoy en relieve; Perfil: tarjeta del usuario arriba, con borde más grueso en el color del nivel, y datos del perfil debajo más compactos) y botones ZAPATILLAS/HISTORIAL ajustados en 360 px (index.html, profile.js) · anterior: // revisión: pantallas estrechas (Android 360 px): el botón ACCEDER/REGISTRARSE ya no se sale de la tarjeta del login, «Nueva contraseña» deja de cortarse y el selector de idioma de Configuración pasa a dos líneas en vez de salirse (index.html) · anterior: // revisión: historial de cálculos: papelera centrada en vertical y 14 px de separación entre tarjetas (index.html) · anterior: // revisión: historial de cálculos (VAM): tarjetas con el mismo relieve que «Últimos planes» y sin el recorte de sombra a la derecha/abajo que parecía un muro (index.html) · anterior: // revisión: Buscar usuarios: al mantener pulsada la pestaña activa de Todos/Atletas/Entrenadores se abre un modal para elegir el orden NUEVOS / A-Z / Z-A, sin segunda fila de botones (friends.js, index.html) · anterior: // revisión: modal ESTADÍSTICAS de la tienda: tras la animación CARGANDO se ve directamente el modal, sin destello de la pantalla de detrás (sponsors.js) · anterior: // revisión: Historial de zapatillas: papelera de la app en cada zapatilla en lugar de deslizar (profile.js) · anterior: // revisión: último entrenamiento (Dashboard, Muro y Perfil): el tiempo y los km de cada bloque van junto al título del bloque y no en la descripción (index.html, calendar.js) · anterior: // revisión: Historial de zapatillas: al deslizar una zapatilla a la izquierda sale un cuadrado rojo ELIMINAR y, tras confirmar, desaparece del historial (profile.js, gamification.js) · anterior: // revisión: panel admin, tiendas: botón ESTADÍSTICAS como cápsula cuadrada 📊 que abre primero la animación CARGANDO y después el modal; ELIMINAR (rojo, izquierda) y EDITAR (dorado, derecha) con el estilo de la app (sponsors.js) · anterior: // revisión: el nombre de la tarjeta de Inicio usa el hueco libre de la derecha (sin pisar Nivel/plan) y baja la letra de 24 a 16 px como mínimo para verse entero sin puntos suspensivos; el nombre de usuario vuelve a admitir hasta 20 caracteres (app.js, index.html) · anterior: // revisión: los km de las zapatillas ya no se reinician al recalcular: cada zapatilla guarda su kmBase (gamification.js v5.30) · anterior: // revisión: «Mis zapatillas» se abre más rápido: una sola lectura a Firebase en vez de dos (gamification.js v5.29, profile.js v10.26) · anterior: // revisión: vuelta a la versión anterior a «Editar km» y al ajuste del nombre del Dashboard: gamification.js (v5.28), profile.js (v10.25), index.html e i18n-en.js recuperan el estado del v903 · anterior: // revisión: vuelta atrás de la gestión de km de zapatillas: gamification.js y profile.js vuelven a las versiones originales (sin «Editar km» ni kmAjuste); se mantiene el resto (index.html con el nombre completo en el Dashboard) · anterior: // revisión: Dashboard: el nombre recupera el hueco reservado a la insignia de nivel (como la zapatilla) para que un nombre de hasta 20 caracteres quepa en la primera línea (index.html) · anterior: // revisión: Dashboard: el nombre de la tarjeta de perfil ya no se corta con «…»; reduce la letra hasta que cabe y, si no, pasa a otra línea (index.html) · anterior: // revisión: zapatillas: se pueden editar los km de cada una («Editar km») y poner los km que ya tenía al añadirla; esos km se guardan aparte (kmAjuste) y ya no se pierden al recalcular desde el historial (gamification.js, profile.js, i18n-en.js) · anterior: // revisión: red de seguridad de km de zapatillas: si falla el recálculo al desmarcar/borrar una sesión, los km se restan de la zapatilla con la que se hizo (principal u otra) y no siempre de la principal (gamification.js, profile.js, calendar.js) · anterior: // revisión: traducción al inglés de la sugerencia de subir peso en fuerza (i18n-en.js; «Último» y «Apunta el peso que uses» ya estaban traducidos) · anterior: // revisión: pista de peso en fuerza: «Último» siempre visible y sugerencia de subir solo tras 2 sesiones con el mismo peso, con su condición a la vista, sin sugerencia en la semana de descarga y sin darla por hecha (calendar.js) · anterior: // revisión: el detalle de la sesión que se abre desde la última y la próxima sesión del Dashboard también muestra el tiempo/distancia de cada bloque y el esquema de las series (index.html) · anterior: // revisión: en las sesiones de series, la parte principal muestra junto al título el esquema de repeticiones (p. ej. «6 × 400 m») con el mismo estilo discreto (calendar.js) · anterior: // revisión: el tiempo o distancia de cada bloque del detalle de la sesión pasa a texto discreto, sin píldora, en peso normal y color secundario (index.html) · anterior: // revisión: tiempo o distancia de cada bloque (calentamiento, parte principal, enfriamiento) en el detalle de la sesión (calendar.js, session-invites.js, index.html, guia.html) · anterior: // revisión: FIX GPS para corredores rápidos (a partir de ~18 km/h casi no se grababa distancia; tope del filtro anti-saltos a 12 m/s) (gps-tracker.js) · anterior: // revisión: 3 insignias nuevas de distancia (3000, 5000 y 6000 km), racha de meses histórica corregida, insignia de 20 km/h retirada y guía/traducción al día (gamification.js, guia.html, i18n-en.js) · anterior: // revisión: los mensajes de soporte sin leer del admin ahora avisan también en Configuración (barra de abajo) y en la pestaña Administración, no solo dentro de Administración > Soporte (app.js, index.html) · anterior: // revisión: al pulsar Administración por primera vez sale el «CARGANDO» animado mientras se carga todo el panel admin (usuarios, estadísticas, soporte y tiendas) y se muestra ya completo (index.html) · anterior: // revisión: la cuenta admin arranca como un atleta/entrenador (sin precargar estadísticas de usuarios ni lista de tiendas ni historial de sesiones); todo eso se carga al abrir Configuración > Administración (app.js, sponsors.js) · anterior: // revisión: tras iniciar sesión la pantalla de carga ya no se quita con el dashboard a medias: cargarDashboard() espera a la carga en curso en vez de volver al instante (index.html) · anterior: // revisión: modal ESTADÍSTICAS de la tienda: «Cargando» con la animación de la app y sin la raya «—» cuando aún no hay clics (sponsors.js) · anterior: // revisión: el recuento de premium de respaldo (storage.js) ahora suma también a los entrenadores, igual que el contador en vivo del panel admin (era la causa del salto 198 → 200) · anterior: // revisión: panel admin: el contador PREMIUM ya no salta de 198 a 200 al entrar; la precarga del arranque usa el mismo listener en vivo (misma fuente y mismos criterios) que el panel (app.js) · anterior: // revisión: tiendas colaboradoras: los clics de TODOS los usuarios se registran por persona y por origen (banner de Inicio / aviso de zapatillas) en sponsors/{id}/visitantes; el «N clics» del panel admin pasa a ESTADÍSTICAS, un modal en tiempo real (sponsors.js; reglas de Firestore nuevas en reglas.js) · anterior: // revisión: el plan bajo el NIVEL pasa a ser solo texto minimalista (sin píldora ni fondo): gris en Standard y dorado en Premium (index.html) · anterior: // revisión: la píldora de plan de Inicio ya se lee: clases propias plan-standard/plan-premium (la clase «premium» chocaba con otros estilos); letras blancas sobre píldora oscura y marrón oscuro sobre la dorada (index.html, app.js) · anterior: // revisión: píldora STANDARD/PREMIUM bajo el NIVEL en la tarjeta de inicio; al pulsarla abre el modal informativo de plan, igual que la del Perfil (index.html, app.js) · anterior: // revisión: Editar perfil sin el ✏️ del título y botón de cámara de la foto cuadrado con esquinas redondeadas, como los botones de la app (profile.js, index.html) · anterior: // revisión: modal «Foto de perfil» sin emoticonos en los botones (index.html) · anterior: // revisión: en Editar perfil vuelve la insignia de cámara sobre la foto; al pulsarla se abre un modal «Foto de perfil» con CAMBIAR FOTO, ELIMINAR y CANCELAR a la izquierda (profile.js, index.html) · anterior: // revisión: la guía de la app se abre al instante, sin el fundido que dejaba ver la app oscura de detrás (parpadeo en tema oscuro) (index.html) · anterior: // revisión: en Editar perfil, los botones CAMBIAR y ELIMINAR de la foto van debajo del avatar, del mismo tamaño y simétricos, con el estilo de botón de la app (profile.js, index.html) · anterior: // revisión: papelera roja para eliminar la foto en Editar perfil (profile.js) · anterior: // revisión: guía actualizada (tipo Test, Comunidad, foto y nombre de usuario) y papelera de foto en Editar perfil (guia.html, profile.js, index.html) · anterior: // revisión: nuevo tipo de sesión «Test» y Editar perfil sin botones de foto (session-invites.js, calendar.js, wall.js, gamification.js, profile.js, index.html) · anterior: // revisión: panel admin en vivo (lista de usuarios y contadores) y mapa directo en «Mis últimos entrenamientos» del Perfil (app.js, profile.js) · anterior: // revisión: el índice de usuarios de Comunidad se actualiza en vivo ante cualquier cambio (friends.js) · anterior: // revisión: los usuarios recién registrados aparecen al momento en Atletas/Entrenadores/buscador (friends.js) · anterior: // revisión: Atletas/Entrenadores/buscador muestran la animación CARGANDO de la app en vez de «Buscando...» (friends.js) · anterior: // revisión: los filtros Atletas/Entrenadores de Comunidad salen al instante, sin «Buscando...» (friends.js, app.js) · anterior: // revisión: al pulsar Comunidad o Configuración se precargan todas sus subpestañas, sin cargas al tocarlas (app.js) · anterior: // revisión: Comunidad > Buscar > Todos ya no sale con un solo usuario al abrir la app (friends.js) · anterior: // revisión: al cambiar o eliminar la foto, el Dashboard se actualiza al instante; en Editar perfil, ELIMINAR a la izquierda y CAMBIAR FOTO a la derecha (profile.js, index.html) · anterior: // revisión: selector de zapatilla junto a la valoración en el modal de datos de sesión (manual, editada y extra) y en el final del GPS (calendar.js, gps-tracker.js, i18n-en.js) · anterior: // revisión: las sesiones enviadas por un entrenador para un día ya pasado no se muestran al abrir la app y se marcan caducadas (session-invites.js, reglas.js, i18n-en.js) · anterior: // revisión: varias zapatillas activas con una principal, selector de zapatilla al terminar cada sesión y km por zapatilla (gamification.js, calendar.js, profile.js, sponsors.js, i18n-en.js) · anterior: // revisión: Editar y Borrar del chat de soporte sin subrayado (app.js) · anterior: // revisión: en el chat de soporte del admin, Editar y Borrar pasan encima de la fecha, más pequeños, en minúscula y con más separación del texto (app.js, i18n-en.js) · anterior: // revisión: chat de soporte del admin: hora legible (marrón sobre dorado), botones EDITAR y BORRAR en cada mensaje propio, traducciones (app.js, storage.js, i18n-en.js, reglas.js) · anterior: // revisión: el saludo de bienvenida de un entrenador sin fecha de caducidad muestra PREMIUM en vez de Invalid Date (auth.js) · anterior: // revisión: entrenadores premium por defecto en el panel de admin (filtro, etiqueta, lista y contador) y al quitar el rol vuelven a standard si su suscripción terminó (app.js, storage.js) · anterior: // revisión: doble check azul como el chat en el soporte del admin; búsqueda de usuarios por cualquier parte del nombre y filtros premium/fechas sobre todos los usuarios (app.js) · anterior: // revisión: check de leído (✓ enviado, ✓✓ leído) en los mensajes del admin dentro del chat de soporte (app.js, storage.js) · anterior: // revisión: barra de búsqueda de usuario en el soporte del administrador (app.js, index.html) · anterior: el admin ya no se envía a sí mismo los mensajes de soporte masivos y las bolitas de soporte propias se reinician solas (app.js, storage.js) · anterior: // revisión: el sello de verificado con el mismo tamaño proporcional al nombre en toda la app (app.js, index.html) · anterior: // revisión: fix del chat: la confirmación de vaciar chat (papelera) sale por encima de la ventana del chat (index.html) · anterior: // revisión: al abrir una sesión o pack recibido ya no sale un cuadrado pequeño con «CALCULANDO» en medio de la pantalla: solo la pantalla de carga y luego la ventana completa (session-invites.js) · anterior: // revisión: el sello de verificado queda centrado exactamente con la altura de una mayúscula del nombre (index.html) · anterior: // revisión: el sello de verificado (atleta, entrenador y administrador) se centra verticalmente con el nombre (index.html) · anterior: // revisión: la sensación (Muy dura, Justa, Bien, Excelente) también se elige en las sesiones extra (manuales de carrera y fuerza) y al finalizar una sesión con GPS (calendar.js, gps-tracker.js) · anterior: // revisión: selector «¿Cómo te sentiste?»: texto centrado entre el nombre y los botones, y botones de sensación con colores más claros y borde más visible (calendar.js) · anterior: // revisión: el desplegable de la zona de esfuerzo real del modal de datos de la sesión muestra debajo el rango de ritmo (mín–máx min/km) de la zona elegida (calendar.js) · anterior: // revisión: selector «¿Cómo te sentiste?» más discreto: botones planos con letra y borde del color de cada sensación, y ventana de sesión de fuerza más amplia y con más aire (calendar.js) · anterior: // revisión: selector «¿Cómo te sentiste?» con botones del estilo de la app (borde dorado al elegir) y colores de sensación más suaves (calendar.js, wall.js) · anterior: // revisión: la valoración «¿Cómo te sentiste?» (opcional) se elige en la ventana de confirmar la sesión, más pequeña, y sale del detalle de sesión; datos de fuerza ordenados en las tarjetas del Muro y Perfil (calendar.js, wall.js, profile.js, guia.html, i18n-en.js) · anterior: // revisión: fix de la línea oscura del mini-mapa en vivo del Perfil: fondo del color del mapa y teselas sin rendija (wall.js) · anterior: // revisión: fix de la línea oscura del mini-mapa en vivo del Perfil (fondo claro y teselas sin rendija) y de la imagen cacheada (wall.js) · anterior: // revisión: la valoración de la sesión (Muy dura, Justa, Bien, Excelente) pasa a ser la «Sensación» de la tarjeta del Muro y del Perfil y ya no ajusta planes (calendar.js, wall.js, profile.js, index.html, guia.html, i18n-en.js) · anterior: // revisión: un plan nuevo (running o gimnasio) ya no se suaviza ni endurece por la valoración (muy dura/excelente) de las sesiones del plan anterior (calendar.js, guia.html, i18n-en.js) · anterior: // revisión: generador de gimnasio: niveles que cambian de verdad (reparto, RIR, ejercicios, volumen y técnicas de intensidad para avanzado) y biblioteca ampliada a 161 ejercicios (kettlebell, TRX, bandas, calistenia, máquinas y variantes) (calendar.js, session-invites.js, guia.html, index.html, i18n-en.js) · anterior: // revisión: modal de novedades renovado: plan de gimnasio, pesos, biblioteca de ejercicios, calendario propio y sesiones de fuerza para entrenadores (index.html, i18n-en.js) · anterior: // revisión: historial de entrenador: pestañas con texto centrado, recibidas paginadas de 10 en 10 y con opción de quitarlas del historial (session-invites.js, guia.html, i18n-en.js) · anterior: // revisión: biblioteca personal de ejercicios propios (con grupo y usada por el generador), descanso de las series parado o en zona, historial de entrenador con sesiones recibidas y reenvío (session-invites.js, calendar.js, app.js, guia.html, i18n-en.js) · anterior: // revisión: biblioteca de ejercicios: el ejercicio añadido se marca rellenando toda la tarjeta de dorado (sin la ✓) y las tarjetas ganan ancho para el nombre (session-invites.js, i18n-en.js) · anterior: // revisión: biblioteca de ejercicios: solo se abrevian Extensión, Elevaciones e inclinado; el resto de palabras siempre completas (session-invites.js) · anterior: // revisión: biblioteca de ejercicios: nombres completos en cada tarjeta (letra ajustada a medida, abreviaturas solo si hace falta y dos líneas como último recurso) (session-invites.js) · anterior: // revisión: guía de gimnasio actualizada (pesos, sesión propia con biblioteca, glúteo y tirón) (guia.html, i18n-en.js) · anterior: // revisión: pesos de fuerza guardados en users/{uid}/cargas (pasan entre planes y dispositivos; el plan sirve de respaldo hasta desplegar reglas.js) (calendar.js, app.js, reglas.js) · anterior: // revisión: pesos de fuerza (casilla de kg por ejercicio con último peso y sugerencia, en calendar.js) y biblioteca de ejercicios: al pulsar de nuevo un ejercicio se quita en vez de duplicarse (session-invites.js) · anterior: // revisión: generador de planes de gimnasio: glúteo con trabajo directo de cadera (hip thrust, sumo) en piernas y cuerpo completo, más tirón que empuje y el principiante conserva bíceps y glúteo (calendar.js) · anterior: // revisión: biblioteca de ejercicios de fuerza: ejercicio propio, grupo muscular en desplegable, tarjetas centradas con nombre acortado y desplegables de la fila sin flecha (session-invites.js) · anterior: // revisión: generador de sesiones de fuerza con biblioteca de ejercicios, series × repeticiones × descanso × RIR y carga por RIR; reenviar con tiempo por bloque (session-invites.js, calendar.js, i18n-en.js) · anterior: // revisión: landing y guía actualizadas con el plan de gimnasio (index.html, guia.html, i18n-en.js) · anterior: // revisión: nueva modalidad GIMNASIO en «+ NUEVO PLAN» (calendar.js, index.html, app.js, i18n-en.js) · anterior: // revisión: el modal de «Mensaje para…» se sube sobre el teclado del móvil (app.js) · anterior: // revisión: se acaba el «apagón» de color al abrir Administración → Panel (degradado de la tarjeta principal fijo, index.html) · anterior: // revisión: aviso «Recorrido privado» con botón AGREGAR AMIGO (app.js, wall.js, i18n-en.js) · anterior: // revisión: Muro: minimapa de no amigos con capa de niebla, sin texto, y aviso modal al tocarlo (wall.js, i18n-en.js) · anterior: // revisión: Muro: minimapa borroso y sin toque para quien no es amigo (wall.js, i18n-en.js) · anterior: // revisión: admin: ficha (VER) con el estado premium real (Caducado) y listas Todos/Premium/Nuevos sin el límite de 100 usuarios (app.js, i18n-en.js) · anterior: // revisión: admin: la lista Premium solo muestra premium vigente (coincide con el contador) y sin ⭐; la ⭐ solo en las demás listas (app.js) · anterior: // revisión: píldora «GPS» alineada con el texto de su izquierda en el historial de sesiones y en la última sesión del Home (profile.js, index.html) · anterior: // revisión: texto «GPS» de la píldora centrado ópticamente (bajado 1 px por la sombra interior) (index.html, wall.js, profile.js) · anterior: // revisión: píldora «GPS» en relieve dorado como la pestaña activa de la barra inferior (index.html, wall.js, profile.js) · anterior: // revisión: miniatura del mapa del Muro vuelve a zoom 16 (sin números de portal) (wall.js) · anterior: // revisión: botones GUARDAR Y SALIR (rojo) y SIGUIENTE (verde) del GPS con acabado metálico (index.html) · anterior: // revisión: miniatura del mapa del Muro a zoom 17 y botones CANCELAR/COMENZAR del GPS con esquinas redondeadas (wall.js, gps-tracker.js) · anterior: // revisión: tarjetas de «Mis zonas» del Home más claras, con el mismo metal que el resto de tarjetas (index.html) · anterior: // revisión: tarjetas «Esta semana» (sesiones/km/calorías) adaptables a pantallas estrechas y Android con tamaño de pantalla grande (index.html) · anterior: // revisión: todas las animaciones de «cargando» con la misma paleta pastel y borde suave (app.js, index.html) · anterior: // revisión: el relleno final de las pestañas se ajusta a la altura real de la barra inferior (menos hueco) · anterior: // revisión: al llegar al final de cualquier pestaña, la barra inferior ya no tapa el último botón (index.html) · anterior: // revisión: al cerrar sesión el login queda arriba, centrado y sin franja oscura debajo (index.html, auth.js) · anterior: // revisión: el Muro ya no parpadea al dar «me gusta» (wall.js) · anterior: // revisión: emoticonos de la barra inferior alineados (👥 igual de alto que los otros tres) y conjunto un poco más bajo en la píldora (index.html) · anterior: // revisión: emoticono y texto de la barra inferior centrados verticalmente en la píldora (index.html) · anterior: // revisión: píldora de la barra inferior más alta, el emoticono ya no roza el borde (index.html) · anterior: // revisión: ACCEDIENDO/REGISTRANDO con el botón dorado y letras que acaban en dorado oscuro (auth.js; index.html vuelve al original) · anterior: // revisión: ACCEDIENDO/REGISTRANDO sobre grafito metálico con letras que acaban en dorado, como «Hasta pronto» (index.html, auth.js) · anterior: // revisión: cierre de sesión con la animación de letras «Hasta pronto» / «See you soon» (auth.js, i18n-en.js) · anterior: // revisión: ACCEDIENDO/REGISTRANDO sin borde, colores de siempre un tono más oscuros · anterior: // revisión: borde de cada letra = su color más oscuro · anterior: // revisión: ACCEDIENDO/REGISTRANDO con colores de siempre y borde oscuro por letra · anterior: // revisión: letras ACCEDIENDO/REGISTRANDO con contraste y botón ¿OLVIDASTE TU CONTRASEÑA? ajustado · anterior: // revisión: un solo listener alimenta Todos y Mis amigos en tiempo real · anterior: // revisión: muro precarga Todos y Mis amigos · anterior: // revisión: sin salto al cambiar Todos/Mis amigos en el muro · anterior: // revisión: sin flecha › junto a los Me gusta del historial · anterior: // revisión: «Me gusta» del historial abre quién dio like · anterior: // revisión: sin chincheta 📍 en las etiquetas/botones de GPS · anterior: // revisión: filas del historial desplegables con detalle y recorrido GPS · anterior: // revisión: botón VER TODO MI HISTORIAL en Perfil · anterior: // revisión: textos por defecto de sesiones traducibles y sin «programada por tu entrenador» · anterior: // revisión: modal de foto sin AGREGAR en tu propia foto y sin confundir usuarios · anterior: // revisión: color de barras/líneas calculado al dibujar (dorado en oscuro, marrón en claro) · anterior: // revisión: barras de la gráfica también cambian de color con el tema · anterior: // revisión: repintado de gráficas también por observador de clase del body · anterior: // revisión: gráficas se recolorean al cambiar de tema · anterior: // revisión: modal de foto con CANCELAR/AGREGAR en vez del círculo · anterior: // revisión: foto de usuario en grande al tocar el avatar · anterior: // revisión: texto legible en burbuja enviada del chat · anterior: // revisión: botón ELIMINAR SESIÓN igual que CERRAR SESIÓN · anterior: // revisión: todos los círculos de usuario con el relieve de Soporte y foto del Dashboard con aro del color del nivel (index.html, app.js) · anterior: todos los círculos de usuario planos (foto del Dashboard, Perfil, Amigos, Muro) como los de Soporte, sin relieve (index.html) · anterior: círculos de usuario de Soporte iguales a los de Amigos/Muro, sin relieve (app.js) · anterior: Editar zona con GUARDAR dorado (training.js) y Editar tienda con CANCELAR y GUARDAR del mismo tamaño (index.html) · anterior: botón CERRAR SESIÓN del perfil con relieve y profundidad como el resto de botones (index.html) · anterior: píldora de la barra inferior con su tamaño y forma de siempre, HUNDIDA en la placa (muy marcada) y que se desliza hasta la pestaña pulsada (index.html) · anterior: píldora de la barra inferior más alta, con aire alrededor del emoticono y el texto (index.html) · anterior: píldora deslizante de la barra inferior retirada (vuelve a ser la de antes) (index.html) · anterior: el SW nuevo se activa en cuanto guarda la página principal (instalación más rápida con mala cobertura) + página de rescate reset.html · anterior: carga forzada: la página principal (index.html / navegación) se pide siempre a la red saltándose la caché HTTP del navegador (sw.js) · anterior: fix página en blanco: la píldora de la barra inferior entraba en un bucle del observador (index.html) · anterior: píldora de la barra inferior hundida en la placa (index.html) · anterior: barra inferior con la píldora dorada en relieve que se desliza entre pestañas y listas del panel admin sin «pared» a la derecha (index.html, app.js) · anterior: las animaciones de «Cargando…» terminan siempre enteras antes de mostrar el contenido (app.js, wall.js, profile.js, session-invites.js) · anterior: «Cargando…» de listas/modales/botones con la animación de letras (app.js, wall.js, profile.js, session-invites.js, i18n-en.js) · anterior: pantallas de carga (GENERANDO, EN PROCESO…) con el fondo y las letras del splash de entrada (index.html, app.js) · anterior: campos de Gestionar premium/entrenador y del aviso de mensaje con borde oscuro y relieve iguales, fecha del mismo tamaño (index.html, app.js) · anterior: filtros de fecha del panel admin con etiqueta «Desde» / «Hasta» y fecha centrada (index.html, app.js) · anterior: panel admin: sin «pared» a la derecha de los botones de usuario, datos del usuario en casillas con relieve y fecha de premium con el mismo campo que el resto (index.html, app.js) · anterior: panel admin: botones de usuario sin recorte lateral y campos de los modales Premium/Entrenador con el mismo estilo que el resto (index.html) · anterior: quitado el botón duplicado «HISTORIAL DE CÁLCULOS» de la pestaña Plan (el de arriba, HISTORIAL / OCULTAR HISTORIAL, hace lo mismo) (index.html) · anterior: la píldora de la barra inferior vuelve a su ancho original (no se sale de la pantalla en los extremos) y la letra baja a 9 px para que «Configuración» quepa con aire (index.html) · anterior: la etiqueta «Configuración» cabe dentro de la píldora de la barra inferior (píldora más ancha, letra 9,5 px sin espaciado) (index.html) · anterior: píldora de la pestaña activa de la barra inferior en el dorado claro de la app, con letras marrones (index.html) · anterior: contorno de las papeleras en blanco suave (78 %) para que no destaquen (index.html) · anterior: papeleras 🗑️ con solo el contorno en blanco (icono de línea, interior transparente) en lugar del emoji con relleno blanco (index.html) · anterior: papeleras en blanco y más aire bajo EDITAR ZONA; quitado el borde blanco de papeletas y modales (solo queda en las papeleras 🗑️); todas las papeleras 🗑️ (chat, entrenos del perfil, historiales) con el mismo botón y filo blanco en tema oscuro (index.html) · anterior: filo blanco de relieve en todas las papeletas y modales del tema oscuro, incluidas las creadas por JS (index.html) · anterior: tema oscuro vuelve a sus colores originales y las papeletas llevan filo blanco de relieve (index.html) · anterior: papeletas del tema oscuro más contrastadas con el fondo y CERRAR PLAN / ANTERIOR-SIGUIENTE / papeleras / EDITAR ZONA como el resto de botones (index.html, training.js) · anterior: el modal «Elige los días» ya no se recoloca al marcar varios días (caja de resumen de altura fija) (session-invites.js) · anterior: dorado claro único en botones (CALCULAR, ACCEDER, ENTRAR, CHAT, GUARDAR) y día de hoy marcado en el calendario del generador de sesiones (index.html, session-invites.js) · anterior: GUARDAR dorado en Editar tienda y tarjeta de usuario del admin sin cortar el último botón (index.html) · anterior: dorado claro en GUARDAR, tarjeta de usuario del admin sin cortar opciones y detalle de usuario sin cortar por la derecha (index.html) · anterior: GUARDAR de Editar perfil dorado con letras marrones (index.html) · anterior: panel admin con botones y listas como el resto de la app y contador Premium sin caducados (index.html, app.js, storage.js) · anterior: texto de botones dorados legible en tema claro · anterior: botones de «Cambiar zapatillas» iguales · anterior: botones SÍ/NO, recuperar contraseña y zapatillas como botón normal · anterior: botones de modales del Perfil como botón normal · anterior: CERRAR del detalle de sesión como botón normal · anterior: texto de desplegables centrado en su caja · anterior: filas con casilla pulsables en toda la caja · anterior: CANCELAR como botón y botones de perfil no flotantes · anterior: editar perfil y desplegables unificados, círculo de zona más ancho · anterior: color de zona unificado en Muro, Perfil, Dashboard y Entreno · anterior: splash de entrada más legible (letras en negrita, dorado más claro, sombra y colores de nivel con más contraste) · anterior: contraste, tarjetas de consejos doradas, borde de zonas, gráfica de progreso 7D/30D y sin halo blanco · anterior: tema metálico con más contraste y sin halo blanco (index.html, guia.html) · anterior: el modal de novedades anuncia el nuevo diseño metálico (RI5_VERSION_NOVEDADES = 'ri5-v690') · anterior: repaso completo del tema metálico (chat, calendario con colores de estado, modales, estilos creados por JS, texto sobre dorado) · anterior: estilo metálico también en landing, splash, guía, GPS y tarjeta compartida (index.html, guia.html, gps-tracker.js, training.js) · anterior: estilo metálico en relieve en toda la app, grafito claro / plata (index.html) · anterior: i18n.js mantiene el botón de idioma fijo también abajo del todo y durante 1,5 s tras cada cambio · anterior: i18n.js corrige el scroll probando todos los contenedores desplazables (sin saltos al cambiar de idioma) · anterior: i18n.js mantiene el botón de idioma fijo en pantalla durante el cambio (sin saltos) · anterior: en planes personalizados el detalle de la sesión se muestra tal cual lo escribió quien la creó (calendar.js) · anterior: planes personalizados como «Tu calendario personalizado» (nombre, tarjeta de Últimos planes y plan nuevo) fusionado con el cambio de idioma (app.js, calendar.js, session-invites.js) · anterior: 🚶 de Caminar también en el visor de rutas GPS y en «Próxima sesión» de Inicio (gps-track-viewer.js, index.html) · anterior: emoji 🚶 de Caminar también en muro, perfil e Inicio (wall.js, profile.js, index.html) · anterior: Caminar con su icono y nombre en los modales de sesión extra y editar en profundidad (calendar.js) · anterior: Caminar a 5,5 km/h y 4,0 MET (session-invites.js, calendar.js) · anterior: Caminar da el 40 % de XP pero sus km cuentan completos (gamification.js) · anterior: «Caminar» admite el botón «+ Fuerza» después de andar (session-invites.js, calendar.js) · anterior: nuevo tipo de sesión «Caminar» (un solo paso en Z1, 5 km/h y calorías por MET) (session-invites.js, calendar.js) · anterior: buscador en «Mis amigos» que filtra la lista en local (index.html, friends.js) · anterior: la carrera extra de una sesión se puede medir en minutos o en kilómetros (session-invites.js) · anterior: los textos nuevos de las zonas también se aplican a los cálculos ya guardados (training.js) · anterior: textos de las zonas y del enfriamiento revisados con criterio científico, sin «toxinas» ni «eliminar lactato» (training.js, calendar.js) · anterior: «Compartir RI5» vuelve a la altura estándar de los botones (52 px) con 16 px arriba y abajo; barra de búsqueda centrada entre pestañas y lista (sin el margen inferior global del input) (index.html) · anterior: «Compartir RI5» y barra de búsqueda con el mismo espacio arriba y abajo (index.html) · anterior: Todos/Atletas/Entrenadores y Recibidas/Enviadas/Entrenador vuelven a las pestañas de carpeta de la app; «Compartir RI5» centrado verticalmente entre Amigos/Muro y Buscar (index.html) · anterior: chips con esquinas de 14 px (no píldora), botón «Compartir RI5» verde más pequeño y logo «RI5» como estaba (index.html) · anterior: Comunidad: filtros Todos/Atletas/Entrenadores y Recibidas/Enviadas/Entrenador como chips de una línea, botón «Compartir RI5» discreto y logo «RI5» de la cabecera más grande y con más contraste (index.html) · anterior: buscar usuarios: la barra de búsqueda baja debajo de las pestañas Todos/Atletas/Entrenadores y se quita el título «USUARIOS» (index.html) · anterior: fix pestañas activas en tema claro (el tinte se calculaba con los colores del tema oscuro) (index.html) · anterior: pestañas tipo carpeta con el mismo tinte/borde dorado que la pestaña activa de la barra inferior, en toda la app (Comunidad, Buscar/Solicitudes/Mis Amigos, filtros, Perfil y Administración) (index.html) · anterior: login: Entrar/Crear cuenta centrados verticalmente en su recuadro y con esquinas concéntricas; «Historial de cálculos» con el tamaño y forma del resto de botones (index.html) · anterior: filtro «Mis amigos» del Muro con 🤝 (el 👥 es de Comunidad) (index.html) · anterior: pestañas tipo carpeta abierta y emojis encima en Todos/Atletas/Entrenadores y en el filtro del Muro (index.html), filtros de Solicitudes acotados a sus propias pestañas (index.html, app.js) · anterior: dato nulo de minutely_15, umbrales de lluvia originales, carrera del filtro del muro · anterior: muro: filtro Todos/Mis amigos · anterior: buscar usuarios: filtro Todos/Atletas/Entrenadores · anterior: tiempo: siempre la ubicación actual (GPS nuevo en cada apertura, reintento de alta precisión, sin lugares antiguos) (app.js) · anterior: tiempo de Inicio en tiempo real: lluvia según los últimos 15 min medidos, sin caché y con refresco al abrir/volver/recuperar red (app.js) · anterior: aviso «Has usado todos tus atletas» al llegar al cupo de un entrenador; el cupo cuenta también las invitaciones pendientes y se comprueba al aceptar (friends.js, storage.js, app.js) · anterior: sello del administrador también en búsqueda/explorar usuarios y en el panel de administración (friends.js, app.js) · anterior: «Entrenado por» muestra el sello con la «R» si el entrenador es el administrador (friends.js) · anterior: sello del administrador con la «R» de RI5 en vez de la V (app.js) · anterior: sello de verificado y píldora «Administrador» junto al nombre del administrador en todos los sitios (app.js, calendar.js, storage.js) · anterior: botón «VER PERFIL» de «Me gusta» con el estilo de botón pequeño estándar, sin forma de píldora (wall.js) · anterior: botón «VER PERFIL» de «Me gusta» centrado verticalmente (wall.js) · anterior: el texto «VER PERFIL» del botón de la lista de «Me gusta» ya no se sale del recuadro (wall.js) · anterior: botón «ver/ocultar» de contraseña igual que el resto de botones pequeños (index.html) · anterior: píldora «Entrenador» pegada al nombre en todos los sitios (index.html) · anterior: píldora «Entrenador» más cerca del nombre en la tarjeta de Inicio (index.html) · anterior: píldora «Entrenador» y sello en la tarjeta de Inicio (index.html, app.js) · anterior: 5 km / 10 km / media / maratón en una sesión solo con GPS (gamification.js, guia.html) · anterior: insignias solo las que respalda el historial: la fuerza no da km, solo se anuncia lo que gana cada sesión y se retiran las no reales (gamification.js, calendar.js) · anterior: píldora y sello de entrenador en el Muro, «Me gusta» y Perfil (también en entrenos ya publicados) y GPS del tiempo que solo guarda «no» si el permiso se deniega de verdad (app.js, calendar.js, wall.js, profile.js, storage.js) · anterior: revisión de modales que se relevan sin parpadeo: «CANCELAR SOLICITUD» (el perfil se cierra solo tras confirmar), perfil abierto desde «Me gusta» (Muro y Perfil), datos de la sesión tras editar en profundidad y opciones de sesión extra (friends.js, wall.js, profile.js, calendar.js, index.html) · anterior: solicitud de amistad: el modal del mensaje ya no parpadea al abrirse desde el perfil del Muro (friends.js) · anterior: revertido el cambio global de entrada de modales (ya funcionaban): vuelven el bloque original de app.js y el CSS de index.html; se mantienen los botones unificados y el detalle de usuario del admin sin parpadeo · anterior: revisión global: todos los modales entran sin parpadeo (tarjeta opaca, fondo que oscurece solo) y botones unificados: diálogos 46 px, chips 28 px sin forma de píldora, GPS con esquinas redondeadas como el resto (app.js, index.html, profile.js, wall.js, friends.js, session-invites.js, training.js, sponsors.js, calendar.js, gps-tracker.js) · anterior: admin: el detalle de usuario («Ver») ya no parpadea al abrir: tarjeta opaca y fondo sin desenfoque (index.html) · anterior: tarjeta compartida de zonas sin «@usuario» (training.js) · anterior: quitado el «@usuario» de todas las tarjetas de usuario: buscar, amigos, solicitudes, tarjeta de amigo, perfil y buscador del muro (friends.js, profile.js, wall.js) · anterior: «Entrenador» siempre debajo del nombre y sello de verificado a su derecha; botones de los avisos (NO/SÍ, cancelar/confirmar) con la altura y el redondeo del resto de la app (app.js, index.html, friends.js) · anterior: admin: al pulsar Entrenadores o Premium en «Ver privilegios» la pantalla baja sola hasta su lista (app.js, index.html) · anterior: adjuntos: un solo botón «📎 ADJUNTOS (n)» que abre un modal con enlaces y archivos por separado, y máximo de 5 a 10 (session-invites.js, guia.html) · anterior: solicitud de amistad: primero se pregunta «¿quieres añadir un mensaje?» (ESCRIBIR MENSAJE / SIN MENSAJE) y el mensaje admite hasta 200 caracteres (friends.js, storage.js) · anterior: tiempo: la ubicación y el tiempo se leen de nuevo al abrir, recargar, volver a la app e iniciar sesión (app.js, auth.js) · solicitud de amistad con mensaje corto opcional (friends.js, storage.js, index.html) · anterior: guía: el botón «RI5 Premium» ocupa la columna derecha junto a «Zapatillas» en vez de quedar suelto debajo (guia.html) · anterior: guía: nuevo tema «Inicio y el tiempo» y aclaración del tope de recuperación de la fuerza (guia.html) · anterior: dashboard: las calorías de la semana suman también las de las sesiones de fuerza (index.html) · anterior: tarjetas de consejos (login, Inicio y Entreno) con fondo dorado claro (index.html) · anterior: ubicación: se vuelve a leer el GPS al abrir/recargar la app cuando el permiso ya está concedido, sin avisos (app.js) · anterior: admin: al desplegar «Ver privilegios» la pantalla sube sola para que se vean los botones (app.js) · anterior: admin: cambio de nombre sin límite de 30 días (profile.js) y botón «Reenviar sesión» siempre visible (calendar.js) · anterior: quitados los símbolos de terminal (>, >>, _ y corchetes [ ]) de títulos y botones; el resto de modales (confirmación, bienvenida, perfil, privacidad, zonas, plan, novedades, etc.) sin parpadeo al abrir (index.html, auth.js) · anterior: modal de suscripción (Premium/Standard) sin parpadeo al abrir: tarjeta opaca y fondo sin desenfoque, como el perfil de amigo (index.html) · anterior: tarjetas de consejos sin símbolos de terminal (login, Inicio y Entreno) y títulos del generador de sesiones en dorado (index.html, app.js) · anterior: emoticono de Entrenador: 📋 en lugar de 🎯 (index.html, app.js, friends.js, session-invites.js, guia.html) · anterior: adjuntos (enlaces/archivos) solo en el generador de envío, no en el propio calendario ni en la sesión extra (session-invites.js, guia.html) · anterior: vuelven los emoticonos en barra, pestañas, chat y administración (emoji arriba y texto abajo) (index.html, app.js) · anterior: iconos en gris y el activo en el dorado de la app con relleno suave (index.html) · anterior: iconos de línea propios (barra, pestañas, chat) y sprite fuera del comentario (index.html, app.js) · anterior: pestañas de Perfil y Administración con icono arriba y texto abajo, sin emoticonos en «cómo fue la sesión», 🎓 en Entrenadores (index.html, app.js) · anterior: emoticonos recuperados en barra, pestañas, solicitudes, chat y avisos (index.html, app.js) · anterior: emoticonos de barra y pestañas recuperados · anterior: estilo unificado: tipografía, botones, dorado, diálogos propios · anterior: bordes redondeados unificados (14 px controles / 16 px tarjetas y modales) · anterior: textos sin estilo terminal, toasts unificados, solicitud de baja al admin · anterior: index.html + session-invites.js: chat sin parpadeo y adjuntos solo para entrenadores/admin · anterior: app.js 4.90: permiso de ubicación solo la primera vez · anterior: gps-tracker.js v5.22: todos los pitidos al mismo volumen · anterior: gps-tracker.js v5.21: contraste intermedio y pitidos más suaves · anterior: gps-tracker.js v5.20: 2 pitidos por bloque, final de 0,5 s, sin pitidos al empezar · anterior: gps-tracker.js v5.19: pantalla previa legible y pitidos más audibles · anterior: gps-tracker.js v5.18: voz guía o música con pitidos fuertes · anterior: gps-tracker.js v5.17: el mapa ya no salta al cambiar de bloque · anterior: gps-tracker.js v5.16: la voz ya no deja la música pausada + interruptor VOZ SÍ/NO · anterior: gps-tracker.js v5.15 + gamification.js v5.24 + guía: música y GPS en sintonía (pausa, cortes al salir de la app, sin reanudar audio al volver) · anterior: gps-tracker.js v5.12: audio compartido con otras apps (Spotify ya no se pausa al iniciar la sesión GPS ni al hablar la app) · anterior: gps-tracker.js: vuelve la voz que habla al inicio y en cada cambio de bloque · anterior: Revisión audio anti-bloqueo y vigilante GPS (gps-tracker.js) · anterior: Fix: separación entre el material adjunto y Ritmo/Sensación/Zona en el detalle de la sesión (calendar.js) · anterior: Fix: parpadeo al abrir la sesión de hoy desde el calendario (calendar.js, index.html) · anterior: GPS: tras cada aviso de voz la app suelta el audio para que la música del móvil se reanude sola (gps-tracker.js) · anterior: Fix: destello al abrir la sesión de hoy (botón GPS sin mouseenter/mouseleave) (calendar.js, index.html) · GPS: la música del móvil ya no se para al iniciar la sesión (audio ambient) y la voz suena a volumen máximo (gps-tracker.js) · anterior: Adjuntos: «+ ENLACE» abre una ventanita fija arriba de la pantalla, siempre visible sobre el teclado (session-invites.js) · anterior: Adjuntos: el formulario de enlace se alinea con sus botones AÑADIR/CANCELAR visibles junto al teclado (session-invites.js) · anterior: Adjuntos: al pulsar «+ ENLACE» el formulario se desplaza a la vista (ya no queda tapado por los botones ni el teclado) (session-invites.js) · anterior: Estilo unificado: selector de destinatarios del admin, visor de tracks GPS y botones de GPS con la tipografía y tarjetas de la app; números del calendario en Inter (app.js, gps-track-viewer.js, calendar.js, index.html) · anterior: Generador de sesiones y ventanas de envío con el estilo de la app: tipografía Inter (antes monospace), tarjeta/sombra/bordes y títulos dorados como el resto de modales (session-invites.js) · anterior: Material adjunto en las sesiones: enlaces y archivos PDF/imagen que añade quien envía la sesión (session-invites.js, calendar.js) · anterior: Fix: el modal del perfil de usuario ya no se desvanece (tarjeta opaca, sin transparencias ni destello) (index.html) · anterior: Fix: parpadeo blanco al abrir el perfil de un usuario (destello táctil de iOS sobre la fila pulsada, quitado en toda la app) (index.html) · anterior: Fix: parpadeo blanco al abrir el perfil/tarjeta de un usuario en tema claro (fondo y tarjeta se animan en secuencia) (index.html) · anterior: Mapa del Muro a zoom 16 (wall.js) · anterior: Nieve visible en modo claro (app.js) · anterior: Fondo del tiempo más discreto y sin corte en las nubes (app.js) · anterior: Fondo del tiempo más discreto (app.js) · anterior: Salto de línea limpio en lugar/tiempo (app.js) · anterior: GPS automático al abrir la app (app.js) · anterior: Mapa del Muro a zoom 15 (wall.js) · anterior: Mapa del Muro a zoom 14 (wall.js) · anterior: Mapa del Muro menos ampliado (wall.js) · anterior: Línea única «Lugar · 21° · Nublado» (app.js, index.html) · anterior: Insignia de nivel sin borde en modo claro (index.html) · anterior: Icono del tiempo a color real, sin 📍 (app.js, index.html) · anterior: Visibilidad en modo claro en todos los climas (app.js) · anterior: Nubes más visibles en modo claro (app.js) · anterior: Número de nivel e icono con más color del nivel en claro (index.html, app.js) · anterior: Número de nivel limpio, halo fino (index.html) · anterior: Icono del saludo sin recuadro blanco en modo claro (app.js) · anterior: Tarjeta de inicio: ciudad y tiempo bajo el saludo, nombre más abajo (index.html) · anterior: Fondo de inicio sin sol ni luna dibujados (app.js) · anterior: Icono del saludo con el color del nivel y más contraste (app.js, index.html) · anterior: Saludo del Dashboard: iconos SVG animados según el tiempo (app.js, index.html) · anterior: Saludo del Dashboard: icono según el tiempo real y fase lunar (app.js, index.html) · anterior: Insignia de nivel: borde y número más separados del fondo (index.html) · anterior: Banner del sponsor: solo el borde respira, sin brillo diagonal ni halo (sponsors.js) · anterior: Modo claro: cielo con más color y nivel/zapatilla transparentes (app.js, index.html) · anterior: Sol/luna medidos sobre la insignia y la zapatilla; admin: detalle de usuario sin parpadeo sobre la lista (app.js) · anterior: Tiempo: «nublado» con techo gris y nubes definidas, distinto de la niebla (app.js) · anterior: Tiempo: lluvia en 3 intensidades, viento y niebla más visibles, sol/luna sin tapar la zapatilla (app.js) · anterior: Novedades: añadido el tiempo en la tarjeta de Inicio (index.html) · anterior: Tiempo: la lluvia medida corrige «nublado», textos y nivel legibles en modo claro (app.js, index.html) · anterior: Tiempo del Dashboard minimalista estilo Apple (lluvia fina y lenta, viento, niebla suave, cielo visible en modo claro) y nivel sin parche blanco (app.js, index.html) · anterior: El tiempo indica el lugar real si no coincide con la ciudad del perfil (app.js, index.html) · anterior: Fondo de tiempo con la posición real (GPS) y la ciudad como respaldo (app.js, index.html) · anterior: Fondo animado con el tiempo real en la tarjeta del Dashboard (index.html, app.js) · anterior: Panel admin: la lista de usuarios (total/premium/nuevos/sesiones) ya no parpadea al abrirse (app.js) · anterior: Los modales se cierran directamente, sin animación; solo se mantiene el fundido al abrir (index.html, app.js, friends.js, profile.js, calendar.js, session-invites.js) · anterior: Cierre de modales: una sola animación para todos, caja y fondo transparentes a la vez en 0.15 s (index.html, app.js) · anterior: Cierre de modales: caja 0.1 s y fondo 0.2 s empezando a la vez, sin esperas (index.html, app.js) · anterior: Cierre de modales: caja y fondo se desvanecen a la vez, el fondo por color/desenfoque y no por opacidad (index.html, app.js) · anterior: Cierre de modales sin ver lo de detrás: la caja se desvanece antes que el fondo (index.html, app.js) · anterior: Modales, subpestañas y tarjetas: mismo fundido rápido al abrir y cerrar (index.html, app.js, friends.js, profile.js, session-invites.js) · anterior: Fix: modales centrados (translate) se descolocaban al tocarlos; quitado transform de :active y .ri5-no-press (index.html, app.js) · anterior: Sin efecto de encogerse al pulsar en tarjetas, botones y navegación (index.html) · anterior: Modales: ya no se encogen al pulsar dentro (index.html + app.js) · anterior: Modales: el fondo ya no se mueve al arrastrar sobre un modal (guardián de scroll en app.js) · anterior: Resto de modales (editar perfil, perfil de amigo, cambiar zapatilla, editar zona, prompt, insignia, sesión extra): altura máxima con scroll para que ningún botón quede fuera de pantalla · anterior: Invitación de sesión larga: contenido con scroll y botones ACEPTAR/RECHAZAR siempre visibles (session-invites.js) · anterior: Avisos más cortos: eliminar entrenamiento con el modal de la app y aviso de fatiga (profile.js, calendar.js) · anterior: La sesión recién marcada aparece sola en el Muro y en el Perfil (app.js, calendar.js) · anterior: Solicitudes con estilo de pestañas de la app (index.html) · anterior: Notificación de me gusta abre el modal de likes (index.html, wall.js) · anterior: Solicitudes: botón activo pintado (index.html) · anterior: Desmarcar/eliminar lo deja todo como antes: sesión editada, XP, ritmo, GPS (calendar.js, gamification.js, profile.js) · anterior: Novedades: ruta pintada por zonas (index.html, guia.html) · anterior: Desmarcar/eliminar lo revierte todo: calificación, ruta GPS, contador (calendar.js, gps-tracker.js, profile.js) · anterior: Calendario de altura fija + borrar desde el perfil lo revierte todo (calendar.js, profile.js) · anterior: Guía: RI5 Premium al final y centrado (guia.html) · anterior: Días dobles pintados + novedades y guía (calendar.js, app.js, index.html, guia.html) · anterior: Sesión extra de hoy (calendar.js, gps-tracker.js, session-invites.js) · anterior: Generador: añadir/quitar/mover bloque sin repintar el modal (session-invites.js) · anterior: Generador: añadir/quitar/mover bloque sin perder lo escrito ni subir arriba (session-invites.js) · anterior: Aviso de voz de series con detalle (gps-tracker.js) · anterior: Generador: bloques reordenables arrastrando (session-invites.js) · anterior: Esfuerzos cortos (100-200 m) visibles en el track y la leyenda (gps-tracker.js) · anterior: La leyenda de zonas solo muestra los colores que se ven en el track (gps-tracker.js, gps-track-viewer.js) · anterior: Track por zonas más detallado: 300 puntos y ritmo por ventana de tiempo (gps-tracker.js) · anterior: Desplegable de 3 palabras equivalentes para calentamiento y enfriamiento (session-invites.js, gps-tracker.js) · anterior: Título de calentamiento/enfriamiento como desplegable de opciones (session-invites.js) · anterior: Pasos GPS clasificados por tipo, «Estiramientos» ya no repite el aviso de series (gps-tracker.js) · anterior: Aviso de voz: el enfriamiento ya no repite el de series (gps-tracker.js) · anterior: Nombres largos de zapatilla dentro del recuadro (index.html, profile.js, friends.js) · anterior: Calendario de enviar sesiones con altura fija (session-invites.js) · anterior: Contraste del texto en la tarjeta de tienda (sponsors.js) · anterior: Tarjeta de zonas: nivel solo en fecha y @usuario; color de tienda elegido por el admin (training.js, sponsors.js, index.html) · anterior: Tarjeta compartida de zonas con color de nivel y fecha (training.js) · anterior: Banner de tienda con color de nivel y brillo animado (sponsors.js) · anterior: Fix línea negra en el mini-mapa cacheado (wall.js, mapSnapshotV 5) · anterior: Track por zonas con degradado de color, miniatura del Perfil con mapa real y mini-mapa cacheado a doble resolución (gps-tracker.js, gps-track-viewer.js, wall.js, profile.js) · anterior: Miniatura del muro sin track (zoom 16 centrado en la llegada con bandera) y visor con zoom mínimo 15 centrado en la llegada si el track es muy grande (wall.js, profile.js, gps-track-viewer.js) · anterior: Track GPS por zonas: cada tramo del color de su zona (gps-tracker.js, gps-track-viewer.js, wall.js, profile.js) · anterior: Cerrar sesión vacía la lista de atletas y grupos en memoria (session-invites.js, auth.js) · anterior: Listas de destinatarios: texto CARGANDO con letras de colores en vez de filas grises (session-invites.js) · anterior: Crear sesión / pack: la lista de atletas y los grupos se cargan al pulsar el botón, sin textos de carga después (session-invites.js) · anterior: Generar sesión (paso 3): sin botón ni mensaje de error, la lista de atletas se reintenta sola en silencio hasta cargar (session-invites.js) · anterior: Generar sesión (paso 3): la lista de atletas ya no puede quedar vacía (3 intentos por atleta, estado en vivo y copia local como respaldo; "sin atletas" solo con 0 aceptados) (session-invites.js) · anterior: v482 lista de atletas documento a documento + reintento (session-invites.js) · anterior: Visor GPS: el modal ya no se encoge al tocar/mover el mapa (gps-track-viewer.js) · anterior: Sello de verificado en la lista de entrenadores de Permisos especiales (app.js) · Nivel 11 exige 6000 km Y todas las insignias, con barra de progreso y guía actualizadas (gamification.js, profile.js, friends.js, guia.html) · anterior: Auditoría de insignias: 50 insignias conseguibles, hora/ritmo/velocidad solo con GPS, 11 niveles nuevos (gamification.js, gps-tracker.js, calendar.js, guia.html) · anterior: Sello de verificado en "Entrenado por" (app.js, friends.js) · botón de editar sesión "CONTINUAR" sin texto cortado (session-invites.js) · anterior: Colores de zonas suavizados, paleta única (training.js) · anterior: Detalle "Zonas · últimos 30 días" con los colores de las zonas calculadas (index.html) · anterior: Dashboard: zonas con los mismos colores que las zonas calculadas (index.html) · Guía: tema Entrenador verificado y último botón centrado (guia.html) · anterior: Insignia de entrenador verificado (app.js, index.html, friends.js, profile.js) · Buscador inteligente de usuarios (friends.js) · anterior: Lista de privilegios: "atletas" en vez de "alumnos" (app.js) · anterior: Tarjeta de invitación de entrenador más grande y con más aire (index.html, friends.js) · anterior: Revertido el intento de mapa retina en wall.js (más peso, rótulos minúsculos y volvían los números de portal): wall.js como antes · anterior: Auto-reparación del email privado al iniciar sesión (auth.js) · anterior: Privilegios en tiempo real (onSnapshot) y quitado el botón Ocultar correos (index.html, app.js) · anterior: Más separación entre premium, fecha y cálculos en las tarjetas de usuarios (app.js) · anterior: Fila de datos (premium, fecha, cálculos) centrada en las tarjetas de usuarios (app.js) · anterior: Nombres centrados en las tarjetas de usuarios y en la lista de privilegios (index.html, app.js) · anterior: Buscador del admin: el texto de ayuda ya no menciona email, busca solo por usuario (index.html) · anterior: Quitado el correo/"?" de la cabecera de las tarjetas de usuario del admin (app.js) · anterior: Panel Seguridad: botones sin texto montado, privilegios con filtro entrenador/premium, de 20 en 20 y plegable (index.html, app.js) · anterior: 🔒 Botones Seguridad en el panel de admin (migrar correos / revisar privilegios) (index.html, app.js) · anterior: 🔥 Actualización forzada: archivos propios red primero (sw.js) + controllerchange y comprobación inmediata (app.js) · anterior: Quitado el distintivo 📷 recortado sobre la foto del Dashboard (index.html) · anterior: 🔒 Seguridad: el email ya no está en users/{uid} sino en usersPrivate (solo dueño y admin), reglas de creación de usuario cerradas (isTrainer/alumnosAceptados/etc.), Admin.migrarEmailsAPrivado/auditarPrivilegios (reglas.js, auth.js, app.js, profile.js, session-invites.js) · anterior: 🔥 Entrenador puede enviarse sesiones a sí mismo (session-invites.js + reglas), confirmación siempre por encima de los modales (index.html) · anterior: 🔥 Botón "DESVINCULAR" más pequeño en Entrenado por (friends.js) · anterior: 🔥 Plan con zonas reales (VAM/editadas), tarjeta y texto con VAM, campo nombre de usuario en Editar perfil, "Entrenado por" vuelve a pintarse al abrir el perfil (calendar.js, training.js, profile.js, index.html)

/* Versión: 4.42 - Bump de caché (v441 -> v442): app.js -- fallo de raíz
   de los dos bumps anteriores (v440, v441), que arreglaban síntomas sin
   dar con la causa real. AppState se declara con `const` en app.js; una
   declaración `const` (o `let`) de nivel superior es visible por su
   nombre desde cualquier otro script de la página (por eso `AppState.x`
   a secas funciona en todos lados) pero NO crea una propiedad en
   `window` -- eso solo pasa con `var` o con una asignación explícita.
   Varios sitios usaban `window.AppState && ...` como comprobación
   defensiva de que AppState ya existe: Auth.showPremiumBenefits (el
   modal de premium, auth.js) para esPremium/esEntrenador, profile.js
   (actualizarBotonCalcular), session-invites.js (dos sitios, cálculo de
   zonas del destinatario) y sponsors.js (precarga admin). Como
   `window.AppState` era SIEMPRE undefined, esas comprobaciones eran
   SIEMPRE falsas -- el modal de premium daba por hecho que nadie era
   premium ni entrenador y mostraba "Tu suscripción: Standard" sin
   importar el estado real, mientras que la píldora del perfil (que lee
   `AppState.isPremium` sin el `window.` de más) sí mostraba PREMIUM
   correctamente: de ahí la contradicción entre la píldora y el modal.
   Se añade `window.AppState = AppState;` justo después de definir
   AppState, así que ahora es una referencia real y todas esas
   comprobaciones -- en los cuatro archivos, sin tocar cada una por
   separado -- funcionan como se pretendía desde el principio. */

/* Versión: 4.41 - Bump de caché (v440 -> v441): profile.js -- el v440
   hacía que actualizarInterfazPremium() (app.js) refrescara la píldora
   cuando isPremium cambiaba DESPUÉS de tener Perfil ya abierto, pero
   quedaba un hueco: Profile.cargarPerfil() guarda el HTML entero de la
   pantalla en localStorage durante 60s para pintar rápido la próxima vez
   que se entra a Perfil, y ese HTML cacheado lleva la píldora ya
   "cocinada" con el valor de AppState.isPremium de cuando se guardó. Si
   se volvía a Perfil dentro de esos 60s, se pintaba esa píldora vieja al
   instante mientras de fondo se recalculaban los datos frescos -- y si
   se pulsaba la píldora antes de que ese recálculo terminara (o si
   fallaba en silencio, cosa que el catch ya evitaba mostrar como error
   por haber caché de refresco), la píldora se quedaba en PREMIUM aunque
   el modal (que lee AppState.isPremium en vivo en el momento del clic)
   ya dijera Standard. Ahora, tanto al pintar esa caché rápida como si el
   recálculo de fondo falla, la píldora se corrige al instante con el
   valor real de AppState.isPremium, sin esperar a nada más. */

/* Versión: 4.40 - Bump de caché (v439 -> v440): app.js, profile.js --
   petición del usuario: la píldora "PREMIUM/STANDARD" del perfil solo se
   pintaba al cargar la pestaña Perfil, leyendo AppState.isPremium en ese
   instante. Si ese valor cambiaba DESPUÉS con la pestaña ya abierta --
   verificarExpiracionPremium() detectando que la caducidad ya pasó, o un
   cambio en tiempo real desde Firestore (el admin te quita/pone premium)
   -- la píldora se quedaba con el texto viejo en pantalla, mientras que
   Auth.showPremiumBenefits (el modal que abre al pulsarla) sí usa el
   valor en el momento del clic. Resultado: la píldora podía decir
   PREMIUM y el modal, al pulsarla, decir que la suscripción es Standard
   (o al revés). Ahora actualizarInterfazPremium() (que ya se llama en
   los tres sitios donde isPremium puede cambiar: login, la propia
   verificarExpiracionPremium y el listener en tiempo real) también
   refresca el texto de la píldora (nuevo id perfilPlanBadge en
   profile.js) si está en el DOM, así que la píldora y el modal ya no
   pueden desincronizarse mientras la pestaña Perfil sigue abierta. */

const PRECACHE_URLS = [
  './',
  './index.html',
  './app.js',
  './auth.js',
  './consent.js',
  './storage.js',
  './training.js',
  './entrenamientos.js',
  './calendar.js',
  './friends.js',
  './wall.js',
  './share-card.js',
  './profile.js',
  './gamification.js',
  './gps-tracker.js',
  './gps-track-viewer.js',
  './session-invites.js',
  './sponsors.js',
  './orientacion.js',
  './referidos.js',
  './firebase-config.js',
  './i18n.js',
  './i18n-en.js',
  './privacidad.html'
];

const NETWORK_ONLY_DOMAINS = [
  'firestore.googleapis.com',
  'firebase.googleapis.com',
  'firebaseio.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'firebasestorage.googleapis.com',
  'nominatim.openstreetmap.org'
];

self.addEventListener('install', event => {
  console.log('[SW] Instalando', CACHE_NAME, '...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // 🔥 cache.addAll() pedía los archivos con la caché HTTP normal: si
      // el hosting manda Cache-Control (Firebase Hosting: 1 h por
      // defecto), la caché nueva podía guardarse una copia VIEJA de
      // app.js/index.html y quedarse con ella hasta el siguiente bump.
      // Con cache:'reload' cada archivo se pide siempre a la red. Se
      // guarda archivo a archivo para que uno que falle no tire la
      // precarga de todos (addAll es todo o nada).
      // 🔥 Instalación en dos tiempos: antes se esperaba a bajar los ~20 archivos
      // (varios MB) antes de activar el SW nuevo; con mala cobertura (4G flojo) iOS
      // podía cortar la instalación y la app se quedaba con la versión vieja. Ahora
      // solo se espera a la página principal ('./' e index.html), se hace
      // skipWaiting() en cuanto está guardada, y el resto se sigue bajando en
      // segundo plano (el SW sigue vivo hasta que terminen: waitUntil).
      const guardar = url =>
        fetch(new Request(url, { cache: 'reload' }))
          .then(resp => { if (resp.ok) return cache.put(url, resp); })
          .catch(err => console.warn('[SW] No se pudo precargar', url, err));
      const criticos = ['./', './index.html'];
      const resto = PRECACHE_URLS.filter(u => !criticos.includes(u));
      const primero = Promise.all(criticos.map(guardar)).then(() => self.skipWaiting());
      return Promise.all([primero, Promise.all(resto.map(guardar))]);
    })
  );
});

self.addEventListener('activate', event => {
  console.log('[SW] Activando...');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] Eliminando cache antigua:', key);
            return caches.delete(key);
          })
      )
    ).then(() => self.clients.claim())
    .then(() => {
      return self.clients.matchAll({ type: 'window' }).then(clientsList => {
        clientsList.forEach(client => {
          client.postMessage({ type: 'RI5_NEW_VERSION', version: CACHE_NAME });
        });
      });
    })
  );
});

// 🔥 FIX (actualización forzada): antes TODO iba cache-first, así que la
// app abría siempre con la copia guardada (vieja) y la versión nueva solo
// llegaba si el navegador detectaba el sw.js nuevo, lo instalaba y
// conseguía recargar la página. Si cualquiera de esos pasos fallaba
// (iOS no lanza la comprobación, se pierde el mensaje, etc.) te quedabas
// con la versión vieja hasta el siguiente bump. Ahora los archivos
// PROPIOS (index.html, .js, manifest, guia.html...) van red primero, y
// siempre revalidando (cache:'no-cache': ignora los 3600 s de
// Cache-Control de Firebase Hosting): abrir la app con conexión
// descarga la versión real. Si no hay red (o tarda más de 4 s, p. ej.
// corriendo sin cobertura) se sirve la copia guardada, así que la app
// sigue funcionando offline. Los recursos de terceros (unpkg, tiles,
// fuentes) siguen cache-first porque casi nunca cambian.
const TIMEOUT_RED_MS = 4000;

// 🔥 Carga forzada: para la página principal (navegación / index.html) se usa
// cache:'reload', que se salta POR COMPLETO la caché HTTP del navegador (con
// 'no-cache' basta con revalidar, pero si el navegador se quedó con una copia
// rota de index.html no hay que fiarse de ella). El resto de archivos propios
// siguen revalidando con 'no-cache' (ETag, no se vuelven a bajar si no cambian).
function fetchRevalidando(url, forzar) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), TIMEOUT_RED_MS);
    fetch(url, { cache: forzar ? 'reload' : 'no-cache', credentials: 'same-origin' }).then(
      resp => { clearTimeout(t); resolve(resp); },
      err => { clearTimeout(t); reject(err); }
    );
  });
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  if (event.request.method !== 'GET') return;
  if (NETWORK_ONLY_DOMAINS.some(domain => url.hostname.includes(domain))) return;
  if (url.protocol === 'chrome-extension:') return;

  // Arranque (navegación): se sirve AL INSTANTE la copia de index.html guardada por esta versión del SW (la bajó entera al
  // instalarse) y se refresca en segundo plano. Antes se esperaba a bajar los ~700 KB de index.html con cache:'reload' antes de
  // pintar nada, y con poca cobertura salía la pantalla gris/negra muchos segundos (sobre todo tras pulsar ACTUALIZAR).
  if (event.request.mode === 'navigate' && url.origin === self.location.origin && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache => cache.match('./index.html').then(cached => {
        const red = fetchRevalidando(event.request.url, true).then(resp => {
          if (resp && resp.ok && resp.status === 200) cache.put('./index.html', resp.clone());
          return resp;
        });
        if (cached) { event.waitUntil(red.catch(() => {})); return cached; }
        return red.catch(() => caches.match('./index.html'));
      }))
    );
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      fetchRevalidando(
        event.request.url,
        event.request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/')
      ).then(response => {
        if (response.ok && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        }
        return response;
      }).catch(() =>
        caches.match(event.request).then(cached => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
        })
      )
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request).then(response => {
        if (
          response.ok &&
          (url.hostname.includes('unpkg.com') ||
           url.hostname.includes('googleapis.com') ||
           url.hostname.includes('cdnjs.cloudflare.com') ||
           // 🔥 v3: vuelta a tile.openstreetmap.org (de arcgisonline.com,
           // que a su vez había sustituido a basemaps.cartocdn.com).
           url.hostname.includes('tile.openstreetmap.org'))
        ) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        }
        return response;
      }).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});

self.addEventListener('push', event => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title || 'RI5', {
      body: data.body || '',
      icon: data.icon || './icon-192.png',
      badge: './icon-192.png',
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});

console.log('[SW] sw.js cargado correctamente (' + CACHE_NAME + ')');