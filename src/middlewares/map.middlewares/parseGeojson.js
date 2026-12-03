import { readCSV } from "@/lib/database";

const middleware = {};

middleware.parseCSV = (csvText) => {
    const lines = csvText.trim().split("\n");
    const headers = lines[0].split(",").map(item => item.trim());
    return lines.slice(1).map(line => {
        const values = line.split(",");
        const row = {};
        headers.forEach( (header, index) => { row[header] = values[index]; });
        return row;
    });
};

middleware.parseLocationRow = ( row, index ) => {
    const parseNumber = value => {
        const num = Number(value);
        return Number.isNaN(num) ? null: num;
    };
    return {
        id: index,
        time: parseNumber(row.time),
        secondsElapsed: parseNumber( row.seconds_elapsed),
        altitude: parseNumber( row.altitude),
        altitudeMSL: parseNumber( row.altitudeAboveMeanSeaLevel),
        speed: parseNumber( row.speed),
        speedAccuracy: parseNumber( row.speedAccuracy),
        bearing: parseNumber( row.bearing),
        bearingAccuracy: parseNumber( row.bearingAccuracy),
        horizontalAccuracy: parseNumber( row.horizontalAccuracy),
        verticalAccuracy: parseNumber( row.verticalAccuracy),
        latitude: parseNumber( row.latitude),
        longitude: parseNumber( row.longitude)
    };
};

middleware.createPointFeature = ( point ) => {
    return {
        type: "Feature",
        geometry: {
            type: "Point",
            coordinates: [ point.longitude, point.latitude ]
        },
        properties: {
            id: point.id,
            time: point.time,
            secondsElapsed: point.secondsElapsed,
            altitude: point.altitude,
            altitudeMSL: point.altitudeMSL,
            speed: point.speed,
            speedAccuracy: point.speedAccuracy,
            bearing: point.bearing,
            bearingAccuracy: point.bearingAccuracy,
            horizontalAccuracy: point.horizontalAccuracy,
            verticalAccuracy: point.verticalAccuracy
        }
    };
};

middleware.createTrackFeatures = ( points ) => {
    const features = [];
    for ( let i = 0; i < points.length - 1; i++ ) {
        const current = points[i];
        const next = points[i + 1];
        features.push({
            type: "Feature",
            geometry: {
                type: "LineString",
                coordinates: [
                    [ current.longitude, current.latitude ],
                    [ next.longitude, next.latitude ]
                ]
            },
            properties: {
                speed: current.speed,
                altitude: current.altitude,
                startTime: current.time,
                endTime: next.time
            }
        });
    }
    return features;
};

middleware.csvToGeoJSON = async ( csvPath ) => {
    const csvText = readCSV(csvPath);
    const rows = middleware .parseCSV(csvText) .map( middleware.parseLocationRow );
    const features = rows .filter(point => point.latitude !== null && point.longitude !== null ) .map( middleware.createPointFeature );
    return {
        type: "FeatureCollection",
        features
    };
};

middleware.csvToTrackGeoJSON = async csvPath => {
    const csvText = readCSV(csvPath);
    const points = middleware .parseCSV(csvText) .map( middleware.parseLocationRow ) .filter(point => point.latitude !== null && point.longitude !== null );
    return {
        type:
            "FeatureCollection",
        features:
            middleware.createTrackFeatures( points )
    };
};

export default middleware;