import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { removeAuthentication } from "../../redux/authentication/authentication-slice.js"
import { selectCart } from "../../redux/cart/cart-selectors.js"
import { getCustomer } from "../../services/customer.js"
import { listOrders } from "../../services/order.js"
import { TCustomer } from "../../types/customer.js"
import { TOrder } from "../../types/order.js"

export default function AccountView() {
    const [customer, setCustomer] = useState<Partial<TCustomer>>({})
    const [orders, setOrders] = useState<TOrder[]>([])
    const navigate = useNavigate()
    const cart = useSelector(selectCart)
    const dispatch = useDispatch()

    useEffect(() => {
        getCustomer()
            .then(res => setCustomer(res))
            .catch(err => console.log("error", err))

        listOrders().then(setOrders).catch(console.error)
    }, [])

    function handleLogoutClick(event: any) {
        if (event) { event.preventDefault() }

        dispatch(removeAuthentication())
        navigate('/login')
    }

    return (
        <div style={styles.container}>
            <h2>Account</h2>
            <div style={styles.row}>
                {/* Left column: account info */}
                <div style={styles.column}>
                    <div style={styles.section}>
                        <h3>Account Info</h3>
                        <div><strong>Username:</strong> {customer.username}</div>
                        <div><strong>Name:</strong> {customer.name}</div>
                        <div><strong>Email:</strong> {customer.email}</div>
                    </div>

                    <div style={styles.section}>
                        <h3>Address</h3>
                        <div>Line 1: {customer.address?.line1}</div>
                        <div>Line 2: {customer.address?.line2}</div>
                        <div>City: {customer.address?.city}</div>
                        <div>State: {customer.address?.state}</div>
                        <div>Post Code: {customer.address?.postCode}</div>
                        <div>Country: {customer.address?.country}</div>
                    </div>

                    <div style={styles.section}>
                        <h3>Credit Card</h3>
                        <div>Card Number: {customer.creditCard ? `**** **** **** ${customer.creditCard.last4}` : ""}</div>
                        <div>Card Holder: {customer.creditCard?.cardHolderName}</div>
                        <div>Expiration: {customer.creditCard?.expMonth}/{customer.creditCard?.expYear}</div>
                    </div>

                    <div style={styles.actions}>
                        <button
                            style={styles.button}
                            onClick={() => navigate("/account/edit")}
                        >
                            Edit Account
                        </button>
                        <button
                            style={styles.button}
                            onClick={handleLogoutClick}
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Right column: cart preview & recent orders */}
                <div style={styles.column}>
                    <div style={styles.section}>
                        <h3>Cart</h3>
                        {cart.items?.length ? cart.items.slice(0, 3).map((item, idx) => (
                            <div key={idx} style={styles.itemRow}>
                                <div>{item.product?.name}</div>
                                <div>{item.quantity} × ${item.product?.price?.toFixed(2)}</div>
                            </div>
                        )) : <div>Cart is empty</div>}
                    </div>

                    <div style={styles.section}>
                        <h3>Orders</h3>
                        {orders.length ? orders.slice(0, 3).map((order, idx) => (
                            <div key={idx} style={styles.itemRow}>
                                <div>Order {order.id}</div>
                                <div>${order.totalPrice?.toFixed(2)}</div>
                            </div>
                        )) : <div>No orders yet</div>}
                    </div>

                    <div style={styles.actions}>
                        <button style={styles.button} onClick={() => navigate("/products")}>Shop</button>
                        <button style={styles.button} onClick={() => navigate("/orders")}>Orders</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: { maxWidth: 1200, width: "95%", margin: "40px auto", padding: 20, fontFamily: "Arial, sans-serif", border: "1px solid #ccc", borderRadius: 8 },
    row: { display: "flex", gap: 30 },
    column: { flex: 1 },
    section: { marginBottom: 25, padding: 15, borderRadius: 8, border: "1px solid #ddd" },
    actions: { display: "flex", gap: 15, marginTop: 15, flexWrap: "wrap" },
    button: { padding: "10px 25px", fontSize: 14, borderRadius: 5, border: "none", backgroundColor: "#1890ff", color: "#fff", cursor: "pointer" },
    itemRow: { display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" }
}
