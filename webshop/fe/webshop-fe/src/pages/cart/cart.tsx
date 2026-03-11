import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { selectCustomerId } from '../../redux/authentication/authentication-selectors.js'
import { selectCart, selectCartTotalPrice } from '../../redux/cart/cart-selectors.js'
import { clearCart, removeItemFromCart, updateQuantityInCart } from '../../redux/cart/cart-slice.js'
import { listProductsByIds } from '../../services/product.js'
import { TCartItem } from '../../types/cart-item.js'
import { TCart } from '../../types/cart.js'

export default function Cart() {
    const customerId = useSelector(selectCustomerId)
    const storeCart = useSelector(selectCart)
    const totalPrice = useSelector(selectCartTotalPrice)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [cart, setCart] = useState<Partial<TCart>>(storeCart)

    useEffect(() => {
        if (!storeCart?.items) return

        const ids = storeCart.items.map((item: TCartItem) => item.productId).join(',')

        listProductsByIds(ids)
            .then(res => {
                const cartItems: TCartItem[] = res.map(prod => {
                    const existItem = storeCart.items?.find(i => i.productId === prod.id)
                    return existItem ? { ...existItem, product: prod } : null
                }).filter(Boolean) as TCartItem[]

                setCart({ ...storeCart, items: cartItems })
            })
            .catch(err => console.log('error', err))
    }, [storeCart])

    function handleItemRemoved(productId: string) {
        dispatch(removeItemFromCart({ customerId, productId }))
        setCart({ ...cart, items: cart.items?.filter(item => item.productId !== productId) })
    }

    function handleQuantityUpdated(productId: string, quantity: number) {
        dispatch(updateQuantityInCart({ customerId, productId, quantity }))
        setCart({
            ...cart,
            items: cart.items?.map(item => item.productId !== productId ? item : { ...item, quantity })
        })
    }

    function handleCheckoutClick() { navigate('/checkout') }
    function handleClearClick() { dispatch(clearCart({ customerId })); setCart({ ...cart, items: [] }) }

    return (
        <div style={styles.container}>
            <h1>Cart</h1>

            {cart.items?.length === 0 ? (
                <>
                    <p style={styles.empty}>Cart is empty.</p>
                    <button
                        style={{ ...styles.button, ...styles.continue }}
                        onClick={() => navigate('/products')}
                    >
                        Shop
                    </button>
                </>

            ) : (
                <>
                    <div style={styles.itemsContainer}>
                        {cart.items?.map(item => (
                            <CartItem
                                key={item.productId}
                                item={item}
                                onItemRemoved={handleItemRemoved}
                                onQuantityUpdated={handleQuantityUpdated}
                            />
                        ))}
                    </div>

                    <div style={styles.summary}>
                        <p style={styles.total}>Total: ${totalPrice.toFixed(2)}</p>
                        <div style={styles.actions}>
                            <button
                                style={{ ...styles.button, ...styles.continue }}
                                onClick={() => navigate('/products')}
                            >
                                Continue Shopping
                            </button>
                            <button
                                style={{ ...styles.button, ...styles.checkout }}
                                onClick={handleCheckoutClick}
                            >
                                Checkout
                            </button>
                            <button
                                style={{ ...styles.button, ...styles.clear }}
                                onClick={handleClearClick}
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

function CartItem({
    item,
    onItemRemoved,
    onQuantityUpdated,
}: {
    item: TCartItem
    onItemRemoved: (productId: string) => void
    onQuantityUpdated: (productId: string, quantity: number) => void
}) {
    function handleRemove() { onItemRemoved(item.productId) }
    function handleQuantityChange(event: React.ChangeEvent<HTMLInputElement>) {
        const val = Math.max(1, Number(event.target.value) || 1)
        onQuantityUpdated(item.productId, val)
    }

    const unitPrice = item.product?.price || 0
    const totalPrice = unitPrice * item.quantity

    return (
        <div style={styles.card}>
            <div style={styles.info}>
                <h3 style={styles.name}>{item.product?.name}</h3>
            </div>
            <div>
                <p style={styles.price}>Unit: ${unitPrice.toFixed(2)}</p>
                <p style={styles.totalPrice}>Total: ${totalPrice.toFixed(2)}</p>
            </div>
            <div style={styles.controls}>
                <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={handleQuantityChange}
                    style={styles.quantityInput}
                />
                <button style={styles.removeButton} onClick={handleRemove}>Remove</button>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: { maxWidth: 800, margin: '40px auto', padding: 20, fontFamily: 'Arial, sans-serif' },
    empty: { textAlign: 'center', color: '#555', fontSize: 16 },
    itemsContainer: { display: 'flex', flexDirection: 'column', gap: 15 },
    card: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #ccc', borderRadius: 8, padding: 16, },
    info: {},
    name: { margin: 0, fontSize: 18 },
    price: { margin: '4px 0', fontWeight: 'bold' },
    totalPrice: { margin: '4px 0', fontWeight: 'bold', color: '#555' },
    controls: { display: 'flex', gap: 10, alignItems: 'center' },
    quantityInput: { width: 60, padding: 6, borderRadius: 5, border: '1px solid #ccc' },
    removeButton: { padding: '6px 12px', borderRadius: 5, border: 'none', backgroundColor: '#dc3545', color: '#fff', cursor: 'pointer' },
    summary: { marginTop: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' },
    total: { fontSize: 18, fontWeight: 'bold' },
    actions: { display: 'flex', gap: 10 },
    button: { padding: '10px 16px', borderRadius: 5, border: 'none', fontWeight: 'bold', cursor: 'pointer' },
    continue: { backgroundColor: '#28a745', color: '#fff' },
    checkout: { backgroundColor: '#1890ff', color: '#fff' },
    clear: { backgroundColor: '#dc3545', color: '#fff' }
}