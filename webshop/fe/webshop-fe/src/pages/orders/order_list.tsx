import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listOrders } from '../../services/order.js'
import { TOrder } from '../../types/order.js'

export default function OrderList() {
    const [orders, setOrders] = useState<TOrder[]>([])

    useEffect(() => {
        listOrders()
            .then(res => setOrders(res))
            .catch(err => console.log('error', err))
    }, [])

    return (
        <div style={styles.container}>
            <h1>Orders</h1>
            {orders.length === 0 ? (
                <p style={styles.empty}>No orders.</p>
            ) : (
                <div style={styles.orderList}>
                    {orders.map(order => (
                        <OrderCard key={order.id} order={order} />
                    ))}
                </div>
            )}
        </div>
    )
}

function OrderCard({ order }: { order: TOrder }) {
    return (
        <div style={styles.card}>
            <div style={styles.info}>
                <p><strong>Order ID:</strong> {order.id}</p>
                {order.date && <p><strong>Date:</strong> {new Date(order.date).toLocaleDateString()}</p>}
                {order.totalPrice && <p><strong>Total:</strong> ${order.totalPrice.toFixed(2)}</p>}
            </div>
            <Link to={`${order.id}`} style={styles.link}>
                <button style={styles.button}>Details</button>
            </Link>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: { maxWidth: 800, margin: '40px auto', padding: 20, fontFamily: 'Arial, sans-serif' },
    empty: { textAlign: 'center', color: '#555', fontSize: 16 },
    orderList: { display: 'flex', flexDirection: 'column', gap: 16 },
    card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #ccc', borderRadius: 8, padding: 16, },
    info: { display: 'flex', flexDirection: 'column', gap: 4 },
    button: { padding: '8px 16px', borderRadius: 5, border: 'none', backgroundColor: '#1890ff', color: '#fff', fontWeight: 'bold', cursor: 'pointer' },
    link: { textDecoration: 'none' }
}