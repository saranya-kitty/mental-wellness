import React, { useState } from 'react'

// Simple keyword-based "stress" detector for demo purposes.
const STRESS_KEYWORDS = ['stressed','anxious','overwhelmed','panic','sad','depressed','tired','sleep']

export default function ChatAssistant({ onRecommend }){
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi — I'm your wellness companion. Tell me how you feel."}
  ])
  const [text, setText] = useState('')

  function send(){
    if(!text.trim()) return
    const userMsg = {from:'user', text}
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setText('')
    // detect
    const low = STRESS_KEYWORDS.some(k => text.toLowerCase().includes(k))
    const botText = low ? 'I hear you — that sounds stressful. Would you like a 4-4-4 breathing exercise or a short grounding prompt?' : 'Thanks for sharing. Want a journaling prompt or a calming breathing session?'
    const botMsg = {from:'bot', text: botText}
    setMessages(prev => [...prev, botMsg])
    if(low && onRecommend) onRecommend('breathing')
  }

  return (
    <div>
      <h2>Chat Assistant</h2>
      <div className="small" style={{marginBottom:8}}>Tip: this demo uses simple keyword detection, not clinical analysis.</div>
      <div style={{minHeight:120, overflow:'auto', padding:8, background:'var(--glass)', borderRadius:8, marginBottom:8}}>
        {messages.map((m,i)=>(
          <div key={i} style={{marginBottom:6, textAlign: m.from==='user' ? 'right' : 'left'}}>
            <div style={{display:'inline-block', padding:8, borderRadius:8, background: m.from==='user' ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)'}}>
              <div style={{fontSize:14}}>{m.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:'flex', gap:8}}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Type how you feel..." />
        <button onClick={send}>Send</button>
      </div>
    </div>
  )
}
