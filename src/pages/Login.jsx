import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import { Link, useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [err,setErr] = useState(null)
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      await signInWithEmailAndPassword(auth,email,password)
      nav('/team')
    }catch(e){ setErr(e.message) }
  }

  return (
    <div className="card">
      <h2>Přihlášení</h2>
      <form onSubmit={submit}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Heslo" type="password" />
        <button type="submit">Přihlásit</button>
      </form>
      {err && <div className="err">{err}</div>}
      <div>Nemáš účet? <Link to="/register">Zaregistrovat</Link></div>
    </div>
  )
}