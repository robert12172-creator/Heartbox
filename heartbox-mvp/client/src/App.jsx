
import React, { useState } from 'react'

export default function App() {
  const [status, setStatus] = useState('')
  const [file, setFile] = useState(null)

  async function checkHealth() {
    const res = await fetch('/api/health')
    const data = await res.json()
    setStatus(JSON.stringify(data))
  }

  async function stubUpload(e) {
    e.preventDefault()
    if (!file) return alert('Pick a file first.')
    const payload = {
      filename: file.name,
      size: file.size,
      type: file.type || 'audio'
    }
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    alert('Upload response: ' + JSON.stringify(data))
  }

  return (
    <div style={{fontFamily:'ui-sans-serif, system-ui, Arial', padding:'32px', maxWidth:900, margin:'0 auto'}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24}}>
        <h1 style={{margin:0}}>❤️ HeartBox</h1>
        <button onClick={checkHealth} style={{padding:'8px 12px', borderRadius:8, border:'1px solid #ddd', cursor:'pointer'}}>Check Health</button>
      </header>

      <section style={{display:'grid', gap:12, marginBottom:28}}>
        <h2 style={{margin:'8px 0'}}>Preserve your voice. Deliver it when it matters.</h2>
        <p style={{lineHeight:1.6}}>
          Record heartfelt messages for your loved ones and schedule them for the moments that matter—
          birthdays, anniversaries, graduations, and beyond.
        </p>
        {status && (
          <pre style={{background:'#f7f7f8', padding:12, borderRadius:8, overflow:'auto'}}>{status}</pre>
        )}
      </section>

      <section style={{padding:16, border:'1px solid #eee', borderRadius:12, marginBottom:28}}>
        <h3>Try the MVP uploader (stub)</h3>
        <p>
          Select an audio or video file to simulate an upload (this demo does not store files).
        </p>
        <form onSubmit={stubUpload}>
          <input type="file" onChange={(e)=>setFile(e.target.files?.[0])} />
          <button type="submit" style={{marginLeft:12, padding:'8px 12px', borderRadius:8, border:'1px solid #ddd', cursor:'pointer'}}>Upload</button>
        </form>
      </section>

      <footer style={{color:'#666'}}>
        <small>© {new Date().getFullYear()} HeartBox — MVP</small>
      </footer>
    </div>
  )
}
