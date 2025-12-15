import React, { useState } from 'react'

// This component simulates voice stress detection for demo purposes.
// In a production app, you'd send audio to a verified ML model or use validated APIs.
export default function VoiceStressDetector({ onDetect }){
  const [status, setStatus] = useState('idle')
  const [level, setLevel] = useState(null)

  function simulate(){
    setStatus('listening')
    setTimeout(()=>{
      // Simulate analyzing voice and returning a stress score
      const score = Math.random() // 0..1
      const detected = score > 0.6 ? 'high' : score > 0.3 ? 'medium' : 'low'
      setLevel(detected)
      setStatus('done')
      onDetect && onDetect(detected)
    }, 1500)
  }

  return (
    <div>
      <h3>Voice Stress Detector (demo)</h3>
      <div className="small">Press simulate to imitate recording + analysis. Real voice analysis requires user permission and a backend model/API.</div>
      <div style={{marginTop:8, display:'flex', gap:8, alignItems:'center'}}>
        <button onClick={simulate}>Simulate Recording</button>
        <div className="small">Status: {status}</div>
      </div>
      {level && <div style={{marginTop:8}}>Detected stress level: <strong>{level}</strong></div>}
    </div>
  )
}
