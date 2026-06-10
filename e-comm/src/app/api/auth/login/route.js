import { NextRequest, NextResponse } from "next/server";

export async function POST(req) {

    try {

        let body = await req.json()
        console.log("body", body);

        return NextResponse.json({
            message: "Login successful",
            data: body
        })
    } catch (err) {
        console.log("err", err);
    }
    return new Response("Hello, Next.js!")

    
}
