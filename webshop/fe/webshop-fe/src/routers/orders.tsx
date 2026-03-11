import { Route, Routes } from 'react-router-dom'
import NotFound from '../pages/errors/not_found.js'
import OrderDetails from '../pages/orders/order_details.js'
import OrderList from '../pages/orders/order_list.js'

export default function OrderRouter() {
    return (
        <Routes>
            <Route path="/" element={<OrderList />} />
            <Route path="/:id" element={<OrderDetails />} />

            <Route path="/*" element={<NotFound />} />
        </Routes>
    )
}
