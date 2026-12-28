// Cambio (entrada de ventanas): la ventana de editar zona entra con la entrada única de la app (Utils.mostrarVentana).
// ==================== training.js - Módulo de Entrenamiento CORREGIDO ====================
// Versión: 4.3 - Tarjeta compartida de zonas en modo claro: paleta «piedra cálida» (la misma que la app) en vez del gris azulado.
// Versión: 4.2 - TARJETA COMPARTIDA («Mis zonas de entrenamiento»): mejor contraste. Las tarjetas del tema oscuro pasan de gris claro a gris oscuro (antes casi no se distinguían del fondo), y cada texto (ritmos en color de zona, dorado, unidades, etiquetas, rangos de pulsaciones, cartel y pie) se aclara u oscurece lo justo, conservando su tono, hasta un contraste legible de 4,5:1; los textos pequeños suben de tamaño y peso. Las franjas y puntitos de zona mantienen su color.
// Versión: 4.1 - Añadido cálculo de zonas con Karvonen (FC reposo opcional)
// ====================

// Colores de zona compartidos por mostrarResultados() y _generarTarjetaImagen()
// (antes estaba el mismo array literal repetido en ambos sitios).
// Paleta única de zonas (calcular zonas, dashboard, zonas de los últimos 30 días):
// mismos tonos de siempre (azul, verde, amarillo, naranja, rojo, morado) pero
// suavizados para que no chillen frente al resto de la app. Cambiar aquí.
const ZONE_COLORS = ['#6A9FC8', '#7FB88A', '#D6BC62', '#D49A5C', '#C9706B', '#9C80B8'];

