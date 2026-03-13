import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  function handleLogin() {
    login()
    navigate("/admin")
  }

  return (
    <div>
      <h1>Login Page</h1>

      {isAuthenticated ? (
        <p>You are already logged in.</p>
      ) : (
        <button onClick={handleLogin}>Log In</button>
      )}
    </div>
  )
}