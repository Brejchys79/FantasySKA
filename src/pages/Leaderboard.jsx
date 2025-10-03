import React, { useEffect, useState } from 'react'
import { collection, getDocs, doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'

export default function Leaderboard(){
  const [rank, setRank] = useState([])

  useEffect(()=>{
    async function calc(){
      const teamsSnap = await getDocs(collection(db,'teams'))
      const playersCache = {}

      async function getPlayer(pid){
        if(playersCache[pid]) return playersCache[pid]
        const pDoc = await getDoc(doc(db,'players',pid))
        const data = pDoc.exists() ? pDoc.data() : {points:0}
        playersCache[pid] = data
        return data
      }

      const results = []
      for(const tdoc of teamsSnap.docs){
        const t = tdoc.data()
        let sum = 0
        for(const pid of [...(t.mainPlayers||[]),(t.subs||[])]){
          const p = await getPlayer(pid)
          sum += (p.points || 0)
        }
        results.push({teamId: tdoc.id, teamName: t.teamName||tdoc.id, points: sum})
      }

      results.sort((a,b)=>b.points - a.points)
      setRank(results)
    }
    calc()
  },[])

  return (
    <div>
      <h2>Žebříček</h2>
      <table>
        <thead><tr><th>#</th><th>Tým</th><th>Body</th></tr></thead>
        <tbody>
          {rank.map((r,i)=>(
            <tr key={r.teamId}><td>{i+1}</td><td>{r.teamName}</td><td>{r.points}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}