document.getElementById('myForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const placa = document.getElementById('placa').value
  const marca = document.getElementById('marca').value
  const modelo = document.getElementById('modelo').value
  const año = document.getElementById('año').value
  const color = document.getElementById('color').value
  const propietario = document.getElementById('propietario').value

if (placa.length < 7 ) {
  console.log('La placa debe contener 7 caracteres alfanuméricos')
  return
}else if (placa.length > 7 ) {
  console.log('La placa debe contener 7 caracteres alfanuméricos')
} else {
  document.write("Los datos se han registrado: ")
  document.write("La placa es: " + placa)
  document.write("La Marca es: "+ marca)
  document.write("El Modelo es: "+modelo)
  document.write("El año es: "+año)
  document.write("El color es: "+color)
  document.write("Nombre del propietario: "+propietario)
}

})
