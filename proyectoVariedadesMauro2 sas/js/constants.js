// ===========================================
// CONSTANTES DE LA APLICACIÓN
// ===========================================

// ===========================================
// RUTAS DISPONIBLES
// ===========================================
const RUTAS = [
    { id: 1, nombre: 'JAMUNDÍ', dias: [1,2,3,4,5] },
    { id: 2, nombre: 'NORTE DEL VALLE', dias: [1,2,3,4,5] },
    { id: 3, nombre: 'PALMIRA', dias: [1,2,3,4,5] },
    { id: 4, nombre: 'POPAYÁN CIUDAD', dias: [1,2,3,4,5] },
    { id: 5, nombre: 'POPAYÁN PUEBLOS', dias: [2,3,4,5] },
    { id: 6, nombre: 'TULUÁ', dias: [1,2,3,4,5] },
    { id: 7, nombre: 'TULUÁ / BUGALAGRANDE', dias: [3,4,5,6] },
    { id: 8, nombre: 'YUMBO', dias: [1,2,3,4,5] },
    { id: 9, nombre: 'DARIÉN', dias: [5] },
    { id: 10, nombre: 'DAGUA', dias: [2,3,4] },
    { id: 11, nombre: 'CANDELARIA', dias: [2,3,4] },
    { id: 12, nombre: 'CARTAGO', dias: [1,3,5] },
    { id: 13, nombre: 'CALI', dias: [1,2,3,4,5,6] },
    { id: 14, nombre: 'BUGA', dias: [2,4] },
    { id: 15, nombre: 'BUENAVENTURA', dias: [5,6] }
];

// ===========================================
// SECUENCIA DE RUTAS POR DÍA (para banner)
// ===========================================
const RUTAS_POR_DIA = {
    1: { // LUNES
        dia: "LUNES",
        rutasHoy: ["NORTE DEL VALLE", "TULUÁ", "PALMIRA"],
        entrega: "MARTES",
        proxDia: "MARTES",
        proxRutas: ["CANDELARIA", "BUGA", "DAGUA"],
        proxEntrega: "MIÉRCOLES"
    },
    2: { // MARTES
        dia: "MARTES",
        rutasHoy: ["CANDELARIA", "BUGA", "DAGUA"],
        entrega: "MIÉRCOLES",
        proxDia: "MIÉRCOLES",
        proxRutas: ["POPAYÁN CIUDAD", "POPAYÁN PUEBLOS", "YUMBO"],
        proxEntrega: "JUEVES"
    },
    3: { // MIÉRCOLES
        dia: "MIÉRCOLES",
        rutasHoy: ["POPAYÁN CIUDAD", "POPAYÁN PUEBLOS", "YUMBO"],
        entrega: "JUEVES",
        proxDia: "JUEVES",
        proxRutas: ["TULUÁ / BUGALAGRANDE", "JAMUNDÍ", "PALMIRA"],
        proxEntrega: "VIERNES"
    },
    4: { // JUEVES
        dia: "JUEVES",
        rutasHoy: ["TULUÁ / BUGALAGRANDE", "JAMUNDÍ", "PALMIRA"],
        entrega: "VIERNES",
        proxDia: "VIERNES",
        proxRutas: ["DARIÉN"],
        proxEntrega: "SÁBADO"
    },
    5: { // VIERNES
        dia: "VIERNES",
        rutasHoy: ["DARIÉN"],
        entrega: "SÁBADO",
        proxDia: "SÁBADO",
        proxRutas: ["BUENAVENTURA", "CARTAGO"],
        proxEntrega: "LUNES"
    },
    6: { // SÁBADO
        dia: "SÁBADO",
        rutasHoy: ["BUENAVENTURA", "CARTAGO"],
        entrega: "LUNES",
        proxDia: "LUNES",
        proxRutas: ["NORTE DEL VALLE", "TULUÁ", "PALMIRA"],
        proxEntrega: "MARTES"
    },
    0: { // DOMINGO
        dia: "DOMINGO",
        rutasHoy: ["DESCANSO"],
        entrega: "-",
        proxDia: "LUNES",
        proxRutas: ["NORTE DEL VALLE", "TULUÁ", "PALMIRA"],
        proxEntrega: "MARTES"
    }
};

// ===========================================
// OPCIONES DE ESTANTERÍAS
// ===========================================
const ESTANTERIAS = [
    'A1', 'A2', 'A3', 'A4', 'A5', 'A7', 'A8', 'A9', 'A10',
    'A11', 'A12', 'A14', 'A15', 'A16', 'A18', 'A20',
    'B21', 'B22', 'B23', 'B24', 'B25', 'B26', 'B27', 'B30',
    'B31', 'B34', 'B35', 'B38',
    'C41', 'C42', 'C43', 'C44', 'C45', 'C46', 'C47', 'C48',
    'C49', 'C50', 'C51', 'C52', 'C54', 'C55', 'C56', 'C58', 'C59'
];

// ===========================================
// TIPOS DE UNIDADES
// ===========================================
const TIPOS_UNIDAD = [
    { id: 'caja', nombre: 'CAJA' },
    { id: 'bolsa', nombre: 'BOLSA' },
    { id: 'estopa', nombre: 'ESTOPA' },
    { id: 'lio', nombre: 'LIO' },
    { id: 'mang', nombre: 'MANG' },
    { id: 'tubo', nombre: 'TUBO' },
    { id: 'buggy', nombre: 'BUGGY' },
    { id: 'otro', nombre: 'OTRO' }
];

// ===========================================
// EXPORTAR CONSTANTES
// ===========================================
window.RUTAS = RUTAS;
window.RUTAS_POR_DIA = RUTAS_POR_DIA;
window.ESTANTERIAS = ESTANTERIAS;
window.TIPOS_UNIDAD = TIPOS_UNIDAD;

console.log('✅ Constantes cargadas');