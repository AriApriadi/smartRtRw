import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    return auth.handler(request);
}

export async function POST(request: NextRequest) {
    return auth.handler(request);
}
