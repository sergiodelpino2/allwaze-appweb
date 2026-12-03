
import "./map.globals.scss";
import config from "@/lib/config";
import baselayers from "@/lib/baselayers";
import DynamicMap from "@/components/LeafletMap/DynamicMap";
import railwaylayers from "@/lib/railwaylayers";

export const mapConfig = config.map;
export const BaseMapLayersConfig = baselayers.baseLayerParameters;

export default function mapPage () {
    return (
        <DynamicMap center={mapConfig.center} zoom={mapConfig.zoom} baseLayers={BaseMapLayersConfig} railwaylayers = {railwaylayers.railwaylayersParameters}/>
    )
}