import React, { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { auth, db } from '../firebase'
import { useNavigate } from 'react-router-dom'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'

export default function Register(){
  const [email,setEmail]=useState('')
  const [pass,setPass]=useState('')
  const [name,setName]=useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    const res = await createUserWithEmailAndPassword(auth,email,pass)
    await updateProfile(res.user,{displayName: name})
    await setDoc(doc(db,'users',res.user.uid),{
      displayName: name,
      email,
      createdAt: serverTimestamp()
    })
    nav('/team')
  }

  return (
    <div className="card">
      <h2>Registrace</h2>
      <form onSubmit={submit}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Jméno týmu / displayName" />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
        <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="Heslo" type="password" />
        <button type="submit">Registrovat</button>
      </form>
    </div>
  )
}