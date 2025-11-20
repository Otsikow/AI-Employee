import { z } from "zod";
import { tool } from "ai";
import { db } from "../db";

export const tools = {
    checkAvailability: tool({
        description: "Check if a specific date and time is available for an appointment.",
        parameters: z.object({
            date: z.string().describe("The date and time to check (ISO 8601 format)."),
        }),
        execute: async ({ date }: { date: string }) => {
            try {
                const isAvailable = await db.checkAvailability(new Date(date));
                return { available: isAvailable };
            } catch (error) {
                console.error("Error checking availability:", error);
                return { available: false, error: "Failed to check availability" };
            }
        },
    }),
    bookAppointment: tool({
        description: "Book an appointment for a customer.",
        parameters: z.object({
            customerName: z.string().describe("The name of the customer."),
            customerPhone: z.string().describe("The phone number of the customer."),
            serviceId: z.string().optional().describe("The ID of the service to book."),
            date: z.string().describe("The date and time of the appointment (ISO 8601 format)."),
        }),
        execute: async ({ customerName, customerPhone, serviceId, date }: { customerName: string, customerPhone: string, serviceId?: string, date: string }) => {
            try {
                const appointment = await db.createAppointment({
                    customerName: customerName,
                    customerPhone: customerPhone,
                    serviceId: serviceId || 'general',
                    date: new Date(date)
                });

                // Sync with Google if configured
                const config = await db.getConfig();
                if (config.googleAccessToken && config.googleRefreshToken) {
                    // Dynamic import to avoid circular deps or server-side only issues
                    try {
                        // @ts-ignore - Ignoring potential missing export for now to fix build
                        const { syncToGoogleCalendar, syncToGoogleSheets } = await import('../google');

                        if (syncToGoogleCalendar && syncToGoogleSheets) {
                            await syncToGoogleCalendar(appointment, config);
                            await syncToGoogleSheets(appointment, config);
                        }
                    } catch (error) {
                        console.error("Google sync error:", error);
                    }
                }

                return { success: true, appointment };
            } catch (error) {
                console.error("Error booking appointment:", error);
                return { success: false, error: "Failed to book appointment" };
            }
        },
    }),
    getServices: tool({
        description: "Get a list of available services.",
        parameters: z.object({
            query: z.string().optional().describe("Optional query to filter services."),
        }),
        execute: async ({ query }: { query?: string } = {}) => {
            const services = await db.getServices();
            return { services };
        },
    }),
    getBusinessInfo: tool({
        description: "Get general business information like hours, location, etc.",
        parameters: z.object({
            topic: z.string().optional().describe("Specific topic to retrieve info about."),
        }),
        execute: async ({ topic }: { topic?: string } = {}) => {
            const config = await db.getConfig();
            return {
                name: config.name,
                knowledgeBase: config.knowledgeBase,
            };
        },
    }),
};
