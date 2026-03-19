import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from './store/authSlice'
import authService from './appwrite/auth'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header/Header'
import Login from './components/Login/Login'
import Signup from './components/Signup/SIgnup'
import Home from './components/Home/Home'
import Profile from './components/Profile/Profile'

// 🔒 Protected Route — only for logged-in users
function ProtectedRoute({ children }) {
  const isLoggedIn = useSelector(state => state.auth.status)
  return isLoggedIn ? children : <Navigate to="/login"/>
}

// 🌐 Public Route — redirects to home if already logged in
function PublicRoute({ children }) {
  const isLoggedIn = useSelector(state => state.auth.status)
  return !isLoggedIn ? children : <Navigate to="/" />
}

function App() {
  return (
    <BrowserRouter>
      <Header />    {/* Header visible on all pages */}
      <Routes>

        <Route path="/login" element={
          <PublicRoute><Login /></PublicRoute>
        } />
        <Route path="/signup" element={
          <PublicRoute><Signup /></PublicRoute>
        } />


        <Route path="/" element={
          <ProtectedRoute><Home /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />


      </Routes>
    </BrowserRouter>
  )
}

export default App