import { useState } from 'react'

const initialForgot = {
    email: '',
    recoveryMethod: 'Email OTP',
    securityQuestion: 'Your first school name?',
    securityAnswer: '',
    sendCopy: false,
}

function ForgotPasswordForm({ onBackToAuth, onVerified }) {
    const [formData, setFormData] = useState(initialForgot)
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

        if (!formData.email || !formData.securityAnswer.trim()) {
            setMessage('Please enter email and security answer.')
            return
        }

        setMessage('Identity verified. Continue to set a new password.')
        onVerified()
    }

    function handleReset() {
        setFormData(initialForgot)
        setMessage('Forgot password form cleared.')
    }

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <h2>Forgot Password</h2>
            <p className="form-note">Recover your account in a few quick steps.</p>

            <label>
                Registered email
                <input
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                />
            </label>

            <fieldset className="radio-group">
                <legend>Recovery method</legend>
                <label>
                    <input
                        type="radio"
                        name="recoveryMethod"
                        value="Email OTP"
                        checked={formData.recoveryMethod === 'Email OTP'}
                        onChange={handleChange}
                    />
                    Email OTP
                </label>
                <label>
                    <input
                        type="radio"
                        name="recoveryMethod"
                        value="SMS OTP"
                        checked={formData.recoveryMethod === 'SMS OTP'}
                        onChange={handleChange}
                    />
                    SMS OTP
                </label>
                <label>
                    <input
                        type="radio"
                        name="recoveryMethod"
                        value="Security Question"
                        checked={formData.recoveryMethod === 'Security Question'}
                        onChange={handleChange}
                    />
                    Security Question
                </label>
            </fieldset>

            <label>
                Security question
                <select
                    name="securityQuestion"
                    value={formData.securityQuestion}
                    onChange={handleChange}
                >
                    <option>Your first school name?</option>
                    <option>Your childhood nickname?</option>
                    <option>Your favorite teacher name?</option>
                </select>
            </label>

            <label>
                Security answer
                <input
                    type="text"
                    name="securityAnswer"
                    placeholder="Enter answer"
                    value={formData.securityAnswer}
                    onChange={handleChange}
                />
            </label>

            <label className="inline-control">
                <input
                    type="checkbox"
                    name="sendCopy"
                    checked={formData.sendCopy}
                    onChange={handleChange}
                />
                Send a copy of recovery instructions to backup email
            </label>

            <div className="button-row">
                <button type="submit">Continue</button>
                <button type="button" className="muted" onClick={handleReset}>
                    Reset
                </button>
            </div>

            <button type="button" className="text-link" onClick={onBackToAuth}>
                Back to login and signup
            </button>

            {message && <p className="message">{message}</p>}
        </form>
    )
}

export default ForgotPasswordForm
