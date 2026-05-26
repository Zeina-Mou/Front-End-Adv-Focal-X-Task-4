import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getItemApi } from '../services/api'
import type { Item } from '../types'
import PageHeader from '../components/ui/PageHeader'
import './ShowProduct.css'

/**
 * Formats an ISO date string into a localized day/month/year format.
 * * @function formatDate
 * @param {string} iso - The ISO 8601 date string (e.g., "2026-05-26T19:44:08Z").
 * @returns {string} The formatted date string in `DD/MM/YYYY` format with zero-padded days and months.
 * * @example
 * formatDate("2026-01-05T00:00:00Z") // Returns "05/01/2026"
 */
const formatDate = (iso: string) => {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

/**
 * ShowProduct Component
 * * A page component that fetches and displays detailed information about a specific product.
 * It extracts the item ID from the URL parameters, requests data from the API backend, 
 * and handles UI states for loading and missing items.
 * * ### Behavioral Highlights:
 * - **Data Fetching:** Side-effect managed via `useEffect` hooks into the `id` URL param, fetching fresh details on mount or param update.
 * - **Navigation:** Features a dedicated back action utilizing `Maps(-1)` to return users to their previous routing context.
 * - **Image Fallback:** Safely swaps broken product image references with a standardized local fallback asset (`/default-product.png`).
 * - **Graceful Conditional UI:** Evaluates loading states and null data payloads to render clean user-facing feedback messages rather than breaking the UI.
 * * @component
 * @returns {JSX.Element} The rendered detailed view page for a single product.
 */
const ShowProduct = () => {
  /**
   * Extracted URL parameters via React Router. Expects an `id` field representing the product key.
   * @type {Record<string, string | undefined>}
   */
  const { id } = useParams()

  /**
   * Local component state containing the parsed product data structure, or null if uninitialized.
   * @type {[Item | null, React.Dispatch<React.SetStateAction<Item | null>>]}
   */
  const [item, setItem] = useState<Item | null>(null)

  /**
   * Local component boolean tracking the active status of asynchronous API resolution.
   * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
   */
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    /**
     * Orchestrates the asynchronous network load execution safely catching request errors.
     * @async
     * @function loadItem
     * @returns {Promise<void>}
     */
    const loadItem = async () => {
      try {
        const res = await getItemApi(id!)
        setItem(res.data)
      } catch {
        console.error('Failed to fetch item')
      } finally {
        setLoading(false)
      }
    }
    loadItem()
  }, [id])

  if (loading) return <div className="show-loading">Loading...</div>
  if (!item) return <div className="show-loading">Product not found</div>

  return (
    <div className="page-container show-page">

      {/* Back Button */}
      {/* Product Name */}
      <PageHeader title={item.name} />

      {/* Product Image */}
      <div className="show-image-wrapper">
        <img
          src={item.image_url}
          alt={item.name}
          className="show-image"
          onError={(e) => { e.currentTarget.src = '/default-product.png' }}
        />
      </div>

      {/* Info Footer */}
      <div className="show-info">
        <div className="show-info-row">
          <div className="show-info-item">
            <span className="show-info-label">Price: </span>
            <span className="show-info-value">{item.price}$</span>
          </div>
          <div className="show-info-item">
            <span className="show-info-label">Added At: </span>
            <span className="show-info-value">{formatDate(item.created_at)}</span>
          </div>
        </div>
        <div className="show-info-row show-info-center">
          <div className="show-info-item">
            <span className="show-info-label">Updated At: </span>
            <span className="show-info-value">{formatDate(item.updated_at)}</span>
          </div>
        </div>
      </div>

    </div>
  )
}

export default ShowProduct