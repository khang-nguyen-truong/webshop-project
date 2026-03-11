import { useState } from "react"
import { TCreditCard } from "../../types/credit-card.js"

export default function CheckoutCreditCard(
    {
        creditCard,
        onBack,
        onNext,
    }: {
        creditCard: TCreditCard,
        onBack?: (submitCreditCard: TCreditCard) => void,
        onNext: (submitCreditCard: TCreditCard) => void,
    }
) {
    const [cardDetails, setCardDetails] = useState<Partial<TCreditCard>>(creditCard || {})

    function handleChange(event: any) {
        const { name, value } = event.target
        setCardDetails({
            ...cardDetails,
            [name]: value
        })
    }

    function handleBackClick(event: any) {
        if (event) event.preventDefault()
        onBack?.(cardDetails as TCreditCard)
    }

    function handleNextClick(event: any) {
        if (event) event.preventDefault()
        onNext(cardDetails as TCreditCard)
    }

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Credit Card</h2>

            <div style={styles.grid}>
                {/* Left Column */}
                <div>
                    {/* Card Number */}
                    <div style={styles.formRow}>
                        <label style={styles.labelAbove}>Card Number</label>
                        <input
                            style={styles.inputFull}
                            type="text"
                            value={cardDetails.cardNumber || ""}
                            name="cardNumber"
                            onChange={handleChange}
                            placeholder={
                                creditCard?.last4
                                    ? `**** **** **** ${creditCard.last4}`
                                    : "Card Number"
                            }
                        />
                    </div>

                    {/* Card Holder */}
                    <div style={styles.formRow}>
                        <label style={styles.labelAbove}>Card Holder Name</label>
                        <input
                            style={styles.inputFull}
                            type="text"
                            value={cardDetails.cardHolderName || ""}
                            name="cardHolderName"
                            onChange={handleChange}
                            placeholder="Full Name"
                        />
                    </div>

                </div>

                {/* Right Column */}
                <div>
                    {/* Security Code */}
                    <div style={styles.formRow}>
                        <label style={styles.labelAbove}>Security Code</label>
                        <input
                            style={styles.inputFull}
                            type="text"
                            value={cardDetails.securityCode || ""}
                            name="securityCode"
                            onChange={handleChange}
                            placeholder="CVC"
                        />
                    </div>

                    {/* Expiration */}
                    <div style={styles.formRow}>
                        <label style={styles.labelAbove}>Expiration</label>
                        <div style={styles.expirationInputs}>
                            <input
                                style={styles.expirationInput}
                                value={cardDetails.expMonth || ""}
                                name="expMonth"
                                onChange={handleChange}
                                placeholder="MM"
                            />
                            <span style={styles.separator}>/</span>
                            <input
                                style={styles.expirationInput}
                                value={cardDetails.expYear || ""}
                                name="expYear"
                                onChange={handleChange}
                                placeholder="YYYY"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div style={styles.actions}>
                <button style={styles.backButton} onClick={handleBackClick}>Back</button>
                <button style={styles.nextButton} onClick={handleNextClick}>Next</button>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: {
        maxWidth: 700,
        margin: "40px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
        border: "1px solid #ccc",
        borderRadius: 8,
    },
    title: { marginBottom: 20, textAlign: "center" },
    grid: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20
    },
    formRow: { display: "flex", flexDirection: "column", marginTop: 10 },
    labelAbove: { fontSize: 14, fontWeight: 500, marginBottom: 4 },
    inputFull: { padding: 8, borderRadius: 5, border: "1px solid #ccc", fontSize: 14 },
    expirationInputs: { display: "flex", gap: 6 },
    expirationInput: { padding: 8, borderRadius: 5, border: "1px solid #ccc", width: 60, fontSize: 14, textAlign: "center" },
    separator: { fontWeight: "bold", fontSize: 16, lineHeight: "32px" },
    actions: { marginTop: 20, display: "flex", justifyContent: "space-between" },
    nextButton: {
        padding: "10px 20px",
        fontSize: 16,
        borderRadius: 5,
        border: "none",
        backgroundColor: "#1890ff",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer"
    },
    backButton: {
        padding: "10px 20px",
        fontSize: 16,
        borderRadius: 5,
        border: "none",
        backgroundColor: "#888",
        color: "#fff",
        fontWeight: "bold",
        cursor: "pointer"
    }
}