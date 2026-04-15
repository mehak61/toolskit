'use client'
import { useState } from 'react'

export default function Home() {
  const [selected, setSelected] = useState('')
  const [input, setInput] = useState('')
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [dark, setDark] = useState(true)

  async function generatePrompt() {
    if (!input || !selected) return
    setLoading(true)
    setPrompt('')
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: selected, idea: input })
    })
    const data = await res.json()
    setPrompt(data.prompt)
    setLoading(false)
  }

  const bg = dark ? 'bg-gray-950 text-white' : 'bg-gray-100 text-gray-900'
  const card = dark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'

  return (
    <div className={`min-h-screen ${bg} transition-all duration-300`}>

      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold text-purple-500">⚡ PromptKit</h1>
        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-2 rounded-full border border-purple-500 text-purple-500 font-bold text-sm">
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      {/* Hero */}
      <div className="text-center py-10 px-4">
        <h2 className="text-4xl font-bold mb-3">
          AI Prompt <span className="text-purple-500">Generator</span>
        </h2>
        <p className={`${dark ? 'text-gray-400' : 'text-gray-500'} text-base`}>
          Koi bhi idea likho — best prompt milega!
        </p>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-3 px-6 max-w-lg mx-auto">
        {[
          { id: 'image', emoji: '🖼️', title: 'Image Prompt', desc: 'Midjourney, DALL-E ke liye', color: 'purple' },
          { id: 'video', emoji: '🎬', title: 'Video Prompt', desc: 'Sora, Runway ke liye', color: 'blue' },
          { id: 'product', emoji: '📦', title: 'Product Prompt', desc: 'Product photography ke liye', color: 'green' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item.id)}
            className={`p-5 rounded-2xl text-left border-2 transition-all ${card} ${
              selected === item.id
                ? `border-${item.color}-500 shadow-lg`
                : 'border-transparent'
            }`}>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{item.emoji}</span>
              <div>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{item.desc}</p>
              </div>
              {selected === item.id && <span className="ml-auto text-green-400 text-xl">✓</span>}
            </div>
          </button>
        ))}
      </div>

      {/* Input */}
      {selected && (
        <div className="px-6 max-w-lg mx-auto mt-6">
          <input
            type="text"
            placeholder="Apna idea likho... sunset beach, laptop, car..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`w-full p-4 rounded-xl border outline-none text-base ${card}`}
          />
          <button
            onClick={generatePrompt}
            className="w-full mt-3 bg-purple-600 hover:bg-purple-500 p-4 rounded-xl font-bold text-lg text-white transition-all">
            {loading ? '⏳ Generating...' : '✨ Generate Prompt'}
          </button>
        </div>
      )}

      {/* Result */}
      {prompt && (
        <div className={`mx-6 max-w-lg mx-auto mt-6 p-5 rounded-2xl border ${card}`}>
          <p className={`text-xs mb-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            ✅ Generated Prompt:
          </p>
          <p className="text-base leading-relaxed">{prompt}</p>
          <button
            onClick={() => navigator.clipboard.writeText(prompt)}
            className="mt-4 bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-lg text-sm font-bold">
            📋 Copy Prompt
          </button>
        </div>
      )}

    </div>
  )
}