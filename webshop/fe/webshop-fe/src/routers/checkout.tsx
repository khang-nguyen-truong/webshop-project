import { Route, Routes } from 'react-router-dom'
import Checkout from '../pages/checkout/checkout.js'
import NotFound from '../pages/errors/not_found.js'

export default function CheckoutRouter() {
    return (
        <Routes>
            <Route path="/" element={<Checkout />} />

            <Route path="/*" element={<NotFound />} />
        </Routes>
    )
}
