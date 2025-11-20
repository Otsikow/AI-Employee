import { openai } from "@ai-sdk/openai";
import { streamText, generateText } from "ai";
import { tools } from "@/lib/ai/tools";
import { db } from "@/lib/db";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, channel = 'sms' } = await req.json();

  // Get dynamic system prompt based on current config
  const config = await db.getConfig();

  const channelInstructions = channel === 'voice'
    ? `
      - You are speaking on the phone. Keep responses very short and conversational.
      - Do NOT use emojis.
      - Use filler words naturally like "Um", "Uh" occasionally if thinking, but keep it professional.
      - Focus on listening and confirming details.
      `
    : `
      - You are texting via SMS. Keep responses concise.
      - Use emojis sparingly but appropriately if the tone allows.
      - Be helpful and quick.
      `;

  const systemPrompt = `
    You are ${config.name}'s AI Receptionist.
    Your tone is ${config.tone}.
    
    Business Knowledge Base:
    ${config.knowledgeBase}
    
    Services:
    ${JSON.stringify(config.services)}
    
    Instructions:
    - Be helpful and polite.
    - Answer questions using the Knowledge Base.
    - If a user wants to book, first check availability, then book the appointment.
    - Ask for their Name and Phone number before booking.
    ${channelInstructions}
  `;

  // Check if API key is present
  if (!process.env.OPENAI_API_KEY) {
    // Fallback to a mock stream for demo purposes
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const encoder = new TextEncoder();

    (async () => {
      // Simple Mock Logic for Demo
      const lastMessage = messages[messages.length - 1]?.content.toLowerCase() || "";
      let mockResponse = "";

      if (channel === 'voice') {
        if (lastMessage.includes("book") || lastMessage.includes("appointment")) {
          mockResponse = "I can help with that. What time works best for you tomorrow?";
        } else if (lastMessage.includes("tomorrow") || lastMessage.includes("pm") || lastMessage.includes("am")) {
          mockResponse = "Great, I've checked the calendar and that time is available. I'll lock that in for you. Anything else?";
        } else {
          mockResponse = "Hi there! I'm your AI assistant. I can help you book appointments or answer questions about our services.";
        }
      } else {
        // SMS Logic
        if (lastMessage.includes("book") || lastMessage.includes("appointment")) {
          mockResponse = "I'd be happy to help you schedule an appointment! 📅\n\nWe have openings tomorrow at 10:00 AM and 2:00 PM. Which one works for you?";
        } else if (lastMessage.includes("10") || lastMessage.includes("2") || lastMessage.includes("tomorrow")) {
          mockResponse = "Perfect! I've booked you for tomorrow. You'll receive a confirmation email shortly. ✅\n\nIs there anything else I can help with?";
        } else {
          mockResponse = "Hello! 👋 I'm the AI Assistant for this business. I can help you book appointments, answer FAQs, and more.\n\n(Note: This is a simulated response because the OpenAI API Key is missing)";
        }
      }

      // Simulate typing delay
      for (const char of mockResponse) {
        await new Promise(resolve => setTimeout(resolve, 15)); // Faster typing
        // Format as Data Stream Protocol: 0:"content"\n
        const chunk = char;
        await writer.write(encoder.encode(chunk));
      }
      await writer.close();
    })();

    return new Response(readable, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // Validate API key format
  const apiKey = process.env.OPENAI_API_KEY;
  console.log("=== CHAT API CALLED ===");
  console.log("API Key present:", !!apiKey);
  console.log("API Key starts with sk-:", apiKey?.startsWith('sk-'));
  console.log("Messages:", JSON.stringify(messages));
  console.log("Channel:", channel);

  try {
    console.log("Starting generateText...");
    const { text } = await generateText({
      model: openai("gpt-4o"),
      system: systemPrompt,
      messages,
      tools: tools,
    });

    console.log("Generated text:", text);

    return new Response(text, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  } catch (error) {
    console.error("AI Error Details:", error);
    if (error instanceof Error) {
      console.error("Error Message:", error.message);
      console.error("Error Stack:", error.stack);
    }
    return new Response(JSON.stringify({
      error: "An error occurred while processing your request.",
      details: error instanceof Error ? error.message : String(error)
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
