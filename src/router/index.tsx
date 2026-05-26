import { createBrowserRouter, Navigate } from 'react-router-dom'
import Dashboard from '../components/layout/DashboardLayout'
import SignIn from "../pages/SignIn"
import SignUp from '../pages/SignUp'
import Products from '../pages/Products'
import AddProducts from '../pages/AddProduct'
import ShowProduct from '../pages/ShowProduct'
import EditProducts from '../pages/EditProduct'
import ProtectedRoute from './ProtectedRoute'

const router = createBrowserRouter([

  {
    path: '/signin',
    element: <SignIn />
  },
  {
    path: '/signup',
    element: <SignUp />
  },


  {
    element: <ProtectedRoute />,      
    children: [
      {
        element: <Dashboard />,    
        children: [
          {
            path: '/',
            element: <Navigate to="/products" replace />
          },
          {
            path: '/products',
            element: <Products />
          },
          {
            path: '/products/add',
            element: <AddProducts />
          },
          {
            path: '/products/:id',
            element: <ShowProduct />
          },
          {
            path: '/products/:id/edit',
            element: <EditProducts />
          }
        ]
      }
    ]
  },

  {
    path: '*',
    element: <Navigate to="/products" replace />
  }
])

export default router