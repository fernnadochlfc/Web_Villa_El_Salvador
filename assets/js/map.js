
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

// AGREGAR MAPA BASE
basemapOSM.addTo(map);

// ==========================================
// ICONOS SVG
// ==========================================

// CENTROS DE SALUD
var iconoCentrosDeSalud = L.icon({
    iconUrl: './svg/centros_de_salud.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// COLEGIOS
var iconoColegios = L.icon({
    iconUrl: './svg/colegios.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// COMISARIAS
var iconoComisarias = L.icon({
    iconUrl: './svg/comisarias.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// MERCADOS
var iconoMercados = L.icon({
    iconUrl: './svg/mercados.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// PARQUES INDUSTRIALES
var iconoParquesIndustriales = L.icon({
    iconUrl: './svg/parques_industriales.svg',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// TRANSPORTES
var iconoTransportes = L.icon({
    iconUrl: './svg/transportes.svg',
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

// ==========================================
// CAPAS GEOJSON
// ==========================================

var centros_de_salud = crearCapaPuntos(iconoCentrosDeSalud);

var colegios = crearCapaPuntos(iconoColegios);

var comisarias = crearCapaPuntos(iconoComisarias);

var mercados = crearCapaPuntos(iconoMercados);

var parques_industriales = crearCapaPuntos(iconoParquesIndustriales);

var transportes = crearCapaPuntos(iconoTransportes);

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

// ==========================================
// RUTAS DE LOS ARCHIVOS GEOJSON
// ==========================================

cargarGeoJSON('./data/centros_de_salud.geojson', centros_de_salud);

cargarGeoJSON('./data/colegios.geojson', colegios);

cargarGeoJSON('./data/comisarias.geojson', comisarias);

cargarGeoJSON('./data/mercados.geojson', mercados);

cargarGeoJSON('./data/parques_industriales.geojson', parques_industriales);

cargarGeoJSON('./data/transportes.geojson', transportes);

// ==========================================
// CONTROL DE MAPAS BASE
// ==========================================

var baseMaps = {
    "OpenStreetMap": basemapOSM
};

// ==========================================
// CONTROL DE CAPAS TEMATICAS
// ==========================================

var overlayMaps = {
    "Centros de salud": centros_de_salud,
    "Colegios": colegios,
    "Comisarias": comisarias,
    "Mercados": mercados,
    "Parques industriales": parques_industriales,
    "Transportes": transportes
};

// AGREGAR CONTROL DE CAPAS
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
