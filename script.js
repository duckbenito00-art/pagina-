const operador = JSON.parse(localStorage.getItem('operador'));
if (!operador) {
  window.location.href = 'login.html';
}

document.getElementById('nombre').textContent = operador.nombre;
document.getElementById('usuario').textContent = operador.usuario;

function generarQR() {
  const docs = [...document.querySelectorAll('input:checked')].map(c => c.value);
  if (docs.length === 0) {
    alert('Seleccione al menos un documento');
    return;
  }

  const fechaHora = new Date().toLocaleString('es-MX');

  const datosQR = {
    operador: operador,
    documentos: docs,
    fecha_hora: fechaHora
  };

  document.getElementById('fecha').textContent = 'Fecha y hora: ' + fechaHora;
  document.getElementById('qrcode').innerHTML = '';
  new QRCode(document.getElementById('qrcode'), {
    text: JSON.stringify(datosQR),
    width: 200,
    height: 200
  });
}
