import React, { useEffect, useState } from 'react'
import { Search, Upload } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setUser(null)
      return
    }

    const profilePicture = localStorage.getItem('profilePicture')
    const channelName = localStorage.getItem('channelName')
    setUser({ profilePicture, channelName })
  }, [])

  return (
    <header className="w-full h-16 flex items-center justify-between px-6 border-b bg-white sticky top-0">

      {/* Left */}
      <div className="flex items-center gap-2 min-w-45">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
          alt="logo"
          className="h-5"
        />
      </div>

      {/* Middle */}
      <div className="flex flex-1 justify-center px-10">

        <div className="flex w-full max-w-2xl">

          <input
            type="text"
            placeholder="Search"
            className="w-full border border-gray-300 px-4 py-2 rounded-l-full outline-none focus:border-blue-500"
          />

          <button className="px-6 border border-l-0 border-gray-300 rounded-r-full bg-gray-100 hover:bg-gray-200">
            <Search size={20} />
          </button>

        </div>

      </div>

      {/* Right */}
      <div className="min-w-45 flex justify-end items-center gap-3">
        {user ? (
          <>
            <button
              className="flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800"
              onClick={() => navigate('/upload')}
            >
              <Upload size={18} />
              Upload
            </button>
            <div className="h-10 w-10 overflow-hidden rounded-full border border-gray-200">
              <img
                src={user.profilePicture || 'https://upload.wikimedia.org/wikipedia/commons/8/89/Portrait_Placeholder.png'}
                alt={user.channelName ? `${user.channelName} avatar` : 'profile'}
                className="h-full w-full object-cover"
              />
            </div>
          </>
        ) : (
          <button
            className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800"
            onClick={() => navigate('/signin')}
          >
            Sign In
          </button>
        )}
      </div>

    </header>
  )
}

export default Header