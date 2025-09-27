function calcularNomina() {
    let horasTrabajadas = parseFloat(document.getElementById('horasTrabajadas').value);
    let costoHora = parseFloat(document.getElementById('costoHora').value);

    let horasNormales = Math.min(horasTrabajadas, 40);
    let horasExtras= horasTrabajadas > 40 ? horasTrabajadas - 40 : 0;
    let pagoNormal= horasNormales * costoHora;
    let pagoExtra= horasExtras * costoHora * 2;
    let subtotal= pagoNormal + pagoExtra;
    let istp= subtotal * 0.10;
    let monto= subtotal - istp;
    
    document.getElementById('horasNormales').value = horasNormales;
    document.getElementById('horasExtras').value = horasExtras;
    document.getElementById('subtotal').value = subtotal.toFixed(2);
    document.getElementById('istp').value = istp.toFixed(2);
    document.getElementById('monto').value = monto.toFixed(2);
}
function limpiar() {
    document.querySelectorAll("input").forEach(input => input.value = "")
}



