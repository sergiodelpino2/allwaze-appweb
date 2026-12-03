import leaflet_tileLayers from "@/middlewares/leaflet.sdk/tileLayers.sdk";
import leaflet_map from "@/middlewares/leaflet.sdk/map.sdk";

const middleware = {};

const mapOptions = {
    attributionControl: false,
    zoomControl: false,
    doubleClickZoom: true,
    scrollWheelZoom: true,
    dragging: true,
    touchZoom: true,
    boxZoom: true,
    keyboard: true,
    zoomSnap: 0.5,
    zoomDelta: 0.5,
    worldCopyJump: false,
    preferCanvas: true
};

// const speedLegend = `<div class="location-popup"><div class="location-popup__title">Velocidad</div><div class="location-popup__content"><div class="location-popup__row"><span>&lt; 5 km/h</span><strong style="color:#606060">●</strong></div><div class="location-popup__row"><span>5 - 40 km/h</span><strong style="color:#73B771">●</strong></div><div class="location-popup__row"><span>40 - 100 km/h</span><strong style="color:#76BCD7">●</strong></div><div class="location-popup__row"><span>100 - 200 km/h</span><strong style="color:#D5BB53">●</strong></div><div class="location-popup__row"><span>&gt; 200 km/h</span><strong style="color:#D55151">●</strong></div></div></div>`;
const speedLegend = `
<div class="location-popup">
    <div class="location-popup__title">Velocidad</div>
    <div class="location-popup__content">
        <div class="location-popup__row">
            <span>Parado (&lt; 0.4 km/h)</span>
            <strong style="color:#76BCD7">●</strong>
        </div>
        <div class="location-popup__row">
            <span>0.4 - 50 km/h</span>
            <strong style="color:#73B771">●</strong>
        </div>
        <div class="location-popup__row">
            <span>50 - 200 km/h</span>
            <strong style="color:#D5BB53">●</strong>
        </div>
        <div class="location-popup__row">
            <span>&gt; 200 km/h</span>
            <strong style="color:#D55151">●</strong>
        </div>
    </div>
</div>
`;

middleware.setLeafletMap = (mapContainer, center, zoom, setMapCreated) => {
    const map = leaflet_map.setMap(mapContainer, mapOptions, center, zoom)
    leaflet_map.setControlScale(map, {position:'bottomleft',metric:true,imperial:false})
    leaflet_map.setControlLegend( map, speedLegend, { position: "bottomright" });
    setMapCreated(true)
    return map
}

middleware.setBaseMaps = async (map, basemapsLayers, setBasemapsLayers) => {
    const basemaps = await Promise.all( basemapsLayers.map(leaflet_tileLayers.setTileLayers) )
    leaflet_tileLayers.addTileLayers(map, basemaps[0].layer)
    // leaflet_tileLayers.setControlLayers(map, basemaps, null, {position:'topright',collapsed: true})
    setBasemapsLayers(basemaps)
}

export default middleware;