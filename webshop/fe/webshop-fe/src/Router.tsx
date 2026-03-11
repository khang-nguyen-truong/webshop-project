import { Route, Routes } from 'react-router-dom'
import Cart from './pages/cart/cart.js'
import NotFound from './pages/errors/not_found.js'
import Login from './pages/login/login.js'
import Search from './pages/search/search.js'
import AccountRouter from './routers/account.js'
import AuthenticatedRoute from './routers/authentication.js'
import CheckoutRouter from './routers/checkout.js'
import OrderRouter from './routers/orders.js'
import ProductRouter from './routers/product.js'

export default function Router() {

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<AuthenticatedRoute />}>
        <Route path="/account/*" element={<AccountRouter />} />
        <Route path="/products/*" element={<ProductRouter />} />
        <Route path="/orders/*" element={<OrderRouter />} />
        <Route path="/checkout/*" element={<CheckoutRouter />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<Search />} />


        <Route path="/*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
