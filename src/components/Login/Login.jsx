import React, { useState } from 'react'
import { login as storelogin } from '../../store/authSlice';
import authService from '../../appwrite/auth';
import { useDispatch } from 'react-redux';
import { Link , useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const handleLogin =async()=>{
    e.preventDefault()
    setError('')
    try {
      const session = await authService.login({email,password});
      if(session){
        const userData = authService.getCurrentUser()
        dispatch(storelogin(userData))
        navigate('/')
      }
    } catch (error) {
      setError(error)
    }
  }
  return (
    <>
    <h1>Login</h1>
    <form>
      <input name="email" value={email} type="email" onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />


      <input name="password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Login</button>
    </form>



    <h4> Doesnt Have Account ?</h4>
    <Link to="/signup">
    <h4>Sign Up</h4>
    </Link>
    </> 
  )
}

export default Login