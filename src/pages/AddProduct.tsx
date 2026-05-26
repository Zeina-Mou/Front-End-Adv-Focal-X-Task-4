import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { addItemApi } from '../services/api'
import PageHeader from '../components/ui/PageHeader'
import ProductForm from '../components/ui/ProductForm'
import './AddProduct.css'

/**
 * AddProduct page component.
 *
 * Renders a form for creating a new product item.
 * Handles name/price input, image selection with live preview,
 * client-side validation, and API submission.
 *
 * On success, navigates back to /products.
 *
 * Route: /products/add (protected, inside DashboardLayout)
 */
const AddProduct = () => {
  const navigate = useNavigate()

  // Form state 
  const [name,    setName]    = useState('')
  const [price,   setPrice]   = useState('')
  /** The actual File object sent to the API via FormData. */
  const [image,   setImage]   = useState<File | null>(null)
  /** Temporary blob URL used only for the preview display. */
  const [preview, setPreview] = useState<string | null>(null)

  //  UI state 
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  //  Handlers 

  /**
   * Handles image selection from the ImageUpload component.
   *
   * Stores the File for the API call and creates a blob URL
   * for the live preview display.
   *
   * @param file - The image File selected by the user.
   */
  const handleImageChange = (file: File) => {
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  /**
   * Handles form submission for the add product flow.
   *
   * Validates that all fields are filled before sending.
   * Sends name, price, and image to the API via FormData.
   * On success, navigates to /products.
   * On failure, displays the error message from the API response.
   */
  const handleSubmit = async () => {
    if (!name || !price || !image) {
      setError('Please fill all fields and upload an image')
      return
    }

    setError('')
    setLoading(true)

    try {
      await addItemApi(name, price, image)
      navigate('/products')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error('Add error:', err.response?.data)
        setError(
          err.response?.data?.message ||
          JSON.stringify(err.response?.data) ||
          'Failed to add product.'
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
    <div className="page-container add-page">

      {/* Back button — navigates to the previous route */}
      {/* Page title */}
      <PageHeader title="ADD NEW ITEM" />

      {/* Two-column form grid: fields left, image upload right */}
      {/* Inline validation / API error message */}
      {/* Save button — centered, disabled while request is in flight */}
      <ProductForm
        name={name}
        setName={setName}
        price={price}
        setPrice={setPrice}
        preview={preview}
        handleImageChange={handleImageChange}
        error={error}
        loading={loading}
        onSubmit={handleSubmit}
        submitLabel="Save"
      />

    </div>
  )
}

export default AddProduct