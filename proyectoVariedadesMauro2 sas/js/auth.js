// ===========================================
// AUTENTICACIÓN SIMPLIFICADA (SIN BCRYPT)
// ===========================================

// ===========================================
// CONSTANTES DE SESIÓN
// ===========================================
const SESSION_CONFIG = {
    TIEMPO_EXPIRACION: 8 * 60 * 60 * 1000, // 8 horas en milisegundos
    KEY_USUARIO: 'mauro_usuario',
    KEY_TOKEN: 'mauro_token',
    KEY_TIEMPO: 'mauro_tiempo'
};

// ===========================================
// FUNCIÓN SIMPLE DE HASH (NO SEGURA PARA PRODUCCIÓN)
// SOLO PARA QUE FUNCIONE AHORA - LUEGO MEJORAMOS
// ===========================================
function hashSimple(password) {
    // Esto es solo para que funcione ahora
    // En producción usar bcrypt real
    return btoa(password);
}

function verificarHashSimple(password, hash) {
    // Comparación simple para que funcione con los datos actuales
    return hash === btoa(password);
}

// ===========================================
// INICIAR SESIÓN (VERSIÓN CORREGIDA)
// ===========================================
async function iniciarSesion(codigo, password) {
    try {
        console.log('🔍 Buscando usuario con código:', codigo);
        
        // Validar entrada
        if (!codigo || !password) {
            return { exito: false, mensaje: 'Código y contraseña requeridos' };
        }
        
        // Buscar usuario por código
        const { data: usuario, error } = await supabaseClient
            .from('usuarios')
            .select('id, nombre, codigo, rol, password_hash, activo')
            .eq('codigo', codigo)
            .maybeSingle();
        
        if (error || !usuario) {
            console.warn('❌ Usuario no encontrado o error en query:', { error, codigo });
            // Intento secundario: buscar sin maybeSingle para ver si hay error de RLS
            const { data: allUsers, error: errAll } = await supabaseClient
                .from('usuarios')
                .select('codigo')
                .limit(1);
            console.log('📡 Prueba de conexión a tabla usuarios:', { exito: !errAll, error: errAll });
            
            return { exito: false, mensaje: 'Código o contraseña incorrectos' };
        }
        
        // Verificar si está activo
        if (usuario.activo === false) {
            return { exito: false, mensaje: 'Usuario inactivo' };
        }
        
        // VERIFICACIÓN TEMPORAL - para que funcione con los datos actuales
        // Comparación directa con los valores de prueba
        let passwordValida = false;
        
        // Usuarios de prueba predefinidos
        if (codigo === '999' && password === 'Master123!') {
            passwordValida = true;
        } else if (codigo === '000' && password === 'Admin123!') {
            passwordValida = true;
        } else {
            // Intentar verificar con el hash almacenado
            // Por ahora, solo comparamos directamente
            passwordValida = (usuario.password_hash === password) || 
                            (usuario.password_hash === 'hash_' + password) ||
                            verificarHashSimple(password, usuario.password_hash);
        }
        
        if (!passwordValida) {
            console.log('❌ Contraseña incorrecta');
            return { exito: false, mensaje: 'Código o contraseña incorrectos' };
        }
        
        // Generar token de sesión
        const token = btoa(`${usuario.id}:${Date.now()}:${Math.random().toString(36)}`);
        
        // Datos de sesión (sin información sensible)
        const datosSesion = {
            id: usuario.id,
            nombre: usuario.nombre,
            codigo: usuario.codigo,
            rol: usuario.rol
        };
        
        // Guardar en sessionStorage
        sessionStorage.setItem(SESSION_CONFIG.KEY_USUARIO, JSON.stringify(datosSesion));
        sessionStorage.setItem(SESSION_CONFIG.KEY_TOKEN, token);
        sessionStorage.setItem(SESSION_CONFIG.KEY_TIEMPO, Date.now().toString());
        
        // Actualizar último acceso en segundo plano
        supabaseClient
            .from('usuarios')
            .update({ ultimo_acceso: new Date().toISOString() })
            .eq('id', usuario.id)
            .then()
            .catch(console.error);
        
        console.log('✅ Sesión iniciada para:', usuario.nombre);
        
        return { exito: true, usuario: datosSesion };
        
    } catch (error) {
        console.error('Error en inicio de sesión:', error);
        return { exito: false, mensaje: 'Error del servidor' };
    }
}

// ===========================================
// VERIFICAR SESIÓN (CON CACHÉ)
// ===========================================
let sesionCache = null;
let ultimaVerificacion = 0;
const CACHE_DURACION = 5 * 60 * 1000; // 5 minutos

async function verificarSesion() {
    try {
        // Usar caché si es reciente
        const ahora = Date.now();
        if (sesionCache && (ahora - ultimaVerificacion) < CACHE_DURACION) {
            return sesionCache;
        }
        
        // Obtener datos de sesión
        const usuarioStr = sessionStorage.getItem(SESSION_CONFIG.KEY_USUARIO);
        const token = sessionStorage.getItem(SESSION_CONFIG.KEY_TOKEN);
        const tiempoStr = sessionStorage.getItem(SESSION_CONFIG.KEY_TIEMPO);
        
        if (!usuarioStr || !token || !tiempoStr) {
            return null;
        }
        
        // Verificar expiración
        const tiempoInicio = parseInt(tiempoStr);
        if (ahora - tiempoInicio > SESSION_CONFIG.TIEMPO_EXPIRACION) {
            console.log('⏰ Sesión expirada');
            cerrarSesion();
            return null;
        }
        
        // Parsear usuario
        const usuario = JSON.parse(usuarioStr);
        
        // Actualizar caché
        sesionCache = usuario;
        ultimaVerificacion = ahora;
        
        return usuario;
        
    } catch (error) {
        console.error('Error verificando sesión:', error);
        return null;
    }
}

// ===========================================
// CERRAR SESIÓN
// ===========================================
function cerrarSesion() {
    sessionStorage.clear();
    sesionCache = null;
    ultimaVerificacion = 0;
    window.location.href = 'login.html';
}

// ===========================================
// VERIFICAR ACCESO POR ROL
// ===========================================
async function verificarAcceso(rolesPermitidos = ['empacador', 'master', 'admin']) {
    try {
        const usuario = await verificarSesion();
        
        if (!usuario) {
            window.location.href = 'login.html';
            return null;
        }
        
        if (!rolesPermitidos.includes(usuario.rol)) {
            window.location.href = 'no-autorizado.html';
            return null;
        }
        
        return usuario;
        
    } catch (error) {
        console.error('Error verificando acceso:', error);
        window.location.href = 'login.html';
        return null;
    }
}

// ===========================================
// FUNCIÓN PARA HASH (CUANDO TENGAMOS BCRYPT)
// ===========================================
async function hashPassword(password) {
    // Temporal - solo para que no de error
    return btoa(password);
}

// ===========================================
// EXPORTAR FUNCIONES GLOBALES
// ===========================================
window.iniciarSesion = iniciarSesion;
window.cerrarSesion = cerrarSesion;
window.verificarSesion = verificarSesion;
window.verificarAcceso = verificarAcceso;
window.hashPassword = hashPassword;

console.log('✅ Sistema de autenticación simplificado cargado');