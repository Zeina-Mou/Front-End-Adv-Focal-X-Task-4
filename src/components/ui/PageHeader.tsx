import { IoIosArrowBack } from "react-icons/io"
import { useNavigate } from 'react-router-dom'
import './PageHeader.css'

interface PageHeaderProps {
  title: string
}

const PageHeader = ({ title }: PageHeaderProps) => {
  const navigate = useNavigate()

  return (
    <>
      {/* Back button — navigates to the previous route */}
      <button className="btn-back" onClick={() => navigate(-1)}>
        <IoIosArrowBack size={18} />
      </button>

      {/* Page title */}
      <h1 className="page-title">{title}</h1>
    </>
  )
}

export default PageHeader