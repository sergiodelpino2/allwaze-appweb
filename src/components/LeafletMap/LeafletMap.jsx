"use client";
import "./LeafletMap.scss";
import React, { useEffect, useRef, useState } from 'react'
// import { MapContainer, TileLayer, LayersControl } from "react-leaflet";
import initMap_middleware from '@/middlewares/map.middlewares/initMap';
import geojsonLayers_middleware from "@/middlewares/leaflet.sdk/geojsonLayers.sdk";
import CircleLoader from "@/components/Loaders/CircleLoader/CircleLoader";
import { useLayers } from "@/context/LayersContext";

const LEGEND_INFO = {
    railwaylink: { label: "Red ferroviaria", color: "#1a4488"},
    railwaynode: { label: "Nodo ferroviario", color: "#73B771"},
    railwaystationarea: { label: "Área de estación", color: "#D5BB53"},
    railwaystationnode: { label: "Estación", color: "#D55151"}
};

export default function LeafletMap({ center, zoom, baseLayers = [], railwaylayers = []}) {

    const mapContainer = useRef();
    const [map, setMap] = useState(undefined);
    const [mapCreated, setMapCreated] = useState(false);
    const [basemapLayers, setBasemapLayers] = useState([]);
    const layerRefs = useRef({});

    //contextos
    const { newLayerInfo , setNewLayerInfo, activeLayers, setActiveLayers, activeLegends, setActiveLegends } = useLayers();

    // Crear y cargar el mapa la primera vez
    useEffect(() => {
        if (!mapContainer?.current) return;
        const _map = initMap_middleware.setLeafletMap(mapContainer, center, zoom, setMapCreated)
        setMap(_map)
        return () => _map.remove();
    }, [])

    // Añadir mapa base
    useEffect(() => {
        if (!map) return;
        initMap_middleware.setBaseMaps(map, baseLayers, setBasemapLayers)
    }, [mapCreated])

    useEffect(() => {
        if (!map) return;
        const loadLayers = async () => {
            const bounds =map.getBounds();
            const bbox = [bounds.getWest(),bounds.getSouth(),bounds.getEast(),bounds.getNorth()].join(",");
            for ( const layerName of activeLayers) {
                const config = railwaylayers.find(layer => layer.name === layerName);
                if (!config) continue;
                const response = await fetch( `/api/tn-ra?collection=${layerName}&bbox=${bbox}`);
                const result = await response.json();
                if (layerRefs.current[layerName]) {
                    map.removeLayer(layerRefs.current[layerName]);
                }
                const layer = L.geoJSON( result.data, { style: { color:config.color, weight:config.weight ?? 2, opacity: 0.5} });
                layer.addTo(map);
                layer.bringToBack();
                layerRefs.current[ layerName ] = layer;
            }
            Object.keys(layerRefs.current).forEach(layerName => {
                if ( !activeLayers.includes( layerName )) {
                    map.removeLayer( layerRefs.current[ layerName ]);
                    delete layerRefs.current[ layerName ];
                }
            });
        };
        loadLayers();
        map.on( "moveend", loadLayers );
        return () => { map.off( "moveend", loadLayers ); };
    }, [activeLayers]);

    useEffect(() => {
        if (!newLayerInfo) return;
        if ( newLayerInfo.action === "add" ) {
            setActiveLayers( prev => [ ...prev, newLayerInfo.layer ] );
            setActiveLegends( prev => [ ...prev, newLayerInfo.layer ] );
        }
        if ( newLayerInfo.action === "remove" ) {
            setActiveLayers( prev => prev.filter( layer => layer !== newLayerInfo.layer ));
            setActiveLegends( prev => prev.filter( legend => legend !== newLayerInfo.layer ));
        }
    }, [newLayerInfo]);

    useEffect(() => {
        if (!map) return;
        const loadData = async () => {
            const pointsResponse = await fetch("/api/points");
            const pointsData = await pointsResponse.json();
            const trackResponse = await fetch("/api/track");
            const trackData = await trackResponse.json();
            const trackLayer = geojsonLayers_middleware.createTrackLayer( trackData.data, { color: "#49515A", weight: 4});
            const pointsLayer = geojsonLayers_middleware.createPointsLayer( pointsData.data,{ fillColor: "#49515A", color: "#49515A" });
            geojsonLayers_middleware.addGeoJSONLayer( map, trackLayer );
            geojsonLayers_middleware.addGeoJSONLayer( map, pointsLayer );
            geojsonLayers_middleware.fitLayerBounds( map, trackLayer );
            trackLayer.bringToFront();
            pointsLayer.bringToFront();
        };
        loadData();
    }, [mapCreated]);

  return (
  <div className="LeafletMap_container">
      <div id = "mapLeaflet" className="leafletmap" ref={mapContainer}><></>
          {!mapCreated ? <CircleLoader/>:<></>}
      </div>
  </div>
  )
}

