import { prisma } from "./prisma";
import { BusinessConfig, Appointment, Service } from "./types";

// Helper to ensure we have a default config
async function ensureConfig() {
    const config = await prisma.businessConfig.findFirst();
    if (!config) {
        return await prisma.businessConfig.create({
            data: {
                name: "Luxe Dental Studio",
                industry: "Dental",
                tone: "professional",
                knowledgeBase: "We are open Mon-Fri 9am-5pm.",
            },
        });
    }
    return config;
}

// Helper to ensure default services
async function ensureServices() {
    const count = await prisma.service.count();
    if (count === 0) {
        await prisma.service.createMany({
            data: [
                { name: "Teeth Cleaning", duration: 60, price: 150 },
                { name: "Whitening", duration: 90, price: 300 },
                { name: "Consultation", duration: 30, price: 50 },
            ],
        });
    }
}

export const db = {
    getConfig: async () => {
        await ensureConfig();
        await ensureServices();
        const config = await prisma.businessConfig.findFirst({
            include: {
                // In a real app, services might be related, but here we fetch separately or keep simple
            }
        });
        const services = await prisma.service.findMany();

        // Map to our type
        return {
            ...config,
            services: services.map(s => ({ ...s, id: s.id })),
        } as BusinessConfig;
    },

    updateConfig: async (updates: Partial<BusinessConfig>) => {
        const config = await ensureConfig();
        // Separate services from config updates if needed
        const { services, ...rest } = updates;

        return await prisma.businessConfig.update({
            where: { id: config.id },
            data: rest,
        });
    },

    getServices: async () => {
        await ensureServices();
        return await prisma.service.findMany();
    },

    getAppointments: async () => {
        return await prisma.appointment.findMany({
            orderBy: { date: 'desc' }
        });
    },

    createAppointment: async (appointment: Omit<Appointment, "id" | "status">) => {
        return await prisma.appointment.create({
            data: {
                customerName: appointment.customerName,
                customerPhone: appointment.customerPhone,
                serviceId: appointment.serviceId,
                date: appointment.date,
                status: "confirmed",
            },
        });
    },

    checkAvailability: async (date: Date): Promise<boolean> => {
        const day = date.getDay();
        if (day === 0 || day === 6) return false; // Closed weekends

        const hour = date.getHours();
        if (hour < 9 || hour >= 17) return false;

        // Check for overlap
        const start = date;
        const end = new Date(date.getTime() + 60 * 60 * 1000); // Assume 1 hour slot

        const conflict = await prisma.appointment.findFirst({
            where: {
                date: {
                    gte: new Date(start.getTime() - 60 * 60 * 1000), // Simple overlap check
                    lt: end,
                },
            },
        });

        return !conflict;
    },
};
