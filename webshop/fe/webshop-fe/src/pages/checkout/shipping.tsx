import { useState } from "react"

export default function CheckoutShipping(
    {
        onBack,
        onNext,
    }: {
        onBack: (submitShipping: string) => void,
        onNext: (submitShipping: string) => void,
    }
) {
    const [shippingDetails, setShippingDetails] = useState("")

    // Example shipping companies
    const shippingCompanies = [
        "FedEx",
        "UPS",
        "DHL",
        "USPS",
        "Local Courier"
    ]

    function handleShippingChange(event: any) {
        const value = event.target.value
        setShippingDetails(value)
    }

    function handleBackClick(event: any) {
        if (event) event.preventDefault()
        onBack?.(shippingDetails)
    }

    function handleNextClick(event: any) {
        if (event) event.preventDefault()
        onNext?.(shippingDetails)
    }

    return (
        <div style={styles.container}>
            <h3 style={styles.title}>Shipping</h3>

            <div style={styles.formRow}>
                <label style={styles.labelAbove}>Company</label>
                <select
                    style={styles.select}
                    value={shippingDetails}
                    onChange={handleShippingChange}
                >
                    <option hidden value="">Select a company</option>
                    {shippingCompanies.map((company, idx) => (
                        <option key={idx} value={company}>{company}</option>
                    ))}
                </select>
            </div>

            <div style={styles.actions}>
                <button style={styles.backButton} onClick={handleBackClick}>Back</button>
                <button style={styles.nextButton} onClick={handleNextClick}>Next</button>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: { maxWidth: 500, margin: "40px auto", padding: 20, fontFamily: "Arial, sans-serif", border: "1px solid #ccc", borderRadius: 8, },
    title: { marginBottom: 20, textAlign: "center" },
    formRow: { display: "flex", flexDirection: "column", marginTop: 10 },
    labelAbove: { fontSize: 14, fontWeight: 500, marginBottom: 4 },
    select: { padding: 8, borderRadius: 5, border: "1px solid #ccc", fontSize: 14 },
    actions: { marginTop: 20, display: "flex", justifyContent: "space-between" },
    nextButton: { padding: "10px 20px", fontSize: 16, borderRadius: 5, border: "none", backgroundColor: "#1890ff", color: "#fff", fontWeight: "bold", cursor: "pointer" },
    backButton: { padding: "10px 20px", fontSize: 16, borderRadius: 5, border: "none", backgroundColor: "#888", color: "#fff", fontWeight: "bold", cursor: "pointer" }
}