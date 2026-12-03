import L from "leaflet";

const middleware = {};

middleware.createGeoJSONLayer = (
    geojson,
    options = {}
) => {

    return L.geoJSON(
        geojson,
        options
    );
};

middleware.addGeoJSONLayer = ( map, layer ) => { layer.addTo(map); };

middleware.createPointPopup = ( properties ) => {
    return `
        <div class="location-popup">
            <div class="location-popup__title">
                Posición GPS
            </div>
            <div class="location-popup__content">
                <div class="location-popup__row">
                    <span>Altitud</span>
                    <strong>
                        ${properties.altitude?.toFixed(1) ?? "-"} m
                    </strong>
                </div>
                <div class="location-popup__row">
                    <span>Velocidad</span>
                    <strong>
                        ${properties.speed
                            ? (properties.speed * 3.6).toFixed(1)
                            : "-"} km/h
                    </strong>
                </div>
                <div class="location-popup__row">
                    <span>Rumbo</span>
                    <strong>
                        ${properties.bearing?.toFixed(0) ?? "-"}°
                    </strong>
                </div>
                <div class="location-popup__row">
                    <span>Precisión h</span>
                    <strong>
                        ${properties.horizontalAccuracy?.toFixed(1) ?? "-"} m
                    </strong>
                </div>
            </div>
        </div>
    `;
};

middleware.createPointsLayer = ( geojson, style = {} ) => { 
    return L.geoJSON(
        geojson,
        {
            pointToLayer: ( feature, latlng) => {
                const speed = feature.properties.speed;
                const color = middleware.getSpeedColor(speed);
                return L.circleMarker( latlng,
                    {
                        ...style,
                        radius: 3,
                        fillColor: color,
                        color,
                        weight: 1,
                        fillOpacity: 0.8,
                    }
                );
            },
            onEachFeature: ( feature, layer ) => {
                layer.bindPopup(
                    middleware.createPointPopup(
                        feature.properties
                    ),
                    {
                        className: "leaflet-popup-glass"
                    }
                );
            }
        }
    );
};

middleware.createTrackLayer = ( geojson, style = {} ) => {
    return L.geoJSON(
        geojson,
        {
            style: feature => {
                const speed = feature.properties.speed;
                return {
                    ...style,
                    color: middleware.getSpeedColor( speed),
                    weight: 4,
                };
            }
        }
    );
};

middleware.fitLayerBounds = ( map, layer ) => {
    if ( layer && layer.getBounds && layer.getBounds().isValid()) {
        map.fitBounds(layer.getBounds());
    }
};

middleware.getSpeedColor = ( speed ) => {
    if ( speed === null || speed === undefined || speed < 0.1) { return "#76BCD7";}
    if (speed < 13.89) return "#73B771";
    if (speed < 55.56) return "#D5BB53";
    return "#D55151";
};

export default middleware;
