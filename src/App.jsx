import React, { useState, useEffect } from 'react'
import ChatAssistant from './components/ChatAssistant'
import BreathingExercise from './components/BreathingExercise'
import MoodCalendar from './components/MoodCalendar'
import Journaling from './components/Journaling'
import VoiceStressDetector from './components/VoiceStressDetector'

export default function App(){
  const [entries, setEntries] = useState([])
  useEffect(()=>{
    const saved = localStorage.getItem('journalEntries')
    if(saved) setEntries(JSON.parse(saved))
  },[])
  useEffect(()=>{ localStorage.setItem('journalEntries', JSON.stringify(entries)) },[entries])

  return (
    <div className="app">
      <h1>AI-Powered Mental Wellness Companion</h1>
      <div className="grid">
        <div>
          <div className="card" style={{marginBottom:12}}>
            <ChatAssistant onRecommend={(r)=>console.log('recommendation', r)} />
          </div>
          <div className="card" style={{marginBottom:12}}>
            <BreathingExercise />
          </div>
          <div className="card">
            <Journaling entries={entries} onAdd={(e)=>setEntries(prev=>[e,...prev])} />
          </div>
        </div>
        <div>
          <div className="card" style={{marginBottom:12}}>
            <VoiceStressDetector onDetect={(level)=>console.log('stress level', level)} />
          </div>
          <div className="card" style={{marginTop:12}}>
            <MoodCalendar entries={entries} />
          </div>
        </div>
      </div>
    </div>
  )
}
