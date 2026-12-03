import "leaflet/dist/leaflet.css";
import L from "leaflet";

const middleware = {};

middleware.setTileLayers = async (tileLayer) => {
    return {
        name: tileLayer.name,
        layer: middleware.createTileLayer(tileLayer)
    };
};

middleware.addTileLayers = (map, tileLayer) => tileLayer.addTo(map);

middleware.createTileLayer = (tileLayer) => {
    return L.tileLayer(
        tileLayer.url,
        {
            attribution: tileLayer.attribution
        }
    );
};

middleware.setControlLayers = async ( map, baseLayers, overlayLayers, options) => {
    const baseMaps = baseLayers ? middleware.createControlLayerOption(baseLayers) : null;
    const overlayMaps = overlayLayers ? middleware.createControlLayerOption(overlayLayers) : null;
    const control = middleware.createControl( baseMaps, overlayMaps, options );
    middleware.addControl(map, control);
};

middleware.createControlLayerOption = (layersGroup) => {
    const obj = {};
    layersGroup.forEach(layer => { obj[layer.name] = layer.layer; });
    return obj;
};

middleware.createControl = ( baseLayers, overlayLayers, options) => { return L.control.layers( baseLayers, overlayLayers, options); };

middleware.addControl = ( map, control) => control.addTo(map);;

export default middleware;