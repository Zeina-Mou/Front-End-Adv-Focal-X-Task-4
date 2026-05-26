import { useRef } from 'react'
import uploadIcon from '../../assets/icons/Upload-icon.svg'
import './ImageUpload.css'

/**
 * Props for the {@link ImageUpload} component.
 * * @interface Props
 * @property {string | null} preview - The image source URL or base64 string to display as a preview, or null if no image is selected.
 * @property {(file: File) => void} onChange - Callback function triggered when a valid image file is selected by the user.
 */
interface Props {
  preview: string | null
  onChange: (file: File) => void
}

/**
 * ImageUpload Component
 * * Provides a clean, custom UI wrapper for a hidden file input field, allowing users to 
 * click an interactive container to select and upload an image file. It manages live picture 
 * previewing and triggers an image picker dialog seamlessly.
 * * ### Behavioral Highlights:
 * - **Hidden Trigger Mechanics:** Utilizes a React `useRef` pointing to a natively hidden `<input type="file" />` element, programmatically forcing a browser `.click()` when the container wrapper is pressed.
 * - **File Verification:** Intercepts standard change events, isolates the initial file node array pointer `[0]`, and pipes valid entries upwards through the declared `onChange` handler.
 * - **Adaptive State UI:** Switches views conditionally between a default upload placeholder graphic and the updated real-time preview image.
 * - **Image Fallback:** Hooks into standard image runtime error callbacks (`onError`) to swap broken external preview links with a uniform local fallback resource (`/default-product.png`).
 * * @component
 * @param {Props} props - The properties passed to the component.
 * @returns {JSX.Element} The rendered ImageUpload interface wrapper.
 * * @example
 * const [imgPreview, setImgPreview] = useState(null);
 * const handleFileChange = (file) => uploadToServerOrState(file);
 * * return <ImageUpload preview={imgPreview} onChange={handleFileChange} />
 */
const ImageUpload = ({ preview, onChange }: Props) => {
  /**
   * Reference pointer anchoring the DOM node of the hidden native file input.
   * Used to trigger file selection programmatically without displaying standard input fields.
   * @type {React.RefObject<HTMLInputElement | null>}
   */
  const inputRef = useRef<HTMLInputElement>(null)

  /**
   * Handles click events on the main outer wrapper container.
   * Proxies the interaction down to trigger the file browser window via the input reference pointer.
   * @function handleClick
   * @returns {void}
   */
  const handleClick = () => {
    inputRef.current?.click()
  }

  /**
   * Evaluates change operations fired directly from the hidden native file element.
   * extracts the raw file data structure, and communicates it to parent handlers.
   * @function handleChange
   * @param {React.ChangeEvent<HTMLInputElement>} e - The native DOM event object produced by the hidden input item.
   * @returns {void}
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onChange(file)
    }
  }

  return (
    <div className="image-upload-wrapper" onClick={handleClick}>
      {preview ? (
        <img
          src={preview}
          alt="preview"
          className="image-upload-preview"
          onError={(e) => { e.currentTarget.src = '/default-product.png' }}
        />
      ) : (
        <div className="image-upload-placeholder">
          <img src={uploadIcon} alt="upload" className="image-upload-icon" />
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleChange}
      />
    </div>
  )
}

export default ImageUpload