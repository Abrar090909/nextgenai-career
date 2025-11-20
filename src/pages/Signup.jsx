import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import userAuth from '../utils/userAuth'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please enter email and password')
      return
    }
    // demo: signup just logs in
    userAuth.loginUser({ email, password })
    localStorage.setItem('isAuthenticated', 'true')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Create account</h2>
        <form onSubmit={submit}>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} className="mt-1 mb-3 w-full px-3 py-2 border rounded" />
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 mb-3 w-full px-3 py-2 border rounded" />
          {error && <div className="text-red-600 mb-2">{error}</div>}
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded" type="submit">Sign up</button>
          </div>
        </form>
      </div>
    </div>
  )
}
