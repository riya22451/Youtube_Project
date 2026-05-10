import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useToast, getErrorMessage } from '../components/ToastProvider'

const SignIn = () => {

  const navigate = useNavigate()
  const { showToast } = useToast()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignIn = async (e) => {
    e.preventDefault()

    try {

      setLoading(true)

      const res = await axios.post(
        "http://localhost:4000/signin",
        {
          username,
          password
        }
      )

      localStorage.setItem("token", res.data.token)
      localStorage.setItem("profilePicture", res.data.user?.profilePicture || "")
      localStorage.setItem("channelName", res.data.user?.channelName || "")

      showToast({ message: 'Login Successful', type: 'success' })

      navigate("/")

    } catch (err) {
      const message = getErrorMessage(err)
      showToast({ message, type: 'error' })
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="youtube"
            className="h-8"
          />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-2">
          Sign In
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Continue to YouTube
        </p>

        {/* Form */}
        <form onSubmit={handleSignIn} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        {/* Signup Link */}
        <p className="text-center text-gray-600 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-black font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  )
}

export default SignIn