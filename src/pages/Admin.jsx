import React, { useState } from 'react'
import * as XLSX from 'xlsx'
import { doc, setDoc, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'

export default function Admin(){
  const [fileName, setFileName] = useState('')
  const [playersPreview, setPlayersPreview] = useState([])

  async function onFile(e){
    const f = e.target.files[0]
    setFileName(f?.name||'')
    const data = await f.arrayBuffer()
    const wb = XLSX.read(data)
    const ws = wb.Sheets[wb.SheetNames[0]]
    const json = XLSX.utils.sheet_to_json(ws, {header:1})
    const rows = json.map(r=>({firstName: r[0], lastName: r[1], price: Number(r[2])||0}))
    setPlayersPreview(rows.filter(r=>r.firstName))
  }

  async function importPlayers(){
    for(const p of playersPreview){
      const id = (p.firstName + '-' + p.lastName).toLowerCase().replace(/\s+/g,'-')
      await setDoc(doc(db,'players',id),{
        firstName: p.firstName,
        lastName: p.lastName,
        fullName: `${p.firstName} ${p.lastName}`,
        price: p.price,
        points: 0
      })
    }
    alert('Import dokončen')
  }

  const [playerId, setPlayerId] = useState('')
  const [points, setPoints] = useState(0)
  async function updatePoints(){
    if(!playerId) return alert('Zadej ID hráče (např. jan-novak)')
    const ref = doc(db,'players',playerId)
    await updateDoc(ref, { points: Number(points) })
    alert('Body aktualizovány')
  }

  return (
    <div>
      <h2>Admin</h2>
      <div className="card">
        <h3>Import hráčů (Excel / CSV)</h3>
        <input type="file" accept=".xlsx,.xls,.csv" onChange={onFile} />
        <div>Soubor: {fileName}</div>
        <button onClick={importPlayers}>Importovat zobrazené hráče</button>
      </div>

      <div className="card">
        <h3>Aktualizace bodů hráče</h3>
        <div>ID hráče: <input value={playerId} onChange={e=>setPlayerId(e.target.value)} /></div>
        <div>Bodů: <input type="number" value={points} onChange={e=>setPoints(e.target.value)} /></div>
        <button onClick={updatePoints}>Aktualizovat body</button>
      </div>
    </div>
  )
}