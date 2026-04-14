import { NextResponse } from 'next/server'

export async function POST(req) {
  const { type, idea } = await req.json()

  const prompts = {
    image: `A stunning, highly detailed ${idea}, professional photography, 4K, cinematic lighting, masterpiece quality`,
    video: `Cinematic video of ${idea}, smooth camera movement, professional color grading, 4K resolution, dramatic lighting`,
    product: `Professional product photography of ${idea}, studio lighting, white background, high resolution, commercial quality`
  }

  const prompt = prompts[type] || prompts.image

  return NextResponse.json({ prompt })
}