const Training = {
  // === NUEVAS FUNCIONES PARA PERSISTENCIA LOCAL ===
  _saveToLocalStorage(calc) {
    if (!calc) return;
    try {
      localStorage.setItem('ri5_last_calculation', JSON.stringify(calc));
      console.log('✅ Cálculo guardado en localStorage');
    } catch (e) {
      console.warn('Error guardando cálculo en localStorage:', e);
    }
  },

  _loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem('ri5_last_calculation');
      if (!raw) return null;
      const calc = JSON.parse(raw);
      // Validar que tenga las propiedades esenciales
      if (calc && calc.zones && calc.pred && calc.ritmoBase) {
        console.log('✅ Cálculo cargado desde localStorage');
        return calc;
      }
      return null;
    } catch (e) {
      console.warn('Error cargando cálculo desde localStorage:', e);
      return null;
    }
  },

  // === FIN NUEVAS FUNCIONES ===

  // Textos antiguos de las zonas -> versión revisada. Los cálculos guardados (localStorage/Firestore)
  // llevan el HTML de cada zona ya "cocinado", así que cambiar solo el generador no los actualiza.
  _TEXTOS_ZONA: [
    ['Mejora circulación, elimina toxinas, acelera recuperación.',
     'Mantiene el movimiento con muy poca carga, favorece la recuperación entre sesiones duras y suma volumen con bajo riesgo de lesión.'],
    ['Quema grasas, fortalece corazón, mejora capilarización.',
     'Desarrolla la resistencia aeróbica: mejora el volumen sistólico, la densidad capilar y mitocondrial y la eficiencia con la que usas la grasa como combustible.'],
    ['Eleva umbral de lactato, mejora economía de carrera.',
     'Ayuda a elevar el umbral de lactato y a mejorar la economía de carrera a ritmos sostenidos.'],
    ['Aumentar la capacidad de eliminar lactato.',
     'Desplazar el umbral de lactato: poder sostener ritmos más rápidos antes de que el esfuerzo se dispare.'],
    ['Aumenta la capacidad cardíaca y el VO₂máx.',
     'Estimula el sistema cardiovascular al máximo y trabaja el VO₂máx. Se hace en intervalos cortos con recuperación.']
  ],
  _actualizarTextosZona(html) {
    if (typeof html !== 'string') return html;
    for (const [viejo, nuevo] of Training._TEXTOS_ZONA) html = html.split(viejo).join(nuevo);
    return html;
  },

  async startCalc() { 
    UI.validarTodo(); 
    if(document.getElementById("calcBtn").disabled) return; 
    
    if(!await AppState.incrementarCalculo()) return;
    
    const n = AppState.currentUser;
    const a = parseInt(document.getElementById("age").value);
    const t = Utils.parseTime(document.getElementById("time").value);
    
    if(!n || !a || isNaN(t)) { Utils.showToast("COMPLETA TODOS LOS CAMPOS CORRECTAMENTE", 'error'); return; }
    
    // --- CÁLCULO DE FC MÁXIMA Y UMBRAL CON FALLBACK (KARVONEN) ---
    // FC máxima estimada con la fórmula de Tanaka (208 - 0,7×edad), en vez
    // de la clásica 220-edad. Tanaka viene de un metaanálisis de más de
    // 350 estudios y reduce el error típico de ±10-12 lpm de 220-edad a
    // unos ±10 lpm en un individuo concreto (mejor que 220-edad, pero lejos de ser exacta). Sigue siendo una ESTIMACIÓN por edad, no una medición
    // real (lo más preciso sería una prueba de esfuerzo), pero es la
    // mejor estimación por fórmula disponible hoy.
    const fc = Math.round(208 - 0.7 * a);

    // Obtener FC en reposo (opcional)
    const fcReposoInput = document.getElementById('fcReposo');
    const fcReposo = fcReposoInput ? parseInt(fcReposoInput.value) : null;

    let ul; // Umbral de lactato (FC a la que se produce el umbral)
    let metodoUsado = '';

    if (fcReposo && fcReposo >= 30 && fcReposo <= 100) {
      // Usar fórmula de Karvonen: umbral = reposo + (FCmáx - reposo) * 0.88
      const fcReserva = fc - fcReposo;
      ul = Math.round(fcReposo + fcReserva * 0.88);
      metodoUsado = 'Karvonen (FC máx. por Tanaka)';
      console.log(`✅ Usando Karvonen: FC reposo=${fcReposo}, FC reserva=${fcReserva}, Umbral=${ul}`);
    } else {
      // Fallback: 92% de la FC máxima estimada por Tanaka
      ul = Math.round(fc * 0.92);
      metodoUsado = 'estándar (Tanaka: 208-0,7×edad)';
      if (fcReposoInput && fcReposoInput.value) {
        console.log(`ℹ️ FC reposo no válida (${fcReposoInput.value}), usando método estándar.`);
      } else {
        console.log('ℹ️ Usando método estándar (sin FC reposo).');
      }
    }
    // --- FIN CÁLCULO ---

    // === TEST DE 2 KM (VAM) ===
    // `t` es el tiempo del test de 2 km (minutos). La VAM (velocidad aeróbica
    // máxima) es la velocidad media de ese test: 2 km / tiempo. Su ritmo es
    // t/2 min/km.
    const vam = 120 / t;            // km/h
    const ritmoVam = t / 2;         // min/km a VAM
    // `r` (ritmoBase) sigue siendo el "ritmo de 6 km equivalente": todo el
    // resto de la app (planes, sesiones GPS, editor de zonas, factores de
    // zona z[4]) multiplica ritmoBase por el factor de cada zona, así que
    // conservamos esa referencia y la obtenemos con Riegel desde el test de
    // 2 km. Resultado: Z5 queda ≈ ritmo VAM, y los cálculos guardados
    // antes con el test de 6 km siguen siendo válidos sin migrar nada.
    const r = ritmoVam * Math.pow(6 / 2, 0.06);

    // Predicciones de ritmo por distancia con la fórmula de Riegel
    // (T2 = T1 × (D2/D1)^1.06), el modelo de predicción de tiempos de
    // carrera más validado y usado en el mundo del running. Antes se
    // usaban porcentajes fijos (2%/5%/12%/20%) que sobrestimaban cuánto
    // te ralentizas en media maratón/maratón e infravaloraban cuánto
    // puedes acelerar en distancias cortas frente al ritmo de 6K.
    // (ahora parte del ritmo VAM del test de 2 km; riegel(6) === r)
    const riegel = (dist) => ritmoVam * Math.pow(dist / 2, 0.06);

    const pred = [
      {dist: 2, color: "var(--accent-blue)", ritmo: riegel(2)},
      {dist: 6, color: "var(--accent-green)", ritmo: r},
      {dist: 10, color: "var(--accent-yellow)", ritmo: riegel(10)},
      {dist: 21, color: "var(--accent-red)", ritmo: riegel(21)},
      {dist: 42, color: "var(--accent-purple)", ritmo: riegel(42)}
    ];
    
    // === ZONAS POR % DE VAM ===
    // El ritmo de cada zona es un % de la velocidad VAM (2 km / tiempo del
    // test): ritmo = ritmoVam / (pct/100). `r` (ritmoBase) sigue siendo el
    // ritmo de 6 km equivalente (ritmoVam × K), así que el factor que se
    // guarda en z[4] es 1/(pct × K): ritmoBase × z[4] = ritmoVam / pct
    // exactamente, y planes/GPS/editor de zonas (que multiplican
    // ritmoBase × z[4]) siguen funcionando sin tocar nada. La FC de cada
    // zona sigue siendo un % del umbral (la VAM no da información de pulso).
    const K = r / ritmoVam;
    const ZV = {
      Z1: { pct: 0.65, min: 60, max: 70 },
      Z2: { pct: 0.75, min: 70, max: 80 },
      Z3: { pct: 0.83, min: 80, max: 87 },
      Z4: { pct: 0.90, min: 87, max: 95 },
      Z5: { pct: 1.00, min: 95, max: 105 },
      Z6: { pct: 1.10, min: 105, max: null }
    };
    const fp = (z) => 1 / (ZV[z].pct * K);                       // factor sobre ritmoBase
    const ritmoZ = (z) => Utils.formatR(ritmoVam / ZV[z].pct);   // "M:SS"
    const banda = (z) => ZV[z].max ? `${ZV[z].min}-${ZV[z].max}% VAM` : `>${ZV[z].min}% VAM`;
    const lineaRitmo = (z) => `<p><strong>🎯 Ritmo:</strong> ${ritmoZ(z)} min/km · ${Math.round(ZV[z].pct * 100)}% VAM (${banda(z)})</p>`;

    const zones = [
      ["Z1", "RECUPERACIÓN", 0.75, 0.80, fp('Z1'), "z1",
        lineaRitmo('Z1') +
        "<p><strong>🔹 PROPÓSITO:</strong> Recuperación activa. Ideal después de sesiones intensas.</p>" +
        "<p><strong>✅ BENEFICIOS:</strong> Mantiene el movimiento con muy poca carga, favorece la recuperación entre sesiones duras y suma volumen con bajo riesgo de lesión.</p>" +
        "<p><strong>😌 SENSACIÓN:</strong> Muy cómodo. Conversación completa sin esfuerzo.</p>"
      ],
      ["Z2", "BASE", 0.80, 0.90, fp('Z2'), "z2",
        lineaRitmo('Z2') +
        "<p><strong>🔹 PROPÓSITO:</strong> Construir la base aeróbica. Es la zona más importante.</p>" +
        "<p><strong>✅ BENEFICIOS:</strong> Desarrolla la resistencia aeróbica: mejora el volumen sistólico, la densidad capilar y mitocondrial y la eficiencia con la que usas la grasa como combustible.</p>" +
        "<p><strong>😌 SENSACIÓN:</strong> Cómodo y controlado. Puedes mantener una conversación.</p>"
      ],
      ["Z3", "TEMPO", 0.90, 0.95, fp('Z3'), "z3",
        lineaRitmo('Z3') +
        "<p><strong>🔹 PROPÓSITO:</strong> Mejorar la eficiencia y el umbral aeróbico.</p>" +
        "<p><strong>✅ BENEFICIOS:</strong> Ayuda a elevar el umbral de lactato y a mejorar la economía de carrera a ritmos sostenidos.</p>" +
        "<p><strong>😌 SENSACIÓN:</strong> 'Cómodamente duro'. Solo puedes decir frases cortas.</p>"
      ],
      ["Z4", "UMBRAL", 0.95, 1.02, fp('Z4'), "z4",
        lineaRitmo('Z4') +
        "<p><strong>🔹 PROPÓSITO:</strong> Desplazar el umbral de lactato: poder sostener ritmos más rápidos antes de que el esfuerzo se dispare.</p>" +
        "<p><strong>✅ BENEFICIOS:</strong> Mejora la capacidad de mantener ritmos exigentes durante más tiempo.</p>" +
        "<p><strong>😌 SENSACIÓN:</strong> Fuerte y controlado. Hablar es incómodo.</p>"
      ],
      ["Z5", "VO₂MÁX", 1.02, 1.06, fp('Z5'), "z5",
        lineaRitmo('Z5') +
        "<p><strong>🔹 PROPÓSITO:</strong> Estimular la potencia aeróbica máxima.</p>" +
        "<p><strong>✅ BENEFICIOS:</strong> Estimula el sistema cardiovascular al máximo y trabaja el VO₂máx. Se hace en intervalos cortos con recuperación.</p>" +
        "<p><strong>😌 SENSACIÓN:</strong> Muy intenso. Apenas puedes hablar.</p>"
      ],
      ["Z6", "VELOCIDAD", 1.06, 1.12, fp('Z6'), "z6",
        `<p><strong>🎯 Ritmo:</strong> < ${ritmoZ('Z6')} min/km (más rápido) · ${Math.round(ZV.Z6.pct * 100)}% VAM (${banda('Z6')})</p>` +
        "<p><strong>🔹 PROPÓSITO:</strong> Desarrollar potencia neuromuscular y velocidad.</p>" +
        "<p><strong>✅ BENEFICIOS:</strong> Mejora la zancada, coordinación y potencia explosiva.</p>" +
        "<p><strong>😌 SENSACIÓN:</strong> Esfuerzo máximo. Solo sprints cortos.</p>" +
        "<p><strong>⚠️ NOTA:</strong> Esta zona supera el umbral. No debe mantenerse más de 1-2 minutos.</p>"
      ]
    ];
    
    const calc = { name: n, age: a, fcMax: fc, ul: ul, zones: zones, pred: pred, ritmoBase: r, vam: vam, ritmoVam: ritmoVam, test2k: t };
    AppState.setLastCalc(calc); 
    this.mostrarResultados(calc); 
    // El footer se ha eliminado (ya no se usa)
    // document.getElementById("footer").innerText = `${n} · ${new Date().toLocaleDateString('es-ES')} · RI5`;
    await this.guardarCalculoAutomatico(calc);
    
    // === GUARDAR EN LOCALSTORAGE ===
    this._saveToLocalStorage(calc);
    
    Utils.showToast("✓ CALCULADO", 'success'); 
    Utils.vibrate(50);
    Utils.playSound('success');
    Utils.scrollToElement('results', -20);
    AppState.actualizarBotonCalcular();
  },
  
  async guardarCalculoAutomatico(calc) {
    if(!AppState.currentUserId) return;
    if (!navigator.onLine) {
      Utils.showToast('Sin conexión. El cálculo se guardará localmente', 'warning');
      const pendientes = JSON.parse(localStorage.getItem('ri5_calculos_pendientes') || '[]');
      pendientes.push(calc);
      localStorage.setItem('ri5_calculos_pendientes', JSON.stringify(pendientes));
      return;
    }
    const ahora = new Date();
    let zonasResumen = calc.zones.map(z => { 
      if (z[0] === "Z6") {
        const min = Math.round(calc.ul * z[2]);
        return {zona: z[0], min, max: "MÁX"}; 
      } else {
        const min = Math.round(calc.ul * z[2]), max = Math.round(calc.ul * z[3]); 
        return {zona: z[0], min, max}; 
      }
    });
    const data = { 
      date: ahora.toLocaleDateString('es-ES'), 
      hora: ahora.toLocaleTimeString('es-ES'), 
      nombre: calc.name, 
      edad: calc.age, 
      fcMax: calc.fcMax, 
      umbral: calc.ul, 
      ritmo6k: Utils.formatR(calc.ritmoBase), 
      vam: Math.round(calc.vam * 10) / 10, 
      ritmoVam: Utils.formatR(calc.ritmoVam), 
      test2k: Utils.formatR(calc.test2k), 
      predicciones: calc.pred.map(p => `${p.dist}km:${Utils.formatR(p.ritmo)}`).join(' '), 
      resumen: `${calc.name} · ${calc.age} años · VAM: ${calc.vam.toFixed(1)} km/h`, 
      zonasResumen: zonasResumen 
    };
    await Storage.addHistorialEntry(AppState.currentUserId, data);
    await Storage.setUltimoCalculo(AppState.currentUserId, calc);
    if(document.getElementById('historialContent')?.classList.contains('abierto')) {
      AppState.resetHistorialPagination();
      await UI.cargarHistorialCompleto(true);
    }
    await Storage.procesarCalculosPendientes();
  },
  
  mostrarResultados(d) { 
    const results = document.getElementById("results");
    if (!results) return;
    const nombreEscapado = Utils.escapeHTML(d.name);
    let html = `<h2>MÉTRICAS</h2><div style="text-align:center; margin:20px 0;">${nombreEscapado} · ${d.age} años<br>FC MÁX: ${d.fcMax} lpm · UMBRAL: ${d.ul} lpm<br>${d.vam ? `VAM: ${d.vam.toFixed(1)} km/h · RITMO VAM: ${Utils.formatR(d.ritmoVam)} min/km` : `RITMO BASE: ${Utils.formatR(d.ritmoBase)} min/km`}</div><h2>PREDICCIONES</h2>`; 
    
    d.pred.forEach(p => {
      html += `<div class="pred-bar" style="border-color:${p.color}; color:${p.color};">${p.dist} km → ${Utils.formatR(p.ritmo)} min/km</div>`;
    });
    
    // Separación visual
    html += `<div style="margin-bottom: 35px;"></div>`;
    
    html += `<h2>ZONAS</h2>`; 
    const colores = ZONE_COLORS;
    // Referencia al cálculo que se está mostrando ahora mismo, para que
    // abrirEdicionZona()/guardarEdicionZona() puedan editarlo sin tener
    // que volver a pedirlo (funciona igual si viene recién calculado o
    // cargado del historial, ver mostrarResultadosGuardados()).
    this._ultimoCalc = d;
    d.zones.forEach((z, index) => { 
      const estiloBase = 'font-size:14px;';
      // 🔥 Zona editada a mano (8º elemento de la tupla, ver
      // abrirEdicionZona/guardarEdicionZona más abajo). No pisa ningún
      // dato existente -- el resto de la app sigue leyendo z[0]..z[6]
      // exactamente igual que antes.
      const personalizada = !!z[7];
      // Zona editada a mano: el html guardado (z[6]) lleva el ritmo calculado
      // por fórmula, así que se repinta la línea de ritmo con el valor real
      // (ritmoBase × z[4]) y su % de VAM.
      // Los cálculos ya guardados llevan los textos antiguos dentro de z[6]; se actualizan al pintar.
      let zonaHtml = Training._actualizarTextosZona(z[6]);
      if (personalizada && d.ritmoVam) {
        const paceReal = d.ritmoBase * z[4];
        const pctVam = Math.round(100 * d.ritmoVam / paceReal);
        const txtRitmo = z[0] === 'Z6' ? `< ${Utils.formatR(paceReal)} min/km (más rápido)` : `${Utils.formatR(paceReal)} min/km`;
        zonaHtml = zonaHtml.replace(/<p><strong>🎯 Ritmo:<\/strong>.*?<\/p>/, `<p><strong>🎯 Ritmo:</strong> ${txtRitmo} · ${pctVam}% VAM</p>`);
      }
      const badge = personalizada ? `<span style="font-size:10px; letter-spacing:0.5px; color:var(--gold); border:1px solid var(--gold); border-radius:6px; padding:2px 6px; margin-left:8px; vertical-align:middle;">PERSONALIZADA</span>` : '';
      // 🔥 El botón de editar YA NO va flotando en la esquina de la
      // tarjeta colapsada (competía en protagonismo con el propio título
      // de la zona, y se repetía siempre visible en las 6 tarjetas para
      // una acción poco frecuente). Ahora vive al final del detalle
      // EXPANDIDO -- solo aparece cuando el usuario ya ha tocado la
      // tarjeta para ver más, que es cuando tiene sentido ofrecérselo.
      // A petición del usuario, ya no es un enlace de texto subrayado
      // pegado a la izquierda: es un botón pequeño y centrado, con la
      // misma acción de siempre (Training.abrirEdicionZona).
      const enlaceEditar = `<div style="margin-top:14px; padding-top:12px; padding-bottom:18px; border-top:1px solid var(--border-color); display:flex; justify-content:center;">
        <button class="action-button" onclick="event.stopPropagation(); Training.abrirEdicionZona(${index})" style="width:auto; height:44px; line-height:44px; margin:0; padding:0 28px; font-size:13px;">EDITAR ZONA</button>
      </div>`;
      if (index === 5) {
        const min = Math.round(d.ul * z[2]);
        html += `<div class="zone-card" style="border-left: 4px solid ${colores[index]};" onclick="this.classList.toggle('active')">
          <strong>${z[0]} – ${z[1]}</strong>${badge}<br>
          FC: >${min} lpm (máximo)
          <div class="long">${zonaHtml.replace(/<p>/g, `<p style="margin:12px 0;">`).replace(/<strong>/g, `<strong style="${estiloBase}">`)}${enlaceEditar}</div>
        </div>`;
      } else {
        const min = Math.round(d.ul * z[2]), max = Math.round(d.ul * z[3]); 
        html += `<div class="zone-card" style="border-left: 4px solid ${colores[index]};" onclick="this.classList.toggle('active')">
          <strong>${z[0]} – ${z[1]}</strong>${badge}<br>
          FC: ${min}-${max} lpm
          <div class="long">${zonaHtml.replace(/<p>/g, `<p style="margin:12px 0;">`).replace(/<strong>/g, `<strong style="${estiloBase}">`)}${enlaceEditar}</div>
        </div>`;
      }
    }); 
    html += `<button class="action-button btn-copy" onclick="window.copyResults()">COPIAR</button>`;
    html += `<button class="action-button btn-share" onclick="window.shareResults()">COMPARTIR</button>`;
    results.innerHTML = html; 
  },
  
  mostrarResultadosGuardados(d) { this.mostrarResultados(d); },

  // ============================================================
  //  EDICIÓN MANUAL DE ZONAS
  // ============================================================
  // Permite ajustar a mano la FC (lpm) y el ritmo (min/km) de una zona
  // concreta cuando el test en la calle no encaja con lo calculado por
  // fórmula. Los valores se guardan como el % de FC (sobre el umbral,
  // d.ul) y el factor de ritmo (sobre d.ritmoBase) que les correspondería
  // -- es decir, se sobrescriben z[2]/z[3]/z[4] con los valores exactos
  // que reproducen lo que el usuario ha tecleado. Así NINGÚN otro sitio
  // de la app (planes, sesiones GPS, invitaciones de admin) necesita
  // cambiar nada: todos siguen leyendo z[2]/z[3]/z[4] igual que siempre,
  // simplemente ahora esos números reflejan el ajuste manual. z[7] se usa
  // como marca "PERSONALIZADA" (ver mostrarResultados). Volver a pulsar
  // CALCULAR regenera el array de zonas desde cero (sin z[7]), así que
  // cualquier ajuste manual se pierde -- tal y como se avisa en la guía.
  abrirEdicionZona(index) {
    const d = this._ultimoCalc;
    if (!d || !d.zones || !d.zones[index]) return;
    const z = d.zones[index];
    const esZ6 = z[0] === 'Z6';
    const minActual = Math.round(d.ul * z[2]);
    const maxActual = esZ6 ? null : Math.round(d.ul * z[3]);
    const paceActual = Utils.formatR(d.ritmoBase * z[4]);

    document.getElementById('editarZonaOverlay')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'editarZonaOverlay';
    overlay.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:var(--ri5-overlay, rgba(0,0,0,0.85)); z-index:20500; display:flex; align-items:center; justify-content:center; padding:20px;';
    overlay.addEventListener('click', (e) => { if (e.target === overlay) this.cerrarEdicionZona(); });

    const modal = document.createElement('div');
    modal.id = 'editarZonaModal';
    modal.style.cssText = 'background:var(--bg-card); border:1px solid var(--border-color); border-radius:16px; padding:20px; width:100%; max-width:380px; box-shadow:var(--shadow-lg); max-height:90vh; max-height:90dvh; overflow-y:auto; -webkit-overflow-scrolling:touch; box-sizing:border-box;';
    modal.innerHTML = `
      <h3 style="margin:0 0 4px 0; text-align:center; color:var(--gold); font-size:16px;">EDITAR ${Utils.escapeHTML(z[0])} · ${Utils.escapeHTML(z[1])}</h3>
      <p style="font-size:12px; color:var(--text-secondary); text-align:center; margin:0 0 18px 0; line-height:1.4;">Ajusta a mano la FC y el ritmo de esta zona. Quedará marcada como PERSONALIZADA.</p>
      <label style="display:block; font-size:12px; color:var(--text-secondary); margin-bottom:4px;">FC mínima (lpm)</label>
      <input id="editarZonaFcMin" type="number" inputmode="numeric" value="${minActual}" style="width:100%; box-sizing:border-box; padding:10px; border-radius:14px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary); margin-bottom:12px; font-size:14px; text-align:center;">
      ${!esZ6 ? `
        <label style="display:block; font-size:12px; color:var(--text-secondary); margin-bottom:4px;">FC máxima (lpm)</label>
        <input id="editarZonaFcMax" type="number" inputmode="numeric" value="${maxActual}" style="width:100%; box-sizing:border-box; padding:10px; border-radius:14px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary); margin-bottom:12px; font-size:14px; text-align:center;">
      ` : ''}
      <label style="display:block; font-size:12px; color:var(--text-secondary); margin-bottom:4px;">Ritmo (min/km, formato M:SS)</label>
      <input id="editarZonaPace" type="text" inputmode="numeric" value="${paceActual}" placeholder="5:30" style="width:100%; box-sizing:border-box; padding:10px; border-radius:14px; border:1px solid var(--border-color); background:var(--bg-primary); color:var(--text-primary); margin-bottom:18px; font-size:14px; text-align:center;">
      <div style="display:flex; gap:12px;">
        <button class="action-button btn-dlg btn-dlg-flex" onclick="Training.cerrarEdicionZona()">CANCELAR</button>
        <button class="action-button button-main btn-dlg btn-dlg-flex" onclick="Training.guardarEdicionZona(${index})">GUARDAR</button>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    Utils.mostrarVentana(overlay, modal);
  },

  cerrarEdicionZona() {
    document.getElementById('editarZonaOverlay')?.remove();
  },

  // Parser de ritmo (min/km) dedicado: Utils.parseTime exige minutos entre
  // 5 y 20 (pensado para el tiempo TOTAL del test de 2 km), lo que rechazaría
  // cualquier ritmo normal tipo "5:30". Aquí los minutos válidos son 1-30.
  _parsePaceInput(str) {
    if (!str || typeof str !== 'string') return NaN;
    str = str.trim().replace(',', ':');
    if (!str.includes(':')) {
      const val = parseFloat(str);
      return (!isNaN(val) && val > 0 && val < 30) ? val : NaN;
    }
    const partes = str.split(':');
    const m = parseInt(partes[0]), s = partes[1] ? parseInt(partes[1]) : 0;
    if (isNaN(m) || isNaN(s) || s > 59 || m < 1 || m > 30) return NaN;
    return m + s / 60;
  },

  async guardarEdicionZona(index) {
    const d = this._ultimoCalc;
    if (!d || !d.zones || !d.zones[index]) return;
    if (!d.ul || d.ul <= 0 || !d.ritmoBase || d.ritmoBase <= 0) {
      Utils.showToast('Error: faltan datos del cálculo', 'error');
      return;
    }
    const z = d.zones[index];
    const esZ6 = z[0] === 'Z6';

    const fcMin = parseInt(document.getElementById('editarZonaFcMin')?.value);
    const fcMax = esZ6 ? null : parseInt(document.getElementById('editarZonaFcMax')?.value);
    const paceDecimal = this._parsePaceInput(document.getElementById('editarZonaPace')?.value);

    if (isNaN(fcMin) || fcMin < 30 || fcMin > 240) { Utils.showToast('FC mínima no válida', 'error'); return; }
    if (!esZ6 && (isNaN(fcMax) || fcMax < 30 || fcMax > 240 || fcMax <= fcMin)) { Utils.showToast('FC máxima no válida', 'error'); return; }
    if (isNaN(paceDecimal)) { Utils.showToast('Ritmo no válido (usa M:SS, ej. 5:30)', 'error'); return; }

    z[2] = fcMin / d.ul;
    if (!esZ6) z[3] = fcMax / d.ul;
    z[4] = paceDecimal / d.ritmoBase;
    z[7] = true; // marcada como PERSONALIZADA

    AppState.setLastCalc(d);
    this._saveToLocalStorage(d);
    this.cerrarEdicionZona();
    this.mostrarResultados(d);
    Utils.showToast('✓ Zona personalizada guardada', 'success');

    if (AppState.currentUserId) {
      try {
        await Storage.setUltimoCalculo(AppState.currentUserId, d);
      } catch (e) {
        console.warn('No se pudo guardar la zona personalizada en la nube:', e);
      }
    }
  },
  // ============================================================
  //  FIN EDICIÓN MANUAL DE ZONAS
  // ============================================================
  
  copyResults() {
    if(!AppState.lastName) { Utils.showToast("CALCULA ZONAS PRIMERO", 'error'); return; }
    let txt = "🔹 RI5 - ZONAS DE ENTRENO 🔹\n\n";
    txt += `👤 ${AppState.lastName} · ${AppState.lastAge} años\n`;
    txt += `❤️ FC MÁX: ${AppState.lastFC} lpm · UMBRAL: ${AppState.lastUL} lpm\n`;
    txt += AppState.lastVam
      ? `⏱️ VAM: ${AppState.lastVam.toFixed(1)} km/h · RITMO VAM: ${Utils.formatR(AppState.lastRitmoVam)} min/km\n\n`
      : `⏱️ RITMO BASE: ${Utils.formatR(AppState.lastRitmoBase)} min/km (recalcula con el test de 2 km para ver tu VAM)\n\n`;
    txt += `📊 PREDICCIONES:\n`;
    AppState.lastPred.forEach(p => txt += `   ${p.dist} km → ${Utils.formatR(p.ritmo)} min/km\n`);
    txt += `\n🎯 ZONAS:\n`;
    AppState.lastZones.forEach((z, index) => { 
      if (index === 5) {
        const min = Math.round(AppState.lastUL * z[2]);
        txt += `   ${z[0]} ${z[1]}: >${min} lpm · Ritmo: < ${Utils.formatR(AppState.lastRitmoBase * z[4])} min/km\n`;
      } else {
        const min = Math.round(AppState.lastUL * z[2]), max = Math.round(AppState.lastUL * z[3]); 
        txt += `   ${z[0]} ${z[1]}: ${min}-${max} lpm · Ritmo: ${Utils.formatR(AppState.lastRitmoBase * z[4])} min/km\n`;
      }
    });
    navigator.clipboard.writeText(txt).then(() => { Utils.showToast("✅ RESULTADOS COPIADOS AL PORTAPAPELES", 'success'); }).catch(() => Utils.showToast("NO SE PUDO COPIAR.", 'error'));
  },
  
  async shareResults() {
    if(!AppState.lastName) { Utils.showToast("CALCULA ZONAS PRIMERO", 'error'); return; }
    Utils.vibrate(30);
    try {
      const blob = await this._generarTarjetaImagen();
      const fileName = `ri5-zonas-${AppState.lastName.replace(/\s+/g, '_').toLowerCase()}.png`;
      const file = new File([blob], fileName, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Mis zonas de entrenamiento RI5',
          text: `Mis zonas de entrenamiento RI5 🏃`
        });
      } else {
        // navigator.share() puede no existir, o existir pero sin soportar
        // archivos: en ambos casos se descarga la imagen como respaldo.
        this._descargarImagen(blob, fileName);
        Utils.showToast("✅ IMAGEN DESCARGADA", 'success');
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return; // el usuario canceló el share, no es un error
      console.error('Error generando/compartiendo la tarjeta:', e);
      Utils.showToast("NO SE PUDO GENERAR LA IMAGEN", 'error');
    }
  },

  _descargarImagen(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  },

  // Convierte un color hex ('#rrggbb') en "r,g,b" para poder montar rgba().
  _hexToRgb(hex) {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `${r},${g},${b}`;
  },


  // Dibuja una tarjeta con el mismo estilo visual de la app en formato
  // "story" (9:16), pensada para compartirse de verdad como estado de
  // WhatsApp/Instagram, no solo como una captura de datos.
  //
  // Antes el tema (fondo, tarjetas, texto) estaba escrito a fuego en los
  // colores del tema oscuro, así que la imagen salía siempre negra aunque
  // el usuario tuviera el tema claro activado. Ahora se lee el tema real
  // (localStorage 'ri5_theme' / clase 'manual-light' en <body>, igual que
  // hace el resto de la app) y se dibuja con la misma paleta que ve el
  // usuario.
  async _generarTarjetaImagen() {
    const esClaro = document.body.classList.contains('manual-light');

    // Paletas calcadas de las variables CSS de index.html (:root y
    // body.manual-light), para que la tarjeta compartida sea fiel al
    // tema que el usuario tiene puesto de verdad.
    const paleta = esClaro
      ? {
          GOLD: '#94794a', BG: '#d0cdc5', BG_CARD: '#e6e3dd',
          BORDER: '#a39e93', TEXT: '#1b1b1b', TEXT_SEC: '#4d4a43',
          gradTop: '#dcd9d2', gradBottom: '#c5c1b8'
        }
      : {
          GOLD: '#e0c58a', BG: '#50545b', BG_CARD: '#3a3d44',
          BORDER: '#43464c', TEXT: '#f4f5f7', TEXT_SEC: '#c9ccd2',
          gradTop: '#5f636a', gradBottom: '#43464c'
        };
    const { GOLD, BG, BG_CARD, BORDER, TEXT, TEXT_SEC, gradTop, gradBottom } = paleta;
    const goldRgb = this._hexToRgb(GOLD);

    // Color de nivel + username del usuario actual. Si algo falla (sin
    // conexión, sin datos aún) se sigue con los valores por defecto en
    // vez de romper la generación de la tarjeta.
    let colorNivel = GOLD;
    let usernameTag = null;
    try {
      const uid = AppState.currentUserId;
      if (uid) {
        const [user, gami] = await Promise.all([
          Storage.getUser(uid),
          Storage.getGamificationData(uid)
        ]);
        const nivel = gami?.level || Number(localStorage.getItem('ri5_lastLevel')) || 1;
        colorNivel = (window.Gamification && Gamification.getColorByLevel(nivel)) || GOLD;
        // v: la tarjeta ya no muestra el «@usuario» (se queda en null y el diseño reserva su hueco normal)
      }
    } catch (e) {
      console.warn('No se pudieron cargar nivel/username para la tarjeta:', e);
    }

    // El color de NIVEL del usuario solo se usa en dos sitios: la fecha de la cabecera y el @usuario.
    // Todo lo demás (RI5, cifras, resplandor, marco, cartel final) vuelve al dorado de la marca.
    const NIVEL = /^#[0-9a-fA-F]{6}$/.test(colorNivel) ? colorNivel : GOLD;
    const ACENTO = GOLD;
    const accentRgb = goldRgb;

    // CONTRASTE: cada color de texto se aclara (tema oscuro) u oscurece (tema claro) lo justo, conservando su tono,
    // hasta llegar a un contraste legible (4,5:1) contra el fondo sobre el que va escrito. Antes los ritmos en color
    // de zona, el dorado y los textos pequeños se leían mal sobre las tarjetas grises.
    const FONDO_PEOR = esClaro ? gradBottom : gradTop;                 // zona de fondo donde peor se lee el texto
    const FONDO_CAB = this._mezclar(FONDO_PEOR, GOLD, 0.13);           // cabecera: lleva encima el resplandor dorado
    const FONDO_CTA = this._mezclar(BG, GOLD, 0.12);                   // cartel final: caja con un velo dorado
    const sobreTarjeta = (c) => this._conContraste(c, BG_CARD, 4.5);
    const sobreFondo = (c) => this._conContraste(c, FONDO_PEOR, 4.5);
    const sobreCab = (c, minimo = 4.5) => this._conContraste(c, FONDO_CAB, minimo);
    const sobreCta = (c) => this._conContraste(c, FONDO_CTA, 4.5);
    const BORDE_TARJETA = esClaro ? '#a39e93' : 'rgba(255,255,255,0.18)';
    // Fecha de generación de la tarjeta (la que no aparecía), en español: "2 de octubre de 2026"
    const fechaTxt = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });

    return new Promise((resolve, reject) => {
      try {
        const W = 1080;
        const MARGIN = 90;
        const zoneColors = ZONE_COLORS;

        // Dibuja todo el contenido que crece hacia abajo (título, datos,
        // predicciones, zonas y cartel final) y devuelve el punto Y justo
        // debajo de lo último dibujado. Con ctx = null no toca el canvas
        // -- solo recorre los mismos incrementos para MEDIR cuánto ocupa
        // el contenido antes de crear el canvas de verdad. Así el pie de
        // página nunca se coloca en una coordenada fija (H - 60) que
        // antes podía quedar solapada con el cartel "CALCULA LAS TUYAS EN
        // RI5" cuando había muchas predicciones/zonas, o con demasiado
        // hueco de sobra cuando había pocas.
        const dibujarContenido = (ctx) => {
          // Puntitos decorativos de color de zona, arriba del todo, y el
          // logo "RI5" debajo -- sin avatar, con aire limpio desde el
          // borde superior del cartel.
          const dotsY = 150;
          let y = dotsY + 90;

          if (ctx) {
            const dotSpacing = 26;
            const dotsStartX = W / 2 - (zoneColors.length - 1) * dotSpacing / 2;
            zoneColors.forEach((c, i) => {
              ctx.fillStyle = c;
              ctx.beginPath();
              ctx.arc(dotsStartX + i * dotSpacing, dotsY, 7, 0, Math.PI * 2);
              ctx.fill();
            });

            ctx.textAlign = 'center';
            ctx.fillStyle = sobreCab(ACENTO, 3.2);
            ctx.font = '700 92px Arial';
            ctx.fillText('RI5', W / 2, y);
          }
          y += 50;
          if (ctx) {
            ctx.fillStyle = sobreCab(TEXT_SEC);
            ctx.font = '500 31px Arial';
            ctx.fillText('MIS ZONAS DE ENTRENAMIENTO', W / 2, y);
          }
          // Fecha bajo el subtítulo
          y += 48;
          if (ctx) {
            ctx.fillStyle = sobreCab(NIVEL);
            ctx.font = '600 29px Arial';
            ctx.fillText(`📅 ${fechaTxt}`, W / 2, y);
          }
          y += 55;

          if (ctx) {
            ctx.strokeStyle = BORDER;
            ctx.beginPath(); ctx.moveTo(MARGIN, y); ctx.lineTo(W - MARGIN, y); ctx.stroke();
          }
          y += 90;

          // Nombre / edad
          if (ctx) {
            ctx.fillStyle = TEXT;
            ctx.font = '600 50px Arial';
            ctx.fillText(`${AppState.lastName} · ${AppState.lastAge} años`, W / 2, y);
          }
          if (usernameTag) {
            y += 55;
            if (ctx) {
              ctx.fillStyle = sobreFondo(colorNivel);
              ctx.font = '600 30px Arial';
              ctx.fillText(usernameTag, W / 2, y);
            }
            y += 65;
          } else {
            y += 90;
          }

          // Fila de estadísticas (FC MÁX / UMBRAL / VAM)
          const stats = [
            { label: 'FC MÁX', value: `${AppState.lastFC}`, unit: 'lpm' },
            { label: 'UMBRAL', value: `${AppState.lastUL}`, unit: 'lpm' },
            AppState.lastVam
              ? { label: 'VAM', value: AppState.lastVam.toFixed(1), unit: 'km/h' }
              : { label: 'RITMO BASE', value: Utils.formatR(AppState.lastRitmoBase), unit: 'min/km' }
          ];
          const statW = (W - MARGIN * 2) / 3;
          if (ctx) {
            stats.forEach((s, i) => {
              const cx = MARGIN + statW * i + statW / 2;
              ctx.fillStyle = BG_CARD;
              this._roundRect(ctx, MARGIN + statW * i + 10, y, statW - 20, 150, 18);
              ctx.fill();
              ctx.strokeStyle = BORDE_TARJETA;
              ctx.lineWidth = 1.5;
              this._roundRect(ctx, MARGIN + statW * i + 10, y, statW - 20, 150, 18);
              ctx.stroke();

              ctx.fillStyle = sobreTarjeta(ACENTO);
              ctx.font = '700 48px Arial';
              ctx.fillText(s.value, cx, y + 62);
              ctx.fillStyle = sobreTarjeta(TEXT_SEC);
              ctx.font = '500 26px Arial';
              ctx.fillText(s.unit, cx, y + 96);
              ctx.font = '500 24px Arial';
              ctx.fillStyle = sobreTarjeta(TEXT_SEC);
              ctx.fillText(s.label, cx, y + 130);
            });
          }
          y += 150;

          // Predicciones -- más aire antes y después del título, para que
          // quede centrado en su propio hueco en vez de pegado a la caja
          // de arriba.
          y += 80;
          if (ctx) {
            ctx.textAlign = 'center';
            ctx.fillStyle = TEXT;
            ctx.font = '600 36px Arial';
            ctx.fillText('PREDICCIONES', W / 2, y);
          }
          y += 65;
          const predColors = { 2: ZONE_COLORS[0], 6: ZONE_COLORS[1], 10: ZONE_COLORS[2], 21: ZONE_COLORS[4], 42: ZONE_COLORS[5] };
          (AppState.lastPred || []).forEach(p => {
            if (ctx) {
              const color = predColors[p.dist] || GOLD;
              ctx.fillStyle = BG_CARD;
              this._roundRect(ctx, MARGIN, y, W - MARGIN * 2, 72, 14);
              ctx.fill();
              ctx.fillStyle = color;
              this._roundRect(ctx, MARGIN, y, 8, 72, 4);
              ctx.fill();
              ctx.fillStyle = TEXT;
              ctx.font = '500 30px Arial';
              ctx.textAlign = 'left';
              ctx.fillText(`${p.dist} km`, MARGIN + 35, y + 46);
              ctx.textAlign = 'right';
              ctx.fillStyle = sobreTarjeta(color);
              ctx.font = '700 31px Arial';
              ctx.fillText(`${Utils.formatR(p.ritmo)} min/km`, W - MARGIN - 20, y + 46);
            }
            y += 84;
          });

          // Zonas -- mismo criterio de espaciado
          y += 70;
          if (ctx) {
            ctx.textAlign = 'center';
            ctx.fillStyle = TEXT;
            ctx.font = '600 36px Arial';
            ctx.fillText('ZONAS', W / 2, y);
          }
          y += 65;
          (AppState.lastZones || []).forEach((z, index) => {
            if (ctx) {
              const color = zoneColors[index];
              let rango;
              if (index === 5) {
                const min = Math.round(AppState.lastUL * z[2]);
                rango = `>${min} lpm`;
              } else {
                const min = Math.round(AppState.lastUL * z[2]), max = Math.round(AppState.lastUL * z[3]);
                rango = `${min}-${max} lpm`;
              }
              ctx.fillStyle = BG_CARD;
              this._roundRect(ctx, MARGIN, y, W - MARGIN * 2, 60, 12);
              ctx.fill();
              ctx.fillStyle = color;
              this._roundRect(ctx, MARGIN, y, 6, 60, 3);
              ctx.fill();
              ctx.fillStyle = TEXT;
              ctx.font = '600 26px Arial';
              ctx.textAlign = 'left';
              ctx.fillText(`${z[0]} · ${z[1]}`, MARGIN + 30, y + 38);
              ctx.fillStyle = sobreTarjeta(TEXT_SEC);
              ctx.font = '500 27px Arial';
              ctx.textAlign = 'right';
              ctx.fillText(rango, W - MARGIN - 20, y + 38);
            }
            y += 70;
          });

          // Llamada a la acción / marca, para que funcione de verdad como
          // propaganda al compartirla, no solo como una foto de datos.
          y += 60;
          if (ctx) {
            ctx.fillStyle = `rgba(${accentRgb},0.12)`;
            this._roundRect(ctx, MARGIN, y, W - MARGIN * 2, 130, 20);
            ctx.fill();
            ctx.strokeStyle = `rgba(${accentRgb},0.35)`;
            ctx.lineWidth = 1.5;
            this._roundRect(ctx, MARGIN, y, W - MARGIN * 2, 130, 20);
            ctx.stroke();
            ctx.textAlign = 'center';
            ctx.fillStyle = sobreCta(ACENTO);
            ctx.font = '700 33px Arial';
            ctx.fillText('🏃 CALCULA LAS TUYAS EN RI5', W / 2, y + 55);
            ctx.fillStyle = sobreCta(TEXT_SEC);
            ctx.font = '500 26px Arial';
            ctx.fillText('Entrena por zonas de frecuencia cardíaca', W / 2, y + 95);
          }
          y += 130;

          return y; // punto justo debajo del cartel, antes del pie
        };

        // 1) Pase de medición (sin canvas todavía) para saber la altura
        //    real del contenido.
        const finContenido = dibujarContenido(null);
        // 2) Alto del canvas = contenido + hueco fijo y generoso para el
        //    pie de página, así nunca queda ni pegado ni cortado.
        const H = finContenido + 140;

        const canvas = document.createElement('canvas');
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext('2d');
        // Tarjeta compartida en el idioma elegido (el texto del canvas no pasa por el traductor del DOM)
        if (window.I18n && I18n.lang === 'en') {
          const _ri5FillText = ctx.fillText.bind(ctx);
          ctx.fillText = function (t, ...rest) { return _ri5FillText(typeof t === 'string' ? I18n.t(t) : t, ...rest); };
        }

        // Fondo con degradado, como el resto de la app (con la paleta del
        // tema activo)
        const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
        bgGrad.addColorStop(0, gradTop);
        bgGrad.addColorStop(0.5, BG);
        bgGrad.addColorStop(1, gradBottom);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // Resplandor dorado detrás de la cabecera, para que no sea un
        // simple fondo plano -- da un toque de "propaganda" de verdad.
        const glow = ctx.createRadialGradient(W / 2, 260, 40, W / 2, 260, 520);
        glow.addColorStop(0, `rgba(${accentRgb},0.13)`);
        glow.addColorStop(1, `rgba(${accentRgb},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, 700);

        // Marco exterior sutil
        ctx.strokeStyle = `rgba(${accentRgb},0.25)`;
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, W - 40, H - 40);

        // 3) Pase real: dibuja todo el contenido sobre el canvas ya
        //    dimensionado a su medida.
        dibujarContenido(ctx);

        // Pie de página, colocado con un hueco fijo y limpio justo
        // debajo del cartel final -- nunca en una coordenada fija del
        // canvas que pudiera solaparse con él.
        ctx.textAlign = 'center';
        ctx.fillStyle = sobreFondo(TEXT_SEC);
        ctx.font = '500 25px Arial';
        ctx.fillText(`RI5 | Running LAB · ${fechaTxt}`, W / 2, finContenido + 60);

        canvas.toBlob(blob => {
          if (blob) resolve(blob);
          else reject(new Error('No se pudo generar la imagen'));
        }, 'image/png');
      } catch (err) {
        reject(err);
      }
    });
  },

  // ---- Contraste de colores (para que el texto de la tarjeta compartida se lea sobre su fondo) ----
  _rgbDe(hex) {
    const h = String(hex).replace('#', '');
    return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
  },
  _hexDe(rgb) {
    return '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  },
  _lum(hex) {
    const [r, g, b] = this._rgbDe(hex).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  },
  _contraste(a, b) {
    const la = this._lum(a), lb = this._lum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  },
  _mezclar(a, b, t) {
    const x = this._rgbDe(a), y = this._rgbDe(b);
    return this._hexDe(x.map((v, i) => v + (y[i] - v) * t));
  },
  // Aclara (fondo oscuro) u oscurece (fondo claro) el color 'hex' hasta alcanzar el contraste 'minimo' contra 'fondo'.
  _conContraste(hex, fondo, minimo) {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return hex;
    const destino = this._lum(fondo) < 0.4 ? '#ffffff' : '#000000';
    let c = hex;
    for (let t = 0; t <= 1.0001 && this._contraste(c, fondo) < minimo; t += 0.04) c = this._mezclar(hex, destino, t);
    return c;
  },

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
};

window.Training = Training;
window.startCalc = Training.startCalc.bind(Training);
window.copyResults = Training.copyResults.bind(Training);
window.shareResults = Training.shareResults.bind(Training);
