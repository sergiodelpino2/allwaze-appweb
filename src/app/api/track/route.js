import { NextResponse } from "next/server";

import parseGeojson from "@/middlewares/map.middlewares/parseGeojson";

export async function GET() {

    try {

        const geojson = await parseGeojson.csvToTrackGeoJSON( "public/database/Location.csv" );

        return NextResponse.json({
            status: 200,
            data: geojson
        });

    } catch (error) {

        return NextResponse.json(
            {
                status: 400,
                message: error.message
            },
            {
                status: 400
            }
        );

    }

}