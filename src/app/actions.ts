"use server";

import { db } from "@/lib/db";
import { BusinessConfig, Service, Appointment } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function getDashboardData() {
    const config = await db.getConfig();
    const appointments = await db.getAppointments();
    return { config, appointments };
}

export async function updateBusinessConfig(config: BusinessConfig) {
    await db.updateConfig(config);
    revalidatePath("/dashboard");
    return { success: true };
}

export async function addService(service: Omit<Service, "id">) {
    // We need to add a createService method to db or access prisma directly
    // For now, let's add it to db.ts or just use prisma here if we exported it?
    // db.ts abstracts it, let's update db.ts to support createService or just do it here.
    // Actually, let's update db.ts to be more complete first or just use prisma here.
    // But db.ts is already written. Let's stick to the pattern.
    // Wait, db.ts doesn't have createService. I should add it.
    // For this step, I will assume I'll update db.ts next.
    // Or I can import prisma here.

    const { prisma } = require("@/lib/prisma"); // Lazy load or standard import

    await prisma.service.create({
        data: {
            name: service.name,
            duration: service.duration,
            price: service.price,
        }
    });
    revalidatePath("/dashboard");
    return { success: true };
}

export async function deleteService(id: string) {
    const { prisma } = require("@/lib/prisma");
    await prisma.service.delete({ where: { id } });
    revalidatePath("/dashboard");
    return { success: true };
}
