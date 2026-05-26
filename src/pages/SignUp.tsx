import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { registerApi } from '../services/api'
import Logo from '../components/ui/Logo'
import uploadIcon from '../assets/icons/Upload-icon.svg'
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from 'react-icons/ai'
import './SignUp.css'

/**
 * Returns a list of password requirements with their current fulfillment status.
 * Evaluated reactively on every keystroke so the UI updates in real time.
 *
 * @param pwd - The current password string typed by the user.
 * @returns An array of { label, met } objects used to render the requirements list.
 */
const getPasswordRequirements = (pwd: string) => [
  { label: 'At least 8 characters',     met: pwd.length >= 8 },
  { label: 'One uppercase letter (A-Z)', met: /[A-Z]/.test(pwd) },
  { label: 'One lowercase letter (a-z)', met: /[a-z]/.test(pwd) },
  { label: 'One number (0-9)',           met: /[0-9]/.test(pwd) },
  { label: 'One special character',      met: /[^A-Za-z0-9]/.test(pwd) },
]

/**
 * SignUp page component.
 *
 * Renders the registration form and handles the full sign-up flow:
 * collecting user input → client-side validation → API call →
 * persisting auth data → redirecting to the dashboard.
 *
 * Route: /signup 
 */
const SignUp = () => {
  const navigate = useNavigate()

  // ── Form state ───────────────────────────────────────────
  const [firstName,       setFirstName]       = useState('')
  const [lastName,        setLastName]        = useState('')
  const [email,           setEmail]           = useState('')
  const [password,        setPassword]        = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  /**
   * The actual File object sent to the API via FormData.
   * Kept separate from the preview URL so the API layer
   * always receives a real File, not a blob URL string.
   */
  const [profileImage, setProfileImage] = useState<File | null>(null)

  /**
   * Temporary blob URL created by URL.createObjectURL().
   * Used only for the preview <img> — must be revoked
   * when replaced or when the component unmounts.
   */
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  // ── UI state ─────────────────────────────────────────────
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  // ── Cleanup ──────────────────────────────────────────────
  /**
   * Revokes the object URL when the component unmounts
   * to release the memory held by the browser for that blob.
   */
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  // ── Handlers ─────────────────────────────────────────────

  /**
   * Handles profile image selection from the hidden file input.
   *
   * - Validates that the selected file is an image MIME type.
   * - Revokes any previously created object URL before creating a new one
   *   to prevent memory leaks from accumulating unused blob references.
   * - Stores the File for the API call and the blob URL for the preview.
   *
   * @param e - The change event from the hidden <input type="file"> element.
   */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file')
      return
    }

    // Release the previous blob URL before creating a new one
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }

    setError('')
    setProfileImage(file)
    setImagePreview(URL.createObjectURL(file))
  }

  /**
   * Handles form submission for the registration flow.
   *
   * Validation order (client-side, before any API call):
   * 1. All password requirements must be met (length, case, digits, symbols).
   * 2. Password and confirmPassword must match.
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

    // Validate all password requirements before sending the request
    const requirements = getPasswordRequirements(password)
    if (!requirements.every((req) => req.met)) {
      setError('Password does not meet all requirements')
      return
    }

    // Confirm both password fields match
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      const res = await registerApi({
        first_name:            firstName,
        last_name:             lastName,
        user_name:             `${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
        email,
        password,
        password_confirmation: confirmPassword,
        profile_image:         profileImage || undefined,
      })

      // The register endpoint wraps the payload inside data.data
      const token = res.data.data?.token || res.data.token
      const user  = res.data.data?.user  || res.data.user

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      navigate('/products')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error('Registration error:', err.response?.data)
        setError(
          err.response?.data?.message ||
          'Registration failed. Please try again.'
        )
      } else {
        setError('An unexpected error occurred.')
      }
    } finally {
      setLoading(false)
    }
  }

  // ── Render ──
  return (
    <div className="auth-bg">
      <div className="auth-card signup-card">

        <div className="auth-logo">
          <Logo />
        </div>

        <h2 className="auth-title">SIGN UP</h2>
        <p className="auth-subtitle">Fill in the following fields to create an account.</p>

        <form onSubmit={handleSubmit} className="auth-form">

          {/* Name — two fields side by side */}
          <div className="input-group">
            <label className="input-label">Name</label>
            <div className="signup-row">
              <input
                type="text"
                className="input-field"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              <input
                type="text"
                className="input-field"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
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

          {/* Password — two fields side by side */}
          <div className="input-group">
            <label className="input-label">Password</label>
            <div className="signup-row">
              <div className="signup-password-col">
                <input
                  type="password"
                  className="input-field"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {/* Requirements list */}
                {password && (
                <ul className="password-requirements">
                  {getPasswordRequirements(password).map((req) => (
                    <li
                      key={req.label}
                      className={req.met ? 'req-met' : 'req-unmet'}
                    >
                      {req.met ? (
                        <AiOutlineCheckCircle color="green" style={{ marginRight: '8px' }} />
                      ) : (
                        <AiOutlineCloseCircle color="red" style={{ marginRight: '8px' }} />
                      )} 
                      {req.label}
                    </li>
                  ))}
                </ul>
              )}
              </div>
              <input
                type="password"
                className="input-field"
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Profile image — clicking the box triggers the hidden input */}
          <div className="input-group">
            <label className="input-label">Profile Image</label>
            <div
              className="signup-image-upload"
              onClick={() => document.getElementById('profile-input')?.click()}
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Profile preview"
                  className="signup-image-preview"
                />
              ) : (
                <div className="signup-image-placeholder">
                  <img src={uploadIcon} alt="Upload icon" />
                </div>
              )}
              <input
                id="profile-input"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleImageChange}
              />
            </div>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            disabled={loading}
          >
            {loading ? 'SIGNING UP...' : 'SIGN UP'}
          </button>

        </form>

        <p className="auth-redirect">
          Do you have an account?{' '}
          <Link to="/signin" className="auth-link">Sign in</Link>
        </p>

      </div>
    </div>
  )
}

export default SignUp