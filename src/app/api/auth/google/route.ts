import { getOAuth2Client } from "@/lib/google";
import { NextResponse } from "next/server";

export async function GET() {
    const oauth2Client = getOAuth2Client();

    const scopes = [
        'https://www.googleapis.com/auth/calendar',
        'https://www.googleapis.com/auth/spreadsheets'
    ];

    console.log("DEBUG: NEXTAUTH_URL:", process.env.NEXTAUTH_URL);
    console.log("DEBUG: Client ID:", process.env.GOOGLE_CLIENT_ID ? "Set" : "Missing");

    const url = oauth2Client.generateAuthUrl({
        access_type: 'offline', // Request refresh token
        scope: scopes,
        prompt: 'consent' // Force consent to ensure we get a refresh token
    });

    console.log("DEBUG: Generated Auth URL:", url);

    return NextResponse.redirect(url);
}
