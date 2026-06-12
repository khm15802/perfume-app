import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(req: NextRequest) {
  const { imageBase64, mediaType } = await req.json();

  if (!imageBase64) {
    return NextResponse.json({ error: "이미지가 없습니다." }, { status: 400 });
  }

  const message = await client.messages.create({
    model: "claude-opus-4-7",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: mediaType ?? "image/jpeg",
              data: imageBase64,
            },
          },
          {
            type: "text",
            text: `이 이미지를 보고 어울리는 향수와 향조를 추천해줘.

다음 형식으로 답해줘:

## 전체 분위기
(이미지에서 느껴지는 분위기를 2-3줄로)

## 추천 향조 (비율)
- 향조명: XX%
- 향조명: XX%
- 향조명: XX%

## 추천 향수 3가지
1. **브랜드 - 향수명** : 추천 이유
2. **브랜드 - 향수명** : 추천 이유
3. **브랜드 - 향수명** : 추천 이유

## 계절/상황
어울리는 계절과 상황`,
          },
        ],
      },
    ],
  });

  const text =
    message.content[0].type === "text" ? message.content[0].text : "";

  return NextResponse.json({ result: text });
}
