import React from 'react'
import userAuth from '../utils/userAuth'
import { useNavigate } from 'react-router-dom'

export default function UserDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    userAuth.logoutUser()
    navigate('/')
  }

  const user = JSON.parse(localStorage.getItem('user_token') || 'null')

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Your Dashboard</h1>
          <div>
            <button onClick={handleLogout} className="px-3 py-2 rounded border">Logout</button>
          </div>
        </div>

        <p className="text-gray-700">Welcome {user?.email || 'user'} — this is your dashboard placeholder.</p>
      </div>
    </div>
  )
}
