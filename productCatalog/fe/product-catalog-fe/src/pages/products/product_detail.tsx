import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { createProduct, deleteProduct, getProductById, updateProduct, uploadProductDocument } from '../../services/product.js'
import { TProduct } from '../../types/product.js'

export default function ProductDetail() {
    const { id = '' } = useParams()
    const [isAdd, setIsAdd] = useState(false)
    const [isEdit, setIsEdit] = useState(false)

    const [product, setProduct] = useState<Partial<TProduct>>({})
    const [categoriesText, setCategoriesText] = useState("");

    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [uploadMessage, setUploadMessage] = useState('');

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
                setProduct(res)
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

    function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
        if (event.target.files && event.target.files[0]) {
            setPdfFile(event.target.files[0]);
            setUploadMessage('');
        }
    }

    async function handleUploadPdf() {
        if (!pdfFile) {
            setUploadMessage('Please select a PDF first.');
            return;
        }

        const formData = new FormData();
        formData.append('file', pdfFile);

        uploadProductDocument(id, formData)
            .then(() => setUploadMessage('Upload successful!'))
            .catch(() => setUploadMessage('Upload failed.'))
    }

    return (
        <>
            <div>
                ID
                <input
                    id="id"
                    disabled
                    defaultValue={product.id}
                />
            </div>
            <div>
                Name
                <input
                    id="name"
                    value={product.name}
                    name="name"
                    onChange={handleDetailFormChange}
                />
            </div>
            <div>
                Stock
                <input
                    id="stock"
                    value={product.stock}
                    name="stock"
                    onChange={handleDetailFormChange}
                />
            </div>
            <div>
                Price
                <input
                    id="price"
                    value={product.price}
                    name="price"
                    onChange={handleDetailFormChange}
                />
            </div>
            <div>
                Description
                <div>
                    <textarea
                        id="description"
                        rows={5}
                        value={product.description}
                        name="description"
                        onChange={handleDetailFormChange}
                    />
                </div>
            </div>
            <div>
                Categories
                <div>
                    <textarea
                        id="categories"
                        placeholder="Enter categories, one per line"
                        value={categoriesText}
                        onChange={(e) => setCategoriesText(e.target.value)}
                        rows={5}
                    />
                </div>
            </div>

            <div>
                <input type="file" accept="application/pdf" onChange={handleFileChange} />
                <button onClick={handleUploadPdf}>Upload PDF</button>
                {uploadMessage && <p>{uploadMessage}</p>}
            </div>

            <div>
                {
                    isAdd &&
                    <button
                        id='addBtn'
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
                            id='deleteBtn'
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
