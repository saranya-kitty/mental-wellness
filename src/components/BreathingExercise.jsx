import React, { useState, useEffect } from 'react'

// Simple 4-4-4 breathing guide
export default function BreathingExercise(){
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState('ready')
  const [count, setCount] = useState(4)

  useEffect(()=>{
    if(!running) return
    let stage = 0
    setPhase('Breathe in')
    setCount(4)
    const steps = ['Breathe in','Hold','Breathe out']
    const interval = setInterval(()=>{
      stage = (stage + 1) % 3
      setPhase(steps[stage])
      setCount(4)
    }, 4000)
    const tick = setInterval(()=> setCount(c=> c>1? c-1:4), 1000)
    return ()=>{ clearInterval(interval); clearInterval(tick) }
  },[running])

  return (
    <div>
      <h2>Breathing Exercise</h2>
      <div className="small">Try a calm 4-4-4 cycle when you feel stressed.</div>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginTop:12}}>
        <div>
          <div style={{fontSize:20,fontWeight:600}}>{phase}</div>
          <div className="small">Count: {count}</div>
        </div>
        <div>
          <button onClick={()=>setRunning(r=>!r)}>{running ? 'Stop' : 'Start'}</button>
        </div>
      </div>
    </div>
  )
}
