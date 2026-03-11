import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { selectCustomerId } from '../../redux/authentication/authentication-selectors.js'
import { addItemToCart } from '../../redux/cart/cart-slice.js'
import { getProductById } from '../../services/product.js'
import { TProduct } from '../../types/product.js'

export default function ProductDetail() {
    const { id = '' } = useParams()
    const [product, setProduct] = useState<Partial<TProduct>>({})
    const [quantity, setQuantity] = useState(1)
    const dispatch = useDispatch()
    const customerId = useSelector(selectCustomerId)

    useEffect(() => {
        if (!id) return
        getProductById(id)
            .then(res => setProduct(res))
            .catch(err => console.log('error', err))
    }, [id])

    function handleQuantityChange(event: React.ChangeEvent<HTMLInputElement>) {
        const value = Math.max(1, Math.min(product.stock || 1, Number(event.target.value)))
        setQuantity(isNaN(value) ? 1 : value)
    }

    function handleAddClick() {
        if (!product.stock || product.stock <= 0) return
        dispatch(
            addItemToCart({
                customerId,
                // @ts-ignore
                product,
                quantity
            }))
    }

    return (
        <div style={styles.container}>
            <h1>Details</h1>
            <p>
                <Link to={`/products`}>
                    <button style={styles.button}>Products</button>
                </Link>
            </p>
            <div style={styles.card}>
                <h2 style={styles.name}>{product.name}</h2>

                {
                    product.categories &&
                    product.categories?.length > 0 &&
                    (
                        <div style={styles.categoryContainer}>
                            {product.categories.map((cat, idx) => (
                                <span key={idx} style={styles.category}>{cat}</span>
                            ))}
                        </div>
                    )
                }

                {product.description && <p style={styles.description}>{product.description}</p>}

                <p style={styles.stock}>
                    {(product.stock || 0) > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </p>
                <p style={styles.price}>${product.price?.toFixed(2)}</p>

                <div style={styles.actionContainer}>
                    <input
                        type="number"
                        min={1}
                        max={product.stock || 1}
                        value={quantity}
                        onChange={handleQuantityChange}
                        style={styles.quantityInput}
                        disabled={!(product.stock && product.stock > 0)}
                    />
                    <button
                        onClick={handleAddClick}
                        disabled={!(product.stock && product.stock > 0)}
                        style={{
                            ...styles.addButton,
                            opacity: product.stock && product.stock > 0 ? 1 : 0.5,
                            cursor: product.stock && product.stock > 0 ? 'pointer' : 'not-allowed'
                        }}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: { maxWidth: 500, margin: '40px auto', padding: 20, fontFamily: 'Arial, sans-serif' },
    card: { border: '1px solid #ccc', borderRadius: 8, padding: 20, boxShadow: '0 2px 6px rgba(0,0,0,0.1)' },
    name: { margin: '0 0 10px 0', fontSize: 22 },
    stock: { margin: '0 0 10px 0', color: '#555' },
    description: { marginBottom: 16, },
    categoryContainer: { marginBottom: 16 },
    category: { display: 'inline-block', backgroundColor: '#f0f0f0', padding: '4px 8px', borderRadius: 4, marginRight: 6, fontSize: 12, color: '#333' },
    price: { margin: '0 0 20px 0', fontWeight: 'bold', fontSize: 18 },
    actionContainer: { display: 'flex', gap: 10, alignItems: 'center' },
    quantityInput: { width: 60, padding: 8, borderRadius: 5, border: '1px solid #ccc' },
    addButton: { padding: '10px 20px', borderRadius: 5, border: 'none', backgroundColor: '#1890ff', color: '#fff', fontWeight: 'bold' }
}