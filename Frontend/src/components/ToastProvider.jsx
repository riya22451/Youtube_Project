import React, { createContext, useContext, useState } from 'react'
import axios from 'axios'

const ToastContext = createContext(null)

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const removeToast = (id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }

  const showToast = ({ message, type = 'error' }) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((current) => [...current, { id, message, type }])

    window.setTimeout(() => {
      removeToast(id)
    }, 4000)
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 items-end">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`w-full max-w-sm border p-4 shadow-2xl transition-transform duration-300 ease-out animate-slide-in ${
              toast.type === 'success'
                ? 'border-emerald-300 bg-emerald-600 text-white'
                : 'border-red-400 bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm leading-6 tracking-wide">{toast.message}</p>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside a ToastProvider')
  }
  return context
}

export const getErrorMessage = (error) => {
  if (!error) return 'Unknown error occurred.'

  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data
    const serverMessage =
      responseData?.message ||
      responseData?.error ||
      (Array.isArray(responseData?.errors)
        ? responseData.errors.map((errItem) => errItem?.message || errItem).join(', ')
        : responseData?.errors) ||
      error.response?.statusText

    return serverMessage || error.message || 'Request failed.'
  }

  if (error instanceof Error) {
    return error.message
  }

  return String(error)
}
