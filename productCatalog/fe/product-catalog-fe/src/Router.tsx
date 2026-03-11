import { useEffect } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import NotFound from './pages/errors/not_found.js'
import Login from './pages/login/login.js'
import ProductRouter from './routers/product.js'

export default function Router() {
  const navigate = useNavigate()

  useEffect(() => {
    const isLogin = sessionStorage.getItem('LOGIN') === "true"

    if (!isLogin) {
      navigate('login')
    }
  }, [])

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/products/*" element={<ProductRouter />} />

      <Route path="/*" element={<NotFound />} />
    </Routes>
  )
}
