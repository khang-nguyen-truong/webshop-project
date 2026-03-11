import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { selectCart } from "../../redux/cart/cart-selectors.js"
import { getCustomer } from "../../services/customer.js"
import { listProductsByIds } from "../../services/product.js"
import { TAddress } from "../../types/address.js"
import { TCreditCard } from "../../types/credit-card.js"
import { TOrderDetail } from "../../types/order-detail.js"
import { TOrder } from "../../types/order.js"
import CheckoutAddress from "./address.js"
import CheckoutCreditCard from "./credit-card.js"
import CheckoutShipping from "./shipping.js"
import CheckoutSummary from "./summary.js"

export default function Checkout() {
    const [order, setOrder] = useState<Partial<TOrder>>({})
    const [orderDetails, setOrderDetails] = useState<TOrderDetail[]>([])

    useEffect(() => {
        getCustomer()
            .then((res) => {
                console.log(res);

                setOrder({
                    address: res.address,
                    creditCard: res.creditCard,
                })
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })
    }, [])


    const storeCart = useSelector(selectCart)
    useEffect(() => {
        if (!storeCart?.items) { return }

        const ids = storeCart.items
            .map(item => item.productId)
            .join(",")

        listProductsByIds(ids)
            .then((res) => {
                if (!storeCart?.items) { return }

                const details: TOrderDetail[] = []

                for (const prod of res) {
                    const existItem = storeCart.items
                        .find(item => item.productId == prod.id)

                    if (existItem) {
                        details.push({
                            ...existItem,
                            name: prod.name,
                            price: prod.price,
                        })
                    }
                }

                setOrderDetails(details)
            })
            .catch((error) => {
                console.log('error', error);
            })
            .finally(() => {
                console.log('finally');
            })


    }, [])
    console.log(orderDetails);

    const [checkoutState, setCheckoutState] = useState<
        "address" | "creditCard" | "shipping" | "summary"
    >("address")

    function handleAddressNext(address: TAddress) {
        setOrder({
            ...order,
            address,
        })
        setCheckoutState("creditCard")
    }

    function handleCreditCardBack(creditCard: TCreditCard) {
        setOrder({
            ...order,
            creditCard,
        })
        setCheckoutState("address")
    }

    function handleCreditCardNext(creditCard: TCreditCard) {
        setOrder({
            ...order,
            creditCard,
        })
        setCheckoutState("shipping")
    }

    function handleShippingBack(shippingCompany: string) {
        setOrder({
            ...order,
            shippingCompany,
        })
        setCheckoutState("creditCard")
    }

    function handleShippingNext(shippingCompany: string) {
        setOrder({
            ...order,
            shippingCompany,
        })
        setCheckoutState("summary")
    }

    return (
        <>
            {
                order.address &&
                checkoutState == "address" &&
                < CheckoutAddress
                    address={order.address}
                    onNext={handleAddressNext}
                />
            }
            {
                order.creditCard &&
                checkoutState == "creditCard" &&
                < CheckoutCreditCard
                    creditCard={order.creditCard}
                    onBack={handleCreditCardBack}
                    onNext={handleCreditCardNext}
                />
            }
            {
                checkoutState == "shipping" &&
                < CheckoutShipping
                    onBack={handleShippingBack}
                    onNext={handleShippingNext}
                />
            }
            {
                checkoutState == "summary" &&
                <CheckoutSummary
                    order={{
                        ...order,
                        details: orderDetails,
                    }}
                />
            }
        </>
    )
}
