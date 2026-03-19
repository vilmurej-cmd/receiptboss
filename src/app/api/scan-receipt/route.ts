import { NextResponse } from "next/server";import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });
export async function POST(request: Request) {
  try { const { image } = await request.json(); if (!image) return NextResponse.json({ error: "Image required" }, { status: 400 });
    const completion = await openai.chat.completions.create({ model: "gpt-4o", max_tokens: 800, response_format: { type: "json_object" },
      messages: [{ role: "system", content: `Read this receipt precisely. Return JSON: {"vendor":"store name","date":"YYYY-MM-DD","total":number,"subtotal":number,"tax":number,"items":[{"name":"","price":number}],"suggested_category":"Food & Dining|Transportation|Business|Medical|Entertainment|Shopping|Utilities|Travel|Education|Office Supplies|Other","is_likely_deductible":boolean,"confidence":0-1}` },
        { role: "user", content: [{ type: "text", text: "Scan this receipt." }, { type: "image_url", image_url: { url: image, detail: "high" } }] }] });
    const c = completion.choices[0]?.message?.content || "{}"; let result; try { result = JSON.parse(c); } catch { result = { vendor: "Unknown", date: new Date().toISOString().split("T")[0], total: 0, items: [], suggested_category: "Other", is_likely_deductible: false, confidence: 0 }; }
    return NextResponse.json(result);
  } catch { return NextResponse.json({ error: "Scan failed" }, { status: 500 }); }
}
