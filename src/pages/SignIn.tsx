import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { loginApi } from '../services/api'
import Logo from '../components/ui/Logo'
import './SignIn.css'

/**
 * SignIn page component.
 *
 * Renders the login form and handles the full sign-in flow:
 * collecting credentials → API call → persisting auth data → redirecting to the dashboard.
 *
 * Route: /signin 
 */
const SignIn = () => {
  const navigate = useNavigate()

  // Form state
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')

  // UI state 
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  // Handlers

  /**
   * Handles form submission for the login flow.
   *
   * On success:
   * - Extracts token + user from the response.
   * - Persists them to localStorage so the axios interceptor
   *   and Sidebar can read them on subsequent renders.
   * - Navigates to /products (the authenticated dashboard entry point).
   *
   * localStorage structure after success:
   * - 'token' → raw string, attached to every API request by the axios interceptor.
   * - 'user'  → JSON string { first_name, last_name, profile_image_url }, read by Sidebar.
   *
   * @param e - The submit event from the <form> element.
   */
  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await loginApi(email, password)
      const { token, user } = res.data

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      navigate('/products')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error('Login error:', err.response?.data)
        setError(
          err.response?.data?.message ||
          'Invalid email or password'
        )
      } else {
        setError('An unexpected error occurred.')
      }
    } finally {
      setLoading(false)
    }
  }

  //  Render 
  return (
    <div className="auth-bg">
      <div className="auth-card">

        <div className="auth-logo">
          <Logo />
        </div>

        <h2 className="auth-title">SIGN IN</h2>
        <p className="auth-subtitle">Enter your credentials to access your account</p>

        <form onSubmit={handleSubmit} className="auth-form">

          <div className="input-group">
            <label className="input-label">Email</label>
            <input
              type="email"
              className="input-field"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <input
              type="password"
              className="input-field"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? 'SIGNING IN...' : 'SIGN IN'}
          </button>

        </form>

        <p className="auth-redirect">
          Don't have an account?{' '}
          <Link to="/signup" className="auth-link">Create one</Link>
        </p>

      </div>
    </div>
  )
}

export default SignIn