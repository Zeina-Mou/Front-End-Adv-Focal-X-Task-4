import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Item } from '../../types'
import './ProductCard.css'

/**
 * Props for the {@link ProductCard} component.
 * * @interface Props
 * @property {Item} item - The product item data to be displayed in the card.
 * @property {(id: number) => void} onDelete - Callback function triggered when the delete button is clicked.
 */
interface Props {
  item: Item
  onDelete: (id: number) => void
}

/**
 * ProductCard Component
 * * Renders a visual card representation of a product item. It features a hover overlay 
 * containing management actions (Edit and Delete) and handles user navigation.
 * * ### Behavioral Highlights:
 * - **Navigation:** Clicking anywhere on the card navigates the user to the product's detail page (`/products/:id`), unless an action button inside the overlay is clicked.
 * - **Hover Effect:** Moving the mouse over the card reveals an overlay with 'Edit' and 'Delete' controls.
 * - **Event Bubbling Prevention:** Action button clicks utilize `e.stopPropagation()` to prevent triggering the card's root click navigation.
 * - **Image Fallback:** If the primary product image fails to load, it automatically falls back to a default placeholder image.
 * * @component
 * @param {Props} props - The properties passed to the component.
 * @returns {JSX.Element} The rendered ProductCard component.
 * * @example
 * const item = { id: 1, name: 'Sample Product', image_url: '/path/to/img.png' };
 * const handleDelete = (id) => console.log(`Delete item ${id}`);
 * * return <ProductCard item={item} onDelete={handleDelete} />
 */
const ProductCard = ({ item, onDelete }: Props) => {
  /**
   * Hook to programmatically manage routing navigation.
   * @type {NavigateFunction}
   */
  const navigate = useNavigate()

  /**
   * State to track whether the user is currently hovering over the card.
   * Used to conditionally toggle the visibility of the action overlay.
   * @type {[boolean, React.Dispatch<React.SetStateAction<boolean>>]}
   */
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/products/${item.id}`)}
    >
      <img
        src={item.image_url}
        alt={item.name}
        className="product-card-img"
        onError={(e) => { e.currentTarget.src = '/default-product.png' }}
      />

      {hovered && (
        <div
          className="product-card-overlay"
          onMouseLeave={() => setHovered(false)}
        >
          <p className="product-card-name">{item.name}</p>
          <div className="product-card-actions">
            <button
              className="btn btn-primary product-card-btn"
              onClick={(e) => {
                e.stopPropagation()
                navigate(`/products/${item.id}/edit`)
              }}
            >
              Edit
            </button>
            <button
              className="btn btn-danger product-card-btn"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(item.id)
              }}
            >
              delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductCard