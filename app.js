"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function calcularEdad(fechaNacimiento) {
    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();
    // Validación: fecha inválida o futura
    if (isNaN(nacimiento.getTime()) ||
        nacimiento > hoy) {
        console.error("❌ Fecha de nacimiento no válida o en el futuro.");
        return null;
    }
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();
    const mesNacimiento = nacimiento.getMonth();
    const diaNacimiento = nacimiento.getDate();
    if (mesActual < mesNacimiento ||
        (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
        edad--;
    }
    return edad;
}
// Tomar la fecha desde argumentos de terminal: node dist/app.js 1995-09-10
const args = process.argv.slice(2);
const fecha = args[0];
if (!fecha) {
    console.log("⚠️  Debes ingresar una fecha de nacimiento en formato YYYY-MM-DD");
    console.log("Ejemplo: node dist/app.js 1995-09-10");
    process.exit(1);
}
const edad = calcularEdad(fecha);
if (edad !== null) {
    console.log(`🎉 Tu edad es ${edad} años`);
}
//# sourceMappingURL=app.js.map