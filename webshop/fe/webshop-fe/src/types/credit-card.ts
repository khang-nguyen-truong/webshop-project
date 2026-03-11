export type TCreditCard = {
    cardNumber?: string,
    securityCode?: string,

    token: string
    cardHolderName: string
    last4: string
    brand: string
    expMonth: string
    expYear: string
}