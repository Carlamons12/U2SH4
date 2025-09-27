function agregarNumero(valor) {
    document.getElementById('pantalla').value += valor;
}

function borrar() {
    document.getElementById('pantalla').value = '';
}

function calcular() {
    let expresion = document.getElementById('pantalla').value;
    if(expresion === '') return;
    try {
      
        let resultado = eval(expresion);
        document.getElementById('pantalla').value = resultado;
    } catch (e) {
        alert('Operación inválida');
    }
}