// "use client";
// import "./LeafletMap.scss";
// import React, { useEffect, useRef, useState } from 'react'
// // import { MapContainer, TileLayer, LayersControl } from "react-leaflet";
// import initMap_middleware from '@/middlewares/map.middlewares/initMap';
// import geojsonLayers_middleware from "@/middlewares/leaflet.sdk/geojsonLayers.sdk";
// import wms_middleware from "@/middlewares/map.middlewares/parseWMS";
// import CircleLoader from "@/components/Loaders/CircleLoader/CircleLoader";
// import { useLayers } from "@/context/LayersContext";


// export default function LeafletMap({ center, zoom, baseLayers = [] }) {

//     const mapContainer = useRef();
//     const [map, setMap] = useState(undefined);
//     const [mapCreated, setMapCreated] = useState(false);
//     const [basemapLayers, setBasemapLayers] = useState([]);
//     const railwayLayerRef = useRef(null);

//     const { newLayerInfo , setNewLayerInfo, activeLayers, setActiveLayers, activeLegends, setActiveLegends } = useLayers();

//     // Crear y cargar el mapa la primera vez
//     useEffect(() => {
//         if (!mapContainer?.current) return;
//         const _map = initMap_middleware.setLeafletMap(mapContainer, center, zoom, setMapCreated)
//         setMap(_map)
//         return () => _map.remove();
//     }, [])

//     // Añadir mapa base
//     useEffect(() => {
//         if (!map) return;
//         initMap_middleware.setBaseMaps(map, baseLayers, setBasemapLayers)
//     }, [mapCreated])

//     useEffect(() => {
//         if (!map) return;
//         const loadRailway = async () => {
//             const bounds = map.getBounds();
//             const bbox = [ bounds.getWest(), bounds.getSouth(), bounds.getEast(), bounds.getNorth() ].join(",");
//             const railwayResponse = await fetch(`/api/railway?bbox=${bbox}`);
//             const railwayData = await railwayResponse.json();
//             if ( railwayLayerRef.current ) {
//                 map.removeLayer( railwayLayerRef.current );
//             }
//             railwayLayerRef.current =
//                 L.geoJSON(
//                     railwayData.data,
//                     {
//                         style: {
//                             color: "#1a4488",
//                             weight: 2,
//                             opacity: 0.5
//                         },
//                         onEachFeature:
//                             (
//                                 feature,
//                                 layer
//                             ) => {
//                                 layer.bindPopup(`
//                                     <b>ID:</b>${feature.properties.id_tramo ?? "-"}<br>
//                                     <b>Electrificada:</b>${feature.properties.electrified ?? "-"}<br>
//                                     <b>Nº vías:</b>${feature.properties.numberoftracks ?? "-"}<br>
//                                     <b>Ancho:</b>${feature.properties.nominalgauge ?? "-"} mm
//                                 `);
//                             }
//                     }
//                 );
//             railwayLayerRef.current.addTo(map);
//             railwayLayerRef.current.bringToBack();
//         };
//         loadRailway();
//         map.on("moveend",loadRailway);
//         return () => { map.off( "moveend", loadRailway ); };
//     }, [mapCreated]);

//     useEffect(() => {
//         if (!map) return;
//         const loadData = async () => {
//             const pointsResponse = await fetch("/api/points");
//             const pointsData = await pointsResponse.json();
//             const trackResponse = await fetch("/api/track");
//             const trackData = await trackResponse.json();
//             const trackLayer = geojsonLayers_middleware.createTrackLayer( trackData.data, { color: "#49515A", weight: 4});
//             const pointsLayer = geojsonLayers_middleware.createPointsLayer( pointsData.data,{ fillColor: "#49515A", color: "#49515A" });
//             geojsonLayers_middleware.addGeoJSONLayer( map, trackLayer );
//             geojsonLayers_middleware.addGeoJSONLayer( map, pointsLayer );
//             geojsonLayers_middleware.fitLayerBounds( map, trackLayer );
//             trackLayer.bringToFront();
//             pointsLayer.bringToFront();
//         };
//         loadData();
//     }, [mapCreated]);

//   return (
//   <div className="LeafletMap_container">
//       <div id = "mapLeaflet" className="leafletmap" ref={mapContainer}><></>
//           {!mapCreated ? <CircleLoader/>:<></>}
//       </div>
//   </div>
//   )
//   // return (
//   //   <MapContainer
//   //     center={center}
//   //     zoom={zoom}
//   //     scrollWheelZoom
//   //     style={{ height: "100%", width: "100%" }}
//   //   >
//   //     <LayersControl position="topright">
//   //       {baseLayers.map((layer, i) => (
//   //         <LayersControl.BaseLayer
//   //           key={layer.name}
//   //           name={layer.name}
//   //           checked={i === 0}
//   //         >
//   //           <TileLayer url={layer.url} attribution={layer.attribution} />
//   //         </LayersControl.BaseLayer>
//   //       ))}
//   //     </LayersControl>
//   //   </MapContainer>
//   // );
// }