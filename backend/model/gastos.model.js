const categoria = document.getElementById('cat')
const gastos = document.getElementById('gastos')

fetch('http://localhost:3000/api/categorias')
  .then(respuesta => respuesta.json())
  .then(data => {
    for (let i = 0; i < data.datos.length; i++) {
      categoria.innerHTML += `<option value="${data.datos[i].id}">${data.datos[i].nombre}</option>`
    }
  })