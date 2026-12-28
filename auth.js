// Versión: 5.22 - Límite de registro: sube de 500 a 1000 usuarios (LIMITE_USUARIOS_REGISTRO)
// Versión: 5.21 - Si al verificar el correo el nombre de usuario elegido ya lo tiene otra persona, ya no se le añade un sufijo «_xxxxx»: se avisa de que ese nombre está en uso y se le pide elegir otro (se repite hasta que sea libre).
// Versión: 5.20 - Nombre de usuario SIN distinguir mayúsculas ni tildes al registrarse: «Martínez» y «Martinez» (o «ana» y «Ana») ya no pueden ser dos usuarios. Se comprueba contra users.username_lowercase (normalizado) justo tras crear la cuenta (si está ocupado se borra la cuenta recién creada y se avisa) y de nuevo al verificar el correo (si dos personas se registraron a la vez con nombres parecidos, la segunda recibe un sufijo).
// ==================== auth.js - VERSIÓN DEFINITIVA ====================
// Versión: 5.19 - Cerrar sesión: el login aparece siempre arriba del todo y centrado (se reinicia el scroll heredado del dashboard; index.html quita el relleno inferior del body sin sesión, que dejaba una franja oscura).
// Versión: 5.18 - Cierre automático de registro a partir de 500 usuarios
//                (límite del plan gratuito de Firebase): al pulsar "Crear
//                cuenta" se comprueba Storage.contarUsuarios() (cacheado
//                5 min) y, si se ha superado el límite, se muestra un
//                aviso con contacto de Instagram en vez del formulario.
//                Comprobación repetida en registerUser() como defensa en
//                profundidad.
// Versión: 5.17 - Carga completa antes de mostrar la app. Caché local para recarga instantánea.
// ====================

