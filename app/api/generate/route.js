import { NextResponse } from 'next/server'

export async function POST(req) {
  const { type, idea } = await req.json()

  const typePrompts = {
    image: `Create a highly detailed, photorealistic image of: ${idea}. Style: cinematic photography, 8K resolution, professional lighting, masterpiece quality, ultra detailed, trending on artstation`,
    video: `Create a cinematic video of: ${idea}. Style: smooth camera movement, professional color grading, 4K resolution, dramatic lighting, Hollywood quality film`,
    product: `Create a professional product photography of: ${idea}. Style: studio lighting, pure white background, high resolution, commercial advertising quality, sharp focus, luxury feel`
  }

  const prompt = typePrompts[type] || typePrompts.image

  return NextResponse.json({ prompt })
}