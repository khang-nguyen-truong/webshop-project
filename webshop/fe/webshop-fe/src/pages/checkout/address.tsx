import { useState } from "react"
import { TAddress } from "../../types/address.js"

export default function CheckoutAddress(
    {
        address,
        onNext,
    }: {
        address: TAddress | undefined,
        onNext: (submitAddress: TAddress) => void,
    }) {
    const [addressDetails, setAddressDetails] = useState<Partial<TAddress>>(address || {})

    function handleAddressFormChange(event: any) {
        if (event) { event.preventDefault() }

        const name = event.target.name
        const value = event.target.value

        setAddressDetails({
            ...addressDetails,
            [name]: value,
        })
    }

    function handleNextClick(event: any) {
        if (event) { event.preventDefault() }
        // @ts-ignore
        onNext?.(addressDetails)
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Shipping Address</h2>
            <div style={styles.formGrid}>
                <label style={styles.label}>
                    Line 1
                    <input
                        style={styles.input}
                        value={addressDetails.line1 || ''}
                        name="line1"
                        onChange={handleAddressFormChange}
                    />
                </label>
                <label style={styles.label}>
                    Line 2
                    <input
                        style={styles.input}
                        value={addressDetails.line2 || ''}
                        name="line2"
                        onChange={handleAddressFormChange}
                    />
                </label>
                <label style={styles.label}>
                    City
                    <input
                        style={styles.input}
                        value={addressDetails.city || ''}
                        name="city"
                        onChange={handleAddressFormChange}
                    />
                </label>
                <label style={styles.label}>
                    State
                    <input
                        style={styles.input}
                        value={addressDetails.state || ''}
                        name="state"
                        onChange={handleAddressFormChange}
                    />
                </label>
                <label style={styles.label}>
                    Post Code
                    <input
                        style={styles.input}
                        value={addressDetails.postCode || ''}
                        name="postCode"
                        onChange={handleAddressFormChange}
                    />
                </label>
                <label style={styles.label}>
                    Country
                    <input
                        style={styles.input}
                        value={addressDetails.country || ''}
                        name="country"
                        onChange={handleAddressFormChange}
                    />
                </label>
            </div>

            <div style={styles.actions}>
                <button style={styles.nextButton} onClick={handleNextClick}>
                    Next
                </button>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        maxWidth: 600,
        margin: "40px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
        border: "1px solid #ccc",
        borderRadius: 8,
    },
    title: { marginBottom: 20, textAlign: "center" },
    formGrid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 16
    },
    label: {
        display: "flex",
        flexDirection: "column",
        fontSize: 14,
        fontWeight: 500
    },
    input: {
        padding: 8,
        marginTop: 4,
        borderRadius: 5,
        border: "1px solid #ccc",
        fontSize: 14
    },
    actions: {
        marginTop: 20,
        textAlign: "center"
    },
    nextButton: {
        padding: "10px 20px",
        fontSize: 16,
        borderRadius: 5,
        border: "none",
        backgroundColor: "#1890ff",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer"
    }
}