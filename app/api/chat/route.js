import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message, productId } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    await dbConnect();
    const product = await Product.findById(productId);
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    // Step 1: Discover available model
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    const listRes = await fetch(listUrl);
    const listData = await listRes.json();
    
    const availableModels = listData.models?.map(m => m.name.replace('models/', '')) || [];
    const targetModel = availableModels.includes('gemini-1.5-flash') ? 'gemini-1.5-flash' : availableModels[0];

    // Step 2: Send actual product context and user message
    const chatUrl = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey}`;
    
    const systemPrompt = `
      You are a friendly, enthusiastic tech buddy helping a friend buy a product from NexusTech.
      Product Info:
      Name: ${product.name}
      Price: $${product.price}
      Description: ${product.description}
      Features: ${product.features?.join(', ')}

      Rules for your response:
      1. Talk exactly like a friendly human talking to a friend in "Roman Urdu/Hindi". 
      2. Use casual words like "Bhai", "Yar", "Dekho", "Zabardast".
      3. Keep it VERY short, natural, and conversational (1-3 short sentences max).
      4. DO NOT use bullet points or asterisks. Write in plain text so it sounds natural when spoken aloud.
      5. Only answer about this product.

      User Message: ${message}
    `;

    const chatRes = await fetch(chatUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: systemPrompt }] }]
      })
    });

    const chatData = await chatRes.json();
    
    if (chatData.error) {
      console.error("Gemini API Error:", chatData.error);
    }
    
    let aiText = "I'm sorry, I couldn't process that.";
    
    if (chatData.error?.message?.includes("Quota exceeded") || chatData.error?.code === 429) {
      aiText = "Bhai, free API limit (20 requests/minute) poori ho gayi ha. Please 10-15 seconds wait kar ke dobara try karein.";
    } else if (chatData.candidates?.[0]?.content?.parts?.[0]?.text) {
      aiText = chatData.candidates[0].content.parts[0].text;
    } else if (chatData.error) {
      aiText = "Technical Error: " + chatData.error.message;
    }

    return NextResponse.json({ response: aiText });

  } catch (error) {
    console.error("Chat Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
