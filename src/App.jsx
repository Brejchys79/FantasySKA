import React from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import TeamBuilder from './pages/TeamBuilder'
import Admin from './pages/Admin'
import Leaderboard from './pages/Leaderboard'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth } from './firebase'

export default function App(){
  const [user, loading] = useAuthState(auth)
  if(loading) return <div>Načítám...</div>

  return (
    <div className="app">
      <nav>
        <Link to="/">Domů</Link> | <Link to="/team">Tvorba týmu</Link> | <Link to="/leaderboard">Žebříček</Link> | <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={user ? <Navigate to="/team" /> : <Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/team" element={user ? <TeamBuilder user={user}/> : <Navigate to="/" />} />
        <Route path="/admin" element={user ? <Admin user={user}/> : <Navigate to="/" />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </div>
  )
}