import { useState } from 'react'

const initialLogin = {
    email: '',
    password: '',
    role: 'Student',
    rememberMe: false,
}

function LoginForm({ onForgotPassword }) {
    const [formData, setFormData] = useState(initialLogin)
    const [message, setMessage] = useState('')

    function handleChange(event) {
        const { name, value, type, checked } = event.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }))
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!formData.email || !formData.password) {
            setMessage('Please fill email and password.')
            return
        }

        setMessage(`Welcome back, ${formData.role.toLowerCase()}! Login submitted.`)
    }

    function handleReset() {
        setFormData(initialLogin)
        setMessage('Form reset complete.')
    }

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <h2>Login</h2>
            <p className="form-note">Use your registered account to continue.</p>

            <label>
                Email
                <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                />
            </label>

            <label>
                Password
                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                />
            </label>

            <label>
                Login as
                <select name="role" value={formData.role} onChange={handleChange}>
                    <option>Student</option>
                    <option>Faculty</option>
                    <option>Guest</option>
                </select>
            </label>

            <label className="inline-control">
                <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                />
                Remember me on this browser
            </label>

            <div className="button-row">
                <button type="submit">Sign In</button>
                <button type="button" className="muted" onClick={handleReset}>
                    Clear
                </button>
            </div>

            <button
                type="button"
                className="text-link"
                onClick={onForgotPassword}
            >
                Forgot password?
            </button>

            {message && <p className="message">{message}</p>}
        </form>
    )
}

export default LoginForm
