import React, { useState } from 'react'

export default function Journaling({ entries = [], onAdd }){
  const [text, setText] = useState('')
  const [mood, setMood] = useState('neutral')

  function save(){
    if(!text.trim()) return
    const entry = { text, mood, date: new Date().toISOString() }
    onAdd && onAdd(entry)
    setText('')
  }

  return (
    <div>
      <h2>Journaling</h2>
      <div className="small">Write a short note. Your entries are stored locally in browser storage (demo).</div>
      <div style={{marginTop:8}}>
        <select value={mood} onChange={e=>setMood(e.target.value)}>
          <option value="happy">Happy</option>
          <option value="calm">Calm</option>
          <option value="neutral">Neutral</option>
          <option value="stressed">Stressed</option>
          <option value="sad">Sad</option>
        </select>
      </div>
      <div style={{marginTop:8}}>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="How was your day?"></textarea>
      </div>
      <div style={{marginTop:8, display:'flex', gap:8}}>
        <button onClick={save}>Save Entry</button>
      </div>
    </div>
  )
}
