// frontend/app.js

const API_URL = 'http://localhost:5000/api/carros';

async function cargarCarros() {
    const contenedor = document.getElementById('catalogo');
    
    // Si la página no tiene la grilla de catálogo, frena para evitar errores en consola
    if (!contenedor) return; 

    try {
        const respuesta = await fetch(API_URL);
        
        if (!respuesta.ok) {
            throw new Error('No se pudo obtener la información de la API');
        }

        const carros = await respuesta.json();
        contenedor.innerHTML = ''; // Limpiamos el texto de "Cargando..."

        // Pintamos los 45 carros dinámicamente
        carros.forEach(carro => {
            const tarjeta = document.createElement('div');
            tarjeta.classList.add('tarjeta-carro');

            tarjeta.innerHTML = `
                <img src="${carro.imagen}" alt="${carro.modelo}">
                <div class="info-carro">
                    <h3>${carro.marca} ${carro.modelo}</h3>
                    <div class="precio">${carro.precio}</div>
                    <div class="detalles">
                        <strong>Año:</strong> ${carro.ano} <br>
                        <strong>Exterior:</strong> ${carro.colorExterior} <br>
                        <strong>Interior:</strong> ${carro.colorInterior}
                    </div>
                    <div class="tag-femenino">
                        ✨ ${carro.destacadoFemenino}
                    </div>
                    <a href="citas.html" class="btn-agendar">Agendar Prueba de Manejo</a>
                </div>
            `;
            contenedor.appendChild(tarjeta);
        });

    } catch (error) {
        console.error("Error en la conexión:", error);
        contenedor.innerHTML = `
            <p style="text-align: center; grid-column: 1/-1; color: #b5838d; font-weight: 600; padding: 20px;">
                Error al conectar con el catálogo. Asegúrate de que el backend esté encendido en el puerto 5000.
            </p>
        `;
    }
}

function inicializarFormulario() {
    const formulario = document.getElementById('form-cita');
    if (!formulario) return;

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Solicitud registrada con éxito!');
        formulario.reset();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    cargarCarros();
    inicializarFormulario();
});