const Auth = {
  intentosLogin: 0,
  ultimoIntento: 0,

  _manejarErrorFirebase(error) {
    const errores = {
      'auth/invalid-email': '📧 El correo electrónico no es válido.',
      'auth/user-disabled': '🚫 Esta cuenta ha sido deshabilitada. Contacta con soporte.',
      'auth/user-not-found': '❌ No existe ninguna cuenta con este correo.',
      'auth/wrong-password': '🔑 Contraseña incorrecta. Inténtalo de nuevo.',
      'auth/email-already-in-use': '📧 Este correo ya está registrado. Inicia sesión o usa otro.',
      'auth/weak-password': '🔒 La contraseña debe tener al menos 6 caracteres.',
      'auth/network-request-failed': '🌐 Error de conexión. Comprueba tu internet.',
      'auth/too-many-requests': '⏳ Demasiados intentos. Espera un momento y vuelve a intentarlo.',
      'auth/requires-recent-login': '⚠️ Por seguridad, debes volver a iniciar sesión antes de eliminar la cuenta.',
      'permission-denied': '🔒 Error de permisos. Si persiste, contacta con soporte.'
    };
    // Si el error no está en la lista, se añade su código entre paréntesis para poder
    // diagnosticarlo desde el móvil sin abrir la consola (p. ej. "auth/internal-error").
    const detalle = error?.code || error?.message || 'desconocido';
    return errores[error?.code] || ('⚠️ Error al iniciar sesión. Revisa tus credenciales. (' + String(detalle).slice(0, 80) + ')');
  },

  // Límite máximo de usuarios registrados a partir del cual se cierra el
  // alta de nuevas cuentas. Subido de 500 a 1000 (la app ya está en plan de pago de Firebase).
  LIMITE_USUARIOS_REGISTRO: 1000,

  // Caché en memoria del último recuento de usuarios, para no lanzar una
  // consulta a Firestore cada vez que alguien pulsa la pestaña "Crear
  // cuenta". Se refresca como mucho cada 5 minutos; de sobra para este
  // uso (el límite no cambia de un minuto a otro) y evita gasto de cuota
  // si varias personas entran a la vez a la pantalla de login.
  _cacheRecuentoUsuarios: { count: null, timestamp: 0 },
  CACHE_RECUENTO_MS: 5 * 60 * 1000,

  async _registroDisponible() {
    const ahora = Date.now();
    const cache = this._cacheRecuentoUsuarios;
    if (cache.count !== null && (ahora - cache.timestamp) < this.CACHE_RECUENTO_MS) {
      return cache.count < this.LIMITE_USUARIOS_REGISTRO;
    }
    try {
      const total = await Storage.contarUsuarios();
      this._cacheRecuentoUsuarios = { count: total, timestamp: ahora };
      return total < this.LIMITE_USUARIOS_REGISTRO;
    } catch (e) {
      console.warn('No se pudo comprobar el límite de registro, se permite por defecto:', e);
      // Si falla la comprobación (p. ej. sin conexión) no bloqueamos el
      // registro: es preferible dejar pasar alguna alta de más a dejar a
      // la gente sin poder registrarse por un fallo de red.
      return true;
    }
  },

  async switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    if (tab === 'login') {
      document.querySelector('.auth-tab').classList.add('active');
      document.getElementById('loginForm').classList.add('active');
    } else {
      document.querySelectorAll('.auth-tab')[1].classList.add('active');
      // Muestra el formulario de registro al instante (evita esperar a la
      // consulta de red para reaccionar al toque) y, si al comprobar el
      // límite resulta que está superado, lo sustituye por el aviso.
      document.getElementById('registerForm').classList.add('active');
      const disponible = await this._registroDisponible();
      if (!disponible) {
        document.getElementById('registerForm').classList.remove('active');
        document.getElementById('registroCerradoBox').classList.add('active');
      }
    }
    document.getElementById('loginError')?.classList.remove('visible');
    document.getElementById('registerError')?.classList.remove('visible');
  },

  // Habilita el botón de REGISTRARSE solo cuando la casilla de protección
  // de datos está marcada. Es el complemento en el cliente de la
  // comprobación real (defensa en profundidad) que hace registerUser():
  // esto es solo para que el botón responda al instante al marcar/
  // desmarcar la casilla; la validación que de verdad bloquea el registro
  // vive en registerUser(), por si esta casilla se saltara de algún modo
  // (DevTools, autocompletado raro del navegador, etc.).
  actualizarBotonRegistro() {
    const checkbox = document.getElementById('regAceptaPrivacidad');
    const salud = document.getElementById('regAceptaSalud');
    const edad = document.getElementById('regAceptaEdad');
    const btn = document.getElementById('registerBtn');
    if (checkbox && btn) btn.disabled = !(checkbox.checked && (!salud || salud.checked) && (!edad || edad.checked));
  },

  mostrarPoliticaPrivacidad() {
    const modal = document.getElementById('modalPrivacidad');
    document.getElementById('modalPrivacidadOverlay').style.display = 'block';
    if (modal) { modal.style.display = 'block'; modal.scrollTop = 0; }
  },

  cerrarPoliticaPrivacidad() {
    const modal = document.getElementById('modalPrivacidad');
    if (modal) modal.scrollTop = 0;
    document.getElementById('modalPrivacidadOverlay').style.display = 'none';
    if (modal) modal.style.display = 'none';
  },

  _normalizeString(str) {
    if (!str) return '';
    return str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ñ/g, "n");
  },

  async createUserDocument(userId, email, username, extraData = {}) {
    const now = new Date();
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + 30);
    const mesActual = `${now.getFullYear()}-${now.getMonth() + 1}`;

    const userData = {
      username,
      username_lowercase: this._normalizeString(username),
      created: now.toISOString(),
      expires: expiry.toISOString(),
      premium: true,
      isAdmin: false,
      emailVerified: true,
      calculosMes: 0,
      mesActual,
      uid: userId,
      lastLogin: firebaseServices.Timestamp.now(),
      profile: {
        bio: '',
        city: '',
        // birthDate, age, gender, weight y height NO van aquí: viven en saludPrivada/{uid} (privado)
        privacySettings: { showTrainings: 'friends', showProfile: 'public' }
      },
      friendIds: [],
      friendsCount: 0,
      ...extraData
    };

    console.log('📝 Creando documento de usuario en Firestore...');
    await firebaseServices.db.collection('users').doc(userId).set(userData);
    console.log('✅ Documento de usuario creado');

    // 🔒 El email NO se guarda en users/{uid} (lo puede leer cualquier
    // usuario). Va a usersPrivate/{uid}: solo dueño y admin (ver reglas.js).
    try {
      await firebaseServices.db.collection('usersPrivate').doc(userId).set({ uid: userId, email });
    } catch (e) {
      console.warn('No se pudo guardar el email privado:', e);
    }

    // BUG CORREGIDO: este mensaje de bienvenida se escribía en la colección
    // antigua 'mensajes' (doc por usuario, con un array 'mensajes' dentro).
    // La pantalla de "Mis mensajes" del usuario ya no lee de ahí -- lee de
    // Storage.getMensajesSoporteUsuario(), que consulta la subcolección
    // users/{uid}/mensajes con documentos individuales (fromUid/toUid). El
    // mensaje de bienvenida se creaba de verdad, pero un usuario nuevo
    // nunca llegaba a verlo en ningún sitio de la app. Ahora se envía con
    // Storage.enviarMensajeSoporte(), la misma función que usa el admin
    // para responder mensajes de soporte, así queda exactamente donde la
    // pantalla del usuario lo busca.
    try {
      const adminUid = await Storage.getAdminUid();
      if (adminUid) {
        // El texto se genera a partir de userData.premium/userData.expires
        // (ya fusionados con extraData) y no de las variables locales
        // premium/expiry sueltas, por si alguna vez se crea una cuenta con
        // otros valores por defecto (p.ej. de forma manual desde el panel de
        // admin) -- así el mensaje siempre refleja el plan real que se le ha
        // dado al usuario, no el que se calculó al principio de la función.
        const fechaExpiraStr = userData.expires
          ? new Date(userData.expires).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })
          : null;
        const textoPeriodoGratis = (userData.premium && fechaExpiraStr)
          ? ` Tienes acceso Premium gratuito activado hasta el ${fechaExpiraStr} — disfruta de todas las funciones sin restricciones durante este periodo.`
          : '';
        await Storage.enviarMensajeSoporte(
          adminUid,
          userId,
          `👋 ¡Bienvenido a RI5, ${username}! Este es tu espacio de soporte directo con el administrador. Aquí recibirás notificaciones importantes y puedes enviar tus consultas. Si te invitó alguien, escribe su código de invitación en Configuración › Perfil.${textoPeriodoGratis} 🏅 ¿Eres entrenador o llevas un club o comunidad? Respóndeme aquí mismo y te activo una cuenta de entrenador para que envíes sesiones a tus atletas. ¡Disfruta de la app! 🏃`
        );
        console.log('✅ Mensaje de bienvenida creado');
      } else {
        console.warn('⚠️ No se pudo crear el mensaje de bienvenida: no hay ningún admin registrado todavía');
      }
    } catch (e) {
      console.warn('Error creando mensaje de bienvenida:', e);
    }

    try {
      const gamificationDefault = {
        totalXP: 0,
        level: 1,
        currentStreak: 0,
        longestStreak: 0,
        badges: [],
        totalDistance: 0,
        totalSessions: 0,
        lastSessionDate: null,
        lastUpdate: firebaseServices.Timestamp.now()
      };
      await firebaseServices.db.collection('gamification').doc(userId).set(gamificationDefault);
      console.log('✅ Documento de gamificación creado');
    } catch (e) {
      console.warn('Error creando documento de gamificación:', e);
    }

    return userData;
  },

  showVerificationScreen(email) {
    console.log('🛑 Mostrando pantalla de verificación para:', email);
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainContent").style.display = "none";
    document.getElementById("verificationPage").style.display = "flex";
    const emailDisplay = document.getElementById("verificationEmailDisplay");
    if (emailDisplay) emailDisplay.textContent = email;
  },

  // Las reglas de Firestore exigen request.auth.token.email_verified == true.
  // Ese dato viaja DENTRO del token de sesión, que no se renueva solo al
  // verificar el correo (puede tardar hasta 1 h). Esta función comprueba el
  // token que ya tiene el dispositivo (sin red) y, solo si aún dice "no
  // verificado" cuando el usuario sí lo está, pide uno nuevo.
  // ¿Ya lo tiene otra persona? Cuenta como ocupado el nombre exacto y también el que solo se diferencia en mayúsculas o tildes.
  async _nombreUsuarioOcupado(nombre, uidPropio) {
    const doc = await firebaseServices.db.collection('usernames').doc(nombre).get();
    if (doc.exists && doc.data()?.uid !== uidPropio) return true;
    try {
      const par = await firebaseServices.db.collection('users')
        .where('username_lowercase', '==', this._normalizeString(nombre)).limit(3).get();
      if (par.docs.some(d => d.id !== uidPropio)) return true;
    } catch (e) { console.warn('No se pudo comprobar nombres parecidos:', e); }
    return false;
  },

  // Ventana para elegir otro nombre cuando el elegido al registrarse ya está en uso. Mismas reglas que el formulario de registro
  // (3-20 caracteres; letras, números y guión bajo). No se puede cerrar sin elegir uno libre.
  _pedirNuevoNombreUsuario(ocupado, uidPropio) {
    return new Promise(resolve => {
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position: fixed; inset: 0; background: var(--ri5-overlay, rgba(0,0,0,0.85)); z-index: 100020; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity var(--ri5-modal-dur, 0.36s) ease;';
      const modal = document.createElement('div');
      modal.style.cssText = 'background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 16px; max-width: 400px; width: 90%; padding: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.3); text-align: center; box-sizing: border-box;';
      modal.innerHTML = `
        <h3 style="margin: 0 0 12px 0; color: var(--accent-yellow);">NOMBRE DE USUARIO EN USO</h3>
        <p style="margin: 0 0 16px 0; color: var(--text-primary);">El nombre <b>${Utils.escapeHTML(ocupado)}</b> ya está en uso. Elige otro para terminar tu registro.</p>
        <input type="text" id="nuevoNombreUsuarioInput" maxlength="20" autocomplete="off" autocapitalize="none" placeholder="Nuevo usuario" style="text-align:center; width:100%; box-sizing:border-box;">
        <div id="nuevoNombreUsuarioError" style="min-height:20px; margin:10px 0 4px; font-size:13px; color:var(--danger, #e57373);"></div>
        <button id="nuevoNombreUsuarioBtn" class="action-button button-main" style="display:block; margin:8px auto 0 !important; width:70%; min-width:160px;">CONFIRMAR</button>`;
      overlay.appendChild(modal);
      document.body.appendChild(overlay);
      requestAnimationFrame(() => { overlay.style.opacity = '1'; });
      const input = modal.querySelector('#nuevoNombreUsuarioInput');
      const errEl = modal.querySelector('#nuevoNombreUsuarioError');
      const btn = modal.querySelector('#nuevoNombreUsuarioBtn');
      setTimeout(() => { try { input.focus(); } catch (_) {} }, 250);
      let comprobando = false;
      const confirmar = async () => {
        if (comprobando) return;
        const nombre = input.value.trim();
        if (nombre.length < 3) { errEl.textContent = '⚠️ El nombre de usuario debe tener al menos 3 caracteres.'; return; }
        if (nombre.length > 20) { errEl.textContent = '⚠️ El nombre de usuario no puede tener más de 20 caracteres.'; return; }
        if (!/^[\p{L}\p{N}_]+$/u.test(nombre)) { errEl.textContent = '⚠️ Solo se permiten letras (incluyendo Ñ, acentos), números y guión bajo.'; return; }
        comprobando = true; btn.disabled = true; errEl.textContent = '';
        try {
          if (await this._nombreUsuarioOcupado(nombre, uidPropio)) {
            errEl.textContent = '⚠️ Ese nombre de usuario ya está en uso. Elige otro.';
            comprobando = false; btn.disabled = false; return;
          }
          overlay.remove();
          resolve(nombre);
        } catch (e) {
          console.warn('No se pudo comprobar el nombre:', e);
          errEl.textContent = '⚠️ No se pudo comprobar el nombre. Revisa la conexión e inténtalo de nuevo.';
          comprobando = false; btn.disabled = false;
        }
      };
      btn.onclick = confirmar;
      input.addEventListener('keydown', e => { if (e.key === 'Enter') confirmar(); });
    });
  },

  async _asegurarTokenVerificado(user) {
    if (!user || !user.emailVerified) return;
    try {
      const res = await user.getIdTokenResult();
      if (!res || !res.claims || res.claims.email_verified !== true) {
        await user.getIdToken(true);
      }
    } catch (e) {
      console.warn('No se pudo renovar el token de sesión:', e);
    }
  },

  async reenviarVerificacion() {
    const user = firebaseServices.auth.currentUser;
    if (!user) {
      Utils.showToast('No hay sesión activa', 'error');
      return;
    }
    try {
      await user.sendEmailVerification();
      Utils.showToast('📧 Correo de verificación reenviado. Revisa tu bandeja de entrada (y spam).', 'success');
    } catch (error) {
      console.error('Error reenviando verificación:', error);
      Utils.handleFirebaseError(error);
    }
  },

  async verificarAhora() {
    const user = firebaseServices.auth.currentUser;
    if (!user) {
      document.getElementById("verificationPage").style.display = "none";
      document.getElementById("loginPage").style.display = "flex";
      return;
    }
    
    try {
      await user.reload();
      console.log('🔄 Usuario recargado, emailVerified =', user.emailVerified);
      
      if (user.emailVerified) {
        await this._asegurarTokenVerificado(user);
        let userDoc = await firebaseServices.db.collection('users').doc(user.uid).get();
        
        if (!userDoc.exists) {
          const username = localStorage.getItem('temp_username') || user.email.split('@')[0];
          // v5.21: si el nombre ya lo tiene otra persona (se lo quedó alguien entre el registro y la verificación del correo), YA NO se
          // le añade un sufijo «_xxxxx» en silencio: se le dice que ese nombre está en uso y elige otro (se repite hasta que sea libre).
          let finalUsername = username;
          if (await this._nombreUsuarioOcupado(username, user.uid)) {
            finalUsername = await this._pedirNuevoNombreUsuario(username, user.uid);
          }
          await firebaseServices.db.collection('usernames').doc(finalUsername).set({
            uid: user.uid,
            createdAt: firebaseServices.Timestamp.now()
          });
          await this.createUserDocument(user.uid, user.email, finalUsername);
          localStorage.removeItem('temp_username');
          await this.registrarReferidoPendiente(user.uid);
          try { localStorage.setItem('ri5_bienvenida_pendiente', user.uid); } catch (_) {}
          window.__bienvenidaActiva = true;   // v4.73: mientras esté pendiente/abierta la bienvenida, el aviso de novedades espera   // v4.73: cuenta recién creada → se enseñará la ventana de bienvenida
          userDoc = await firebaseServices.db.collection('users').doc(user.uid).get();
        } else {
          await firebaseServices.db.collection('users').doc(user.uid).update({ emailVerified: true });
          userDoc = await firebaseServices.db.collection('users').doc(user.uid).get();
        }
        
        const userData = userDoc.data();
        await this._cargarDatosYMostrarApp(user.uid, user.email, userData);
        Utils.showToast('✅ Correo verificado correctamente', 'success');
        if (window.UI) UI.startConsejoAutoChange();
        // v4.73: ventana de bienvenida (solo la primera vez que se entra con la cuenta nueva)
        try {
          if (localStorage.getItem('ri5_bienvenida_pendiente') === user.uid) {
            localStorage.removeItem('ri5_bienvenida_pendiente');
            setTimeout(() => {
              const ov = document.getElementById('welcomeOverlay'), md = document.getElementById('welcomeModal');
              if (ov && md) { ov.classList.add('active'); md.classList.add('active'); }
              else { window.__bienvenidaActiva = false; try { window.mostrarModalNovedadesSiProcede && window.mostrarModalNovedadesSiProcede(); } catch (_) {} }
            }, 900);
          }
        } catch (_) {}

      } else {
        Utils.showToast('❌ El correo aún no está verificado. Revisa tu bandeja de entrada.', 'warning');
      }
    } catch (error) {
      console.error('Error verificando email:', error);
      Utils.showToast('Error al comprobar verificación', 'error');
    }
  },

  // Bloque compartido por _cargarDatosYMostrarApp() y la ruta de caché de
  // checkSavedSession(): revela mainContent y rellena el mensaje de
  // bienvenida + el campo #name. Antes este bloque estaba repetido letra
  // por letra en los dos sitios; ahora recibe userData como parámetro
  // explícito para que ambos sitios sigan pasando exactamente los mismos
  // datos que ya pasaban antes de extraerlo.
  _mostrarAppYBienvenida(userData) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("verificationPage").style.display = "none";
    const mainContent = document.getElementById("mainContent");
    mainContent.style.display = "flex";
    mainContent.style.visibility = "visible";
    mainContent.style.opacity = "1";
    mainContent.style.transition = "none";

    const welcomeEl = document.getElementById("userWelcome");
    if (welcomeEl) {
      // Un entrenador es premium por defecto y no tiene fecha de caducidad:
      // sin este caso salía "HASTA Invalid Date".
      if (userData.isTrainer && !userData.expires) {
        welcomeEl.innerText = `BIENVENIDO, ${userData.username.toUpperCase()} · PREMIUM`;
      } else {
        const expiry = new Date(userData.expires);
        welcomeEl.innerText = `BIENVENIDO, ${userData.username.toUpperCase()} · ${(userData.premium || userData.isTrainer) ? 'PREMIUM' : 'ACCESO'} HASTA ${expiry.toLocaleDateString('es-ES')}`;
      }
    }
    const nameField = document.getElementById('name');
    if (nameField) nameField.value = userData.username;
    // v4.89: al iniciar sesión (o restaurar la sesión) se vuelve a leer la ubicación y el tiempo
    try { if (window.WeatherFX && WeatherFX.refrescar) setTimeout(() => WeatherFX.refrescar(), 300); } catch (_) {}
  },

  // 🔒 Auto-reparación del email privado. El email vive en usersPrivate/{uid}
  // (ver createUserDocument). Si al registrarse ese guardado falló (corte de
  // conexión...; allí el error se traga a propósito para no bloquear el alta),
  // el usuario existiría sin correo consultable por el admin. Aquí, en el
  // siguiente inicio de sesión, se comprueba y se crea si falta. Solo una vez
  // por dispositivo y usuario (marca en localStorage), así que no añade
  // lecturas en cada arranque. Las reglas solo dejan escribir el email real
  // del propio token de Firebase Auth.
  async _asegurarEmailPrivado(uid, email) {
    try {
      const marca = `ri5_emailpriv_${uid}`;
      if (localStorage.getItem(marca)) return;
      const emailReal = firebaseServices.auth.currentUser?.email || email;
      if (!uid || !emailReal) return;
      const ref = firebaseServices.db.collection('usersPrivate').doc(uid);
      const snap = await ref.get();
      if (!snap.exists) await ref.set({ uid, email: emailReal });
      localStorage.setItem(marca, '1');
    } catch (e) {
      console.warn('No se pudo comprobar el email privado:', e);
    }
  },

  // === CARGA COMPLETA ANTES DE MOSTRAR LA APP ===
  async _cargarDatosYMostrarApp(uid, email, userData) {
    console.log('⏳ Cargando datos esenciales para mostrar la app...');
    
    // 1. Guardar en AppState y en caché local
    await AppState.setCurrentUser(uid, email, userData);
    localStorage.setItem('ri5_user_data', JSON.stringify(userData));
    this._asegurarEmailPrivado(uid, email); // sin await: no retrasa la carga de la app
    
    // 2. Cargar TODOS los datos necesarios de forma secuencial (con await)
    //    para asegurar que la UI tenga contenido antes de mostrarse.
    try {
      // Perfil
      if (!localStorage.getItem(`perfil_${uid}`)) {
        await Profile.cargarPerfil(true);
      } else {
        await Profile.cargarPerfil(false);
      }
    } catch (e) { console.warn('Error cargando perfil:', e); }

    try {
      // Gamificación
      const gamData = await Gamification.getData(uid);
      if (gamData) {
        sessionStorage.setItem(`gamification_${uid}`, JSON.stringify(gamData));
      }
    } catch (e) { console.warn('Error cargando gamificación:', e); }

    try {
      // Último cálculo
      const calc = await Storage.getUltimoCalculo(uid);
      if (calc) {
        AppState.setLastCalc(calc);
        localStorage.setItem('ri5_last_calculation', JSON.stringify(calc));
        if (window.Training) Training.mostrarResultadosGuardados(calc);
      }
    } catch (e) { console.warn('Error cargando último cálculo:', e); }

    try {
      // Mensajes de soporte
      await UI.cargarMensajesRecibidos();
      await UI.cargarMensajesEnviados();
    } catch (e) { console.warn('Error cargando mensajes:', e); }

    try {
      // Restaurar estado (pestañas, plan, etc.)
      await UI.restaurarEstado();
    } catch (e) { console.warn('Error restaurando estado:', e); }

    console.log('✅ Todos los datos esenciales cargados. Mostrando app...');

    // 3. AHORA sí, mostrar la app
    this._mostrarAppYBienvenida(AppState.currentUserData);

    if (window.UI) UI.actualizarBadgeMensajes();

    // 4. Dashboard: se carga DESPUÉS de que mainContent sea visible.
    //    Los gráficos Chart.js (km/semana, zonas usadas) se dibujan con el
    //    tamaño del contenedor en el momento de crearse; si se crean con el
    //    panel en display:none, el canvas queda a 0px y no se redibuja solo
    //    al hacerse visible, dejando la pestaña Inicio "en negro".
    try {
      if (typeof cargarDashboard === 'function') {
        await cargarDashboard();
      }
    } catch (e) { console.warn('Error cargando dashboard:', e); }

    // 5. Precarga del modal "Carga del plan activo": se calcula AHORA, mientras
    //    el usuario todavía mira el splash de RI5 (hideLoading() es lo que lo
    //    quita), y queda en sessionStorage. Así, al tocar esa tarjeta del
    //    dashboard, el modal sale ya relleno -- o con el aviso de "sin plan" --
    //    sin esperar nada. Tiene un tope de tiempo para que, si Firebase va
    //    lento, nunca retrase la entrada a la app.
    await this._precargarCargaPlanConLimite();
    this._lanzarMigracionRutas(uid);

    Utils.hideLoading();
  },

  // Lanza la precarga del modal "Carga del plan activo" y la espera como
  // máximo 3,5 s. Nunca lanza error ni bloquea la entrada a la app.
  // Migración de una vez: recorta en el muro las rutas GPS ya publicadas (ver GPSTracker.migrarRutasPublicas).
  // Se lanza sin esperar y con retraso, para no competir con la carga inicial de la app.
  _lanzarMigracionRutas(uid) {
    try {
      setTimeout(() => {
        if (window.GPSTracker && typeof GPSTracker.migrarRutasPublicas === 'function') {
          GPSTracker.migrarRutasPublicas(uid).catch(e => console.warn('Migración de rutas:', e));
        }
      }, 6000);
    } catch (_) {}
  },

  async _precargarCargaPlanConLimite() {
    if (typeof window.precargarCargaPlan !== 'function') return;
    try {
      await Promise.race([
        window.precargarCargaPlan().catch(e => console.warn('Error precargando carga del plan:', e)),
        new Promise(resolve => setTimeout(resolve, 3500))
      ]);
    } catch (e) { console.warn('Error precargando carga del plan:', e); }
  },

  // === CARGA EN SEGUNDO PLANO (para recarga con caché) ===
  async _cargarDatosEnBackground(uid) {
    // No esperamos a que terminen, solo los lanzamos
    const promises = [];
    promises.push(Profile.cargarPerfil(false).catch(e => console.warn('Error cargando perfil en background:', e)));
    promises.push(Gamification.getData(uid).then(data => {
      if (data) sessionStorage.setItem(`gamification_${uid}`, JSON.stringify(data));
    }).catch(e => console.warn('Error cargando gamificación en background:', e)));
    promises.push(Storage.getUltimoCalculo(uid).then(calc => {
      if (calc) {
        AppState.setLastCalc(calc);
        localStorage.setItem('ri5_last_calculation', JSON.stringify(calc));
        if (window.Training) Training.mostrarResultadosGuardados(calc);
      }
    }).catch(e => console.warn('Error cargando último cálculo en background:', e)));
    promises.push(UI.cargarMensajesRecibidos().catch(e => console.warn('Error cargando mensajes en background:', e)));
    promises.push(UI.cargarMensajesEnviados().catch(e => console.warn('Error cargando mensajes enviados en background:', e)));
    promises.push(UI.restaurarEstado().catch(e => console.warn('Error restaurando estado en background:', e)));
    if (typeof cargarDashboard === 'function') {
      // Encadenado (no en paralelo) para que AppState.planActualId ya esté
      // fijado por cargarDashboard() cuando arranca la precarga del modal
      // de "Carga y recuperación" -- evita una consulta duplicada del plan
      // activo si ambas se lanzaran a la vez.
      promises.push(
        cargarDashboard()
          .catch(e => console.warn('Error cargando dashboard en background:', e))
          .then(() => {
            this._lanzarMigracionRutas(uid);
            return this._precargarCargaPlanConLimite();
          })
      );
    }
    await Promise.allSettled(promises);
    console.log('✅ Datos en segundo plano cargados');
  },

  // Referidos: si al registrarse escribió el código de quien le invitó, aquí
  // (ya con la cuenta creada y el correo verificado) se comprueba y se guarda
  // referidos/{uid}. Se crea una sola vez y nunca bloquea el alta.
  async registrarReferidoPendiente(uid) {
    let codigo = '';
    try { codigo = (localStorage.getItem('temp_codigo_ref') || '').trim().toUpperCase(); } catch (_) {}
    if (!codigo) return;
    try {
      const db = firebaseServices.db;
      const cod = await db.collection('codigosReferido').doc(codigo).get();
      if (!cod.exists || !cod.data().uid || cod.data().uid === uid) {
        Utils.showToast('El código de invitación no es válido', 'error', 5000);
        return;
      }
      await db.collection('referidos').doc(uid).set({
        referidoPor: cod.data().uid,
        codigo: codigo,
        creado: firebaseServices.Timestamp.now()
      });
    } catch (e) {
      console.warn('No se pudo registrar el referido:', e);
    } finally {
      try { localStorage.removeItem('temp_codigo_ref'); localStorage.removeItem('ri5_ref_pendiente'); } catch (_) {}
    }
  },

  async registerUser() {
    console.log('📝 Iniciando registro...');
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const errorEl = document.getElementById('registerError');
    const btn = document.getElementById('registerBtn');
    const aceptaPrivacidad = document.getElementById('regAceptaPrivacidad');

    errorEl.classList.remove('visible');
    errorEl.innerText = '';

    if (!username || !email || !password) {
      errorEl.innerText = "⚠️ Completa todos los campos.";
      errorEl.classList.add('visible');
      return;
    }
    if (username.length < 3) {
      errorEl.innerText = "⚠️ El nombre de usuario debe tener al menos 3 caracteres.";
      errorEl.classList.add('visible');
      return;
    }
    if (username.length > 20) {
      errorEl.innerText = "⚠️ El nombre de usuario no puede tener más de 20 caracteres.";
      errorEl.classList.add('visible');
      return;
    }
    if (password.length < 6) {
      errorEl.innerText = "⚠️ La contraseña debe tener al menos 6 caracteres.";
      errorEl.classList.add('visible');
      return;
    }
    if (!Utils.isValidEmail(email)) {
      errorEl.innerText = "⚠️ El correo electrónico no es válido.";
      errorEl.classList.add('visible');
      return;
    }
    if (!/^[\p{L}\p{N}_]+$/u.test(username)) {
      errorEl.innerText = "⚠️ Solo se permiten letras (incluyendo Ñ, acentos), números y guión bajo en el usuario.";
      errorEl.classList.add('visible');
      return;
    }
    // Comprobación real de la casilla de protección de datos: aunque el
    // botón ya viene deshabilitado en el HTML hasta que se marca (ver
    // actualizarBotonRegistro), esta comprobación es la que de verdad
    // impide crear la cuenta si por lo que sea el botón se hubiera
    // podido pulsar sin marcarla.
    if (!aceptaPrivacidad || !aceptaPrivacidad.checked) {
      errorEl.innerText = "⚠️ Debes aceptar la protección de datos para registrarte.";
      errorEl.classList.add('visible');
      return;
    }
    const aceptaSalud = document.getElementById('regAceptaSalud');
    if (aceptaSalud && !aceptaSalud.checked) {
      errorEl.innerText = "⚠️ Debes dar tu consentimiento para el tratamiento de tus datos de salud y entrenamiento.";
      errorEl.classList.add('visible');
      return;
    }
    const aceptaEdad = document.getElementById('regAceptaEdad');
    if (aceptaEdad && !aceptaEdad.checked) {
      errorEl.innerText = "⚠️ Debes tener 14 años o más para registrarte.";
      errorEl.classList.add('visible');
      return;
    }
    // Defensa en profundidad: repite la comprobación del límite de
    // usuarios por si se alcanzó justo mientras esta persona tenía el
    // formulario abierto (switchAuthTab ya la comprobó al entrar, pero
    // pudo pasar tiempo desde entonces).
    if (!(await this._registroDisponible())) {
      document.getElementById('registerForm').classList.remove('active');
      document.getElementById('registroCerradoBox').classList.add('active');
      return;
    }

    btn.disabled = true;
    // Mismo tratamiento que el botón de acceder (ver loginUser): animación
    // de letras dentro del propio botón en vez de un simple cambio de
    // texto, para que ambos botones de acceso se sientan consistentes.
    // Mismo motivo que en loginUser: este botón también tiene fondo
    // dorado, así que al asentarse las letras viran a var(--bg-primary)
    // en vez de al dorado del efecto original, para que sigan siendo
    // legibles en los dos temas sin perder los colores de nivel de la
    // entrada.
    Utils._animarTextoDorado(btn, 'REGISTRANDO...', '#6b4e10', Utils.PALETA_SOBRE_DORADO); // botón dorado: letras entran de colores y acaban en dorado oscuro (legible sobre el dorado)
    // Sin esto, el fundido a opacity:0.4 que aplica .button-main:disabled
    // mientras el botón está deshabilitado (aquí, durante todo el
    // registro) apagaba también los colores de la animación de arriba,
    // dejándolos apagados/grisáceos -- se restaura la opacidad real al
    // terminar (ver el 'finally' de más abajo), para no romper el
    // atenuado normal de este botón cuando se deshabilita por la casilla
    // de protección de datos sin marcar.
    btn.style.opacity = '1';

    try {
      const usernameDoc = await firebaseServices.db.collection('usernames').doc(username).get();
      if (usernameDoc.exists) {
        errorEl.innerText = "⚠️ El nombre de usuario ya está en uso. Elige otro.";
        errorEl.classList.add('visible');
        btn.disabled = false;
        btn.textContent = 'REGISTRARSE';
        return;
      }

      const methods = await firebaseServices.auth.fetchSignInMethodsForEmail(email);
      if (methods.length > 0) {
        errorEl.innerText = "⚠️ El correo ya está registrado. Inicia sesión.";
        errorEl.classList.add('visible');
        btn.disabled = false;
        btn.textContent = 'REGISTRARSE';
        return;
      }

      const userCredential = await firebaseServices.auth.createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;
      console.log('✅ Usuario creado en Auth, emailVerified =', user.emailVerified);

      // Nombre ya cogido por otra persona SIN distinguir mayúsculas ni tildes (Martínez = Martinez = martinez). Hasta ahora solo se
      // miraba el nombre exacto. Esta consulta necesita sesión iniciada (users no es público), por eso va justo después de crear la
      // cuenta: si el nombre está ocupado, se borra esa cuenta recién creada (sin verificar, sin datos) y se vuelve al formulario.
      try {
        const parecidos = await firebaseServices.db.collection('users')
          .where('username_lowercase', '==', this._normalizeString(username)).limit(3).get();
        if (parecidos.docs.some(d => d.id !== user.uid)) {
          try { await user.delete(); }
          catch (delErr) { console.warn('No se pudo borrar la cuenta recién creada:', delErr); try { await firebaseServices.auth.signOut(); } catch (_) {} }
          const volverAlFormulario = () => {
            document.getElementById('verificationPage').style.display = 'none';
            document.getElementById('mainContent').style.display = 'none';
            document.getElementById('loginPage').style.display = 'flex';
          };
          volverAlFormulario();
          setTimeout(volverAlFormulario, 400);   // por si el listener de sesión reacciona tarde
          errorEl.innerText = "⚠️ El nombre de usuario ya está en uso (aunque cambie alguna tilde o mayúscula). Elige otro.";
          errorEl.classList.add('visible');
          return;
        }
      } catch (chkErr) {
        console.warn('No se pudo comprobar nombres parecidos, se continúa:', chkErr);
      }

      await user.sendEmailVerification();
      console.log('📧 Correo de verificación enviado');

      // Consentimiento marcado en el formulario: se guardará en usersPrivate al verificar el correo (consent.js)
      try { if (typeof Consent !== 'undefined') Consent.guardarPendienteRegistro(user.uid); } catch (_) {}

      localStorage.setItem('temp_username', username);
      try {
        const codRef = ((document.getElementById('regCodigoRef') || {}).value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (codRef) localStorage.setItem('temp_codigo_ref', codRef); else localStorage.removeItem('temp_codigo_ref');
      } catch (_) {}
      this.showVerificationScreen(email);
      Utils.showToast('📧 Registro exitoso. Verifica tu correo para continuar (revisa también la carpeta de spam).', 'success', 6000);

    } catch (error) {
      console.error('❌ Error en registro:', error);
      const errorMsg = this._manejarErrorFirebase(error);
      errorEl.innerText = errorMsg;
      errorEl.classList.add('visible');
      document.getElementById('regPassword').value = '';
    } finally {
      // No reactivar el botón a ciegas: si la casilla de protección de
      // datos ya no está marcada (o nunca lo estuvo), debe seguir
      // deshabilitado igual que al cargar la página.
      btn.disabled = !(aceptaPrivacidad && aceptaPrivacidad.checked);
      btn.textContent = 'REGISTRARSE';
      btn.style.opacity = '';
    }
  },

  async loginUser() {
    console.log('🔐 Iniciando login...');
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const errorEl = document.getElementById('loginError');
    const btn = document.getElementById('loginBtn');

    errorEl.classList.remove('visible');
    errorEl.innerText = '';

    if (!email || !password) {
      errorEl.innerText = "⚠️ Introduce correo y contraseña.";
      errorEl.classList.add('visible');
      return;
    }

    if (!Utils.isValidEmail(email)) {
      errorEl.innerText = "⚠️ El correo electrónico no es válido.";
      errorEl.classList.add('visible');
      return;
    }

    const ahora = Date.now();
    if (ahora - this.ultimoIntento < 2000) {
      errorEl.innerText = "⏳ Espera 2 segundos antes de reintentar.";
      errorEl.classList.add('visible');
      return;
    }

    this.intentosLogin++;
    this.ultimoIntento = ahora;

    if (this.intentosLogin > 5) {
      errorEl.innerText = "⏳ Demasiados intentos. Espera 1 minuto.";
      errorEl.classList.add('visible');
      setTimeout(() => { this.intentosLogin = 0; }, 60000);
      return;
    }

    btn.disabled = true;
    // Misma animación de letras entrando y virando a dorado que ya usa el
    // overlay de carga (Utils._animarTextoDorado) -- pero aquí, dentro del
    // propio botón, en vez de textContent plano. Antes se le añadía
    // también la clase 'pulse', que no hacía nada (no existe ninguna
    // regla CSS '.pulse' en toda la app) -- quitada.
    // Este botón (.button-main) tiene fondo dorado (var(--gold)); las
    // letras entran igualmente con los colores de nivel de la app, pero
    // al asentarse viran a var(--bg-primary) (el mismo color que usa
    // normalmente el texto de este botón) en vez de al dorado del efecto
    // original, que quedaba invisible sobre el propio fondo dorado del
    // botón en los dos temas.
    Utils._animarTextoDorado(btn, 'ACCEDIENDO...', '#6b4e10', Utils.PALETA_SOBRE_DORADO); // botón dorado: letras entran de colores y acaban en dorado oscuro (legible sobre el dorado)
    // Mismo motivo que en registerUser: se restaura la opacidad real del
    // botón al terminar (en los 4 puntos de salida de abajo), para que el
    // atenuado a 0.4 de .button-main:disabled no apague también los
    // colores de esta animación mientras dura el login.
    btn.style.opacity = '1';

    try {
      const userCredential = await firebaseServices.auth.signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      console.log('🔑 Usuario autenticado, emailVerified =', user.emailVerified);

      if (!user.emailVerified) {
        console.warn('⛔ Acceso denegado: email no verificado');
        this.showVerificationScreen(user.email);
        Utils.showToast('⚠️ Debes verificar tu correo antes de continuar', 'warning');
        btn.disabled = false;
        btn.textContent = 'ACCEDER';
        btn.style.opacity = '';
        return;
      }

      console.log('✅ Email verificado, continuando con login...');
      await this._asegurarTokenVerificado(user);

      const userDoc = await firebaseServices.db.collection('users').doc(user.uid).get();

      if (!userDoc.exists) {
        console.log('⚠️ Usuario verificado sin documento en Firestore, forzando verificación...');
        await user.sendEmailVerification();
        this.showVerificationScreen(user.email);
        Utils.showToast('⚠️ Completa la verificación de tu cuenta', 'warning');
        btn.disabled = false;
        btn.textContent = 'ACCEDER';
        btn.style.opacity = '';
        return;
      }

      const userData = userDoc.data();
      
      let isPremiumValid = userData.premium === true;
      if (isPremiumValid && userData.expires) {
        const expiryDate = new Date(userData.expires);
        const ahora = new Date();
        if (expiryDate <= ahora) {
          console.log('Premium expirado durante login, actualizando...');
          await firebaseServices.db.collection('users').doc(user.uid).update({
            premium: false
          }).catch(e => console.warn('Error actualizando premium expirado:', e));
          userData.premium = false;
        }
      }
      
      const ahora2 = new Date();
      const mesActual = `${ahora2.getFullYear()}-${ahora2.getMonth() + 1}`;
      const updates = { lastLogin: firebaseServices.Timestamp.now() };
      if (userData.mesActual !== mesActual) {
        updates.calculosMes = 0;
        updates.mesActual = mesActual;
        userData.calculosMes = 0;
        userData.mesActual = mesActual;
      }
      await firebaseServices.db.collection('users').doc(user.uid).update(updates);

      await this._enablePersistence();

      // === AQUÍ ESTÁ LA CLAVE: esperamos a que los datos se carguen ===
      await this._cargarDatosYMostrarApp(user.uid, email, userData);

      this.intentosLogin = 0;
      btn.disabled = false;
      btn.textContent = 'ACCEDER';
      btn.style.opacity = '';

      Utils.showToast(`✅ Bienvenido, ${AppState.currentUserData.username}`, 'success');
      console.log('✅ Login completado exitosamente');

    } catch (error) {
      console.error('❌ Error en login:', error);
      const errorMsg = this._manejarErrorFirebase(error);
      errorEl.innerText = errorMsg;
      errorEl.classList.add('visible');
      document.getElementById('loginPassword').value = '';
      btn.disabled = false;
      btn.textContent = 'ACCEDER';
      btn.style.opacity = '';
      document.getElementById("loginPage").style.display = "flex";
      document.getElementById("mainContent").style.display = "none";
      Utils.hideLoading();
    }
  },

  async _enablePersistence() {
    try {
      await firebaseServices.db.enablePersistence({ synchronizeTabs: true });
      console.log('✅ Persistencia offline habilitada');
    } catch (err) {
      console.warn('⚠️ Persistencia no disponible:', err);
    }
  },

  async eliminarMiCuenta() {
    const currentUser = firebaseServices.auth.currentUser;
    if (!currentUser) {
      Utils.showToast('❌ No hay sesión activa.', 'error');
      return;
    }

    const email = currentUser.email;
    const uid = currentUser.uid;

    let username = 'Usuario';
    try {
      const userDoc = await firebaseServices.db.collection('users').doc(uid).get();
      if (userDoc.exists) username = userDoc.data().username || 'Usuario';
    } catch (e) {
      console.warn('No se pudo obtener el username', e);
    }

    const confirmed = await Utils.confirm(
      'SOLICITAR ELIMINACIÓN DE CUENTA',
      `¿SOLICITAR la eliminación de la cuenta "${email}"?\n\nSe enviará una notificación al administrador y se cerrará tu sesión.\n\nEl administrador procesará tu solicitud manualmente.`
    );
    if (!confirmed) return;

    try {
      // BUG CORREGIDO: la solicitud se guardaba en mensajes/admin_solicitudes
      // (colección antigua) y el panel de Soporte del administrador solo lee
      // 'soporteMensajes', así que nunca le llegaba. Ahora se envía por el
      // mismo canal que el resto de mensajes de soporte. Se hace ANTES de
      // cerrar sesión (hace falta estar autenticado para escribir) y, si
      // falla, NO se cierra la sesión para que el usuario pueda reintentarlo.
      const adminUid = await Storage.getAdminUid();
      if (!adminUid) throw new Error('No se encontró al administrador');
      const ok = await Storage.enviarMensajeSoporte(
        uid,
        adminUid,
        `📢 SOLICITUD DE ELIMINACIÓN DE CUENTA\nUsuario: ${username}\nEmail: ${email}\nUID: ${uid}\n\nEl usuario solicita la eliminación de su cuenta.`
      );
      if (!ok) throw new Error('No se pudo guardar el mensaje');

      await firebaseServices.auth.signOut();
      await AppState.setCurrentUser(null, null);
      AppState.limpiarDatosPlan();
      if (window.SessionInvites && SessionInvites.limpiarCacheSesion) SessionInvites.limpiarCacheSesion();

      document.getElementById("mainContent").style.display = "none";
      document.getElementById("verificationPage").style.display = "none";
      document.getElementById("loginPage").style.display = "flex";

      Utils.showToast('✅ Solicitud enviada al administrador. Tu sesión se ha cerrado.', 'success');
    } catch (error) {
      console.error('Error al enviar solicitud:', error);
      Utils.showToast(`❌ No se pudo enviar la solicitud. Error: ${error.message}`, 'error');
    }
  },

  async logoutUser() {
    const ok = await Utils.confirm('CERRAR SESIÓN', '¿CERRAR SESIÓN?');
    if (!ok) return;

    // Despedida: misma animación de letras que la pantalla de carga, con "Hasta pronto"
    // (en inglés se traduce solo a "See you soon" vía i18n). Tapa la pantalla mientras se
    // cierra la sesión y se prepara el login por detrás.
    Utils.showLoading('Hasta pronto');

    try {
      await firebaseServices.auth.signOut();
      await AppState.setCurrentUser(null, null);
      AppState.limpiarDatosPlan();
      if (window.SessionInvites && SessionInvites.limpiarCacheSesion) SessionInvites.limpiarCacheSesion();

      document.getElementById("mainContent").style.display = "none";
      document.getElementById("verificationPage").style.display = "none";
      document.getElementById("loginPage").style.display = "flex";
      // El scroll del dashboard se heredaba en el login (más corto) y lo dejaba desplazado.
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      document.getElementById("loginEmail").value = '';
      document.getElementById("loginPassword").value = '';
      document.getElementById("calendarioEntreno").style.display = "none";
      // NOTA: antes aquí se borraban las zonas calculadas (results.innerHTML,
      // AppState.clearLastCalc() y el localStorage de la última calculadora),
      // así que si volvías a entrar veías todo en blanco un instante aunque
      // ya las tuvieras calculadas. Ahora se dejan intactas: al volver a
      // entrar (con la misma cuenta) se restauran igual desde Firestore,
      // pero además no desaparecen de golpe al cerrar sesión.
      sessionStorage.removeItem('ri5_estado');
      localStorage.removeItem('ri5_current_user');
      localStorage.removeItem('ri5_user_email');
      localStorage.removeItem('ri5_is_admin');
      localStorage.removeItem('ri5_is_trainer');
      localStorage.removeItem('ri5_user_data');
      localStorage.removeItem('temp_username');

      // Pequeña pausa para que se lea el mensaje; hideLoading además espera a que la
      // animación de letras termine entera antes de destapar el login.
      await new Promise(resolve => setTimeout(resolve, 500));
      await Utils.hideLoading();
    } catch (error) {
      console.error('Error en logout:', error);
      await Utils.hideLoading();
      Utils.showToast('Error al cerrar sesión', 'error');
    }
  },

  async checkSavedSession() {
    const uid = localStorage.getItem('ri5_current_user');
    if (!uid) {
      document.getElementById("loginPage").style.display = "flex";
      document.getElementById("mainContent").style.display = "none";
      Utils.hideLoading();
      return false;
    }

    if (AppState.currentUserId === uid) {
      console.log('ℹ️ Sesión ya restaurada, omitiendo checkSavedSession');
      document.getElementById("loginPage").style.display = "none";
      document.getElementById("mainContent").style.display = "flex";
      Utils.hideLoading();
      return true;
    }

    try {
      console.log('🔍 Verificando sesión guardada:', uid);

      // 1. INTENTAR CON CACHÉ LOCAL (más rápido)
      const cachedUserData = localStorage.getItem('ri5_user_data');
      if (cachedUserData) {
        try {
          const userData = JSON.parse(cachedUserData);
          await AppState.setCurrentUser(uid, userData.email || localStorage.getItem('ri5_user_email') || firebaseServices.auth.currentUser?.email || null, userData);
          
          // Mostrar app inmediatamente con datos en caché
          this._mostrarAppYBienvenida(userData);
          
          // Cargar/refrescar datos (perfil, gamificación, dashboard...).
          // OJO: aunque mainContent ya está en display:flex aquí arriba, el
          // <body> sigue con la clase 'ri5-booting' -- el CSS crítico del
          // splash (ver <head> de index.html) oculta con display:none TODO
          // lo que no sea el splash mientras esa clase siga puesta. Así que
          // aunque a partir de aquí SÍ esperamos (await) a que termine esta
          // carga, el usuario no ve nada de eso: sigue mirando el splash.
          // Antes esto se lanzaba sin esperar y se llamaba a hideLoading()
          // justo después, así que el splash se quitaba ya, y el usuario
          // veía el dashboard rellenarse de datos delante de sus ojos
          // (nombre, foto, km de la semana...) aunque fuera rápido. Ahora
          // el dashboard llega siempre ya completo la primera vez que se ve.
          await this._cargarDatosEnBackground(uid);
          
          console.log('✅ Sesión restaurada desde caché local (dashboard completo)');
          Utils.hideLoading();
          return true;
        } catch (e) {
          console.warn('Caché de usuario corrupto, recargando desde Firestore', e);
        }
      }

      // 2. SIN CACHÉ O CORRUPTO: cargar desde Firestore y esperar
      if (!navigator.onLine) {
        console.log('⚠️ Sin conexión, no se puede verificar sesión.');
        document.getElementById("loginPage").style.display = "flex";
        document.getElementById("mainContent").style.display = "none";
        Utils.hideLoading();
        return false;
      }

      let user = firebaseServices.auth.currentUser;
      if (!user) {
        console.log('⏳ Esperando inicialización de Firebase Auth...');
        user = await new Promise((resolve) => {
          const unsubscribe = firebaseServices.auth.onAuthStateChanged((u) => {
            unsubscribe();
            resolve(u);
          });
          setTimeout(() => {
            unsubscribe();
            resolve(null);
          }, 2000);
        });
      }

      if (!user) {
        console.log('❌ No hay usuario en Auth después de esperar');
        localStorage.removeItem('ri5_current_user');
        document.getElementById("loginPage").style.display = "flex";
        document.getElementById("mainContent").style.display = "none";
        Utils.hideLoading();
        return false;
      }

      if (user.uid !== uid) {
        console.log('❌ UID no coincide con Auth');
        localStorage.removeItem('ri5_current_user');
        document.getElementById("loginPage").style.display = "flex";
        document.getElementById("mainContent").style.display = "none";
        Utils.hideLoading();
        return false;
      }

      console.log('👤 Usuario encontrado, emailVerified =', user.emailVerified);
      if (!user.emailVerified) {
        console.warn('⛔ Sesión restaurada pero email NO verificado. Mostrando pantalla de verificación.');
        this.showVerificationScreen(user.email);
        Utils.hideLoading();
        return false;
      }

      await this._asegurarTokenVerificado(user);
      const userDoc = await firebaseServices.db.collection('users').doc(uid).get();
      if (!userDoc.exists) {
        console.log('❌ Usuario no encontrado en Firestore');
        await firebaseServices.auth.signOut();
        localStorage.removeItem('ri5_current_user');
        document.getElementById("verificationPage").style.display = "none";
        document.getElementById("loginPage").style.display = "flex";
        Utils.hideLoading();
        return false;
      }

      const userData = userDoc.data();

      const now = new Date();
      const expiry = new Date(userData.expires);
      let isPremiumValid = userData.premium === true;

      if (isPremiumValid && expiry <= now) {
        console.log('⚠️ Premium expirado durante verificación de sesión');
        await firebaseServices.db.collection('users').doc(uid).update({
          premium: false
        }).catch(e => console.warn('Error actualizando premium expirado:', e));
        userData.premium = false;
        isPremiumValid = false;
      }

      localStorage.setItem('ri5_user_email', user.email || userData.email || '');
      if (userData.isAdmin) {
        localStorage.setItem('ri5_is_admin', 'true');
      } else {
        localStorage.removeItem('ri5_is_admin');
      }
      if (userData.isTrainer) {
        localStorage.setItem('ri5_is_trainer', 'true');
      } else {
        localStorage.removeItem('ri5_is_trainer');
      }

      localStorage.setItem('ri5_user_data', JSON.stringify(userData));

      console.log('✅ Sesión válida para:', userData.username);

      // === CARGAR DATOS Y MOSTRAR APP (esperando a que terminen) ===
      await this._cargarDatosYMostrarApp(uid, user.email || userData.email || null, userData);

      await this._enablePersistence();

      try {
        await firebaseServices.db.collection('users').doc(uid).update({
          lastLogin: firebaseServices.Timestamp.now()
        });
      } catch (e) {
        console.warn('Error actualizando lastLogin:', e);
      }

      Utils.hideLoading();
      return true;

    } catch (error) {
      console.error('Error en checkSavedSession:', error);
      localStorage.removeItem('ri5_current_user');
      localStorage.removeItem('ri5_user_data');
      document.getElementById("loginPage").style.display = "flex";
      document.getElementById("mainContent").style.display = "none";
      Utils.hideLoading();
      return false;
    }
  },

  // 🔥 Petición del usuario: los modales de premium tienen que explicar
  // de verdad, según DESDE DÓNDE se abran, en vez de ser el mismo texto
  // para todo. `origen` puede ser:
  //   'perfil'         -> píldora STANDARD/PREMIUM del perfil (profile.js).
  //                       Standard: "tu suscripción actual es Standard" +
  //                       lo que incluye + lo que ganarías con Premium.
  //                       Premium: "eres Premium y con ello tienes...".
  //   'calendario'     -> pulsar una sesión del calendario (calendar.js,
  //                       abrirDetalleSesion).
  //   'proxima-sesion' -> tarjeta "Próxima sesión" del Dashboard (index.html).
  //   'nuevo-plan'     -> "+ NUEVO PLAN" / generar plan (calendar.js).
  //   'borrar-plan'    -> eliminar un plan guardado (calendar.js).
  // Cualquier otro valor cae en un texto genérico. Un usuario que YA es
  // premium (o entrenador, que cuenta como premium -- AppState.isPremium
  // en app.js) ve siempre la versión "eres Premium y con ello tienes",
  // sin aviso de venta ni contacto, vengas de donde vengas.
  showPremiumBenefits(origen = 'general') {
    document.getElementById('premiumOverlay').classList.add('active');
    const modal = document.getElementById('premiumModal');
    modal.classList.add('active');

    const esPremium = !!(window.AppState && AppState.isPremium);
    const esEntrenador = !!(window.AppState && AppState.isTrainer);

    // Lo que de verdad distingue cada plan en la app (ver app.js y
    // calendar.js): la calculadora de zonas (3 cálculos/mes vs
    // ilimitados, AppState.calculosMes), generar planes propios
    // (generarCalendarioEntreno, 1 a 12 meses con periodización), el
    // detalle de cada sesión (abrirDetalleSesion / puedeVerDetalleSesion),
    // el historial y borrado de planes (cargarHistorialPlanes /
    // borrarPlanGuardado) y el soporte prioritario. El plan que asigna
    // un entrenador NO depende de premium (calendar.js
    // _puedeVerPlanActual: basta con tener un entrenador activo).
    const PREMIUM = {
      calculos: ['Cálculos de zonas ilimitados', 'Sin el límite de 3 cálculos al mes.'],
      planes: ['Generar tus propios planes de entrenamiento', 'De 1 a 12 meses, con periodización: Base, Construcción, Específica, Pico y Taper.'],
      detalle: ['Detalle completo de cada sesión', 'Estructura, distancia estimada, carga de entrenamiento y marcarla como realizada.'],
      historial: ['Historial y gestión de planes', 'Consulta tus planes anteriores y elimina los que ya no quieras.'],
      soporte: ['Prioridad en soporte', 'Tus consultas se atienden antes.']
    };
    const STANDARD = [
      ['Calculadora de zonas', '3 cálculos gratis al mes.'],
      ['Comunidad, perfil y seguimiento', 'Tus entrenos, tu progreso y la comunidad de RI5.'],
      ['El plan de tu entrenador', 'Con el detalle de sus sesiones, mientras tengas un entrenador activo.']
    ];
    const orden = ['calculos', 'planes', 'detalle', 'historial', 'soporte'];

    // Config por origen: título, texto de arriba y qué función se destaca
    // (va primera en la lista de "con Premium ganarás").
    const MUROS = {
      'calendario': {
        titulo: 'Detalle de sesión',
        intro: 'Tu suscripción actual es Standard. Puedes ver tu calendario, pero abrir el detalle de cada sesión forma parte de Premium.',
        destacada: 'detalle'
      },
      'proxima-sesion': {
        titulo: 'Próxima sesión',
        intro: 'Tu suscripción actual es Standard. Esta tarjeta muestra el detalle de la siguiente sesión de tu plan, y ese detalle forma parte de Premium.',
        destacada: 'detalle'
      },
      'nuevo-plan': {
        titulo: 'Nuevo plan',
        intro: 'Tu suscripción actual es Standard. Crear un plan de entrenamiento nuevo forma parte de Premium.',
        destacada: 'planes'
      },
      'borrar-plan': {
        titulo: 'Gestión de planes',
        intro: 'Tu suscripción actual es Standard. Consultar el historial y eliminar planes guardados forma parte de Premium.',
        destacada: 'historial'
      },
      'general': {
        titulo: 'Función Premium',
        intro: 'Tu suscripción actual es Standard. Esta función forma parte de Premium.',
        destacada: 'planes'
      }
    };

    const fila = ([t, d]) =>
      `<div class="premium-benefit-row"><span><strong>${t}</strong><br><span style="color:var(--text-secondary); font-size:12px;">${d}</span></span></div>`;
    const cabecera = (txt) =>
      `<div style="margin:16px 0 8px 0; color:var(--gold); font-size:13px; font-weight:600;">${txt}</div>`;
    const parrafo = (txt) =>
      `<p style="color:var(--text-secondary); font-size:13px; line-height:1.5; margin:0 0 16px 0; text-align:center;">${txt}</p>`;

    const contactoIG = `<div class="premium-contact-box" onclick="window.open('https://www.instagram.com/ri5_running_lab', '_blank')" style="cursor:pointer;">Contacta por Instagram<br><strong>@ri5_running_lab</strong></div>`;

    let titulo, html;

    if (esPremium) {
      // Ya es premium (de pago o por ser entrenador): da igual el
      // origen, no tiene sentido venderle nada.
      titulo = 'Tu suscripción: Premium';
      html = parrafo('Eres Premium y con ello tienes:')
        + orden.map(k => fila(PREMIUM[k])).join('')
        + (esEntrenador
            ? parrafo('Como entrenador, Premium viene incluido con tu rol mientras lo mantengas.').replace('margin:0 0 16px 0', 'margin:16px 0 0 0')
            : '');
    } else if (origen === 'perfil') {
      titulo = 'Tu suscripción: Standard';
      html = parrafo('Tu suscripción actual es Standard. Esto es lo que incluye:')
        + STANDARD.map(fila).join('')
        + cabecera('Si actualizas a Premium ganarás:')
        + orden.map(k => fila(PREMIUM[k])).join('')
        + contactoIG;
    } else {
      const cfg = MUROS[origen] || MUROS['general'];
      titulo = cfg.titulo;
      const claves = [cfg.destacada, ...orden.filter(k => k !== cfg.destacada)];
      html = parrafo(cfg.intro)
        + cabecera('Con Premium ganarás:')
        + claves.map(k => fila(PREMIUM[k])).join('')
        + contactoIG;
    }

    const tituloEl = document.getElementById('premiumModalTitulo');
    if (tituloEl) tituloEl.textContent = titulo;
    const contenido = document.getElementById('premiumModalContenido');
    if (contenido) contenido.innerHTML = html;

    // El contenido real con scroll propio es .modal-scroll-body (ver CSS
    // "#premiumModal .modal-scroll-body"), no el modal en sí -- sin este
    // reset, reabrir el modal (p.ej. un usuario gratis pulsando varios
    // días del calendario seguidos) lo dejaba en el punto de scroll de la
    // vez anterior en vez de empezar arriba.
    const scrollBody = modal.querySelector('.modal-scroll-body');
    if (scrollBody) scrollBody.scrollTop = 0;
  }
};

