import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { selectCustomerId } from '../../redux/authentication/authentication-selectors.js'
import { addItemToCart } from '../../redux/cart/cart-slice.js'
import { listProducts } from '../../services/product.js'
import { TProduct } from '../../types/product.js'

export default function ProductList() {
    const [products, setProducts] = useState<TProduct[]>([])

    useEffect(() => {
        listProducts()
            .then(res => setProducts(res))
            .catch(err => console.log('error', err))
    }, [])

    return (
        <div style={styles.container}>
            <h1>Products</h1>
            <p>
                <Link to={`/account`}>
                    <button style={styles.button}>Account</button>
                </Link>
                <Link to={`/search`}>
                    <button style={styles.button}>Search</button>
                </Link>
                <Link to={`/cart`}>
                    <button style={styles.button}>Cart</button>
                </Link>
            </p>
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}

export function ProductCard({ product }: { product: TProduct }) {
    const dispatch = useDispatch()
    const customerId = useSelector(selectCustomerId)

    function handleAddClick() {
        if (!product.stock || product.stock <= 0) return

        dispatch(addItemToCart({ customerId, product, quantity: 1 }))
    }

    return (
        <div style={styles.card}>
            <h3 style={styles.name}>{product.name}</h3>
            <p style={styles.stock}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
            <p style={styles.price}>${product.price.toFixed(2)}</p>
            <div style={styles.buttonContainer}>
                <Link to={`${product.id}`}>
                    <button style={{ ...styles.button, ...styles.detail }}>Detail</button>
                </Link>
                <button
                    style={{ ...styles.button, ...styles.add, opacity: product.stock > 0 ? 1 : 0.5, cursor: product.stock > 0 ? 'pointer' : 'not-allowed' }}
                    onClick={handleAddClick}
                    disabled={product.stock <= 0}
                >
                    Add
                </button>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '20px',
        padding: '20px'
    },
    card: {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    },
    name: { margin: '0 0 8px 0', fontSize: '18px' },
    stock: { margin: '0 0 8px 0', color: '#555' },
    price: { margin: '0 0 16px 0', fontWeight: 'bold', fontSize: '16px' },
    buttonContainer: { display: 'flex', justifyContent: 'space-between', marginTop: 'auto' },
    button: {
        padding: '8px 12px',
        borderRadius: '6px',
        border: 'none',
        fontWeight: 'bold',
        cursor: 'pointer'
    },
    detail: { backgroundColor: '#f0f0f0', color: '#333' },
    add: { backgroundColor: '#1890ff', color: '#fff' }
}