import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { getItemsApi, deleteItemApi } from '../services/api'
import type { Item } from '../types'
import ProductCard from '../components/products/ProductCard'
import Pagination from '../components/ui/Pagination'
import DeleteModal from '../components/ui/DeleteModal'
import './Products.css'

/** Number of product cards shown per page — 2 rows × 4 columns */
const ITEMS_PER_PAGE = 8

/**
 * Products page component.
 *
 * Manages the full product listing experience:
 * fetching → client-side search → client-side pagination → delete flow.
 *
 * All filtering and pagination happen on the already-fetched array
 * because the API does not support server-side search or pagination.
 *
 * Route: /products (protected, inside DashboardLayout)
 */
const Products = () => {
  const navigate = useNavigate()

  //  Data state
  /** Full unfiltered list fetched once on mount */
  const [items, setItems] = useState<Item[]>([])

  //  UI state 
  const [search,      setSearch]      = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  /** Non-null when the delete confirmation modal is open */
  const [deleteId,    setDeleteId]    = useState<number | null>(null)
  const [loading,     setLoading]     = useState(true)

  //  Data fetching

  /**
   * Fetches all items from the API and stores them in state.
   * Called on mount and again after a successful delete
   * to keep the list in sync with the server.
   */
  const fetchItems = async () => {
    try {
      setLoading(true)
      const res = await getItemsApi()
      setItems(res.data)
    } catch {
      console.error('Failed to fetch items')
    } finally {
      setLoading(false)
    }
  }

useEffect(() => {
  const loadItems = async () => {
    try {
      setLoading(true)
      const res = await getItemsApi()
      setItems(res.data)
    } catch {
      console.error('Failed to fetch items')
    } finally {
      setLoading(false)
    }
  }

  loadItems()
}, [])

  //  Derived state (client-side search + pagination) 

  /**
   * Filters the full items array by the search query.
   * Recomputed only when items or search changes.
   * Case-insensitive match against item name.
   */
  const filtered = useMemo(() => {
    if (!search.trim()) return items
    return items.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  }, [items, search])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const start      = (currentPage - 1) * ITEMS_PER_PAGE
  const paginated  = filtered.slice(start, start + ITEMS_PER_PAGE)

  //  Handlers 

  /**
   * Updates the search query and resets pagination to page 1
   * so the user always sees results from the beginning.
   *
   * @param value - The current value of the search input.
   */
  const handleSearch = (value: string) => {
    setSearch(value)
    setCurrentPage(1)
  }

  /**
   * Confirms and executes the delete operation for the selected item.
   *
   * Closes the modal first (via finally) regardless of API success or failure,
   * then re-fetches the list to reflect the updated server state.
   */
const handleDelete = async () => {
  if (!deleteId) return
  try {
    await deleteItemApi(deleteId)
  } catch {
    console.error('Failed to delete item')
  } finally {
    setDeleteId(null)
    fetchItems()
  }
}

  // Render
  return (
    <div className="page-container products-page">

      {/* Search bar — centered, spans most of the content width */}
      <div className="products-search-wrapper">
        <div className="products-search">
          <input
            type="text"
            className="products-search-input"
            placeholder="Search product by name"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <FiSearch className="products-search-icon" />
        </div>
      </div>

      {/* ADD button  */}
      <div className="products-header">
        <button
          className="btn btn-primary"
          onClick={() => navigate('/products/add')}
        >
          ADD NEW PRODUCT
        </button>
      </div>

      {/* loading indicator */}
      {loading ? (
        <div className="products-loading">Loading...</div>
      ) : (
        <div className="products-grid">
          {paginated.map(item => (
            <ProductCard
              key={item.id}
              item={item}
              onDelete={(id) => setDeleteId(id)}
            />
          ))}
        </div>
      )}

      {/* Pagination — hidden when all items fit on one page */}
      {totalPages > 1 && (
        <div className="products-pagination">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteId !== null && (
        <DeleteModal 
                  message="ARE YOU SURE YOU WANT TO DELETE THE PRODUCT?" 
                  confirmText="YES"
                  cancelText="NO"
            onConfirm={handleDelete} 
            onCancel={() => setDeleteId(null)} 
        />
      )}

    </div>
  )
}

export default Products