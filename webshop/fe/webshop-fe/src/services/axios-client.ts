import axios from "axios"
import { selectToken } from "../redux/authentication/authentication-selectors.js"
import { store } from "../redux/store.js"

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_BASE_API_URL,
    headers: {
        "Content-Type": "application/json",
    }
})

axiosClient.interceptors.request.use((config) => {
    const token = selectToken(store.getState())

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export default axiosClient;