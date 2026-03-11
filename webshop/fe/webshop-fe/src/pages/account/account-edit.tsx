import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getCustomer, updateCustomer } from "../../services/customer.js"
import { TCustomer } from "../../types/customer.js"

export default function AccountEdit() {
    const [customer, setCustomer] = useState<Partial<TCustomer>>({})
    const [message, setMessage] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        getCustomer()
            .then(res => setCustomer(res))
            .catch(err => console.log("error", err))
    }, [])

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value, dataset } = event.target
        if (dataset.section === "address") {
            setCustomer({
                ...customer,
                // @ts-ignore
                address: { ...(customer.address || {}), [name]: value }
            })

        } else if (dataset.section === "creditCard") {
            setCustomer({
                ...customer,
                // @ts-ignore
                creditCard: { ...(customer.creditCard || {}), [name]: value }
            })

        } else {
            setCustomer({ ...customer, [name]: value })
        }
    }

    function handleUpdateClick() {
        updateCustomer(customer)
            .then(res => {
                setCustomer(res)
                setMessage("Account updated successfully!")
                navigate("/account") // go back to view page
            })
            .catch(() => setMessage("Update failed."))
    }

    function handleCancel() {
        navigate("/account") // navigate back without saving
    }

    return (
        <div style={styles.container}>
            <h1>Edit Account</h1>
            {message && <div style={styles.message}>{message}</div>}

            <div style={styles.card}>
                <h2>Personal Info</h2>
                <input placeholder="Username" value={customer.username || ""} name="username" onChange={handleChange} style={styles.input} />
                <input placeholder="Name" value={customer.name || ""} name="name" onChange={handleChange} style={styles.input} />
                <input placeholder="Email" value={customer.email || ""} name="email" onChange={handleChange} style={styles.input} />

                <h2>Address</h2>
                <input placeholder="Line 1" value={customer.address?.line1 || ""} name="line1" data-section="address" onChange={handleChange} style={styles.input} />
                <input placeholder="Line 2" value={customer.address?.line2 || ""} name="line2" data-section="address" onChange={handleChange} style={styles.input} />
                <input placeholder="City" value={customer.address?.city || ""} name="city" data-section="address" onChange={handleChange} style={styles.input} />
                <input placeholder="State" value={customer.address?.state || ""} name="state" data-section="address" onChange={handleChange} style={styles.input} />
                <input placeholder="Post Code" value={customer.address?.postCode || ""} name="postCode" data-section="address" onChange={handleChange} style={styles.input} />
                <input placeholder="Country" value={customer.address?.country || ""} name="country" data-section="address" onChange={handleChange} style={styles.input} />

                <h2>Credit Card</h2>
                <input placeholder="Card Number" value={customer.creditCard?.cardNumber || ""} name="cardNumber" data-section="creditCard" onChange={handleChange} style={styles.input} />
                <input placeholder="Security Code" value={customer.creditCard?.securityCode || ""} name="securityCode" data-section="creditCard" onChange={handleChange} style={styles.input} />
                <input placeholder="Card Holder Name" value={customer.creditCard?.cardHolderName || ""} name="cardHolderName" data-section="creditCard" onChange={handleChange} style={styles.input} />
                <input placeholder="Exp Month" value={customer.creditCard?.expMonth || ""} name="expMonth" data-section="creditCard" onChange={handleChange} style={styles.input} />
                <input placeholder="Exp Year" value={customer.creditCard?.expYear || ""} name="expYear" data-section="creditCard" onChange={handleChange} style={styles.input} />

                <div style={styles.buttonContainer}>
                    <button style={{ ...styles.button, ...styles.cancel }} onClick={handleCancel}>
                        Cancel
                    </button>
                    <button style={{ ...styles.button, ...styles.save }} onClick={handleUpdateClick}>
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    )
}

const styles: { [key: string]: React.CSSProperties } = {
    container: { maxWidth: 800, margin: "40px auto", padding: 20, fontFamily: "Arial, sans-serif" },
    card: { border: "1px solid #ccc", padding: 20, borderRadius: 6, },
    input: { width: "100%", padding: 10, marginBottom: 12, borderRadius: 5, border: "1px solid #ccc" },
    buttonContainer: { display: "flex", justifyContent: "space-between", marginTop: 10 },
    button: { padding: "12px 20px", borderRadius: 5, border: "none", fontWeight: "bold", cursor: "pointer" },
    save: { backgroundColor: "#1890ff", color: "#fff" },
    cancel: { backgroundColor: "#dc3545", color: "#fff" },
    message: { color: "#28a745", fontWeight: "bold", marginBottom: 15 }
}