import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate()

    const [login, setLogin] = useState({
        username: '',
        password: '',
    })
    const [wrongLogin, setWrongLogin] = useState(false)

    function handleLoginChange(event: any) {
        if (event) { event.preventDefault() }

        const name = event.target.name
        const value = event.target.value
        
        setLogin({
            ...login,
            [name]: value
        })

        setWrongLogin(false)
    }

    function handleLoginClick(event: any) {
        if (event) { event.preventDefault() }

        const username = import.meta.env.VITE_USERNAME
        const password = import.meta.env.VITE_USERNAME

        if (username !== login.username || password !== login.password) {
            setWrongLogin(true)
        } else {
            sessionStorage.setItem('LOGIN', 'true')

            navigate('/products')
        }
    }

    return (
        <>
            <div>
                Username:
                <input
                    name='username'
                    value={login.username}
                    onChange={handleLoginChange}
                />
            </div>
            <div>
                Password:
                <input
                    type="password"
                    name='password'
                    value={login.password}
                    onChange={handleLoginChange}
                />
            </div>
            {
                wrongLogin &&
                <div>Invalid Credentials</div>
            }
            <button
                onClick={handleLoginClick}
            >
                Login
            </button>
        </>
    )
}
