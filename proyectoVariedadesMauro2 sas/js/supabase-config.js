// ===========================================
// CONFIGURACIÓN CENTRALIZADA DE SUPABASE
// ===========================================

// IMPORTANTE: Estas son tus credenciales actuales
// En un entorno de producción, deberían estar en variables de entorno
const SUPABASE_CONFIG = {
    url: 'https://iqqimcykgnaclfbgykzq.supabase.co',
    anonKey: 'sb_publishable_XYcRZUIK1Ewv6bl1tgyeXg_EBmNw4V4'
};

// Verificar que Supabase está cargado
if (typeof supabase === 'undefined') {
    console.error('❌ Error: La librería de Supabase no está cargada');
    throw new Error('Supabase no está disponible');
}

// Crear cliente único para toda la aplicación
const supabaseClient = supabase.createClient(
    SUPABASE_CONFIG.url, 
    SUPABASE_CONFIG.anonKey
);

console.log('✅ Supabase configurado correctamente');

// ===========================================
// FUNCIONES DE UTILIDAD PARA SUPABASE
// ===========================================

// Manejo de errores consistente
function manejarErrorSupabase(error, contexto = 'operación') {
    console.error(`❌ Error en ${contexto}:`, error);
    
    if (error.code === 'PGRST116') {
        return { error: 'No se encontraron datos', codigo: 404 };
    }
    
    if (error.code === '23505') {
        return { error: 'Registro duplicado', codigo: 409 };
    }
    
    if (error.message?.includes('JWT')) {
        return { error: 'Sesión expirada', codigo: 401 };
    }
    
    return { 
        error: error.message || 'Error en la base de datos', 
        codigo: error.code || 500 
    };
}

// Verificar conexión (útil para depuración)
async function verificarConexionSupabase() {
    try {
        const { error } = await supabaseClient
            .from('usuarios')
            .select('count', { count: 'exact', head: true });
        
        if (error) throw error;
        
        console.log('✅ Conexión a Supabase exitosa');
        return true;
    } catch (error) {
        console.error('❌ Error de conexión a Supabase:', error);
        return false;
    }
}

// Exportar para uso en otros archivos
window.supabaseClient = supabaseClient;
window.manejarErrorSupabase = manejarErrorSupabase;
window.verificarConexionSupabase = verificarConexionSupabase;