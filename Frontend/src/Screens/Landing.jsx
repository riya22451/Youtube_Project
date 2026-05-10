import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useToast, getErrorMessage } from '../components/ToastProvider'

const Landing = () => {

  const [videos, setVideos] = useState([])
  const navigate = useNavigate()
  const { showToast } = useToast()

  useEffect(() => {
    axios.get("http://localhost:4000/videos")
      .then((res) => {
        setVideos(res.data)
      })
      .catch((err) => {
        const message = getErrorMessage(err)
        showToast({ message, type: 'error' })
        console.error(err)
      })
  }, [showToast])

  return (
    <div className="min-h-screen bg-white">

      {/* Videos Grid */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {videos.map((video) => (
          <div
            key={video.id}
            onClick={() => navigate(`/watch/${video.id}`)}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
          >

            {/* Thumbnail */}
            <img
              src={video.thumbnailUrl}
              alt="thumbnail"
              className="w-full h-52 object-cover"
            />

            {/* Video Info */}
            <div className="flex gap-3 p-4">

              {/* Profile */}
              <img
                src={video.user.profilePicture}
                alt="profile"
                className="w-10 h-10 rounded-full"
              />

              {/* Text */}
              <div>
                <h2 className="font-semibold text-md line-clamp-2">
                  {video.title}
                </h2>

                <p className="text-sm text-gray-700">
                  {video.user.channelName}
                </p>

                <p className="text-xs text-gray-500">
                  @{video.user.username}
                </p>
              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Landing