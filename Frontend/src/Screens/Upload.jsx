import React, { useState } from 'react'
import axios from 'axios'
import { useToast, getErrorMessage } from '../components/ToastProvider'

const Upload = () => {

  const [title, setTitle] = useState("")
  const [videoUrl, setVideoUrl] = useState("")
  const [thumbnailUrl, setThumbnailUrl] = useState("")
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const handleUpload = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      const token = localStorage.getItem("token")

      const res = await axios.post(
        "http://localhost:4000/videos",
        {
          title,
          videoUrl,
          thumbnailUrl
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        }
      )

      showToast({ message: 'Video Uploaded Successfully', type: 'success' })

      setTitle("")
      setVideoUrl("")
      setThumbnailUrl("")

      console.log(res.data)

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

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Upload Video
        </h1>

        <form onSubmit={handleUpload} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block mb-2 font-medium">
              Video Title
            </label>

            <input
              type="text"
              placeholder="Enter video title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Video URL */}
          <div>
            <label className="block mb-2 font-medium">
              Video URL
            </label>

            <input
              type="text"
              placeholder="Paste video URL"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Thumbnail URL */}
          <div>
            <label className="block mb-2 font-medium">
              Thumbnail URL
            </label>

            <input
              type="text"
              placeholder="Paste thumbnail URL"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black"
            />
          </div>

          {/* Preview */}
          {thumbnailUrl && (
            <div>
              <p className="mb-2 font-medium">
                Thumbnail Preview
              </p>

              <img
                src={thumbnailUrl}
                alt="thumbnail"
                className="w-full h-64 object-cover rounded-xl"
              />
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
          >
            {loading ? "Uploading..." : "Upload Video"}
          </button>

        </form>

      </div>

    </div>
  )
}

export default Upload