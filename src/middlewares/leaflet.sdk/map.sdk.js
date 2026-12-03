import "leaflet/dist/leaflet.css";
import L from "leaflet";

const middleware = {};

middleware.setMap = (mapContainer, options, center, zoom) => {
    const map = middleware.createMap(mapContainer, options);
    middleware.setViewMap(map, center, zoom);
    return map;
};

middleware.createMap = (mapContainer, options) => {
    return L.map(mapContainer.current, options);
};

middleware.setViewMap = (map, center, zoom) => {
    map.setView(
        [center.latitude, center.longitude],
        zoom
    );
};

middleware.setControlScale = (map, options) => {
    middleware
        .createControlScale(options)
        .addTo(map);
};

middleware.createControlScale = (options) => {
    return L.control.scale(options);
};
middleware.createLegend = (html, options = {}) => {
    const legend = L.control({ position: options.position ?? "bottomright" }); 
    legend.onAdd = () => { const div = L.DomUtil.create("div", "mapLegend"); 
    div.innerHTML = html; return div; };
    return legend;
};

middleware.setControlLegend = (map, html, options = {}) => { 
    const legend = middleware.createLegend(html, options); 
    legend.addTo(map); 
    return legend; 
};

export default middleware;