import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { selectCartTotalPrice } from "../../redux/cart/cart-selectors.js"
import { placeOrder } from "../../services/order.js"
import { TOrder } from "../../types/order.js"

export default function CheckoutSummary(
    {
        order
    }: {
        order: Partial<TOrder>
    }
) {
    const navigate = useNavigate()

    function handlePlaceClick(event: any) {
        if (event) event.preventDefault()

        placeOrder(order)
            .then((res) => {
                console.log(res)
                navigate(`/orders`)
            })
            .catch((error) => {
                console.log('error', error)
            })
    }


    const totalPrice = useSelector(selectCartTotalPrice)

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Order Summary</h2>

            <div style={styles.row}>
                {/* Left column: Products */}
                <div style={styles.column}>
                    <div style={styles.section}>
                        <h3 style={styles.sectionTitle}>Products</h3>
                        {order.details?.map((detail, index) => (
                            <div key={index} style={styles.productRow}>
                                <div>{detail.name}</div>
                                <div>
                                    ${detail.price?.toFixed(2)} × {detail.quantity} = ${(detail.price! * detail.quantity!).toFixed(2)}
                                </div>
                            </div>
                        ))}
                        <div style={styles.total}>
                            Total: ${totalPrice.toFixed(2)}
                        </div>
                    </div>
                </div>

                {/* Right column: Address, Credit Card, Shipping */}
                <div style={styles.column}>
                    <div style={styles.section}>
                        <h3 style={styles.sectionTitle}>Address</h3>
                        <div>Line 1: {order.address?.line1}</div>
                        <div>Line 2: {order.address?.line2}</div>
                        <div>City: {order.address?.city}</div>
                        <div>State: {order.address?.state}</div>
                        <div>Post Code: {order.address?.postCode}</div>
                        <div>Country: {order.address?.country}</div>
                    </div>

                    <div style={styles.section}>
                        <h3 style={styles.sectionTitle}>Credit Card</h3>
                        <div>
                            Card Number: {
                                order.creditCard?.last4
                                    ? `**** **** **** ${order.creditCard.last4}`
                                    : (order.creditCard?.cardNumber?.slice(-4) || "")
                            }
                        </div>
                        <div>Card Holder: {order.creditCard?.cardHolderName}</div>
                        <div>Expiration: {order.creditCard?.expMonth}/{order.creditCard?.expYear}</div>
                    </div>

                    <div style={styles.section}>
                        <h3 style={styles.sectionTitle}>Shipping</h3>
                        <div>Company: {order.shippingCompany}</div>
                    </div>
                </div>
            </div>

            <div style={styles.actions}>
                <button style={styles.placeButton} onClick={handlePlaceClick}>Place Order</button>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        maxWidth: 1200,
        width: "95%",
        margin: "40px auto",
        padding: 30,
        fontFamily: "Arial, sans-serif",
        border: "1px solid #ccc",
        borderRadius: 10
    },
    title: { textAlign: "center", marginBottom: 25 },
    row: { display: "flex", gap: 30 },
    column: { flex: 1 },
    section: {
        marginBottom: 25,
        padding: 15,
        borderRadius: 8,
        border: "1px solid #ddd",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
    },
    sectionTitle: { marginTop: 0, marginBottom: 12, fontSize: 16, borderBottom: "1px solid #ccc", paddingBottom: 4 },
    productRow: { display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee" },
    total: { marginTop: 10, fontWeight: "bold", textAlign: "right" },
    actions: { textAlign: "center", marginTop: 40 },
    placeButton: { padding: "12px 35px", fontSize: 16, borderRadius: 5, border: "none", backgroundColor: "#1890ff", color: "#fff", cursor: "pointer", fontWeight: "bold" }
}