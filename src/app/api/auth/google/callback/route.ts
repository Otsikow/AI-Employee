import { getOAuth2Client } from "@/lib/google";
import { db } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get('code');

    if (!code) {
        return NextResponse.json({ error: 'No code provided' }, { status: 400 });
    }

    try {
        const oauth2Client = getOAuth2Client();
        const { tokens } = await oauth2Client.getToken(code);

        // Get the current config to update (assuming single user for MVP)
        const config = await db.getConfig();

        await prisma.businessConfig.update({
            where: { id: config.id },
            data: {
                googleAccessToken: tokens.access_token,
                googleRefreshToken: tokens.refresh_token,
            }
        });

        return NextResponse.redirect(new URL('/dashboard?success=google_connected', req.url));
    } catch (error) {
        console.error('Google Auth Error:', error);
        return NextResponse.redirect(new URL('/dashboard?error=google_failed', req.url));
    }
}
