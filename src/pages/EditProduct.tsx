import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { getItemApi, updateItemApi } from '../services/api'
import PageHeader from '../components/ui/PageHeader'
import ProductForm from '../components/ui/ProductForm'
import './AddProduct.css'

/**
 * EditProduct page component.
 *
 * Loads an existing product by ID, pre-fills the form fields,
 * and handles name/price/image updates via the API.
 *
 * Image is optional on update — only appended to FormData
 * if the user selects a new file.
 *
 * Route: /products/:id/edit (protected, inside DashboardLayout)
 */
const EditProduct = () => {
  const { id }   = useParams()
  const navigate = useNavigate()

  //  Form state 
  const [name,    setName]    = useState('')
  const [price,   setPrice]   = useState('')
  /** New image file selected by the user — null means keep existing. */
  const [image,   setImage]   = useState<File | null>(null)
  /** Preview URL — starts as the existing image_url, replaced on new selection. */
  const [preview, setPreview] = useState<string | null>(null)

  //  UI state 
  const [error,   setError]   = useState('')
  const [loading, setLoading] = useState(false)

  //  Load existing item 

  /**
   * Fetches the item by ID on mount and pre-fills the form.
   * Uses the existing image_url as the initial preview.
   */
  useEffect(() => {
    const loadItem = async () => {
      try {
        const res  = await getItemApi(id!)
        const item = res.data
        setName(item.name)
        setPrice(item.price)
        setPreview(item.image_url)
      } catch {
        console.error('Failed to fetch item')
      }
    }
    loadItem()
  }, [id])

  //  Handlers 

  /**
   * Handles image selection from the ImageUpload component.
   *
   * @param file - The new image File selected by the user.
   */
  const handleImageChange = (file: File) => {
    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  /**
   * Handles form submission for the edit product flow.
   *
   * Validates name and price are present.
   * Sends updated fields to the API — image is only included
   * if the user selected a new file.
   * On success, navigates back to /products.
   */
  const handleSubmit = async () => {
    if (!name || !price) {
      setError('Please fill all fields')
      return
    }

    setError('')
    setLoading(true)

    try {
      await updateItemApi(id!, name, price, image || undefined)
      navigate('/products')
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error('Update error:', err.response?.data)
        setError(
          err.response?.data?.message ||
          'Failed to update product. Please try again.'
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
      <PageHeader title="EDIT ITEM" />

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

export default EditProduct