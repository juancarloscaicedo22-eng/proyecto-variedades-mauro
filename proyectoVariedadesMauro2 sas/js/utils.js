// ===========================================
// UTILIDADES COMUNES PARA TODAS LAS PÁGINAS
// ===========================================

// ===========================================
// MANEJO DE MENSAJES
// ===========================================
function mostrarMensaje(tipo, mensaje, duracion = 3000) {
    const elementos = {
        success: document.getElementById('successMessage'),
        warning: document.getElementById('warningMessage'),
        error: document.getElementById('errorMessage')
    };
    
    const elemento = elementos[tipo];
    if (!elemento) return;
    
    elemento.innerHTML = tipo === 'success' ? `✅ ${mensaje}` :
                        tipo === 'warning' ? `⚠️ ${mensaje}` :
                        `❌ ${mensaje}`;
    
    elemento.style.display = 'block';
    
    setTimeout(() => {
        elemento.style.display = 'none';
    }, duracion);
}

// ===========================================
// FORMATEO DE MONEDA
// ===========================================
function formatearMoneda(input) {
    let valor = input.value.replace(/[^0-9]/g, '').slice(0, 9);
    input.value = valor ? parseInt(valor).toLocaleString('es-CO') : '0';
}

function obtenerValorMonetario(input) {
    return parseInt(input.value.replace(/[^0-9]/g, '')) || 0;
}

// ===========================================
// VALIDACIÓN DE NÚMEROS
// ===========================================
function validarNumeroEntero(input, max = 9999) {
    let valor = input.value.replace(/[^0-9]/g, '').slice(0, 4);
    input.value = Math.min(parseInt(valor) || 0, max);
}

// ===========================================
// FORMATEO DE FECHAS
// ===========================================
function formatearFecha(fecha, formato = 'corto') {
    if (!fecha) return '';
    
    const d = new Date(fecha);
    
    if (formato === 'corto') {
        return d.toLocaleDateString('es-CO', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    }
    
    if (formato === 'largo') {
        return d.toLocaleDateString('es-CO', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    return d.toLocaleDateString('es-CO');
}

// ===========================================
// GENERADOR DE CONTRASEÑAS SEGURAS
// ===========================================
function generarPasswordSegura(nombre, codigo) {
    const caracteres = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789@#$%&';
    const especiales = ['@', '#', '$', '%', '&', '!'];
    
    // Base con nombre y código
    const base = nombre.substring(0, 2).toUpperCase() + codigo;
    
    // Agregar caracteres aleatorios
    let password = base;
    for (let i = 0; i < 6; i++) {
        password += caracteres[Math.floor(Math.random() * caracteres.length)];
    }
    
    // Asegurar al menos un carácter especial
    if (!password.match(/[@#$%&!]/)) {
        password += especiales[Math.floor(Math.random() * especiales.length)];
    }
    
    return password;
}

// ===========================================
// DEBOUNCE PARA BÚSQUEDAS
// ===========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===========================================
// EXPORTAR FUNCIONES
// ===========================================
window.mostrarMensaje = mostrarMensaje;
window.formatearMoneda = formatearMoneda;
window.obtenerValorMonetario = obtenerValorMonetario;
window.validarNumeroEntero = validarNumeroEntero;
window.formatearFecha = formatearFecha;
window.generarPasswordSegura = generarPasswordSegura;
window.debounce = debounce;

console.log('✅ Utilidades cargadas');