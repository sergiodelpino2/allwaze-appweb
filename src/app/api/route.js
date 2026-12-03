import { NextResponse } from "next/server"

const errorMsg = {
    status: 400,
    message: "Bad Request"
}

const response = {
    status: 200,
    message: "response"
}

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const param = searchParams.get("param");
        return NextResponse.json(response)
    } catch (error) {
        return NextResponse.json(errorMsg)
    }
}