// === MANEJO DE SESIÓN AL RECARGAR ===
firebaseServices.auth.onAuthStateChanged(async (user) => {
  if (user) {
    console.log('👤 onAuthStateChanged: usuario autenticado, emailVerified =', user.emailVerified);
    
    if (user.emailVerified) {
      const uid = user.uid;
      const savedUid = localStorage.getItem('ri5_current_user');
      
      if (AppState.currentUserId === uid) {
        console.log('ℹ️ Usuario ya restaurado, omitiendo onAuthStateChanged');
        return;
      }
      
      if (savedUid === uid || !savedUid) {
        console.log('🔄 Restaurando sesión automáticamente desde onAuthStateChanged...');
        
        try {
          await Auth._asegurarTokenVerificado(user);
          const userDoc = await firebaseServices.db.collection('users').doc(uid).get();
          if (userDoc.exists) {
            const userData = userDoc.data();
            await Auth._cargarDatosYMostrarApp(uid, user.email, userData);
          } else {
            Auth.showVerificationScreen(user.email);
          }
        } catch (error) {
          console.error('Error restaurando sesión:', error);
          Auth.showVerificationScreen(user.email);
        }
      }
    } else {
      const verificationPage = document.getElementById("verificationPage");
      if (verificationPage && verificationPage.style.display !== "flex") {
        Auth.showVerificationScreen(user.email);
      }
    }
  } else {
    if (document.getElementById("mainContent").style.display === "flex") {
      document.getElementById("mainContent").style.display = "none";
      document.getElementById("verificationPage").style.display = "none";
      document.getElementById("loginPage").style.display = "flex";
    } else if (document.getElementById("verificationPage").style.display !== "flex") {
      document.getElementById("loginPage").style.display = "flex";
    }
    Utils.hideLoading();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  if (loginEmail) loginEmail.addEventListener('input', () => document.getElementById('loginError')?.classList.remove('visible'));
  if (loginPassword) loginPassword.addEventListener('input', () => document.getElementById('loginError')?.classList.remove('visible'));
  
  const regUsername = document.getElementById('regUsername');
  const regEmail = document.getElementById('regEmail');
  const regPassword = document.getElementById('regPassword');
  if (regUsername) regUsername.addEventListener('input', () => document.getElementById('registerError')?.classList.remove('visible'));
  if (regEmail) regEmail.addEventListener('input', () => document.getElementById('registerError')?.classList.remove('visible'));
  if (regPassword) regPassword.addEventListener('input', () => document.getElementById('registerError')?.classList.remove('visible'));

  // Sincroniza el botón de REGISTRARSE con el estado real de la casilla
  // al cargar la página (por si el navegador recuerda el checkbox marcado
  // de un formulario anterior, autocompletado, etc.).
  Auth.actualizarBotonRegistro();
});

window.switchAuthTab = Auth.switchAuthTab.bind(Auth);
window.actualizarBotonRegistro = Auth.actualizarBotonRegistro.bind(Auth);
window.mostrarPoliticaPrivacidad = Auth.mostrarPoliticaPrivacidad.bind(Auth);
window.cerrarPoliticaPrivacidad = Auth.cerrarPoliticaPrivacidad.bind(Auth);
window.registerUser = Auth.registerUser.bind(Auth);
window.loginUser = Auth.loginUser.bind(Auth);
window.logoutUser = Auth.logoutUser.bind(Auth);
window.showPremiumBenefits = Auth.showPremiumBenefits;
window.eliminarMiCuenta = Auth.eliminarMiCuenta.bind(Auth);
window.verificarAhora = Auth.verificarAhora.bind(Auth);
window.reenviarVerificacion = Auth.reenviarVerificacion.bind(Auth);

// v: `const Auth` no crea window.Auth; app.js lo consulta con `window.Auth && Auth._normalizeString` (sin esto, un username con tilde se guardaba sin normalizar).
window.Auth = Auth;
