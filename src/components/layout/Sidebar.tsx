import { NavLink, useNavigate } from 'react-router-dom'
import type { User } from '../../types'
import { logoutApi } from '../../services/api'
import Logo from '../ui/Logo'
import productsIcon from '../../assets/icons/products.svg'
import favoritesIcon from '../../assets/icons/favorites.svg'
import orderListIcon from '../../assets/icons/favorites.svg'
import logoutIcon    from '../../assets/icons/logout.svg'
import './Sidebar.css'

/**
 * Sidebar component — persistent left navigation panel.
 *
 * Reads user data from localStorage on every render (no prop drilling needed
 * since the data is set once at login and cleared at logout).
 *
 * Structure:
 * - Logo (with left accent border)
 * - User avatar + full name
 * - Navigation links (Products active, Favorites & Order List decorative)
 * - Logout button pinned to the bottom
 */
const Sidebar = () => {
  const navigate = useNavigate()

  // Read persisted user data set by SignIn / SignUp on successful auth
  const stored = localStorage.getItem('user')
  const user: User | null = stored ? JSON.parse(stored) : null

  /**
   * Handles the logout flow.
   *
   * Calls the logout API endpoint first, then clears localStorage regardless
   * of whether the API call succeeded — this ensures the user is always
   * signed out locally even if the server request fails.
   * Finally navigates to /signin.
   */
  const handleLogout = async () => {
    try {
      await logoutApi()
    } catch {
      // API failure is intentionally ignored —
      // local session must be cleared either way
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      navigate('/signin')
    }
  }

  // Render
  return (
    <aside className="sidebar">

      {/* Logo with left accent border */}
      <div className="sidebar-logo">
        <Logo />
      </div>

      {/* User avatar and full name */}
      <div className="sidebar-user">
        <img
          src={user?.profile_image_url || '/default-product.png'}
          alt="profile"
          className="sidebar-user-avatar"
          onError={(e) => { e.currentTarget.src = '/default-product.png' }}
        />
        <span className="sidebar-user-name">
          {user ? `${user.first_name} ${user.last_name}` : ''}
        </span>
      </div>

      {/* Navigation — only Products is a real route */}
      <nav className="sidebar-nav">
        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? 'sidebar-nav-item active' : 'sidebar-nav-item'
          }
        >
          <img src={productsIcon} alt="" className="sidebar-nav-icon" />
          Products
        </NavLink>

        <span className="sidebar-nav-item disabled">
          <img src={favoritesIcon} alt="" className="sidebar-nav-icon" />
          Favorites
        </span>

        <span className="sidebar-nav-item disabled">
          <img src={orderListIcon} alt="" className="sidebar-nav-icon" />
          Order List
        </span>
      </nav>

      {/* Logout pinned to bottom */}
      <div className="sidebar-footer">
        <button onClick={handleLogout} className="sidebar-logout">
          Logout
          <img src={logoutIcon} alt="logout icon" className="sidebar-logout-icon" />
        </button>
      </div>

    </aside>
  )
}

export default Sidebar