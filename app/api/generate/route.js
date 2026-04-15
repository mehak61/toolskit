import { NextResponse } from 'next/server'

export async function POST(req) {
  const { type, idea } = await req.json()

  // Hindi/Punjabi/English filler words hatao
  const fillerWords = ['mujhe', 'chahiye', 'please', 'karo', 'banao', 'de do', 
    'ki', 'ka', 'ke', 'liye', 'wala', 'wali', 'realistic', 'prompt', 'english', 
    'me', 'mein', 'si', 'sa', 'ek', 'do', 'colour', 'color', 'real', 'acha',
    'accha', 'theek', 'sahi', 'bana', 'dedo', 'yaar', 'bhai', 'ji']

  let cleanIdea = idea.toLowerCase()
  fillerWords.forEach(word => {
    cleanIdea = cleanIdea.replace(new RegExp(word, 'gi'), '')
  })
  cleanIdea = cleanIdea.trim().replace(/\s+/g, ' ')

  const prompts = {
    image: `A stunning photorealistic image of ${cleanIdea}, shot on Canon EOS R5, f/1.8 aperture, golden hour lighting, 8K resolution, hyperdetailed, cinematic composition, masterpiece quality, trending on artstation, award winning photography`,
    
    video: `Cinematic video footage of ${cleanIdea}, shot on RED camera, smooth dolly movement, dramatic lighting, shallow depth of field, 4K resolution, Hollywood color grading, slow motion, epic background score, professional film quality`,
    
    product: `Professional commercial product photography of ${cleanIdea}, shot in luxury studio, pure white seamless background, 3-point lighting setup, 8K resolution, ultra sharp focus, reflection on glossy surface, magazine quality, advertising ready`
  }

  return NextResponse.json({ prompt: prompts[type] || prompts.image })
}