import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import './Pagination.css'

/**
 * Props for the {@link Pagination} component.
 * * @interface Props
 * @property {number} currentPage - The current active page number (1-indexed).
 * @property {number} totalPages - The total number of available pages.
 * @property {(page: number) => void} onPageChange - Callback function triggered when a new page is selected or arrows are clicked.
 */
interface Props {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

/**
 * Pagination Component
 * * Provides an interactive, smart pagination interface for navigating through multi-page data sets.
 * It automatically calculates an optimized page range, utilizing ellipsis separators (`...`) when 
 * dealing with a large pool of pages to maintain a clean, compact UI footprint.
 * * ### Behavioral Highlights:
 * - **Smart Truncation:** Displays all sequential pages if the total count is 7 or less. For sets larger than 7, it dynamically injects leading or trailing ellipsis blocks based on proximity to the edge.
 * - **Context Preservation:** Always visible anchors guarantee immediate jumps to the first (`1`) and last (`totalPages`) indexes.
 * - **Boundary Guardrails:** The 'Previous' and 'Next' chevron controls safely disable themselves when confronting upper or lower operational page limits.
 * * @component
 * @param {Props} props - The properties passed to the component.
 * @returns {JSX.Element} The rendered Pagination interface controls.
 * * @example
 * const handlePageSwitch = (targetPage) => fetchNewRecords(targetPage);
 * * return <Pagination currentPage={3} totalPages={12} onPageChange={handlePageSwitch} />
 */
const Pagination = ({ currentPage, totalPages, onPageChange }: Props) => {

  /**
   * Evaluates the contextual boundaries and yields an optimized list of pagination blocks.
   * * It identifies truncation conditions to conditionally compound numbers and ellipsis placeholders.
   * * @function getPages
   * @returns {(number | '...')[]} An array containing individual target page numbers combined with spacer ellipsis strings.
   */
  const getPages = (): (number | '...')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const pages: (number | '...')[] = []
    const showDotsBefore = currentPage > 3
    const showDotsAfter = currentPage < totalPages - 2

    pages.push(1)

    if (showDotsBefore) {
      pages.push('...')
    }

    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)

    for (let i = start; i <= end; i++) {
      pages.push(i)
    }

    if (showDotsAfter) {
      pages.push('...')
    }

    pages.push(totalPages)

    return pages
  }

  /**
   * The calculated evaluation range representing active visible rendering elements.
   * @type {(number | '...')[]}
   */
  const pages = getPages()

  return (
    <div className="pagination">

      {/* Previous */}
      <button
        className="pagination-btn pagination-arrow"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <IoIosArrowBack size={12} />
      </button>

      {/* Pages */}
      {pages.map((page, index) =>
        page === '...' ? (
          <span key={`dots-${index}`} className="pagination-dots">...</span>
        ) : (
          <button
            key={page}
            className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        className="pagination-btn pagination-arrow"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <IoIosArrowForward  size={12} />
      </button>

    </div>
  )
}

export default Pagination