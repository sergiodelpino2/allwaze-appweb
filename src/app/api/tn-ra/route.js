import { NextResponse } from "next/server";
import railwaylayers from "@/lib/railwaylayers";

const VALID_COLLECTIONS = [
    "railwaylink",
    "railwaynode",
    "railwaystationarea",
    "railwaystationnode"
];

export async function GET(request) {
    const { searchParams } =new URL(request.url);
    const bbox =searchParams.get("bbox");
    const collection =searchParams.get("collection");
    if (!VALID_COLLECTIONS.includes(collection)){return NextResponse.json({ success: false, message: "Invalid collection"},{ status: 400});}
    const response =await fetch(`https://api-features.idee.es/collections/${collection}/items?f=json&bbox=${bbox}&limit=10000`);
    const data =await response.json();
    return NextResponse.json({success: true,collection,data});
}

//añadir también
// https://api-features.idee.es/collections/railwaynode
// https://api-features.idee.es/collections/railwaystationnode
// https://api-features.idee.es/collections/railwaystationarea