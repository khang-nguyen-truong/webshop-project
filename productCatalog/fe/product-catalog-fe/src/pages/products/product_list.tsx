import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listProducts } from '../../services/product.js'
import { TProduct } from '../../types/product.js'

export default function ProductList() {
    const [products, setProducts] = useState<TProduct[]>([])

    useEffect(() => {
        listProducts()
            .then((res) => {
                setProducts(res)
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })
    }, [])

    return (
        <>
            <div style={styles.container}>
                <h1 id='productListTitle'>Products</h1>
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            <div>
                <Link to={`new`}>
                    <button>
                        New
                    </button>
                </Link>
            </div>
        </>
    )
}

function ProductCard({ product }: { product: TProduct }) {

    return (
        <div style={styles.card} className="productRow">
            <h3 style={styles.name} className="name">{product.name}</h3>
            <p style={styles.stock}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
            <p style={styles.price} className="price">${product.price.toFixed(2)}</p>
            <div style={styles.buttonContainer}>
                <Link to={`${product.id}`}>
                    <button style={{ ...styles.button, ...styles.detail }}>Detail</button>
                </Link>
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
}