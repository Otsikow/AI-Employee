export type BusinessConfig = {
    name: string;
    industry: string;
    tone: "professional" | "friendly" | "humorous";
    knowledgeBase: string; // Simple text blob for MVP
    googleAccessToken?: string | null;
    googleRefreshToken?: string | null;
    googleCalendarId?: string | null;
    googleSheetId?: string | null;
    services: Service[];
};

export type Service = {
    id: string;
    name: string;
    duration: number; // in minutes
    price: number;
};

export type Appointment = {
    id: string;
    customerName: string;
    customerPhone: string;
    serviceId: string;
    date: Date;
    status: "confirmed" | "pending" | "cancelled";
};

export type ChatMessage = {
    id: string;
    role: "user" | "assistant" | "system";
    content: string;
    createdAt: Date;
};
