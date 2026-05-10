import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import { useToast, getErrorMessage } from '../components/ToastProvider'

const SignUp = () => {

  const navigate = useNavigate()
  const { showToast } = useToast()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [gender, setGender] = useState("Male")
  const [channelName, setChannelName] = useState("")
  const [banner, setBanner] = useState("")
  const [profilePicture, setProfilePicture] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignUp = async (e) => {
    e.preventDefault()

    try {

      setLoading(true)

      const res = await axios.post(
        "http://localhost:4000/signup",
        {
    username,
    password,
    gender,
    channelName,
    Banner: banner || undefined,
    profilePicture: profilePicture || undefined,
    description: description || undefined
  }
      )

      console.log(res.data)

      showToast({ message: 'Account Created Successfully', type: 'success' })

      navigate("/signin")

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

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-lg p-8">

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
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Join YouTube today
        </p>

        {/* Form */}
        <form onSubmit={handleSignUp} className="space-y-5">

          {/* Username */}
          <div>
            <label className="block mb-2 font-medium">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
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
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block mb-2 font-medium">
              Gender
            </label>

            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Channel Name */}
          <div>
            <label className="block mb-2 font-medium">
              Channel Name
            </label>

            <input
              type="text"
              placeholder="Enter channel name"
              value={channelName}
              onChange={(e) => setChannelName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Banner */}
          <div>
            <label className="block mb-2 font-medium">
              Banner URL
            </label>

            <input
              type="text"
              placeholder="Paste banner image URL"
              value={banner}
              onChange={(e) => setBanner(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Profile Picture */}
          <div>
            <label className="block mb-2 font-medium">
              Profile Picture URL
            </label>

            <input
              type="text"
              placeholder="Paste profile image URL"
              value={profilePicture}
              onChange={(e) => setProfilePicture(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-medium">
              Channel Description
            </label>

            <textarea
              placeholder="Tell about your channel"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Preview */}
          {profilePicture && (
            <div className="flex justify-center">
              <img
                src={profilePicture}
                alt="profile"
                className="w-24 h-24 rounded-full object-cover border"
              />
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        {/* Sign In Link */}
        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            to="/signin"
            className="text-black font-semibold hover:underline"
          >
            Sign In
          </Link>
        </p>

      </div>

    </div>
  )
}

export default SignUp