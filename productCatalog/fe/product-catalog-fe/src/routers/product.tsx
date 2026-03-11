import { Route, Routes } from 'react-router-dom'
import NotFound from '../pages/errors/not_found.js'
import ProductList from '../pages/products/product_list.js'
import ProductDetail from '../pages/products/product_detail.js'

export default function ProductRouter() {
    return (
        <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/:id" element={<ProductDetail />} />

            <Route path="/*" element={<NotFound />} />
        </Routes>
    )
}
