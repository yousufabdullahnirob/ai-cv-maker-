import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { MainLayout } from './layouts/MainLayout'
import { Home } from './pages/Home'
import { CreateResume } from './pages/CreateResume'
import { Result } from './pages/Result'
import { Pricing } from './pages/Pricing'
import { Checkout } from './pages/Checkout'
import { MockGateway } from './pages/MockGateway'
import { PaymentSuccess } from './pages/PaymentSuccess'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { ForgotPassword } from './pages/ForgotPassword'
import { ProtectedRoute } from './components/auth/ProtectedRoute'

import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import { useState, useEffect } from 'react';

function AppContent() {
  const { login } = useAuthStore()
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  useEffect(() => {
    const syncUser = () => {
      const token = localStorage.getItem('token')
      if (token) {
        fetch('http://localhost:8000/api/user/', {
          headers: {
            'Authorization': `Token ${token}`
          }
        })
          .then(res => res.json())
          .then(data => {
            if (data.username) {
              login(data)
            }
          })
          .catch(err => console.error("Failed to sync user:", err))
          .finally(() => setLoading(false))
      } else {
        setLoading(false)
      }
    }
    syncUser()
  }, [login, location.pathname])

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  return (
    <>
      <Toaster position="top-center" />
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/create" element={<CreateResume />} />
            <Route path="/result" element={<Result />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/mock-gateway" element={<MockGateway />} />
            <Route path="/payment/success" element={<PaymentSuccess />} />
          </Route>
        </Routes>
      </MainLayout>
    </>
  )
}

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AppContent />
    </Router>
  )
}

export default App
