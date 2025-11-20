import { google } from 'googleapis';
import { prisma } from './prisma';

const SCOPES = [
    'https://www.googleapis.com/auth/calendar',
    'https://www.googleapis.com/auth/spreadsheets'
];

export function getOAuth2Client() {
    return new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        `${process.env.NEXTAUTH_URL}/api/auth/google/callback`
    );
}

export async function createCalendarEvent(configId: string, appointment: any) {
    const config = await prisma.businessConfig.findUnique({ where: { id: configId } });
    if (!config?.googleAccessToken || !config?.googleRefreshToken) return;

    const auth = getOAuth2Client();
    auth.setCredentials({
        access_token: config.googleAccessToken,
        refresh_token: config.googleRefreshToken
    });

    const calendar = google.calendar({ version: 'v3', auth });

    const startTime = new Date(appointment.date);
    const endTime = new Date(startTime.getTime() + 30 * 60000); // Default 30 mins

    try {
        await calendar.events.insert({
            calendarId: 'primary',
            requestBody: {
                summary: `Appointment: ${appointment.customerName}`,
                description: `Service: ${appointment.serviceId}\nPhone: ${appointment.customerPhone}`,
                start: { dateTime: startTime.toISOString() },
                end: { dateTime: endTime.toISOString() },
            }
        });
        console.log('✅ Google Calendar Event Created');
    } catch (error) {
        console.error('❌ Failed to create calendar event:', error);
    }
}

export async function appendSheetRow(configId: string, appointment: any) {
    const config = await prisma.businessConfig.findUnique({ where: { id: configId } });
    if (!config?.googleAccessToken || !config?.googleRefreshToken) return;

    const auth = getOAuth2Client();
    auth.setCredentials({
        access_token: config.googleAccessToken,
        refresh_token: config.googleRefreshToken
    });

    const sheets = google.sheets({ version: 'v4', auth });

    try {
        // Create a sheet if one doesn't exist (simplified logic: assume user sets ID or we create one)
        let spreadsheetId = config.googleSheetId;

        if (!spreadsheetId) {
            const sheet = await sheets.spreadsheets.create({
                requestBody: { properties: { title: 'AI Employee Appointments' } }
            });
            spreadsheetId = sheet.data.spreadsheetId!;
            await prisma.businessConfig.update({
                where: { id: configId },
                data: { googleSheetId: spreadsheetId }
            });

            // Add headers
            await sheets.spreadsheets.values.append({
                spreadsheetId,
                range: 'A1',
                valueInputOption: 'RAW',
                requestBody: { values: [['Date', 'Name', 'Phone', 'Service', 'Status']] }
            });
        }

        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: 'A1',
            valueInputOption: 'RAW',
            requestBody: {
                values: [[
                    new Date(appointment.date).toLocaleString(),
                    appointment.customerName,
                    appointment.customerPhone,
                    appointment.serviceId,
                    appointment.status
                ]]
            }
        });
        console.log('✅ Google Sheet Row Appended');
    } catch (error) {
        console.error('❌ Failed to append to sheet:', error);
    }
}
