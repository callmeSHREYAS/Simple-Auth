// src/components/Header.jsx
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout as storeLogout } from '../../store/authSlice'
import authService from '../../appwrite/auth'

function Header() {
    const isLoggedIn = useSelector(state => state.auth.status)
    const userData = useSelector(state => state.auth.userData)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = async () => {
        await authService.logout()
        dispatch(storeLogout())
        navigate('/login')       // ← redirect after logout
    }

    return (
        <nav>
            <Link to="/">Home </Link>

            {isLoggedIn ? (
                <>
                    <Link to="/profile">Profile ({userData?.name}) </Link>
                    <button onClick={handleLogout}>Logout </button>
                </>
            ) : (
                <>
                    <Link to="/login">Login </Link>
                    <Link to="/signup">Sign Up </Link>
                </>
            )}
        </nav>
    )
}

export default Header