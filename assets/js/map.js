// ==========================================
// CONFIGURACION DEL MAPA
// ==========================================

var map = L.map('map', {
    center: [-12.216059, -76.941763],
    zoom: 13,
    minZoom: 10,
    maxZoom: 20
});

// ==========================================
// MAPAS BASE
// ==========================================

// OPENSTREETMAP
var basemapOSM = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }
);
var icono centros de salud = L.icon({
    iconUrl: './svg/centros_de_salud.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoColegios = L.icon({
    iconUrl: './svg/colegios.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoComisarias = L.icon({
    iconUrl: './svg/comisarias.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoMercados = L.icon({
    iconUrl: './svg/mercados.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoParques Industriales = L.icon({
    iconUrl: './svg/Parques_industriales.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

var iconoTransporte = L.icon({
    iconUrl: './svg/transporte.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// ==========================================
// FUNCION PARA CREAR CAPAS GEOJSON
// ==========================================

function crearCapaPuntos(icono) {
    return L.geoJSON(null, {
        pointToLayer: function(feature, latlng) {
            return L.marker(latlng, {
                icon: icono
            });
        }
    });
}

var centros_de_salud = crearCapaPuntos(iconoCentros_de_salud);

var colegios = crearCapaPuntos(iconoColegios);

var comisarias = crearCapaPuntos(iconoComisarias);

var mercados = crearCapaPuntos(iconoMercados);

var parques_industriales = crearCapaPuntos(iconoParques_industriales);

var transporte = crearCapaPuntos(iconoTransporte);

// ==========================================
// CARGAR ARCHIVOS GEOJSON
// ==========================================

function cargarGeoJSON(ruta, capa) {

    fetch(ruta)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al cargar: ' + ruta);
            }
            return response.json();
        })
        .then(data => {
            capa.addData(data);
            console.log('Capa cargada correctamente:', ruta);
        })
        .catch(error => {
            console.error(error);
        });
}

// RUTAS DE LOS ARCHIVOS
cargarGeoJSON('./data/colegios.geojson', colegios);

cargarGeoJSON('./data/comisarias.geojson', comisarias);

cargarGeoJSON('./data/hospitales.geojson', hospitales);

cargarGeoJSON('./data/industrias.geojson', industrias);

cargarGeoJSON('./data/mercados.geojson', mercados);

cargarGeoJSON('./data/paraderodebuses.geojson', paraderodebuses);

// ==========================================
// CONTROL DE MAPAS BASE
// ==========================================

var baseMaps = {
    "OSM": basemapOSM
    };

// ==========================================
// CONTROL DE CAPAS TEMATICAS
// ==========================================

var overlayMaps = {
    "Centros de salud": centros_de_salud,
    "Colegios": colegios,
    "Comisarias": comisarias,
    "Mercados": mercados,
    "Parques Industriales": parques_industriales,
    "Transporte": transportes
};

L.control.layers(baseMaps, overlayMaps, {
    position: 'topright',
    collapsed: false
}).addTo(map);

// ==========================================
// ESCALA DEL MAPA
// ==========================================

L.control.scale({
    imperial: false
}).addTo(map);

