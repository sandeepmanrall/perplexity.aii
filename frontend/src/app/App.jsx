import React, { useEffect } from 'react'
import { router } from './app.routes';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import { useAuth } from '../features/auth/hook/useAuth';
const App = () => {

  const { handleGetMe } = useAuth()
  
  useEffect(() => {
    handleGetMe()
  }, [])



  return (
    <>
      <Toaster position="top-center"
        toastOptions={{
          duration: 4000,
        }}
      />
      <RouterProvider router={router} />
    </>
  )
}

export default App
