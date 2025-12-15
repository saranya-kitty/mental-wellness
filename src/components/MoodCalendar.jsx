import React from 'react'

// Very simple mood list calendar representation using journal entries dates
export default function MoodCalendar({ entries = [] }){
  return (
    <div>
      <h3>Mood Calendar (recent)</h3>
      <div className="small" style={{marginBottom:8}}>Entries below are from your journaling (demo)</div>
      {entries.length === 0 ? <div className="small">No entries yet.</div> : (
        <ul>
          {entries.slice(0,8).map((e,i)=>(
            <li key={i}><strong>{new Date(e.date).toLocaleDateString()}</strong> — {e.mood || 'mood not specified'} — <span className="small">{e.text.slice(0,80)}</span></li>
          ))}
        </ul>
      )}
    </div>
  )
}
