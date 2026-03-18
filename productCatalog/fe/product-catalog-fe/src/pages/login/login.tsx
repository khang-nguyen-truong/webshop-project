import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const navigate = useNavigate()
    const [loginData, setLoginData] = useState({ username: '', password: '' })
    const [error, setError] = useState('')

    function handleLoginChange(event: any) {
        const { name, value } = event.target
        setLoginData({ ...loginData, [name]: value })
        setError('')
    }

    function handleLoginClick(event: any) {
        if (event) { event.preventDefault() }

        const username = import.meta.env.VITE_USERNAME
        const password = import.meta.env.VITE_USERNAME

        if (username !== loginData.username || password !== loginData.password) {
            setError('Invalid Credentials')
        } else {
            sessionStorage.setItem('LOGIN', 'true')

            navigate('/products')
        }
    }

    return (
        <div style={styles.fullPage}>

            <div
                // @ts-ignore 
                style={styles.rightSide}
            >
                {
                    error &&
                    <div
                        id='errorMsg'
                        // @ts-ignore
                        style={styles.error}
                    >
                        {error}
                    </div>
                }
                <form
                    // @ts-ignore
                    style={styles.form}
                >
                    <input
                        id="username"
                        style={styles.input}
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={loginData.username}
                        onChange={handleLoginChange}
                    />
                    <input
                        id="password"
                        style={styles.input}
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={loginData.password}
                        onChange={handleLoginChange}
                    />

                    <div style={styles.buttonContainer}>
                        <button
                            id="loginBtn"
                            style={{ ...styles.button, ...styles.login }}
                            onClick={handleLoginClick}
                        >
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

const styles = {
    fullPage: { display: 'flex', minHeight: '100vh', width: '100%', fontFamily: 'Arial, sans-serif' },
    heading: { fontSize: '48px', marginBottom: '20px' },
    subtitle: { fontSize: '18px' },
    rightSide: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px' },
    form: { display: 'flex', flexDirection: 'column', maxWidth: '400px', margin: '0 auto' },
    input: { padding: '12px', marginBottom: '15px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px', outline: 'none' },
    buttonContainer: { display: 'flex', justifyContent: 'space-between' },
    button: { flex: 1, padding: '12px', margin: '0 5px', borderRadius: '6px', border: 'none', fontWeight: 'bold', cursor: 'pointer' },
    login: { background: '#1890ff', color: '#fff' },
    error: { color: 'red', fontWeight: 'bold', marginBottom: '20px', textAlign: 'center' }
}