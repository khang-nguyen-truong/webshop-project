import { Fragment, useEffect, useState } from 'react'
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
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Stock</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((prod, index) => (
                            <Fragment key={`${index}`}>
                                <ProductRow
                                    product={prod}
                                />
                            </Fragment>
                        ))
                    }
                </tbody>
            </table>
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

function ProductRow({ product }: { product: TProduct }) {

    return (
        <tr>
            <td>{product.id}</td>
            <td>{product.name}</td>
            <td>{product.stock}</td>
            <td>{product.price.toFixed(2)}</td>
            <td>
                <Link to={`${product.id}`}>
                    <button>
                        Detail
                    </button>
                </Link>
            </td>
        </tr>
    )
}