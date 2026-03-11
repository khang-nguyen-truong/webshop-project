import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { createProduct, deleteProduct, getProductById, updateProduct } from '../../services/product.js'
import { TProduct } from '../../types/product.js'

export default function ProductDetail() {
    const { id = '' } = useParams()
    const [isAdd, setIsAdd] = useState(false)
    const [isEdit, setIsEdit] = useState(false)

    const [product, setProduct] = useState<Partial<TProduct>>({})
    const [categoriesText, setCategoriesText] = useState("");

    useEffect(() => {
        if (id == 'new') {
            setIsAdd(true)
            setIsEdit(false)
        }

        else if (!!id) {
            setIsAdd(false)
            setIsEdit(true)
        }
    }, [id])

    useEffect(() => {
        if (id && isEdit) {
            getProductById(id)
                .then((res) => {
                    setProduct(res)
                    console.log(res);

                    setCategoriesText(res.categories.join('\n'))
                })
                .catch((error) => {
                    console.log('error', error);
                })
                .finally(() => {
                    console.log('finally');
                })
        }

    }, [isAdd, isEdit])

    function handleDetailFormChange(event: any) {
        if (event) { event.preventDefault() }

        const name = event.target.name
        const value = event.target.value

        setProduct({
            ...product,
            [name]: value,
        })
    }

    function handleCreateClick(event: any) {
        if (event) { event.preventDefault() }

        const categories = categoriesText
            .split("\n")
            .map((c) => c.trim())
            .filter((c) => c.length > 0);

        createProduct({ ...product, categories })
            .then((res) => {
                console.log('success', res);
                // setProduct(res)
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })
    }

    function handleUpdateClick(event: any) {
        if (event) { event.preventDefault() }

        const categories = categoriesText
            .split("\n")
            .map((c) => c.trim())
            .filter((c) => c.length > 0);


        updateProduct(id, { ...product, categories })
            .then((res) => {
                console.log('success', res);
                setProduct(res)
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })
    }

    function handleDeleteClick(event: any) {
        if (event) { event.preventDefault() }

        deleteProduct(id)
            .then((res) => {
                console.log('success', res);
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })
    }

    return (
        <>
            <div>
                ID
                <input
                    disabled
                    defaultValue={product.id}
                />
            </div>
            <div>
                Name
                <input
                    value={product.name}
                    name="name"
                    onChange={handleDetailFormChange}
                />
            </div>
            <div>
                Stock
                <input
                    value={product.stock}
                    name="stock"
                    onChange={handleDetailFormChange}
                />
            </div>
            <div>
                Price
                <input
                    value={product.price}
                    name="price"
                    onChange={handleDetailFormChange}
                />
            </div>
            <div>
                Description
                <div>
                    <textarea
                        rows={5}
                        value={product.description}
                        name="description"
                        onChange={handleDetailFormChange}
                    />
                </div>
            </div>
            <textarea
                placeholder="Enter categories, one per line"
                value={categoriesText}
                onChange={(e) => setCategoriesText(e.target.value)}
                rows={5}
            />
            <div>
                {
                    isAdd &&
                    <button
                        onClick={handleCreateClick}
                    >
                        Create
                    </button>
                }
                {
                    isEdit &&
                    <div>
                        <button
                            onClick={handleUpdateClick}
                        >
                            Update
                        </button>
                        <button
                            onClick={handleDeleteClick}
                        >
                            Delete
                        </button>
                    </div>
                }
            </div>
        </>
    )
}
