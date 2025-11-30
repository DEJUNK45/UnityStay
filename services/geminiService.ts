import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please set process.env.API_KEY.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateBusinessInsight = async (revenueData: any[], occupancyRate: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Act as a Senior Hotel Business Consultant.
      Here is the revenue data (in Million IDR) for the last 6 months: ${JSON.stringify(revenueData)}.
      Current occupancy rate is ${occupancyRate}.
      
      Provide a brief analysis in English containing:
      1. Growth trend (positive/negative).
      2. One prediction for next month.
      3. Two short actionable strategic recommendations.
      
      Use bullet points. Use relevant emojis. Professional but modern tone.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to generate insights at this time.";
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "Error connecting to AI service. Please try again later.";
  }
};

export const generateGuestMessage = async (booking: any): Promise<string> => {
  try {
    const ai = getAiClient();
    const prompt = `
      Draft a personalized welcome message for a hotel guest in English.
      Guest Name: ${booking.guestName}
      Villa: ${booking.room}
      Check-in: ${booking.checkIn}
      Check-out: ${booking.checkOut}
      Source: ${booking.source}
      Special Requests: ${booking.specialReq || "None"}

      Tone: Warm, welcoming, professional.
      Structure:
      1. Warm greeting.
      2. Confirm stay details.
      3. Acknowledge special request (if any).
      4. Closing.
      
      Keep it under 100 words, suitable for WhatsApp or Email.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to draft message at this time.";
  } catch (error) {
    console.error("AI Message Error:", error);
    return "Error generating draft. Please try again later.";
  }
};
