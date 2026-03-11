import { useEffect, useState } from "react"
import { getCustomer, updateCustomer } from "../../services/customer.js"
import { TCustomer } from "../../types/customer.js"

export default function Account() {
    const [customer, setCustomer] = useState<Partial<TCustomer>>({})

    useEffect(() => {
        getCustomer()
            .then((res) => {
                setCustomer(res)
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })
    }, [])

    function handleCustomerFormChange(event: any) {
        if (event) { event.preventDefault() }

        const name = event.target.name
        const value = event.target.value

        setCustomer({
            ...customer,
            [name]: value,
        })
    }

    function handleAddressFormChange(event: any) {
        if (event) { event.preventDefault() }

        const name = event.target.name
        const value = event.target.value

        const address = customer.address || {}

        setCustomer({
            ...customer,
            // @ts-ignore
            address: {
                ...address,
                [name]: value,
            },
        })
    }

    function handleCreditCardFormChange(event: any) {
        if (event) { event.preventDefault() }

        const name = event.target.name
        const value = event.target.value

        const creditCard = customer.creditCard || {}

        setCustomer({
            ...customer,
            // @ts-ignore
            creditCard: {
                ...creditCard,
                [name]: value,
            },
        })
    }

    function handleUpdateClick(event: any) {
        if (event) { event.preventDefault() }

        console.log(customer);
        

        updateCustomer(customer)
            .then((res) => {
                console.log('success', res);
                setCustomer(res)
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
                Username
                <input
                    value={customer.username}
                    name="username"
                    onChange={handleCustomerFormChange}
                />
            </div>
            <div>
                Password
                <input
                    name="password"
                    onChange={handleCustomerFormChange}
                />
            </div>

            <h3>Info</h3>
            <div>
                Name
                <input
                    value={customer.name}
                    name="name"
                    onChange={handleCustomerFormChange}
                />
            </div>
            <div>
                Email
                <input
                    value={customer.email}
                    name="email"
                    onChange={handleCustomerFormChange}
                />
            </div>

            <h3>Address</h3>
            <div>
                Line 1
                <input
                    value={customer.address?.line1}
                    name="line1"
                    onChange={handleAddressFormChange}
                />
            </div>
            <div>
                Line 2
                <input
                    value={customer.address?.line2}
                    name="line2"
                    onChange={handleAddressFormChange}
                />
            </div>
            <div>
                City
                <input
                    value={customer.address?.city}
                    name="city"
                    onChange={handleAddressFormChange}
                />
            </div>
            <div>
                State
                <input
                    value={customer.address?.state}
                    name="state"
                    onChange={handleAddressFormChange}
                />
            </div>
            <div>
                Post Code
                <input
                    value={customer.address?.postCode}
                    name="postCode"
                    onChange={handleAddressFormChange}
                />
            </div>
            <div>
                Country
                <input
                    value={customer.address?.country}
                    name="country"
                    onChange={handleAddressFormChange}
                />
            </div>

            <h3>Credit Card</h3>
            <div>
                Card Number
                <input
                    value={customer.creditCard?.cardNumber}
                    name="cardNumber"
                    onChange={handleCreditCardFormChange}
                />
            </div>
            <div>
                Security Code
                <input
                    value={customer.creditCard?.securityCode}
                    name="securityCode"
                    onChange={handleCreditCardFormChange}
                />
            </div>
            <div>
                Card Holder Name
                <input
                    value={customer.creditCard?.cardHolderName}
                    name="cardHolderName"
                    onChange={handleCreditCardFormChange}
                />
            </div>
            <div>
                Expiration Month
                <input
                    value={customer.creditCard?.expMonth}
                    name="expMonth"
                    onChange={handleCreditCardFormChange}
                />
            </div>
            <div>
                Expiration Year
                <input
                    value={customer.creditCard?.expYear}
                    name="expYear"
                    onChange={handleCreditCardFormChange}
                />
            </div>

            <h1></h1>
            <div>
                <button
                    onClick={handleUpdateClick}
                >
                    Update
                </button>
            </div>
        </>
    )
}
