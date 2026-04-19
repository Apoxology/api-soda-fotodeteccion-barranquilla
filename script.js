const container = document.getElementById('data-container');
const SODA_API_URL = 'https://www.datos.gov.co/resource/cpp6-je64.json';

async function fetchCams() {
    try {
        const response = await fetch(SODA_API_URL);
        if (!response.ok) throw new Error('Error al conectar con el servidor');
        
        const data = await response.json();
        renderCams(data);
    } catch (error) {
        container.innerHTML = `<p class="status-msg">Error: ${error.message}</p>`;
    }
}

function renderCams(cams) {
    container.innerHTML = '';

    cams.forEach(punto => {
        const card = document.createElement('div');
        card.classList.add('card');

        // Usamos los campos correctos: name para el título y description para el detalle
        const nombreLugar = punto.name || 'Punto de control';
        const detalleUbicacion = punto.description || 'Sin descripción adicional';
        const infraccion = punto.tipo_de_infracci_n || 'No especificada';

        // Enlace corregido a Google Maps
        const mapsLink = `https://www.google.com/maps?q=${punto.latitud},${punto.longitud}`;

        card.innerHTML = `
            <h3>${nombreLugar}</h3>
            <div class="info-item">
                <span class="label">Descripción:</span><br>${detalleUbicacion}
            </div>
            <div class="info-item">
                <span class="label">Infracción:</span><br>${infraccion}
            </div>
            <div class="info-item">
                <span class="label">ID Registro:</span><br>#${punto.no || 'N/A'}
            </div>
            <a href="${mapsLink}" target="_blank" class="coord-badge">Ver ubicación exacta 📍</a>
        `;
        container.appendChild(card);
    });
}

fetchCams();