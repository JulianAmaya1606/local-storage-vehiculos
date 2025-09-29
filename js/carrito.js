const tablaBody = document.querySelector('#tabla-carros tbody');

document.addEventListener('DOMContentLoaded', function() {
    const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
    carritoGuardado.forEach(vehiculo => {
        const fila = document.createElement('tr');
        const tdImagen = document.createElement('td');
        const img = document.createElement('img');
        img.setAttribute('src', vehiculo.foto);

        const tdMarca = document.createElement('td');
        tdMarca.textContent = vehiculo.nombre;

        const tdModelo = document.createElement('td');
        tdModelo.textContent = vehiculo.marca;
        const tdPrecio = document.createElement('td');
        tdPrecio.textContent = vehiculo.precio;

        fila.appendChild(tdImagen);
        tdImagen.appendChild(img);
        fila.appendChild(tdMarca);
        fila.appendChild(tdModelo);
        fila.appendChild(tdPrecio);
        tablaBody.appendChild(fila);
    })
});