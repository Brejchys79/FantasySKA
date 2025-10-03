import React, { useEffect, useState } from 'react'
import { collection, getDocs, doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore'
import { db } from '../firebase'

export default function TeamBuilder({user}){
  const [players, setPlayers] = useState([])
  const [selectedMain, setSelectedMain] = useState([])
  const [selectedSubs, setSelectedSubs] = useState([])
  const [teamName, setTeamName] = useState('')

  useEffect(()=>{
    async function load(){
      const snap = await getDocs(collection(db,'players'))
      setPlayers(snap.docs.map(d=>({id:d.id,...d.data()})))
      const t = await getDoc(doc(db,'teams',user.uid))
      if(t.exists()){
        const data = t.data()
        setSelectedMain(data.mainPlayers||[])
        setSelectedSubs(data.subs||[])
        setTeamName(data.teamName||'')
      }
    }
    load()
  },[user.uid])

  function toggleSelect(id, list, setList, max){
    if(list.includes(id)) setList(list.filter(x=>x!==id))
    else if(list.length < max) setList([...list,id])
    else alert('Limit dosažen')
  }

  async function saveTeam(){
    if(selectedMain.length !== 5) return alert('Hlavních hráčů musí být 5')
    await setDoc(doc(db,'teams',user.uid),{
      mainPlayers: selectedMain,
      subs: selectedSubs,
      teamName,
      createdAt: serverTimestamp()
    })
    alert('Tým uložen')
  }

  return (
    <div>
      <h2>Tvorba týmu</h2>
      <div>
        <input placeholder="Název týmu" value={teamName} onChange={e=>setTeamName(e.target.value)} />
        <button onClick={saveTeam}>Uložit tým</button>
      </div>

      <h3>Hráči</h3>
      <div className="players-grid">
        {players.map(p=> (
          <div key={p.id} className={"player-card " + (selectedMain.includes(p.id)?'selected-main':'') + (selectedSubs.includes(p.id)?' selected-sub':'')}>
            <div>{p.fullName || (p.firstName + ' ' + p.lastName)}</div>
            <div>Cena: {p.price}</div>
            <div>Bodů: {p.points || 0}</div>
            <button onClick={()=>toggleSelect(p.id, selectedMain, setSelectedMain, 5)}>Toggle hlavní</button>
            <button onClick={()=>toggleSelect(p.id, selectedSubs, setSelectedSubs, 5)}>Toggle náhradník</button>
          </div>
        ))}
      </div>
    </div>
  )
}