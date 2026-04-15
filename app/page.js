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

  const bg = dark ? 'bg-[#0f0f0f] text-white' : 'bg-[#f5f5f0] text-gray-900'
  const card = dark ? 'bg-[#1a1a1a] border-[#2e2e2e]' : 'bg-white border-gray-300'
  const sub = dark ? 'text-gray-400' : 'text-gray-500'

  return (
    <div className={`min-h-screen ${bg} transition-all duration-500`}>

      {/* Navbar */}
      <div className={`flex justify-between items-center px-6 py-4 border-b ${dark ? 'border-[#2e2e2e]' : 'border-gray-200'}`}>
        <div className="flex items-center gap-2">
          <span className="text-yellow-400 text-xl">✦</span>
          <span className="text-xl font-serif font-bold tracking-widest text-purple-400">PROMPTKIT</span>
        </div>
        <button
          onClick={() => setDark(!dark)}
          className={`text-sm px-4 py-1.5 rounded-full border font-medium tracking-wide transition-all ${dark ? 'border-gray-600 text-gray-300 hover:border-purple-400' : 'border-gray-400 text-gray-600 hover:border-purple-500'}`}>
          {dark ? '☀ Light' : '☾ Dark'}
        </button>
      </div>

      {/* Hero */}
      <div className="text-center pt-14 pb-10 px-4">
        <p className={`text-xs tracking-[0.3em] uppercase mb-4 ${sub}`}>AI Powered Tool</p>
        <h1 className="text-5xl font-serif font-bold mb-4 leading-tight">
          Prompt <span className="text-purple-400 italic">Generator</span>
        </h1>
        <p className={`text-sm tracking-wide ${sub}`}>
          Apna idea likho — perfect AI prompt milega
        </p>
        <div className="mt-6 flex justify-center">
          <div className="h-px w-24 bg-purple-400 opacity-50"></div>
        </div>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-3 px-6 max-w-lg mx-auto">
        {[
          { id: 'image', num: '01', title: 'Image Prompt', desc: 'Midjourney · DALL-E · Adobe Firefly' },
          { id: 'video', num: '02', title: 'Video Prompt', desc: 'Sora · Runway · Pika Labs' },
          { id: 'product', num: '03', title: 'Product Prompt', desc: 'Product Photography · Commercial' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item.id)}
            className={`p-5 rounded-xl text-left border transition-all duration-300 ${card} ${
              selected === item.id ? 'border-purple-500' : ''
            }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className={`text-xs font-mono ${selected === item.id ? 'text-purple-400' : sub}`}>{item.num}</span>
                <div>
                  <h3 className="font-semibold text-base tracking-wide">{item.title}</h3>
                  <p className={`text-xs mt-0.5 ${sub}`}>{item.desc}</p>
                </div>
              </div>
              {selected === item.id && (
                <span className="text-purple-400 text-lg">→</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Input */}
      {selected && (
        <div className="px-6 max-w-lg mx-auto mt-6">
          <input
            type="text"
            placeholder="Idea likho... jaise: sunset beach, luxury car..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className={`w-full p-4 rounded-xl border outline-none text-sm tracking-wide ${card} ${bg}`}
          />
          <button
            onClick={generatePrompt}
            className="w-full mt-3 bg-purple-600 hover:bg-purple-500 text-white p-4 rounded-xl font-semibold tracking-widest text-sm uppercase transition-all">
            {loading ? '· · · Generating' : '✦ Generate Prompt'}
          </button>
        </div>
      )}

      {/* Result */}
      {prompt && (
        <div className={`mx-6 max-w-lg mx-auto mt-6 p-5 rounded-xl border ${card}`}>
          <p className={`text-xs tracking-widest uppercase mb-3 ${sub}`}>✦ Generated Prompt</p>
          <p className="text-sm leading-relaxed">{prompt}</p>
          <button
            onClick={() => navigator.clipboard.writeText(prompt)}
            className="mt-4 border border-purple-500 text-purple-400 px-5 py-2 rounded-lg text-xs tracking-widest uppercase font-semibold hover:bg-purple-500 hover:text-white transition-all">
            Copy Prompt
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="text-center mt-16 pb-8">
        <p className={`text-xs tracking-widest ${sub}`}>✦ PROMPTKIT · AI TOOLS</p>
      </div>

    </div>
  )
}