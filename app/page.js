'use client'
import { useState } from 'react'

export default function Home() {
  const [selected, setSelected] = useState('')
  const [input, setInput] = useState('')
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)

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

  return (
    <div className="min-h-screen bg-gray-950 text-white pb-10">

      {/* Header */}
      <div className="text-center py-12 px-4">
        <h1 className="text-4xl font-bold text-purple-500 mb-2">
          AI Prompt Generator
        </h1>
        <p className="text-gray-400">
          Image, Video & Product ke liye best prompts banao!
        </p>
      </div>

      {/* 3 Buttons */}
      <div className="flex flex-col gap-3 px-6 max-w-md mx-auto">
        <button
          onClick={() => setSelected('image')}
          className={`p-5 rounded-2xl text-left ${selected === 'image' ? 'bg-purple-600' : 'bg-purple-900'}`}>
          <h2 className="text-xl font-bold">🖼️ Image Prompt</h2>
          <p className="text-purple-200 text-sm mt-1">AI image ke liye prompt banao</p>
        </button>

        <button
          onClick={() => setSelected('video')}
          className={`p-5 rounded-2xl text-left ${selected === 'video' ? 'bg-blue-600' : 'bg-blue-900'}`}>
          <h2 className="text-xl font-bold">🎬 Video Prompt</h2>
          <p className="text-blue-200 text-sm mt-1">AI video ke liye prompt banao</p>
        </button>

        <button
          onClick={() => setSelected('product')}
          className={`p-5 rounded-2xl text-left ${selected === 'product' ? 'bg-green-600' : 'bg-green-900'}`}>
          <h2 className="text-xl font-bold">📦 Product Prompt</h2>
          <p className="text-green-200 text-sm mt-1">Product photography prompt banao</p>
        </button>
      </div>

      {/* Input */}
      {selected && (
        <div className="px-6 max-w-md mx-auto mt-6">
          <input
            type="text"
            placeholder="Apna idea likho... jaise: sunset beach"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-gray-800 text-white p-4 rounded-xl outline-none border border-gray-700"
          />
          <button
            onClick={generatePrompt}
            className="w-full mt-3 bg-purple-600 hover:bg-purple-500 p-4 rounded-xl font-bold text-lg">
            {loading ? '⏳ Generating...' : '✨ Generate Prompt'}
          </button>
        </div>
      )}

      {/* Result */}
      {prompt && (
        <div className="px-6 max-w-md mx-auto mt-6 bg-gray-800 p-4 rounded-2xl">
          <p className="text-gray-400 text-sm mb-2">Generated Prompt:</p>
          <p className="text-white">{prompt}</p>
          <button
            onClick={() => navigator.clipboard.writeText(prompt)}
            className="mt-3 bg-gray-700 px-4 py-2 rounded-lg text-sm">
            📋 Copy Prompt
          </button>
        </div>
      )}

    </div>
  )
}