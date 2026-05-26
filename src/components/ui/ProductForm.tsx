import ImageUpload from './ImageUpload'
import './ProductForm.css'

/**
 * ProductFormProps Interface
 * * Defines strict Type definitions for data synchronization, 
 * state modifiers, and callback event actions handled by the ProductForm component.
 */
interface ProductFormProps {
  /** The reactive string state holding the product name value. */
  name: string
  /** State modifier function to update the product name value. */
  setName: (value: string) => void
  /** The reactive string state holding the product price value. */
  price: string
  /** State modifier function to update the product price value. */
  setPrice: (value: string) => void
  /** Preview URL path mapping—holds either a remote database string URL or an active local ObjectURL resource. */
  preview: string | null
  /** Callback handler invoked whenever a fresh binary file reference gets fetched via the ImageUpload node. */
  handleImageChange: (file: File) => void
  /** Direct feedback payload container holding inline schema validations or backend network errors. */
  error: string
  /** Structural lock state used to disable action bindings whenever network operations are pending. */
  loading: boolean
  /** Asynchronous orchestrator callback executed during final submission verification. */
  onSubmit: () => void
  /** Contextual dynamic text mapping used to alternate button labels (e.g., "Add", "Save"). */
  submitLabel: string
}

/**
 * ProductForm Component
 * * A reusable presentation layout element leveraged across creation (Add) and editing (Edit) administrative contexts.
 * Centralizes layout positioning constraints, fields schema rendering, and abstract states interaction.
 * * ### Behavioral Highlights:
 * - **Decoupled Architecture:** Completely isolates state lifecycle management, pushing concerns upward to container components.
 * - **Two-Column Fluid Layout:** Splits input attributes management on the left column from binary asset compilation on the right column.
 * - **State-Aware UI Action:** Automates submission click constraints and visual label updates based on the current pending transaction hooks.
 * * @component
 * @param {ProductFormProps} props - Bound configuration properties injected by parent container interfaces.
 * @returns {JSX.Element} The structured form layout representation tree.
 */
const ProductForm = ({
  name,
  setName,
  price,
  setPrice,
  preview,
  handleImageChange,
  error,
  loading,
  onSubmit,
  submitLabel,
}: ProductFormProps) => {
  return (
    <>
      {/* Two-column form grid: fields left, image upload right */}
      <div className="add-grid">
        
        {/* Left column — Name and Price inputs */}
        <div className="add-fields">
          <div className="input-group">
            <label className="product-field-label">Name</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter the product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="product-field-label">Price</label>
            <input
              type="text"
              className="input-field"
              placeholder="Enter the product price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
        </div>

        {/* Right column — Image upload with live preview */}
        <div className="add-image">
          <label className="product-field-label">Image</label>
          <ImageUpload preview={preview} onChange={handleImageChange} />
        </div>

      </div>

      {/* Inline validation / API error message */}
      {error && <p className="add-error">{error}</p>}

      {/* Save button — centered, disabled while request is in flight */}
      <div className="add-save">
        <button
          className="btn btn-primary add-save-btn"
          onClick={onSubmit}
          disabled={loading}
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </>
  )
}

export default ProductForm