import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const genai = new GoogleGenAI({ apiKey: process.env.GOOGLE_AI_API_KEY! });
const cache = new Map<string, { base64: string; mimeType: string }>();

const FAMILY_PROMPTS: Record<string, string> = {
  "Floral":    "Luxury perfume bottle product photography, elegant transparent glass bottle, soft pink floral rose design, gold metallic cap, clean white studio background, photorealistic, high-end fashion",
  "Woody":     "Luxury perfume bottle product photography, dark amber frosted glass, warm woody cedar fragrance, bronze metallic cap, clean white studio background, photorealistic, high-end",
  "Fresh":     "Luxury perfume bottle product photography, clear crystal glass bottle, fresh citrus green fragrance, silver cap, clean white studio background, photorealistic, minimalist high-end",
  "Oriental":  "Luxury perfume bottle product photography, deep gold amber glass bottle, rich oriental oud spice fragrance, ornate gold cap, clean white studio background, photorealistic, opulent high-end",
  "Aquatic":   "Luxury perfume bottle product photography, translucent aqua blue glass bottle, ocean marine fragrance, silver blue cap, clean white studio background, photorealistic, sleek high-end",
  "Gourmand":  "Luxury perfume bottle product photography, warm caramel glass bottle, sweet vanilla gourmand fragrance, rose gold cap, clean white studio background, photorealistic, delicious high-end",
  "Fougere":   "Luxury perfume bottle product photography, dark forest green frosted glass, aromatic fougere fragrance, gunmetal cap, clean white studio background, photorealistic, masculine high-end",
  "Chypre":    "Luxury perfume bottle product photography, dusty rose earthy glass bottle, mossy chypre fragrance, copper antique cap, clean white studio background, photorealistic, vintage high-end",
};
const DEFAULT_PROMPT = FAMILY_PROMPTS["Floral"];

export async function GET(req: NextRequest) {
  const family = req.nextUrl.searchParams.get("family") ?? "Floral";

  if (cache.has(family)) {
    return NextResponse.json(cache.get(family));
  }

  const prompt = FAMILY_PROMPTS[family] ?? DEFAULT_PROMPT;

  try {
    const response = await genai.models.generateImages({
      model: "imagen-4.0-generate-001",
      prompt,
      config: { numberOfImages: 1, aspectRatio: "1:1", outputMimeType: "image/jpeg" },
    });

    const imageData = response.generatedImages?.[0]?.image?.imageBytes;
    if (!imageData) return NextResponse.json({ error: "No image generated" }, { status: 500 });

    const result = { base64: Buffer.from(imageData).toString("base64"), mimeType: "image/jpeg" };
    cache.set(family, result);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
